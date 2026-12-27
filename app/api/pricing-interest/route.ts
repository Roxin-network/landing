import { normalizeMobile, parseSelection, quote, toman } from "../../(company)/pricing/catalog";

const reply = (status: number) => Response.json({ ok: status === 200 }, {
  status,
  headers: { "Cache-Control": "no-store" },
});

export async function POST(request: Request) {
  // Match the public-facing origin even when the reverse proxy uses an internal URL.
  const host = request.headers.get("host");
  const protocol = request.headers.get("x-forwarded-proto") ?? new URL(request.url).protocol.slice(0, -1);
  if (!host || !["http", "https"].includes(protocol) ||
      request.headers.get("origin") !== `${protocol}://${host}`) return reply(403);
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") ?? "")) return reply(415);

  let input: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return reply(400);
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let bytes = 0;
    let body = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 2048) {
        await reader.cancel();
        return reply(413);
      }
      body += decoder.decode(value, { stream: true });
    }
    input = JSON.parse(body + decoder.decode());
  } catch {
    return reply(400);
  }

  if (!input || typeof input !== "object" || Array.isArray(input)) return reply(400);
  const fields = input as Record<string, unknown>;
  const phone = normalizeMobile(fields.phone);
  const selection = parseSelection(fields.selection);
  if (!phone || !selection || !Number.isSafeInteger(fields.totalIrr)) return reply(400);
  const receipt = quote(selection);
  if (receipt.totalIrr !== fields.totalIrr) return reply(409);

  const token = process.env.PRICING_NTFY_TOKEN?.trim();
  const destination = URL.parse(process.env.PRICING_NTFY_URL?.trim() ?? "");
  const validToken = !!token && /^[A-Za-z0-9._~+/-]+=*$/.test(token);
  const validDestination = !!destination && destination.protocol === "https:" &&
    /^\/[\w-]+$/.test(destination.pathname) && !destination.username &&
    !destination.password && !destination.search && !destination.hash;
  if (!validToken || !validDestination) {
    console.error("[pricing-interest] Invalid ntfy configuration", {
      invalidUrl: !validDestination,
      invalidToken: !validToken,
    });
    return reply(503);
  }

  try {
    const result = await fetch(destination, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "text/plain; charset=utf-8",
        Title: "Taranak pricing callback request",
      },
      body: [
        `شمارهٔ تماس: ${phone}`,
        ...receipt.items.map((item) => `${item.title} (${item.period}): ${toman(item.price)}`),
        `جزئیات پشتیبانی: ${receipt.supportDetails}`,
        `جمع بسته: ${toman(receipt.totalIrr)}`,
        ...(selection.baranak ? ["بارانک: ۱۰٪ کارمزد هر فروش، خارج از جمع بسته"] : []),
      ].join("\n"),
      redirect: "error",
      signal: AbortSignal.timeout(10000),
    });
    if (!result.ok) console.error("[pricing-interest] ntfy rejected publish", { status: result.status });
    // The response body is not needed to confirm acceptance and may echo the request.
    await result.body?.cancel().catch(() => {});
    return reply(result.ok ? 200 : 502);
  } catch (error) {
    // Fetch errors can include the destination. Log only a fixed failure reason.
    const reason = error instanceof DOMException && error.name === "TimeoutError" ? "timeout" : "transport";
    console.error("[pricing-interest] ntfy publish failed", { reason });
    return reply(502);
  }
}
