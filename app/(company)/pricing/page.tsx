import Link from "next/link";
import { pageMetadata } from "../../seo";
import { taranakAppUrl } from "../../taranak/features";
import { Checkout } from "./checkout";

export const metadata = pageMetadata(
  "/pricing",
  "قیمت ترانک | انتخاب ماژول و پشتیبانی خانهٔ بازی",
  "هزینهٔ ماژول‌ها و پشتیبانی ترانک را ببینید. با ثبت‌نام، مدیریت خانهٔ بازی را ۱ ماه رایگان امتحان کنید یا دربارهٔ بستهٔ انتخابی مشاوره بگیرید.",
);

export default function PricingPage() {
  const startFreeAction = (
    <a className="r-button r-primary" href={taranakAppUrl}>شروع رایگان</a>
  );

  return (
    <main className="r-shell r-inner-page r-checkout-page" id="main">
      <header className="r-checkout-heading">
        <Link href="/taranak">آشنایی با ترانک</Link>
        <h1>بستهٔ ترانک برای خانهٔ بازی شما</h1>
        <p>بسته را بسازید و قیمت را ببینید</p>
        <p>بدون نیاز به تماس، در ترانک ثبت‌نام کنید و مدیریت خانهٔ بازی را ۱ ماه رایگان امتحان کنید.</p>
        {startFreeAction}
      </header>
      <Checkout startFreeAction={startFreeAction} />
      <section className="r-checkout-faq" aria-labelledby="pricing-faq-title">
        <h2 id="pricing-faq-title">پرسش‌های متداول</h2>
        <details>
          <summary>درخواست مشاوره به معنی خرید است؟</summary>
          <p>خیر. شمارهٔ موبایل شما همراه بستهٔ انتخابی برای تیم ترانک ارسال می‌شود تا برای مشاوره با شما تماس بگیریم. در این صفحه پرداختی انجام نمی‌شود.</p>
        </details>
        <details>
          <summary>می‌توانم ترانک را پیش از خرید امتحان کنم؟</summary>
          <p>بله. از دکمهٔ «شروع رایگان» وارد ترانک شوید و ثبت‌نام کنید؛ نیازی به درخواست مشاوره نیست. مدیریت خانهٔ بازی، حسابداری و امور پرسنلی را می‌توانید ۱ ماه رایگان امتحان کنید. قیمت حقوق و دستمزد جداگانه محاسبه می‌شود.</p>
        </details>
        <details>
          <summary>بعد از پایان اشتراک چه می‌شود؟</summary>
          <p>دسترسی‌های همان طرح متوقف می‌شوند و اطلاعات حفظ می‌شوند. سایر طرح‌های فعال همچنان قابل استفاده‌اند.</p>
        </details>
        <details>
          <summary>آیا برای انتشار در بارانک باید اشتراک ترانک بخرم؟</summary>
          <p>خیر. عضویت و انتشار در بارانک رایگان است. برای فروش‌های انجام‌شده، ۱۰٪ کارمزد از مبلغ فروش کسر می‌شود.</p>
        </details>
      </section>
    </main>
  );
}
