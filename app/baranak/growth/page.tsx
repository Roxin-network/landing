import Link from "next/link";
import { pageMetadata } from "../../seo";
import { BaranakServicePage } from "../service-page";
import { baranakServices } from "../services";

const service = baranakServices.growth;

export const metadata = pageMetadata(
  service.href,
  `${service.name} | بارانک`,
  service.description,
);

export default function GrowthPage() {
  return (
    <BaranakServicePage service={service}>
      <section aria-labelledby="growth-records-title">
        <h2 id="growth-records-title">اندازه‌گیری‌ها و معاینه‌ها را با تاریخ ثبت کنید</h2>
        <p>
          وقتی اندازه‌گیری یا معاینه‌ای برای فرزندتان انجام می‌شود، ثبت تاریخ
          کمک می‌کند بعدها بدانید هر داده مربوط به چه زمانی بوده است. در بارانک
          می‌توانید اندازه‌گیری‌های رشد و معاینه‌های کودک را با تاریخ ثبت کنید
          و برای مرور آن‌ها به بخش والدین برگردید.
        </p>
        <p>
          بهتر است اطلاعات را از روی نتیجهٔ همان اندازه‌گیری یا معاینه وارد
          کنید؛ حافظهٔ ما ممکن است زمان یا عدد دقیق یک مراجعه را نگه ندارد.
        </p>
      </section>

      <section aria-labelledby="growth-accuracy-title">
        <h2 id="growth-accuracy-title">پیش از ثبت، تاریخ و واحد را بررسی کنید</h2>
        <p>
          برای اینکه سابقه در آینده قابل فهم باشد، هنگام وارد کردن اطلاعات چند
          نکته را در نظر بگیرید:
        </p>
        <ul>
          <li>تاریخ انجام اندازه‌گیری را با روز وارد کردن اطلاعات اشتباه نگیرید.</li>
          <li>عدد و واحد اندازه‌گیری را با منبع اصلی تطبیق دهید.</li>
          <li>
            هنگام ثبت نتیجهٔ معاینه، معنای گفته یا نوشتهٔ پزشک را حفظ کنید و
            برداشت شخصی را جای آن ننویسید.
          </li>
        </ul>
        <p>
          اگر بخشی از نتیجه روشن نیست، پیش از ثبت از پزشک توضیح بخواهید تا
          سابقه‌ای که بعداً می‌خوانید مبهم نباشد.
        </p>
      </section>

      <section aria-labelledby="growth-history-title">
        <h2 id="growth-history-title">برای مرور گذشته به بخش والدین برگردید</h2>
        <p>
          سابقهٔ ثبت‌شده به شما کمک می‌کند اندازه‌گیری‌ها و معاینه‌های قبلی را
          دوباره بخوانید و پرسش‌های خود برای مراجعهٔ بعدی را آماده کنید. این
          قابلیت برای نگهداری سابقه است، نه تشخیص پزشکی؛ تفسیر اندازه‌گیری‌ها و
          نتیجهٔ معاینه بر عهدهٔ پزشک است.
        </p>
      </section>

      <section aria-labelledby="growth-family-title">
        <h2 id="growth-family-title">برای زمان بازی هم ایده داشته باشید</h2>
        <p>
          در کنار نگهداری سابقهٔ کودک، برای فعالیت روزانه هم می‌توانید از بارانک
          استفاده کنید. در صفحهٔ{" "}
          <Link className="b-text-link" href="/baranak/games">
            بازی و یادگیری کودکان
          </Link>{" "}
          با نقاشی، معما و تمرین عددها آشنا شوید، یا برای برنامهٔ بیرون از خانه
          راهنمای{" "}
          <Link className="b-text-link" href="/baranak/playhouses">
            پیدا کردن خانهٔ بازی
          </Link>{" "}
          را بخوانید.
        </p>
      </section>
    </BaranakServicePage>
  );
}
