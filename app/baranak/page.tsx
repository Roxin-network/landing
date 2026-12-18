import Link from "next/link";
import { pageMetadata } from "../seo";
import { baranakAppUrl, baranakServices } from "./services";

export const metadata = {
  ...pageMetadata(
    "/baranak",
    "بارانک | خانه بازی، کارگاه کودک و بازی دیجیتال",
    "با بارانک خانه بازی و کارگاه کودک پیدا کنید، بازی دیجیتال را با زمان مشخص تجربه کنید و سابقهٔ رشد کودک را نگه دارید. نتایج هر شهر به اطلاعات منتشرشدهٔ مراکز بستگی دارد.",
  ),
  icons: { icon: "/media/baranak-mark.png" },
};

const appUrl = baranakAppUrl;
const icons = {
  pin: "M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  calendar:
    "M6 3v4m12-4v4M3 10h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z",
  ticket:
    "M4 6h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4V7a1 1 0 0 1 1-1Z M13 6v2m0 3v2m0 3v2",
  clock: "M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  check: "m5 12 4 4L19 6",
  play: "M6 8a3 3 0 0 0-3 2l-1 5a2 2 0 0 0 3 2l3-3h8l3 3a2 2 0 0 0 3-2l-1-5a3 3 0 0 0-3-2H6Zm1 2v4m-2-2h4m7 0h.01m3 1h.01",
  growth: "M4 4v16h16M8 15l4-4 3 2 5-6",
} as const;

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[name]} />
    </svg>
  );
}

export default function BaranakPage() {
  return (
    <main id="baranak-main" className="b-landing">
      <section className="shell b-hero" aria-labelledby="baranak-title">
        <div className="b-hero-copy">
          <p className="b-eyebrow">بارانک برای خانواده‌ها</p>
          <h1 id="baranak-title">
            امروز برای بازی کودک
            <br />
            <span>چه برنامه‌ای دارید؟</span>
          </h1>
          <p>
            با بارانک، خانهٔ بازی و کارگاه کودک پیدا کنید یا برای بازی در خانه،
            سراغ نقاشی، معما و فعالیت‌های دیجیتال بروید.
          </p>
          <div className="b-actions">
            <a className="b-button b-primary" href={appUrl}>
              شروع با بارانک
            </a>
            <a className="b-button b-secondary" href="#discover">
              ببینید از کجا شروع کنید
            </a>
          </div>
        </div>
        <figure className="b-hero-visual landing-visual">
          <img
            className="b-hero-photo"
            src="/media/baranak-play-center.webp"
            width="1350"
            height="900"
            alt="دو کودک در فضای رنگارنگ یک خانهٔ بازی سرپوشیده"
            fetchPriority="high"
          />
          <figcaption className="b-place-card">
            <span className="b-place-icon">
              <Icon name="pin" />
            </span>
            <div>
              <span className="b-sample">نمونهٔ نتیجهٔ جست‌وجو</span>
              <strong>خانهٔ بازی رنگین‌کمان</strong>
              <p>خانهٔ بازی سرپوشیده · تهران</p>
            </div>
          </figcaption>
        </figure>
      </section>

      <section
        className="b-section b-discover"
        id="discover"
        aria-labelledby="discover-title"
      >
        <div className="shell">
          <div className="b-section-intro">
            <p className="b-eyebrow">۱ · یک برنامه بیرون از خانه</p>
            <h2 id="discover-title">دنبال خانهٔ بازی یا کارگاه کودک هستید؟</h2>
            <p>
              از شهر یا نام مرکز شروع کنید. نتیجه‌ها، خانه‌های بازی و برنامه‌هایی
              هستند که اطلاعاتشان در بارانک منتشر شده است.
            </p>
          </div>
          <div className="b-split b-discovery-layout">
            <ol className="b-steps">
              <li className="b-step">
                <span className="b-step-icon"><Icon name="pin" /></span>
                <h3>خانهٔ بازی پیدا کنید</h3>
                <p>
                  با نام مرکز یا فیلتر شهر و نوع مکان جست‌وجو کنید. در{" "}
                  <Link className="b-text-link" href={baranakServices.playhouses.href}>
                    راهنمای پیدا کردن خانه بازی کودک
                  </Link>{" "}
                  ببینید پیش از مراجعه چه چیزهایی را بررسی کنید.
                </p>
              </li>
              <li className="b-step">
                <span className="b-step-icon"><Icon name="calendar" /></span>
                <h3>ببینید چه خبر است</h3>
                <p>
                  در صفحهٔ هر مرکز، برنامه‌های عمومی منتشرشده را ببینید؛ از{" "}
                  <Link className="b-text-link" href={baranakServices.workshops.href}>
                    کلاس و کارگاه تا رویداد کودک
                  </Link>.
                </p>
              </li>
              <li className="b-step">
                <span className="b-step-icon"><Icon name="ticket" /></span>
                <h3>برای برنامهٔ دلخواه بلیت بگیرید</h3>
                <p>
                  اگر برنامه امکان فروش آنلاین داشته باشد، می‌توانید همان‌جا
                  بلیت بخرید. پیش از پرداخت، شرایط همان برنامه را بخوانید.
                </p>
              </li>
            </ol>
            <figure className="b-discovery-preview landing-visual">
              <img
                src="/media/baranak-discovery.webp"
                width="816"
                height="1040"
                loading="lazy"
                alt="صفحهٔ جست‌وجوی مراکز و فیلتر شهر در بارانک"
              />
              <figcaption>نمای نمونهٔ جست‌وجو در بارانک</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section
        className="b-section b-play"
        id="play"
        aria-labelledby="play-title"
      >
        <div className="shell">
          <div className="b-section-intro">
            <p className="b-eyebrow">۲ · بازی در خانه</p>
            <h2 id="play-title">
              امروز در خانه چه بازی کنیم؟
            </h2>
          </div>
          <div className="b-play-grid">
            <article className="b-activity">
              <span className="b-step-icon">
                <Icon name="play" />
              </span>
              <h3>برای بازی ایده داشته باشید</h3>
              <p>
                در بخش بازی و یادگیری بارانک، همراه کودک از میان فعالیت‌های
                دیجیتال مثل نقاشی، معما و تمرین عددها انتخاب کنید.
              </p>
              <p><Link className="b-text-link" href={baranakServices.games.href}>آشنایی با بازی و یادگیری در بارانک</Link></p>
            </article>
            <article className="b-time">
              <span className="b-step-icon">
                <Icon name="clock" />
              </span>
              <h3>برای هر کودک زمان مشخص کنید</h3>
              <p>
                از بخش والدین، سقف روزانهٔ استفاده از بارانک را برای هر کودک
                در همین مرورگر تنظیم کنید.
              </p>
              <div className="b-time-marker landing-visual">
                <strong>۳۰ دقیقه</strong>
                <span className="b-sample">نمونهٔ سقف روزانه</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        className="b-section b-visits"
        id="visits"
        aria-labelledby="visits-title"
      >
        <div className="shell b-split">
          <div className="b-copy">
            <p className="b-eyebrow">۳ · هنگام مراجعه</p>
            <h2 id="visits-title">
              مراجعهٔ فرزندتان را کجا ببینید؟
            </h2>
            <p>
              در خانه‌های بازی متصل به ترانک، بخش والدین بارانک وضعیت پذیرش،
              شعبه، زمان شروع و سابقهٔ مراجعهٔ فرزندتان را نشان می‌دهد.
            </p>
          </div>
          <div className="b-panel landing-visual">
            <div className="b-panel-head">
              <strong>پذیرش‌های فرزندم</strong>
              <span className="b-sample">نمای نمونه</span>
            </div>
            <div className="b-visit-row">
              <Icon name="clock" />
              <div>
                <strong>پذیرش فعال</strong>
                <p>شعبهٔ مرکزی · شروع ۱۶:۲۰</p>
              </div>
            </div>
            <div className="b-visit-row">
              <Icon name="check" />
              <div>
                <strong>مراجعهٔ قبلی</strong>
                <p>پنجشنبهٔ گذشته · پایان مراجعه</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="b-section b-growth"
        id="growth"
        aria-labelledby="growth-title"
      >
        <div className="shell b-split">
          <div className="b-copy">
            <p className="b-eyebrow">۴ · سابقه‌ای برای مراجعهٔ بعدی</p>
            <h2 id="growth-title">اندازه‌گیری قبلی فرزندتان چه زمانی بود؟</h2>
            <p>
              اندازه‌گیری‌های رشد و معاینه‌ها را با تاریخ ثبت کنید و
              سابقه‌شان را در بخش والدین ببینید. این بخش برای نگهداری سابقه است؛
              تفسیر اندازه‌گیری‌ها و تشخیص پزشکی بر عهدهٔ پزشک است.
            </p>
            <p><Link className="b-text-link" href={baranakServices.growth.href}>راهنمای ثبت رشد و معاینه‌های کودک</Link></p>
          </div>
          <div className="b-panel landing-visual">
            <div className="b-panel-head">
              <strong>سابقهٔ رشد</strong>
              <span className="b-sample">دادهٔ نمونه</span>
            </div>
            <dl className="b-measurements">
              <div>
                <dt>۱۵ شهریور</dt>
                <dd>
                  قد <bdi>۱۰۸</bdi> سانتی‌متر
                </dd>
              </div>
              <div>
                <dt>۱۵ آذر</dt>
                <dd>
                  قد <bdi>۱۱۰</bdi> سانتی‌متر
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="b-section b-faq" id="faq" aria-labelledby="baranak-faq-title">
        <div className="shell b-split">
          <div className="b-copy">
            <p className="b-eyebrow">پیش از شروع</p>
            <h2 id="baranak-faq-title">پرسش‌های خانواده‌ها</h2>
            <p>چند نکته برای انتخاب برنامه و استفاده از بارانک.</p>
          </div>
          <div className="faq-list">
            <details>
              <summary>اگر در شهر من نتیجه‌ای نبود چه کنم؟</summary>
              <p>
                بارانک در سراسر ایران قابل استفاده است؛ نمایش مراکز هر شهر به
                اطلاعات منتشرشده بستگی دارد. نام مرکز را هم جست‌وجو کنید؛ اگر نتیجه‌ای نبود،
                شرایط مراجعه یا برنامه‌ها را مستقیم از مرکز موردنظرتان بپرسید.
              </p>
            </details>
            <details>
              <summary>از کجا بدانم یک مرکز برای فرزندم مناسب است؟</summary>
              <p>
                پیش از رفتن، گروه سنی، هزینه، ساعت فعالیت و شرایط حضور همراه را
                با خود مرکز بررسی کنید. نشانی و شعبهٔ موردنظر را هم تطبیق دهید.
              </p>
            </details>
            <details>
              <summary>شرایط رزرو یا لغو برنامه را از چه کسی بپرسم؟</summary>
              <p>
                شرایط اعلام‌شدهٔ همان برنامه را بخوانید و دربارهٔ ظرفیت، تغییر
                زمان یا انصراف از برگزارکننده بپرسید. شرایط یک برنامه را به
                برنامه‌های دیگر تعمیم ندهید.
              </p>
            </details>
            <details>
              <summary>محدودیت زمان، استفاده از کل گوشی را کنترل می‌کند؟</summary>
              <p>
                این سقف فقط برای استفاده از بارانک در همان مرورگر است؛ برنامه‌های
                دیگر و کل گوشی را محدود نمی‌کند و میان دستگاه‌های مختلف مشترک نیست.
              </p>
            </details>
            <details>
              <summary>مدیر خانهٔ بازی هستم؛ از کجا شروع کنم؟</summary>
              <p>
                برای آشنایی با مدیریت پذیرش، صورتحساب و معرفی مجموعه در بارانک،{" "}
                <Link className="b-text-link" href="/taranak">ترانک</Link>{" "}
                را ببینید.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section
        className="b-section b-close"
        aria-labelledby="baranak-close-title"
      >
        <div className="shell">
          <div className="b-copy">
            <h2 id="baranak-close-title">از شهر یا نام یک مرکز شروع کنید</h2>
            <p>بارانک را باز کنید و اطلاعات گزینه‌های منتشرشده را ببینید.</p>
          </div>
          <a className="b-button b-primary" href={appUrl}>
            باز کردن بارانک
          </a>
        </div>
      </section>
    </main>
  );
}
