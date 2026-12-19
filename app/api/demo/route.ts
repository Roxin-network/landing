const topics = {
  "": "Not specified",
  reception: "پذیرش و فروشگاه",
  reports: "داشبورد و گزارش‌ها",
  team: "مدیریت تیم",
  programs: "برنامه‌ها و بارانک",
};

export async function POST(request: Request) {
  // Next.js may use an internal hostname in request.url behind a proxy.
  const protocol =
    request.headers.get("x-forwarded-proto") ??
    new URL(request.url).protocol.slice(0, -1);
  const host = request.headers.get("host");
  if (
    !host ||
    !["http", "https"].includes(protocol) ||
    request.headers.get("origin") !== `${protocol}://${host}`
  ) {
    return Response.json({ error: "Invalid origin" }, { status: 403 });
  }
  if (
    !/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") ?? "")
  ) {
    return Response.json({ error: "Expected JSON" }, { status: 415 });
  }

  let input: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return Response.json({ error: "Missing body" }, { status: 400 });
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let bytes = 0;
    let body = "";
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 4096) {
        await reader.cancel();
        return Response.json({ error: "Request too large" }, { status: 413 });
      }
      body += decoder.decode(value, { stream: true });
    }
    input = JSON.parse(body + decoder.decode());
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
  const { kind, name, place, phone, topic, message } = input as Record<string, unknown>;
  const contact = kind === "contact";
  const validText = (value: unknown): value is string =>
    typeof value === "string" &&
    value.trim().length > 0 &&
    value.length <= 100 &&
    !/\p{Cc}/u.test(value);
  if (
    (kind !== undefined && !contact) ||
    !validText(name) ||
    typeof phone !== "string" ||
    !/^\+?[۰-۹٠-٩0-9]{7,22}$/.test(phone) ||
    (contact
      ? typeof message !== "string" ||
        !message.trim() ||
        message.length > 1000 ||
        /\p{Cc}/u.test(message.replace(/[\r\n\t]/g, ""))
      : !validText(place) ||
        typeof topic !== "string" ||
        !Object.prototype.hasOwnProperty.call(topics, topic))
  ) {
    return Response.json({ error: "Invalid fields" }, { status: 400 });
  }

  try {
    const response = await fetch("https://ntfy.sh/taranak", {
      method: "POST",
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        Title: contact ? "Roxin contact message" : "Taranak demo request",
        Cache: "no",
      },
      body: contact
        ? `پیام تماس با روکسین لبز\nنام: ${name.trim()}\nشمارهٔ تماس: ${phone}\nپیام:\n${(message as string).trim()}`
        : `درخواست دمو ترانک\nنام: ${name.trim()}\nخانهٔ بازی: ${(place as string).trim()}\nشمارهٔ تماس: ${phone}\nموضوع: ${topics[topic as keyof typeof topics]}`,
      redirect: "error",
      signal: AbortSignal.timeout(10000),
    });
    await response.body?.cancel();
    if (!response.ok) {
      return Response.json({ error: "Delivery not confirmed" }, { status: 502 });
    }
  } catch {
    return Response.json({ error: "Delivery not confirmed" }, { status: 502 });
  }
  return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
