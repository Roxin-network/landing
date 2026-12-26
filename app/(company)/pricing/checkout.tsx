"use client";

import Link from "next/link";
import { type CSSProperties, type FormEvent, useEffect, useRef, useState } from "react";
import { availableModuleTerms, isPricedModule, modules, normalizeMobile, quote, support, termLabel, terms, toman, tomanAmount, updateModuleTerm, type ModuleId, type Selection, type Term } from "./catalog";

const persianDigits = [..."۰۱۲۳۴۵۶۷۸۹"];

function RollingDigit({ digit }: { digit: number }) {
  const column = useRef<HTMLSpanElement>(null);
  const previousDigit = useRef(digit);

  useEffect(() => {
    if (previousDigit.current === digit) return;
    previousDigit.current = digit;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const bump = column.current?.animate([
      { transform: "translateY(0) scale(1)" },
      { transform: "translateY(-2px) scale(1.035)", offset: 0.35 },
      { transform: "translateY(0) scale(1)" },
    ], { duration: 500, easing: "ease-out" });
    return () => bump?.cancel();
  }, [digit]);

  return (
    <span ref={column} className="r-checkout-digit">
      <span className="r-checkout-digit-strip" style={{ transform: `translateY(-${digit * 10}%)` }}>
        {persianDigits.map((value) => <span key={value}>{value}</span>)}
      </span>
    </span>
  );
}

function RollingTotal({ amount }: { amount: number }) {
  const formatted = tomanAmount(amount);
  return (
    <strong className="r-checkout-total-amount">
      <span className="r-checkout-sr">{toman(amount)}</span>
      <span aria-hidden="true">
        <bdi dir="ltr" className="r-checkout-total-digits">
          {[...formatted].map((character, index) => {
            const digit = persianDigits.indexOf(character);
            // Anchor the columns at the units end when a digit or separator is added.
            const column = formatted.length - index;
            return digit === -1
              ? <span key={column}>{character}</span>
              : <RollingDigit key={amount === 0 ? "zero" : column} digit={digit} />;
          })}
        </bdi>{" "}تومان
      </span>
    </strong>
  );
}

function GuideInfo({ id, label, title, summary, href, linkText }: {
  id: string;
  label: string;
  title: string;
  summary: string;
  href: string;
  linkText: string;
}) {
  return (
    <>
      <button type="button" className="r-checkout-info-button" popoverTarget={id} aria-label={label}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11.5v5m0-9h.01" />
        </svg>
      </button>
      <div className="r-checkout-info" id={id} popover="auto" role="group" aria-labelledby={`${id}-title`}>
        <h3 id={`${id}-title`}>{title}</h3>
        <p>{summary}</p>
        <Link href={href} target="_blank" rel="noopener noreferrer">
          {linkText}<span className="r-checkout-sr"> (باز شدن در زبانهٔ جدید)</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 5h6v6m0-6-9 9m7-1v6H5V7h6" />
          </svg>
        </Link>
      </div>
    </>
  );
}

function ModuleTerms({ module, term, availableTerms, noteId, onChange }: {
  module: Extract<(typeof modules)[number], { id: ModuleId }>;
  term?: Term;
  availableTerms: readonly Term[];
  noteId?: string;
  onChange: (term: Term) => void;
}) {
  const last = Math.max(0, availableTerms.length - 1);
  const displayedTerm = term ?? availableTerms[last] ?? terms[terms.length - 1];
  const activeIndex = term === undefined ? 0 : terms.indexOf(term);
  const amount = module.prices[displayedTerm];
  const original = "originalPrices" in module ? module.originalPrices[displayedTerm] : null;
  const price = amount === 0 ? "رایگان" : toman(amount);

  return (
    <div className="r-checkout-terms" style={{
      "--term-count": terms.length,
      "--term-range": `${last / terms.length * 100}%`,
      "--term-progress": `${activeIndex / (terms.length - 1) * 100}%`,
    } as CSSProperties}>
      <div className="r-checkout-term-price">
        {original !== null && <del>
          <span className="r-checkout-sr">قیمت اولیه: </span>
          <bdi dir="ltr">{tomanAmount(original)}</bdi><span className="r-checkout-sr"> تومان</span>
        </del>}
        <strong>
          {original !== null && <span className="r-checkout-sr">قیمت نهایی: </span>}
          {amount === 0 ? price : <><bdi dir="ltr">{tomanAmount(amount)}</bdi>{" "}<small>تومان</small></>}
        </strong>
      </div>
      <div className="r-checkout-term-rail" aria-hidden="true" />
      {terms.map((option, index) => (
        <button type="button" className="r-checkout-term-stop" key={option} style={{ gridColumn: index + 1 }}
          disabled={!availableTerms.includes(option)} aria-pressed={term === option}
          aria-label={`${termLabel(option)}، ${module.title}`}
          data-current={displayedTerm === option} onClick={() => onChange(option)}>
          <span className="r-checkout-term-tick" aria-hidden="true" />
          <span>{termLabel(option)}</span>
        </button>
      ))}
      <div className="r-checkout-term-control">
        <input type="range" name={`term-${module.id}`}
          min={0} max={last} step={1} value={term === undefined ? last : activeIndex}
          disabled={availableTerms.length < 2}
          aria-label={`مدت اشتراک ${module.title}`}
          aria-describedby={noteId}
          aria-valuetext={`${termLabel(displayedTerm)}، ${price}${term === undefined ? "، به بسته افزوده نشده" : ""}`}
          onChange={(event) => {
            const option = availableTerms[event.currentTarget.valueAsNumber];
            if (option !== undefined) onChange(option);
          }}
          onClick={(event) => {
            // A click on the preview thumb does not emit a range change.
            if (term === undefined && event.currentTarget.valueAsNumber === last) onChange(displayedTerm);
          }} />
      </div>
    </div>
  );
}

export function Checkout() {
  const [selection, setSelection] = useState<Selection>({ modules: {}, support: "standard" });
  const [moduleNotice, setModuleNotice] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [invalid, setInvalid] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const mobile = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const sending = useRef(false);
  const receipt = quote(selection);
  const canRegister = !receipt.needsCore;

  function changeModule(id: ModuleId, term?: Term) {
    const result = updateModuleTerm(selection.modules, id, term);
    setSelection({ ...selection, modules: result.selected });
    const names = result.adjusted.join(" و ");
    setModuleNotice(!names ? "" : term
      ? `مدت ${names} به ${termLabel(term)} کاهش یافت.`
      : `${names} از بسته حذف شد.`);
  }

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
        <RollingTotal amount={receipt.totalIrr} />
      </a>
      <div className="r-checkout-grid">
        <div className="r-checkout-options">
          <section aria-labelledby="pricing-modules-title">
            <h2 id="pricing-modules-title">ماژول‌ها و مدت اشتراک</h2>
            {modules.map((module) => {
              const priced = isPricedModule(module) ? module : null;
              const term = priced ? selection.modules[priced.id] : undefined;
              const isCore = module.id === "core";
              const availableTerms = priced ? availableModuleTerms(selection.modules, priced.id) : [];
              const defaultTerm = availableTerms[availableTerms.length - 1];
              const note = priced && !isCore && !selection.modules.core && "برای انتخاب مدت، ابتدا مدیریت خانهٔ بازی را به بسته اضافه کنید.";
              const noteId = note ? `pricing-${module.id}-term-note` : undefined;
              return (
                <article className="r-checkout-card" key={module.id}>
                  <div className="r-checkout-card-head">
                    <div className="r-checkout-module-heading">
                      <h3>{module.title}</h3>
                      {"guide" in module && (
                        <GuideInfo id={`pricing-${module.id}-info`} label={`دربارهٔ ${module.title}`}
                          title={module.title} summary={module.guideSummary} href={module.guide}
                          linkText={`راهنمای ${module.title}`} />
                      )}
                      {isCore && <small>ماژول اصلی</small>}
                    </div>
                    {priced ? <label className="r-checkout-switch">
                      <input type="checkbox" role="switch" checked={Boolean(term)}
                        aria-label={`افزودن ${module.title}`}
                        aria-describedby={noteId}
                        disabled={!defaultTerm}
                        onChange={(event) => changeModule(priced.id, event.currentTarget.checked ? defaultTerm : undefined)} />
                      {term ? "فعال" : "افزودن"}
                    </label> : <small>قیمت هنوز اعلام نشده</small>}
                  </div>
                  <p className="r-checkout-module-benefit">{module.description}</p>
                  {note && <p id={noteId} className="r-checkout-term-note">{note}</p>}
                  {priced && <ModuleTerms module={priced} term={term} availableTerms={availableTerms}
                    noteId={noteId} onChange={(option) => changeModule(priced.id, option)} />}
                  {isCore && <div role="status">{moduleNotice && <p className="r-checkout-term-note">{moduleNotice}</p>}</div>}
                  <details className="r-checkout-disclosure">
                    <summary>امکانات<span className="r-checkout-sr"> {module.title}</span></summary>
                    <div className="r-checkout-feature-body">
                      <ul className="r-checkout-features">
                        {module.features.map((action) => <li key={action}>{action}</li>)}
                      </ul>
                    </div>
                  </details>
                </article>
              );
            })}
          </section>
          <section aria-labelledby="pricing-baranak-title" className="r-checkout-card">
            <div className="r-checkout-card-head">
              <div className="r-checkout-baranak-heading">
                <h2 id="pricing-baranak-title">انتشار در بارانک</h2>
                <GuideInfo id="pricing-baranak-info" label="دربارهٔ انتشار در بارانک" title="فروش آنلاین در بارانک"
                  summary="خانهٔ بازی‌تان را به خانواده‌ها معرفی کنید و برای برنامه‌های واجد شرایط بلیت آنلاین بفروشید."
                  href="/taranak/online-sales" linkText="راهنمای انتشار و فروش آنلاین" />
              </div>
              <small>همیشه فعال</small>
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
          <h2 id="pricing-receipt-title">خلاصهٔ بسته</h2>
          <dl>
            {receipt.items.map((item) => (
              <div key={item.id}>
                <dt>
                  <bdi>{item.title}</bdi>
                  {item.id !== "baranak" && (item.id !== selection.support || item.price > 0) && (
                    <>{" "}<small>· {item.period}</small></>
                  )}
                </dt>
                <dd>{item.id === "baranak" ? "عضویت رایگان" : item.price ? toman(item.price) : "رایگان"}</dd>
              </div>
            ))}
          </dl>
          <p className="r-checkout-total" aria-live="polite" aria-atomic="true">
            <span>جمع</span>
            <RollingTotal amount={receipt.totalIrr} />
          </p>
          {receipt.needsCore && <p role="status">مدت ماژول اصلی را افزایش دهید.</p>}
          <button ref={opener} type="button" className="r-button r-secondary" disabled={!canRegister} onClick={open}>درخواست تماس</button>
          <p className="r-checkout-receipt-note">بدون پرداخت</p>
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
