import Link from "next/link";
import { pageMetadata } from "../../seo";
import { BaranakServicePage } from "../service-page";
import { baranakServices } from "../services";

const service = baranakServices.games;

export const metadata = pageMetadata(
  service.href,
  `${service.name} | بارانک`,
  service.description,
);

export default function GamesPage() {
  return (
    <BaranakServicePage service={service}>
      <section aria-labelledby="activities-title">
        <h2 id="activities-title">نقاشی، معما و تمرین عددها</h2>
        <p>
          بخش بازی و یادگیری بارانک، جایی برای انتخاب فعالیت‌های دیجیتال کودک
          است. می‌توانید همراه کودک به سراغ نقاشی، معما یا تمرین عددها بروید و
          ببینید کدام فعالیت بیشتر توجه او را جلب می‌کند. این انتخاب می‌تواند
          از علاقهٔ همان روز کودک شروع شود؛ لازم نیست همهٔ فعالیت‌ها را پشت سر
          هم انجام دهد.
        </p>
      </section>
      <section aria-labelledby="choosing-title">
        <h2 id="choosing-title">فعالیت را همراه کودک انتخاب کنید</h2>
        <p>
          پیش از شروع، دربارهٔ کاری که کودک دوست دارد انجام دهد و زمانی که
          برای آن در نظر دارید صحبت کنید. برای انتخاب اولیه، این سه گزینه را
          با هم مرور کنید:
        </p>
        <ul>
          <li>نقاشی برای وقتی که کودک دوست دارد چیزی بکشد.</li>
          <li>معما برای وقتی که می‌خواهد سراغ یک پرسش یا مسئله برود.</li>
          <li>تمرین عددها برای وقتی که به عدد و شمارش علاقه نشان می‌دهد.</li>
        </ul>
      </section>
      <section aria-labelledby="time-title">
        <h2 id="time-title">سقف روزانه برای هر کودک، در همین مرورگر</h2>
        <p>
          در بخش والدین می‌توانید سقف روزانهٔ استفاده از بارانک را برای هر
          کودک تنظیم کنید. این تنظیم به استفاده از بارانک در همان مرورگر
          مربوط است؛ کنترل زمان استفاده از کل گوشی یا برنامه‌های دیگر نیست و
          محدودیت مشترکی میان دستگاه‌های مختلف ایجاد نمی‌کند. هنگام برنامه‌ریزی
          برای زمان کودک، استفاده از دستگاه‌ها و برنامه‌های دیگر را هم جداگانه
          در نظر بگیرید.
        </p>
      </section>
      <section aria-labelledby="questions-title">
        <h2 id="questions-title">پرسش‌های رایج دربارهٔ بازی در بارانک</h2>
        <h3>آیا این بخش همان خانه بازی است؟</h3>
        <p>
          این بخش برای فعالیت دیجیتال است. برای پیدا کردن مکانی برای بازی
          حضوری، صفحهٔ <Link className="b-text-link" href="/baranak/playhouses">خانه‌های بازی کودک</Link>{" "}
          را ببینید و اطلاعات منتشرشدهٔ هر مرکز را پیش از مراجعه بررسی کنید.
        </p>
        <h3>آیا می‌توان از اینجا کلاس یا کارگاه پیدا کرد؟</h3>
        <p>
          برنامه‌های مراکز در بخش جداگانهٔ
          {" "}<Link className="b-text-link" href="/baranak/workshops">کلاس‌ها، کارگاه‌ها و رویدادهای کودک</Link>
          {" "}معرفی می‌شوند. انتخاب بازی دیجیتال با انتخاب و بررسی یک برنامهٔ
          حضوری متفاوت است.
        </p>
      </section>
    </BaranakServicePage>
  );
}
