"use client";

import Link from "next/link";
import { type FormEvent, useRef, useState } from "react";
import { taranakAppUrl } from "../../taranak/features";
import { normalizeMobile, plans, toman, type Plan } from "./catalog";

function PlanFeatures({ plan, index }: { plan: Plan; index: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const id = `plan-features-${plan.id}`;

  return (
    <>
      <button ref={trigger} type="button" className="r-plan-features-trigger" aria-haspopup="dialog"
        aria-controls={id} onClick={() => {
          dialog.current?.showModal();
          if (body.current) body.current.scrollTop = 0;
        }}>
        همهٔ امکانات<span className="r-pricing-sr"> طرح {plan.title}</span>
      </button>
      <dialog id={id} ref={dialog} className="r-pricing-dialog r-plan-features-dialog"
        aria-labelledby={`${id}-title`} onClose={() => trigger.current?.focus()}>
        <div className="r-pricing-dialog-head">
          <h2 id={`${id}-title`}>امکانات طرح {plan.title}</h2>
          <button type="button" className="r-pricing-close" aria-label="بستن" onClick={() => dialog.current?.close()}>×</button>
        </div>
        <div ref={body} className="r-plan-feature-scroll" tabIndex={0}>
          {plans.slice(0, index + 1).filter((tier) => tier.features.length > 0).map((tier) => (
            <section key={tier.id}>
              <h3>{tier.title}</h3>
              <ul className="r-plan-feature-grid">
                {tier.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </section>
          ))}
          {plan.id === "lifetime" && plan.features.length === 0 && <p>جزئیات امکانات اختصاصی هنوز اعلام نشده است.</p>}
        </div>
      </dialog>
    </>
  );
}

function PlanPrice({ plan }: { plan: Plan }) {
  const { originalIrr, totalIrr } = plan;
  return (
    <p className="r-plan-price">
      {originalIrr !== null && totalIrr !== null && originalIrr > totalIrr && (
        <del><span className="r-pricing-sr">قیمت اولیه: </span>{toman(originalIrr)}</del>
      )}
      <strong>{totalIrr === null ? "استعلام قیمت" : totalIrr === 0 ? "رایگان" : toman(totalIrr)}</strong>
    </p>
  );
}

export function Checkout() {
  const [selected, setSelected] = useState<Plan | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [invalid, setInvalid] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const mobile = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const sending = useRef(false);

  function open(plan: Plan, trigger: HTMLButtonElement) {
    opener.current = trigger;
    setSelected(plan);
    setError("");
    setInvalid(false);
    setState("idle");
    dialog.current?.showModal();
    mobile.current?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected || sending.current) return;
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
        body: JSON.stringify({ phone, planId: selected.id, totalIrr: selected.totalIrr }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) {
        setError(response.status === 409
          ? "قیمت طرح تغییر کرده است. صفحه را تازه کنید و قیمت جدید را بررسی کنید."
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
      <section aria-labelledby="pricing-plans-title">
        <h2 id="pricing-plans-title">مقایسهٔ طرح‌ها</h2>
        <div className="r-plan-grid">
          {plans.map((plan, index) => (
            <article key={plan.id} className="r-plan-card" id={`plan-${plan.id}`} aria-labelledby={`plan-title-${plan.id}`}>
              <h3 id={`plan-title-${plan.id}`}>{plan.title}</h3>
              <PlanPrice plan={plan} />
              <div className="r-plan-benefits">
                {plan.id === "lifetime" && <p>دسترسی مادام‌العمر به همهٔ امکانات ترانک</p>}
                {plan.previousTitle && <p className="r-plan-inherits">
                  همهٔ امکانات طرح {plan.previousTitle}{plan.features.length > 0 ? "، به‌علاوه:" : ""}
                </p>}
                {plan.features.length > 0 && <ul>
                  {plan.features.slice(0, 3).map((feature) => <li key={feature}>{feature}</li>)}
                </ul>}
                {plan.id === "lifetime" && plan.features.length === 0 && <p>جزئیات امکانات اختصاصی هنوز اعلام نشده است.</p>}
                <PlanFeatures plan={plan} index={index} />
              </div>
              {plan.id === "free"
                ? <Link className="r-button r-secondary" href="/taranak/online-sales">آشنایی با بارانک</Link>
                : <button type="button" className="r-button r-secondary" aria-haspopup="dialog"
                  aria-controls="pricing-consultation" onClick={(event) => open(plan, event.currentTarget)}>
                  درخواست مشاوره<span className="r-pricing-sr"> طرح {plan.title}</span>
                </button>}
            </article>
          ))}
        </div>
      </section>
      <dialog id="pricing-consultation" ref={dialog} className="r-pricing-dialog" aria-labelledby="pricing-dialog-title"
        onCancel={(event) => { if (sending.current) event.preventDefault(); }}
        onClose={() => {
          if (mobile.current) mobile.current.value = "";
          setState("idle");
          opener.current?.focus();
        }}>
        <div className="r-pricing-dialog-head">
          <h2 id="pricing-dialog-title">درخواست مشاوره{selected && ` طرح ${selected.title}`}</h2>
          <button type="button" className="r-pricing-close" aria-label="بستن" disabled={state === "sending"} onClick={() => dialog.current?.close()}>×</button>
        </div>
        <div hidden={state === "sent"}>
          <p>شمارهٔ موبایل شما همراه نام طرح برای تیم ترانک ارسال می‌شود تا با شما تماس بگیریم.</p>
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
          <div className="r-actions">
            <a className="r-button r-pricing-start-free" href={taranakAppUrl}>همین الان رایگان امتحان کنید</a>
            <button ref={(button) => { button?.focus(); }} type="button" className="r-button r-secondary" onClick={() => dialog.current?.close()}>بازگشت به طرح‌ها</button>
          </div>
        </div>}
      </dialog>
    </>
  );
}
