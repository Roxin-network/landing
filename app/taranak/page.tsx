import type { CSSProperties } from "react";
import Link from "next/link";
import DemoForm from "../demo-form";
import { pageMetadata } from "../seo";
import { taranakFeatures } from "./features";

export const metadata = pageMetadata(
  "/taranak",
  "ترانک | مدیریت و حسابداری خانه بازی، جذب مشتری و فروش اینترنتی",
  "پذیرش کودک، زمان بازی و صورت‌حساب خانواده با ترانک؛ مدیریت کسب‌وکار ۱ ماه رایگان است. عضویت و انتشار در بارانک رایگان است.",
);

const dashboardSales = "۵٬۷۲۰٬۰۰۰";

const iconPaths = {
  people:
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4m-6-8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm9 4a4 4 0 0 0-3-4",
  clock: "M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  receipt: "M6 3h12v18l-3-2-3 2-3-2-3 2Zm3 5h6m-6 4h6m-6 4h3",
  cart: "M3 4h2l2.4 10.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20 7H6m4 13h.01M17 20h.01",
  chart: "M4 3v17h17M9 15v-4m5 4V6m5 9v-7",
  inventory: "m3 7 9-4 9 4-9 4Zm0 0v10l9 4 9-4V7m-9 4v10",
  calendar:
    "M6 3v4m12-4v4M3 10h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z",
  check: "m5 12 4 4L19 6",
  search: "m21 21-4.4-4.4m2.4-5.6a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
} as const;

function Icon({ name }: { name: keyof typeof iconPaths }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

function Bill() {
  return (
    <div className="product-bill">
      <strong>صورت‌حساب خانواده</strong>
      <div className="bill-row">
        <span>هزینهٔ بازی</span>
        <b>۲۴۰٬۰۰۰</b>
      </div>
      <div className="bill-row">
        <span>خرید فروشگاه</span>
        <b>۸۰٬۰۰۰</b>
      </div>
      <div className="bill-row product-total">
        <span>مبلغ قابل پرداخت</span>
        <b>
          ۳۲۰٬۰۰۰ <small>تومان</small>
        </b>
      </div>
    </div>
  );
}

const workflow = [
  {
    icon: "people",
    title: "پذیرش کودک",
    description: "خانواده را پیدا کنید و مراجعهٔ هر کودک را ثبت کنید.",
  },
  {
    icon: "clock",
    title: "پیگیری زمان بازی",
    description: "ورود، زمان بازی و وضعیت هر کودک را جداگانه ببینید.",
  },
  {
    icon: "receipt",
    title: "تحویل و تسویه",
    description:
      "خروج کودک را ثبت کنید و جزئیات صورت‌حساب را با خانواده مرور کنید.",
  },
] as const;

const reports = [
  {
    icon: "chart",
    title: "عملیات و فروش",
    description: "تعداد مراجعه، فروش هر بخش، دریافتی‌ها و فروش یا برگشت کالا.",
  },
  {
    icon: "people",
    title: "مشتریان و بسته‌ها",
    description: "سابقهٔ خانواده، بدهی‌ها و بستانکاری‌ها و مصرف تخفیف.",
  },
  {
    icon: "inventory",
    title: "انبار و حسابداری",
    description:
      "اصلاحیهٔ موجودی، دفتر روزنامه، گردش حساب، تراز آزمایشی و سود و زیان.",
  },
  {
    icon: "calendar",
    title: "شیفت و پرسنل",
    description: "وجه تحویلی صندوق، اختلاف شیفت و گزارش‌های روزانهٔ کارکنان.",
  },
] as const;

const questions = [
  [
    "چه بخش‌هایی رایگان است و برای چه مدت؟",
    "مدیریت کسب‌وکار در ترانک ۱ ماه رایگان است. عضویت و انتشار در بارانک رایگان است و به اشتراک مدیریت وابسته نیست. بارانک از هر فروش ۱۰٪ کارمزد کسر می‌کند.",
  ],
  [
    "بعد از ۱ ماه، هزینهٔ مدیریت چقدر است؟",
    "برای ادامهٔ استفاده از امکانات مدیریت پس از ۱ ماه، اشتراک لازم است. هزینه به ماژول‌ها، مدت اشتراک و سطح پشتیبانی بستگی دارد. جمع هزینه را در صفحهٔ قیمت ترانک ببینید.",
  ],
  [
    "برای امتحان کردن ترانک از کجا شروع کنم؟",
    "دکمهٔ شروع، صفحهٔ ورود ترانک را باز می‌کند. اگر حساب ندارید، ثبت‌نام کنید؛ سپس اطلاعات مجموعه را ثبت کنید و مراحل انتخاب اشتراک و تنظیمات اولیه را دنبال کنید. برای آشنایی با کار روزانه، از ثبت مراجعهٔ کودک، زمان بازی و صورت‌حساب خانواده شروع کنید.",
  ],
  [
    "ترانک روی چه دستگاهی کار می‌کند و آیا اینترنت لازم دارد؟",
    "ترانک تحت وب است و با مرورگر و اتصال اینترنت، از طریق کامپیوتر و یا تلفن همراه هوشمند، در دسترس شماست.",
  ],
  [
    "شرایط آموزش و پشتیبانی چیست؟",
    "نرم‌افزار حتی‌الامکان ساده‌سازی شده است. اگر نیاز به پشتیبانی دارید، تیم اختصاصی پشتیبانی در خدمت شماست.",
  ],
  [
    "آیا می‌توانم اطلاعات نرم‌افزار قبلی را منتقل کنم؟",
    "کارشناسان نصب، به شما کمک می‌کنند تا در فرایند مهاجرت موفق باشید",
  ],
  [
    "اگر فروشگاه نداشته باشم، ترانک برایم کاربرد دارد؟",
    "بله. می‌توانید از میز پذیرش، زمان‌گیری، گزارش‌ها و مدیریت تیم برای کار روزانه استفاده کنید.",
  ],
];

const chart = [
  { time: "۱۰", value: "22%", reference: "16%" },
  { time: "۱۲", value: "38%", reference: "33%" },
  { time: "۱۴", value: "51%", reference: "44%" },
  { time: "۱۶", value: "70%", reference: "55%" },
  { time: "۱۸", value: "91%", reference: "73%" },
];

export default function Home() {
  return (
    <div className="taranak-page">
      <a className="skip-link" href="#main">
        رفتن به محتوای اصلی
      </a>
      <header className="site-header">
        <div className="shell site-nav">
          <a className="brand" href="#main" aria-label="ترانک، ابتدای صفحه">
            <img
              className="brand-mark"
              src="/media/taranak-mark.png"
              alt=""
              width="42"
              height="36"
            />
            <span>ترانک</span>
          </a>
          <nav className="nav-links" aria-label="بخش‌های صفحه">
            <a href="#workflow">پذیرش</a>
            <a href="#dashboard">مدیریت و حسابداری</a>
            <a href="#baranak">جذب مشتری</a>
            <a href="#pricing">قیمت</a>
            <a href="#faq">پرسش‌ها</a>
          </nav>
          <a className="button button-primary" href="https://taranak.app">
            شروع ۱ ماه رایگان
          </a>
        </div>
      </header>

      <nav className="mobile-shortcuts" aria-label="دسترسی سریع">
        <a href="#pricing">هزینه و دورهٔ رایگان</a>
        <a href="#faq">سوالات متداول</a>
      </nav>

      <main id="main">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">ترانک؛ نرم‌افزار مدیریت خانهٔ بازی</p>
            <h1 className="hero-title" id="hero-title">
              از پذیرش کودک تا صورت‌حساب خانواده
            </h1>
            <p>
              ورود و زمان بازی هر کودک را پیگیری کنید و هزینهٔ بازی و خرید
              فروشگاه را در یک صورت‌حساب ببینید. با گزارش فروش و شیفت هم از
              کار روزانهٔ خانهٔ بازی باخبر بمانید.
            </p>
            <div className="actions">
              <a className="button button-primary" href="https://taranak.app">
                شروع ۱ ماه رایگان
              </a>
              <a className="button button-secondary" href="#demo">
                درخواست مشاوره
              </a>
            </div>
            <p className="trial-note">
              مدیریت کسب‌وکار: ۱ ماه رایگان؛ ادامه با اشتراک
            </p>
            <p className="trial-note"><Link href="/pricing">انتخاب ماژول و مشاهدهٔ هزینه</Link></p>
            <p className="trial-note">
              عضویت در بارانک رایگان است؛ کارمزد هر فروش ۱۰٪
            </p>
            <a className="start-guide-link" href="#getting-started">
              بعد از کلیک چه مراحلی دارد؟
            </a>
          </div>

          <div className="hero-art landing-visual">
            <div className="product-window">
              <div className="product-toolbar">
                <strong className="product-toolbar-brand">
                  <Icon name="people" /> میز پذیرش
                </strong>
                <span className="sample-tag">دادهٔ نمونه</span>
              </div>
              <div className="product-grid">
                <div className="product-list">
                  <p className="bill-label">مراجعهٔ فعال</p>
                  <div className="product-row">
                    <span className="product-glyph" aria-hidden="true">
                      ر
                    </span>
                    <span className="product-row-name">
                      رها <small>ورود ۱۶:۱۵</small>
                    </span>
                  </div>
                  <div className="product-row">
                    <span className="product-glyph" aria-hidden="true">
                      آ
                    </span>
                    <span className="product-row-name">
                      آراد <small>ورود ۱۶:۳۰</small>
                    </span>
                  </div>
                  <span className="status">در حال بازی</span>
                </div>
                <Bill />
              </div>
            </div>
          </div>
        </section>

        <section className="section workflow" id="workflow">
          <div className="shell">
            <div className="section-heading">
              <p className="section-kicker">۰۱ / کار روزانه</p>
              <h2>پذیرش و تسویه چطور پیش می‌رود؟</h2>
              <p>
                وضعیت هر کودک را جداگانه پیگیری کنید و خرید فروشگاه را به
                صورت‌حساب خانواده اضافه کنید. برای کسی که فقط از فروشگاه خرید
                می‌کند هم می‌توانید فروش مستقل ثبت کنید.
              </p>
              <Link className="taranak-guide-link" href={taranakFeatures.admission.href}>
                راهنمای پذیرش کودک و صورتحساب خانواده
              </Link>
            </div>
            <div className="workflow-grid">
              {workflow.map((step) => (
                <article className="step" key={step.title}>
                  <div className="step-icon">
                    <Icon name={step.icon} />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-dashboard" id="dashboard">
          <div className="shell split">
            <div className="split-copy">
              <p className="section-kicker">۰۲ / دید مدیر</p>
              <h2>امروز در شعبه چه گذشته؟</h2>
              <p>
                مراجعه و فروش را برای شعبه و ساعت انتخابی ببینید، با دورهٔ مشابه
                مقایسه کنید و برای بررسی تغییر، گزارش مربوط را باز کنید.
              </p>
              <a className="button button-secondary" href="#reports">
                دیدن گزارش‌ها
              </a>
            </div>
            <div className="visual-card chart landing-visual">
              <div className="product-toolbar">
                <strong className="product-toolbar-brand">
                  <Icon name="chart" /> عملکرد شعبه تا ساعت ۱۸
                </strong>
                <span className="sample-tag">دادهٔ نمونه</span>
              </div>
              <div className="metric-grid">
                <div className="metric">
                  <span>مراجعه</span>
                  <strong>۳۸</strong>
                </div>
                <div className="metric">
                  <span>فروش</span>
                  <strong>
                    {dashboardSales} <small>تومان</small>
                  </strong>
                </div>
              </div>
              <div
                className="chart-bars"
                role="img"
                aria-label="نمودار نمونهٔ مقایسهٔ فروش امروز با زمان مشابه ماه قبل، از ساعت ده تا هجده"
              >
                {chart.map(({ time, value, reference }) => (
                  <div
                    className="chart-column"
                    key={time}
                    style={
                      {
                        "--bar-height": value,
                        "--reference-height": reference,
                      } as CSSProperties
                    }
                  >
                    <div className="chart-track">
                      <i />
                      <b />
                    </div>
                    <span>{time}</span>
                  </div>
                ))}
              </div>
              <div className="chart-legend">
                <span>امروز</span>
                <span>زمان مشابه ماه قبل</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section reports" id="reports">
          <div className="shell">
            <div className="section-heading">
              <p className="section-kicker">از خلاصه تا سند</p>
              <h2>از عدد کلی تا جزئیات هر ثبت</h2>
              <p>
                گزارش مرتبط را باز کنید تا بدانید چه چیزی تغییر کرده و در
                محدودهٔ دسترسی‌تان، سند مربوط را ببینید.
              </p>
              <Link className="taranak-guide-link" href={taranakFeatures.accounting.href}>
                راهنمای حسابداری و گزارش‌های خانهٔ بازی
              </Link>
            </div>
            <figure
              className="report-trail landing-visual"
              aria-labelledby="report-trail-caption"
            >
              <figcaption id="report-trail-caption">
                <strong>یک فروش را تا صورت‌حساب دنبال کنید</strong>
                <span>تصاویر ترانک با دادهٔ نمونه</span>
              </figcaption>
              <ol className="report-trail-steps">
                <li>
                  <h3>
                    <Icon name="cart" /> گزارش پرداختی
                  </h3>
                  <img
                    src="/media/taranak-report-row.webp"
                    alt="برش گزارش پرداختی ترانک. ردیف نمونه ۸۰ هزار تومان خرید فروشگاه و ۳۲۰ هزار تومان مبلغ نهایی دارد."
                    width="390"
                    height="270"
                    loading="lazy"
                  />
                  <p>
                    در ردیف صورت‌حساب <bdi>۱۰۴۲</bdi>، خرید فروشگاه{" "}
                    <bdi>۸۰٬۰۰۰</bdi> تومان ثبت شده است.
                  </p>
                </li>
                <li>
                  <h3>
                    <Icon name="receipt" /> سند فروش
                  </h3>
                  <img
                    src="/media/taranak-invoice-detail.webp"
                    alt="جزئیات صورت‌حساب ۱۰۴۲ در ترانک. هزینهٔ بازی ۲۴۰ هزار تومان، خرید فروشگاه ۸۰ هزار تومان و جمع ۳۲۰ هزار تومان."
                    width="800"
                    height="464"
                    loading="lazy"
                  />
                  <p>
                    در همان صورت‌حساب، <bdi>۲۴۰٬۰۰۰</bdi> تومان بازی و{" "}
                    <bdi>۸۰٬۰۰۰</bdi> تومان خرید، جمعاً <bdi>۳۲۰٬۰۰۰</bdi> تومان
                    است.
                  </p>
                </li>
              </ol>
            </figure>
            <div className="faq-list report-disclosure">
              <details>
                <summary>چه گزارش‌های دیگری در دسترس است؟</summary>
                <div className="report-grid">
                  {reports.map((report) => (
                    <article className="report-card" key={report.title}>
                      <div className="step-icon">
                        <Icon name={report.icon} />
                      </div>
                      <h3>{report.title}</h3>
                      <p>{report.description}</p>
                    </article>
                  ))}
                </div>
              </details>
            </div>
          </div>
        </section>

        <section className="section section-team" id="team">
          <div className="shell split">
            <div className="split-copy">
              <p className="section-kicker">۰۳ / تیم و صندوق</p>
              <h2>مسئولیت کار و صندوق در هر شیفت روشن است</h2>
              <p>
                دسترسی‌ها را با نقش هر نفر هماهنگ کنید، شیفت و کارها را مشخص
                کنید و گزارش روزانهٔ کارکنان را با شاخص‌های شعبه مرور کنید.
              </p>
            </div>
            <div className="visual-card landing-visual">
              <div className="product-toolbar">
                <strong className="product-toolbar-brand">
                  <Icon name="calendar" /> بستن شیفت
                </strong>
                <span className="sample-tag">نمای نمونه</span>
              </div>
              <div className="listing">
                <div className="listing-row">
                  <span>مبلغ ثبت‌شده</span>
                  <strong>۱٬۲۵۰٬۰۰۰ تومان</strong>
                </div>
                <div className="listing-row">
                  <span>وجه تحویلی</span>
                  <strong>۱٬۲۵۰٬۰۰۰ تومان</strong>
                </div>
                <div className="listing-row">
                  <span>اختلاف صندوق</span>
                  <span className="status">بدون اختلاف</span>
                </div>
              </div>
              <div className="team-note">
                <Icon name="check" />
                <div>
                  <strong>گزارش روزانهٔ پذیرش</strong>
                  <p>شاخص شیفت: ثبت وسایل امانتی</p>
                </div>
                <span className="sample-tag">آمادهٔ بررسی</span>
              </div>
            </div>
          </div>
        </section>

        <section
          className="section section-baranak"
          id="baranak"
          aria-labelledby="baranak-title"
        >
          <div className="shell split">
            <div className="split-copy">
              <p className="section-kicker">۰۴ / آشنایی خانواده‌ها با شما</p>
              <h2 id="baranak-title">
                وقتی خانواده‌ها دنبال خانهٔ بازی‌اند، مرکز شما را پیدا کنند
              </h2>
              <p>
                پس از تأیید و انتشار صفحهٔ مرکز، خانواده‌ها می‌توانند آن را با
                جست‌وجوی نام مرکز یا فیلتر شهر و نوع مرکز پیدا کنند و کلاس‌ها و
                رویدادهای عمومی منتشرشده را همان‌جا ببینند.
              </p>
              <p>
                شما برنامه‌ها را در ترانک مدیریت می‌کنید. برای برنامه‌های واجد
                شرایطی که فروش آنلاین دارند، خانواده می‌تواند در بارانک بلیت
                بخرد.
              </p>
              <p>
                عضویت و انتشار در بارانک، حتی پس از پایان دورهٔ رایگان مدیریت، هزینه ندارد.
                بارانک از هر فروش ۱۰٪ کارمزد کسر می‌کند.
              </p>
              <p>
                <Link className="taranak-guide-link" href={taranakFeatures.onlineSales.href}>
                  راهنمای معرفی مرکز و فروش آنلاین بلیت
                </Link>
              </p>
              <p>
                <Link className="taranak-guide-link" href="/baranak">
                  آشنایی با بارانک برای خانواده‌ها
                </Link>
              </p>
            </div>
            <figure className="baranak-preview landing-visual">
              <div className="visual-card program-card">
                <div className="product-toolbar">
                  <strong className="product-toolbar-brand">
                    <Icon name="search" /> پیدا کردن مرکز
                  </strong>
                </div>
                <div className="program-details">
                  <p>جست‌وجوی خانهٔ بازی در تهران</p>
                  <strong>خانهٔ بازی رنگین‌کمان</strong>
                  <p>خانهٔ بازی سرپوشیده</p>
                  <span className="sample-tag">صفحهٔ مرکز</span>
                </div>
              </div>
              <div className="visual-card program-card">
                <div className="product-toolbar">
                  <strong className="product-toolbar-brand">
                    <img
                      src="/media/baranak-mark.png"
                      alt=""
                      width="24"
                      height="24"
                    />{" "}
                    دیدن برنامه‌ها
                  </strong>
                </div>
                <div className="program-details">
                  <p>خانهٔ بازی رنگین‌کمان</p>
                  <strong>رویداد رنگ و نقاشی</strong>
                  <p>پنجشنبه، ساعت ۱۷</p>
                  <span className="status">بلیت آنلاین</span>
                </div>
              </div>
              <figcaption className="program-caption">
                مسیر نمونهٔ یک خانواده در بارانک
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          className="section pricing"
          id="pricing"
          aria-labelledby="pricing-title"
        >
          <div className="shell">
            <div className="section-heading">
              <p className="section-kicker">۰۵ / هزینه و شروع</p>
              <h2 id="pricing-title">هزینهٔ ترانک چقدر است؟</h2>
              <p>
                عضویت و انتشار در بارانک رایگان است؛ کارمزد هر فروش ۱۰٪ است.
                مدیریت کار روزانهٔ مجموعه را هم ۱ ماه رایگان امتحان کنید.
              </p>
            </div>
            <div className="pricing-grid">
              <article className="step">
                <h3>جذب مشتری و فروش آنلاین</h3>
                <p className="pricing-value">بدون هزینهٔ عضویت</p>
                <p>
                  صفحهٔ معرفی مکان پس از تأیید و انتشار، در بارانک در دسترس
                  خانواده‌ها قرار می‌گیرد. این خدمات به اشتراک مدیریت وابسته نیستند.
                </p>
              </article>
              <article className="step">
                <h3>مدیریت مجموعه</h3>
                <p className="pricing-value">۱ ماه رایگان</p>
                <p>
                  پذیرش، زمان بازی، صورت‌حساب و مدیریت کار روزانه را امتحان
                  کنید. پس از این دوره، ماژول‌ها و مدت اشتراک را متناسب با کار مجموعه انتخاب کنید.
                </p>
              </article>
            </div>
            <p className="setup-note">
              هزینهٔ مدیریت در ۱ ماه رایگان: صفر تومان. برای ادامهٔ مدیریت اشتراک لازم است.
              اگر برای انتخاب بسته سؤال دارید، <a href="#demo">از ما بپرسید</a>.
            </p>
            <Link className="taranak-guide-link" href="/pricing">
              مشاهدهٔ جزئیات قیمت و امکانات ترانک
            </Link>
            <div className="getting-started" id="getting-started">
              <h3>از ثبت‌نام تا اولین مراجعه</h3>
              <ol>
                <li>صفحهٔ ورود ترانک را باز کنید و اگر حساب ندارید، ثبت‌نام کنید.</li>
                <li>مجموعه را ثبت کنید و مراحل انتخاب اشتراک و تنظیمات اولیه را دنبال کنید.</li>
                <li>یک مراجعه ثبت کنید و مسیر زمان بازی تا صورت‌حساب را امتحان کنید.</li>
              </ol>
              <p>
                اگر در شروع به راهنمایی نیاز دارید، می‌توانید{" "}
                <a href="#demo">درخواست مشاوره</a> بدهید.
              </p>
            </div>
          </div>
        </section>

        <section className="section faq" id="faq">
          <div className="shell">
            <div className="section-heading">
              <h2>پرسش‌های پیش از انتخاب ترانک</h2>
            </div>
            <div className="faq-list">
              {questions.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section demo" id="demo">
          <div className="shell demo-layout">
            <div className="split-copy">
              <p className="section-kicker">راهنمایی برای شروع</p>
              <h2>برای مجموعهٔ خودتان سؤال دارید؟</h2>
              <p>
                دربارهٔ نیازهای مجموعه و شروع کار با ترانک با ما صحبت کنید.
                در فرم بگویید کدام بخش برای مجموعهٔ شما اولویت دارد.
              </p>
            </div>
            <DemoForm />
          </div>
        </section>

        <section className="section trial-start" aria-labelledby="trial-start-title">
          <div className="shell">
            <h2 id="trial-start-title">کار روزانهٔ خانهٔ بازی را با ترانک امتحان کنید</h2>
            <p>مدیریت کسب‌وکار ۱ ماه رایگان است؛ برای ادامهٔ کار، <Link href="/pricing">بستهٔ ترانک و هزینهٔ آن</Link> را بررسی کنید.</p>
            <p>عضویت در بارانک رایگان است و برای هر فروش ۱۰٪ کارمزد کسر می‌شود.</p>
            <div className="actions">
              <a className="button button-primary" href="https://taranak.app">
                شروع ۱ ماه رایگان
              </a>
              <a className="button button-secondary" href="#demo">برای شروع کمک می‌خواهم</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell">
          <span>ترانک، نرم‌افزار مدیریت خانهٔ بازی</span>
          <Link href="/" lang="en" dir="ltr">
            Roxin Labs
          </Link>
        </div>
      </footer>
    </div>
  );
}
