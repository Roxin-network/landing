import Link from "next/link";
import { pageMetadata } from "../seo";
import { baranakAppUrl, baranakServices } from "./services";

export const metadata = {
  ...pageMetadata(
    "/baranak",
    "بارانک | خدمات و سرگرمی برای کودکان، همراه خانواده‌ها",
    "بارانک همراه خانواده‌ها در همهٔ شهرهای ایران؛ پیدا کردن خانه بازی، کلاس و کارگاه کودک، بازی و یادگیری و ثبت رشد کودک. خدمات مراکز به اطلاعات منتشرشده بستگی دارد.",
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
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[name]} />
    </svg>
  );
}

const discoverySteps = [
  {
    icon: "pin",
    name: "خانهٔ بازی پیدا کنید",
    description:
      "با نام مرکز یا فیلتر شهر و نوع مکان، گزینه‌های مناسب خانواده‌تان را پیدا کنید.",
  },
  {
    icon: "calendar",
    name: "ببینید چه خبر است",
    description:
      "در صفحهٔ هر مرکز، کلاس‌ها، کارگاه‌ها و رویدادهای عمومی منتشرشده را ببینید.",
  },
  {
    icon: "ticket",
    name: "برای برنامهٔ دلخواه بلیت بگیرید",
    description:
      "اگر برنامه امکان فروش آنلاین داشته باشد، می‌توانید همان‌جا بلیت بخرید.",
  },
] as const;

export default function BaranakPage() {
  return (
    <main id="baranak-main">
      <section className="shell b-hero" aria-labelledby="baranak-title">
        <div className="b-hero-copy">
          <p className="b-eyebrow">بارانک برای خانواده‌ها</p>
          <h1 id="baranak-title">
            بارانک؛ خدمات و سرگرمی برای کودکان،
            <br />
            <span>همراه خانواده‌ها</span>
          </h1>
          <p>
            خانه‌های بازی و برنامه‌های کودک را پیدا کنید، از وضعیت مراجعهٔ
            فرزندتان باخبر بمانید و برای بازی و یادگیری در بارانک زمان مشخص
            بگذارید.
          </p>
          <p className="b-coverage">
            بارانک از همهٔ شهرهای ایران پشتیبانی می‌کند. خانه‌های بازی و
            برنامه‌های قابل مشاهده در هر شهر به اطلاعاتی بستگی دارد که مراکز
            منتشر کرده‌اند.
          </p>
          <div className="b-actions">
            <a className="b-button b-primary" href={appUrl}>
              ورود به بارانک
            </a>
            <a className="b-button b-secondary" href="#services-title">
              خدمات بارانک
            </a>
          </div>
        </div>
        <figure className="b-hero-visual">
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

      <section className="b-section b-growth" aria-labelledby="services-title">
        <div className="shell">
          <div className="b-section-intro">
            <h2 id="services-title">خدمات بارانک برای خانواده‌ها</h2>
            <p>از انتخاب تفریح بیرون از خانه تا بازی و پیگیری رشد کودک.</p>
          </div>
          <div className="b-play-grid">
            {Object.values(baranakServices).map((service) => (
              <article className="b-step" key={service.href}>
                <h3><Link className="b-text-link" href={service.href}>{service.name}</Link></h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="b-section b-discover"
        id="discover"
        aria-labelledby="discover-title"
      >
        <div className="shell">
          <div className="b-section-intro">
            <p className="b-eyebrow">برنامهٔ بعدی خانواده</p>
            <h2 id="discover-title">
              از پیدا کردن خانهٔ بازی تا انتخاب یک برنامه
            </h2>
            <p>
              وقتی نمی‌دانید فرزندتان را کجا ببرید، از شهر یا نوع تفریح شروع
              کنید.
            </p>
            <p>
              <Link className="b-text-link" href={baranakServices.playhouses.href}>راهنمای پیدا کردن خانه بازی کودک</Link>
              {" · "}
              <Link className="b-text-link" href={baranakServices.workshops.href}>کلاس، کارگاه و رویداد کودک</Link>
            </p>
          </div>
          <div className="b-steps">
            {discoverySteps.map((step) => (
              <article className="b-step" key={step.icon}>
                <span className="b-step-icon">
                  <Icon name={step.icon} />
                </span>
                <h3>{step.name}</h3>
                <p>{step.description}</p>
              </article>
            ))}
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
            <p className="b-eyebrow">مراجعه‌های فرزندتان</p>
            <h2 id="visits-title">
              از پذیرش فعال تا سابقهٔ مراجعه، خبر داشته باشید
            </h2>
            <p>
              در خانه‌های بازی متصل به ترانک، بخش والدین بارانک وضعیت پذیرش،
              شعبه و زمان شروع را نشان می‌دهد. هر وقت دربارهٔ مراجعه‌ای سؤال
              داشتید، می‌توانید سابقه‌اش را دوباره ببینید.
            </p>
          </div>
          <div className="b-panel">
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
        className="b-section b-play"
        id="play"
        aria-labelledby="play-title"
      >
        <div className="shell">
          <div className="b-section-intro">
            <p className="b-eyebrow">استفادهٔ هدفمند از گوشی</p>
            <h2 id="play-title">
              بازی و یادگیری، با زمانی که شما تعیین می‌کنید
            </h2>
          </div>
          <div className="b-play-grid">
            <article className="b-activity">
              <span className="b-step-icon">
                <Icon name="play" />
              </span>
              <h3>برای بازی ایده داشته باشید</h3>
              <p>
                از نقاشی و معما تا تمرین عددها، کودک می‌تواند فعالیتی را که
                دوست دارد انتخاب کند.
              </p>
              <p><Link className="b-text-link" href={baranakServices.games.href}>آشنایی با بازی و یادگیری در بارانک</Link></p>
              <div className="b-activity-tags">
                <span>نقاشی</span>
                <span>معما</span>
                <span>شمارش</span>
              </div>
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
              <div className="b-time-marker">
                <strong>۳۰ دقیقه</strong>
                <span className="b-sample">نمونهٔ سقف روزانه</span>
              </div>
            </article>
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
            <p className="b-eyebrow">پروندهٔ سلامت کودک</p>
            <h2 id="growth-title">رشد فرزندتان را در طول زمان دنبال کنید</h2>
            <p>
              اندازه‌گیری‌های رشد و معاینه‌ها را با تاریخ ثبت کنید و هر وقت
              لازم شد، به سابقهٔ آن‌ها در بخش والدین برگردید.
            </p>
            <p><Link className="b-text-link" href={baranakServices.growth.href}>راهنمای ثبت رشد و معاینه‌های کودک</Link></p>
          </div>
          <div className="b-panel">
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

      <section
        className="b-section b-close"
        aria-labelledby="baranak-close-title"
      >
        <div className="shell">
          <img src="/media/baranak-mark.png" alt="" width="64" height="64" />
          <h2 id="baranak-close-title">
            همراه خانواده‌ها، برای خدمات و سرگرمی کودک
          </h2>
          <a className="b-button b-primary" href={appUrl}>
            ورود به بارانک
          </a>
        </div>
      </section>
    </main>
  );
}
