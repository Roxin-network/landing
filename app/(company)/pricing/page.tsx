import Link from "next/link";
import { pageMetadata } from "../../seo";
import { taranakAppUrl } from "../../taranak/features";
import { Checkout } from "./checkout";

export const metadata = pageMetadata(
  "/pricing",
  "قیمت ترانک | مقایسهٔ طرح‌های مدیریت خانهٔ بازی",
  "طرح‌های رایگان، استاندارد، حرفه‌ای و مادام‌العمر ترانک را مقایسه کنید. مدیریت خانهٔ بازی را ۱ ماه رایگان امتحان کنید یا دربارهٔ طرح‌ها مشاوره بگیرید.",
);

export default function PricingPage() {
  const startFreeAction = (
    <a className="r-button r-primary" href={taranakAppUrl}>همین الان رایگان امتحان کنید!</a>
  );

  return (
    <main className="r-shell r-inner-page r-checkout-page" id="main">
      <header className="r-checkout-heading">
        <Link href="/taranak">آشنایی با ترانک</Link>
        <h1>طرح‌های ترانک برای خانهٔ بازی شما</h1>
        <p>از انتشار در بارانک تا مدیریت خانهٔ بازی، امکانات هر طرح را مقایسه کنید.</p>
        {startFreeAction}
      </header>
      <Checkout />
      <section className="r-checkout-faq" aria-labelledby="pricing-faq-title">
        <h2 id="pricing-faq-title">پرسش‌های متداول</h2>
        <details>
          <summary>درخواست مشاوره به معنی خرید است؟</summary>
          <p>خیر. شمارهٔ موبایل شما همراه نام طرح برای تیم ترانک ارسال می‌شود تا برای مشاوره با شما تماس بگیریم. در این صفحه پرداختی انجام نمی‌شود.</p>
        </details>
        <details>
          <summary>می‌توانم ترانک را پیش از خرید امتحان کنم؟</summary>
          <p>بله. با ثبت‌نام در ترانک، می‌توانید مدیریت خانهٔ بازی، حسابداری و امور پرسنلی را ۱ ماه رایگان امتحان کنید. نیازی به درخواست مشاوره نیست. این دورهٔ آزمایشی با طرح رایگان انتشار در بارانک فرق دارد.</p>
        </details>
        <details>
          <summary>بعد از پایان اشتراک چه می‌شود؟</summary>
          <p>با پایان اشتراک مدت‌دار، دسترسی به امکانات اشتراک متوقف می‌شود و اطلاعات شما حفظ می‌شود. عضویت رایگان در بارانک به اشتراک مدیریت وابسته نیست.</p>
        </details>
        <details>
          <summary>آیا برای انتشار در بارانک باید اشتراک ترانک بخرم؟</summary>
          <p>خیر. عضویت و انتشار در بارانک رایگان است. برای فروش‌های انجام‌شده، ۱۰٪ کارمزد از مبلغ فروش کسر می‌شود.</p>
        </details>
      </section>
    </main>
  );
}
