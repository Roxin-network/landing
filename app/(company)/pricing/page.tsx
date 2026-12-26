import Link from "next/link";
import { pageMetadata } from "../../seo";
import { Checkout } from "./checkout";

export const metadata = pageMetadata(
  "/pricing",
  "قیمت ترانک | انتخاب ماژول و پشتیبانی خانهٔ بازی",
  "ماژول‌های ترانک، مدت اشتراک و سطح پشتیبانی را انتخاب کنید. هزینهٔ هر گزینه و جمع بسته را ببینید و برای تماس درخواست ثبت کنید.",
);

export default function PricingPage() {
  return (
    <main className="r-shell r-inner-page r-checkout-page" id="main">
      <header className="r-checkout-heading">
        <Link href="/taranak">آشنایی با ترانک</Link>
        <h1>بستهٔ ترانک برای خانهٔ بازی شما</h1>
        <p>ماژول‌ها، مدت اشتراک و پشتیبانی را انتخاب کنید و جمع هزینه را پیش از ثبت درخواست ببینید.</p>
      </header>
      <Checkout />
      <section className="r-checkout-faq" aria-labelledby="pricing-faq-title">
        <h2 id="pricing-faq-title">پرسش‌های متداول</h2>
        <details>
          <summary>ثبت درخواست به معنی خرید است؟</summary>
          <p>خیر. با ثبت شمارهٔ موبایل، درخواست تماس برای بستهٔ انتخابی شما ارسال می‌شود. در این صفحه پرداختی انجام نمی‌شود.</p>
        </details>
        <details>
          <summary>می‌توانم ترانک را پیش از خرید امتحان کنم؟</summary>
          <p>بله. مدیریت خانهٔ بازی را ۱ ماه رایگان امتحان کنید. این صفحه فقط برای انتخاب بسته و ثبت درخواست تماس است.</p>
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
