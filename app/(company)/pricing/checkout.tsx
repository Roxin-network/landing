"use client";

import Link from "next/link";
import { type FormEvent, useRef, useState } from "react";
import { modules, normalizeMobile, quote, support, termLabel, terms, toman, type Selection } from "./catalog";

export function Checkout() {
  const [selection, setSelection] = useState<Selection>({ modules: {}, support: "standard" });
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [invalid, setInvalid] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const mobile = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const sending = useRef(false);
  const receipt = quote(selection);
  const canRegister = !receipt.needsCore;

  function open() {
    setError("");
    setInvalid(false);
    setState("idle");
    dialog.current?.showModal();
    mobile.current?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || !canRegister) return;
    const phone = normalizeMobile(mobile.current?.value);
    if (!phone) {
      setInvalid(true);
      setError("شمارهٔ موبایل معتبر وارد کنید.");
      mobile.current?.focus();
      return;
    }
    sending.current = true;
    setState("sending");
    setError("");
    try {
      const response = await fetch("/api/pricing-interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, selection, totalIrr: receipt.totalIrr }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) {
        setError(response.status === 409
          ? "قیمت بسته تغییر کرده است. صفحه را تازه کنید و قیمت جدید را بررسی کنید."
          : "ارسال درخواست تأیید نشد. کمی بعد دوباره تلاش کنید.");
        setState("idle");
        return;
      }
      if (mobile.current) mobile.current.value = "";
      setState("sent");
    } catch {
      setError("ارتباط برقرار نشد. دوباره تلاش کنید.");
      setState("idle");
    } finally {
      sending.current = false;
    }
  }

  return (
    <>
      <a className="r-checkout-mobile-total" href="#pricing-receipt">
        <span>خلاصهٔ بسته</span>
        <strong>{toman(receipt.totalIrr)}</strong>
      </a>
      <div className="r-checkout-grid">
        <div className="r-checkout-options">
          <section aria-labelledby="pricing-modules-title">
            <h2 id="pricing-modules-title">ماژول‌ها و مدت اشتراک</h2>
            <p>با خرید هر ماژول، همهٔ امکانات همان ماژول را دریافت می‌کنید.</p>
            {modules.map((module) => {
              const term = selection.modules[module.id];
              return (
                <article className="r-checkout-card" key={module.id} data-selected={Boolean(term)}>
                  <div className="r-checkout-card-head">
                    <div><h3>{module.title}</h3><p>{module.description}</p></div>
                    <label className="r-checkout-switch">
                      <input type="checkbox" role="switch" checked={Boolean(term)}
                        aria-label={`افزودن ${module.title}`}
                        onChange={(event) => {
                          const checked = event.currentTarget.checked;
                          setSelection((previous) => {
                            const next = { ...previous.modules };
                            if (checked) next[module.id] = 12;
                            else delete next[module.id];
                            return { ...previous, modules: next };
                          });
                        }} />
                      {term ? "در بسته" : "افزودن"}
                    </label>
                  </div>
                  <fieldset className="r-checkout-terms">
                    <legend className="r-checkout-sr">مدت اشتراک {module.title}</legend>
                    {terms.map((option) => (
                      <label key={option} data-selected={term === option}>
                        <input type="radio" name={`term-${module.id}`} checked={term === option}
                          onChange={() => setSelection((previous) => ({
                            ...previous, modules: { ...previous.modules, [module.id]: option },
                          }))} />
                        <span>{termLabel(option)} <strong>{toman(module.prices[option])}</strong></span>
                      </label>
                    ))}
                  </fieldset>
                  <details>
                    <summary>امکانات {module.title}</summary>
                    <dl className="r-checkout-features">
                      {module.features.map(([name, benefit]) => (
                        <div key={name}><dt>{name}</dt><dd>{benefit}</dd></div>
                      ))}
                    </dl>
                    {"guide" in module && <Link href={module.guide}>راهنمای {module.title}</Link>}
                  </details>
                </article>
              );
            })}
          </section>
          <section aria-labelledby="pricing-baranak-title" className="r-checkout-card">
            <div className="r-checkout-card-head">
              <div className="r-checkout-baranak-heading">
                <h2 id="pricing-baranak-title">انتشار در بارانک</h2>
                <Link className="r-checkout-guide-pill" href="/taranak/online-sales" target="_blank" rel="noopener noreferrer"
                  aria-label="راهنمای انتشار در بارانک (باز شدن در زبانهٔ جدید)">راهنما ↗</Link>
              </div>
              <small>همیشه در بسته</small>
            </div>
            <p>عضویت رایگان <small className="r-checkout-fee">· ۱۰٪ کارمزد هر فروش</small></p>
            <p>پس از کسر کارمزد، خالص فروش ابتدای ماه بعد به حساب صاحب کسب‌وکار واریز می‌شود. اشتراک مدیریت لازم نیست.</p>
          </section>
          <section aria-labelledby="pricing-support-title">
            <h2 id="pricing-support-title">سطح پشتیبانی</h2>
            <p>سطح پشتیبانی را بر اساس زمان پاسخ انتخاب کنید.</p>
            <fieldset className="r-checkout-support">
              <legend className="r-checkout-sr">زمان پاسخ پشتیبانی</legend>
              {support.map((tier) => {
                const id = tier.price === null ? null : tier.id;
                return (
                  <label key={tier.id} data-selected={selection.support === id}>
                    <input type="radio" name="support" checked={selection.support === id} disabled={id === null}
                      onChange={() => { if (id) setSelection({ ...selection, support: id }); }} />
                    <span><strong><bdi>{tier.title}</bdi></strong><small>پاسخ: {tier.response}</small></span>
                    <span>{tier.price === null
                      ? "قیمت هنوز اعلام نشده"
                      : tier.price === 0 ? "همیشه رایگان" : `${toman(tier.price)} / سال`}</span>
                  </label>
                );
              })}
            </fieldset>
          </section>
        </div>
        <aside className="r-checkout-receipt" id="pricing-receipt" aria-labelledby="pricing-receipt-title" tabIndex={-1}>
          <h2 id="pricing-receipt-title">خلاصهٔ بستهٔ شما</h2>
          <dl>
            {receipt.items.map((item) => (
              <div key={item.id}>
                <dt><bdi>{item.title}</bdi><small>{item.period}</small></dt>
                <dd>{item.price ? toman(item.price) : "رایگان"}</dd>
              </div>
            ))}
          </dl>
          <p className="r-checkout-receipt-note">کارمزد هر فروش در بارانک جداگانه از مبلغ فروش کسر می‌شود.</p>
          <p className="r-checkout-total" aria-live="polite"><span>جمع بسته</span> <strong>{toman(receipt.totalIrr)}</strong></p>
          {receipt.needsCore && <p role="status">اشتراک مدیریت خانهٔ بازی باید دست‌کم به اندازهٔ طولانی‌ترین ماژول انتخابی اعتبار داشته باشد.</p>}
          <button ref={opener} type="button" className="r-button r-primary" disabled={!canRegister} onClick={open}>ثبت درخواست تماس</button>
          <p className="r-checkout-receipt-note">بدون پرداخت یا فعال‌سازی اشتراک</p>
        </aside>
      </div>
      <dialog ref={dialog} className="r-checkout-dialog" aria-labelledby="pricing-dialog-title"
        onCancel={(event) => { if (sending.current) event.preventDefault(); }}
        onClose={() => {
          if (mobile.current) mobile.current.value = "";
          setState("idle");
          opener.current?.focus();
        }}>
        <div className="r-checkout-card-head">
          <h2 id="pricing-dialog-title">درخواست تماس دربارهٔ بسته</h2>
          <button type="button" className="r-checkout-close" aria-label="بستن" disabled={state === "sending"} onClick={() => dialog.current?.close()}>×</button>
        </div>
        <div hidden={state === "sent"}>
          <p>شمارهٔ موبایل شما همراه بسته به تیم ترانک ارسال می‌شود تا با شما تماس بگیریم.</p>
          <form onSubmit={submit} noValidate aria-busy={state === "sending"}>
            <label htmlFor="pricing-mobile">شمارهٔ موبایل</label>
            <input id="pricing-mobile" ref={mobile} type="tel" dir="ltr" inputMode="tel" autoComplete="tel-national"
              maxLength={32} required readOnly={state === "sending"} aria-invalid={invalid}
              aria-describedby={error ? "pricing-submit-error" : undefined}
              onChange={() => { setError(""); setInvalid(false); }} />
            {error && <p id="pricing-submit-error" role="alert">{error}</p>}
            <button type="submit" className="r-button r-primary" disabled={state === "sending"}>
              {state === "sending" ? "در حال ارسال…" : "ارسال درخواست"}
            </button>
          </form>
        </div>
        {state === "sent" && <div>
          <p role="status">درخواست شما ثبت شد. برای پیگیری با شما تماس می‌گیریم.</p>
          <button ref={(button) => { button?.focus(); }} type="button" className="r-button r-secondary" onClick={() => dialog.current?.close()}>بازگشت به بسته</button>
        </div>}
      </dialog>
    </>
  );
}
