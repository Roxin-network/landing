"use client";

import { useRef, useState, type FormEvent } from "react";
import { trackDemoRequest } from "./analytics";

export default function DemoForm({
  variant = "demo",
}: { variant?: "demo" | "contact" } = {}) {
  const contact = variant === "contact";
  const sending = useRef(false);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      phone: data.get("phone"),
      ...(contact
        ? { kind: "contact", message: data.get("message") }
        : { place: data.get("place"), topic: data.get("topic") }),
    };
    sending.current = true;
    setPending(true);
    setSuccess(false);
    setStatus("در حال ارسال درخواست…");

    try {
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error("Request not confirmed");
      form.reset();
      setSuccess(true);
      setStatus(contact ? "پیام شما ارسال شد." : "درخواست مشاوره ارسال شد.");
      if (!contact) trackDemoRequest();
    } catch {
      setStatus(
        "ارسال درخواست تأیید نشد. اطلاعات شما حفظ شده است؛ لطفاً دوباره تلاش کنید.",
      );
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  return (
    <form
      className={contact ? "demo-form r-info-card r-contact-form" : "demo-form"}
      method="post"
      action="/api/demo"
      onSubmit={handleSubmit}
      onChange={() => {
        if (!sending.current) {
          setStatus("");
          setSuccess(false);
        }
      }}
      aria-busy={pending}
    >
      <div className="form-grid">
        <label className="form-field">
          <span>نام و نام خانوادگی</span>
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            disabled={pending}
          />
        </label>
        {!contact && (
          <label className="form-field">
            <span>نام خانهٔ بازی</span>
            <input
              name="place"
              autoComplete="organization"
              required
              maxLength={100}
              disabled={pending}
            />
          </label>
        )}
        <label className="form-field">
          <span>شمارهٔ تماس</span>
          <input
            name="phone"
            disabled={pending}
            autoComplete="tel"
            type="tel"
            inputMode="tel"
            dir="ltr"
            required
            pattern="\+?[۰-۹٠-٩0-9]{7,22}"
          />
        </label>
        {contact ? (
          <label className="form-field r-contact-message">
            <span>پیام شما</span>
            <textarea
              name="message"
              required
              maxLength={1000}
              rows={5}
              disabled={pending}
            />
          </label>
        ) : (
          <label className="form-field">
            <span>موضوع مشاوره (اختیاری)</span>
            <select name="topic" defaultValue="" disabled={pending}>
              <option value="">انتخاب کنید</option>
              <option value="reception">پذیرش و فروشگاه</option>
              <option value="reports">داشبورد و گزارش‌ها</option>
              <option value="team">مدیریت تیم</option>
              <option value="programs">برنامه‌ها و بارانک</option>
            </select>
          </label>
        )}
      </div>
      <button
        className={contact ? "r-button r-primary" : "button button-primary"}
        type="submit"
        disabled={pending}
      >
        {contact ? "ارسال پیام" : "درخواست مشاوره"}
      </button>
      <p className="form-status" role="status" data-success={success || undefined}>
        {status}
      </p>
    </form>
  );
}
