import Link from "next/link";
import { pageMetadata, siteIndexable, siteOrigin } from "../seo";

export const metadata = pageMetadata(
  "/",
  "روکسین لبز | سازندهٔ بارانک و ترانک",
  "با روکسین لبز آشنا شوید. بارانک برای یافتن خانهٔ بازی، برنامه‌های کودک و بازی هدفمند، و ترانک نرم‌افزار مدیریت پذیرش، فروش و گزارش خانه‌های بازی است.",
);

const sampleProgram = {
  venue: "خانهٔ بازی رنگین‌کمان",
  name: "رویداد رنگ و نقاشی",
  time: "پنجشنبه، ساعت ۱۷",
};

export default function RoxinHomePage() {
  const organization = siteIndexable &&
    siteOrigin && {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Roxin Labs",
      alternateName: "روکسین لبز",
      url: siteOrigin,
      logo: new URL("/media/roxin-mark.png", siteOrigin).href,
      sameAs: ["https://github.com/Roxin-network"],
    };

  return (
    <main id="main">
      {organization && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <section className="r-shell r-hero" aria-labelledby="roxin-title">
        <div className="r-hero-copy">
          <p className="r-label">روکسین لبز</p>
          <h1 id="roxin-title">
            برای خانواده‌ها و خانه‌های بازی نرم‌افزار می‌سازیم
          </h1>
          <p>
            در روکسین لبز، بارانک به خانواده‌ها کمک می‌کند خانهٔ بازی و برنامهٔ
            مناسب کودک را پیدا کنند. ترانک به مدیران کمک می‌کند پذیرش، فروش و
            گزارش‌های مرکز را در یک محیط مدیریت کنند.
          </p>
          <div className="r-actions">
            <Link className="r-button r-primary" href="/baranak">
              بارانک برای خانواده‌ها
            </Link>
            <Link className="r-button r-secondary" href="/taranak">
              ترانک برای مدیران خانهٔ بازی
            </Link>
          </div>
        </div>
        <div
          className="r-network"
          role="img"
          aria-label="بارانک و ترانک، محصولات روکسین لبز"
        >
          <div className="r-network-core">
            <img src="/media/roxin-mark.png" alt="" width="100" height="100" />
            <strong lang="en" dir="ltr">
              Roxin Labs
            </strong>
          </div>
          <div className="r-network-nodes">
            <div className="r-network-node r-node-family">
              <img
                src="/media/baranak-mark.png"
                alt=""
                width="42"
                height="42"
              />
              <span>
                <strong>بارانک</strong>
                <small>برای خانواده‌ها</small>
              </span>
            </div>
            <div className="r-network-node r-node-venue">
              <img
                src="/media/taranak-mark.png"
                alt=""
                width="50"
                height="42"
              />
              <span>
                <strong>ترانک</strong>
                <small>برای مدیران مراکز</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="r-section r-trust" aria-labelledby="roxin-trust">
        <div className="r-shell">
          <div className="r-heading">
            <h2 id="roxin-trust">از انتشار در ترانک تا پیدا شدن در بارانک</h2>
            <p>
              وقتی صفحهٔ مرکز در بارانک تأیید و منتشر شده باشد، خانواده‌ها
              می‌توانند برنامه‌های عمومیِ منتشرشده را در همان صفحه پیدا کنند.
            </p>
          </div>
          <figure className="r-program-example">
            <figcaption>نمونهٔ مسیر یک برنامه در دو محصول</figcaption>
            <ol className="r-trust-grid" role="list">
              <li className="r-trust-item r-program-venue">
                <div className="r-program-step">
                  <img
                    src="/media/taranak-mark.png"
                    alt=""
                    width="36"
                    height="36"
                  />
                  <h3>مدیر در ترانک منتشر می‌کند</h3>
                </div>
                <div className="r-program-card">
                  <span>{sampleProgram.venue}</span>
                  <strong>{sampleProgram.name}</strong>
                  <span>{sampleProgram.time}</span>
                </div>
                <p>
                  مدیر رویداد و زمان آن را ثبت می‌کند و برنامه را عمومی منتشر
                  می‌کند.
                </p>
                <Link className="r-text-link" href="/taranak#baranak">
                  دیدن مسیر انتشار در ترانک
                </Link>
              </li>
              <li className="r-trust-item r-program-family">
                <div className="r-program-step">
                  <img
                    src="/media/baranak-mark.png"
                    alt=""
                    width="36"
                    height="36"
                  />
                  <h3>خانواده در بارانک پیدا می‌کند</h3>
                </div>
                <div className="r-program-card">
                  <span>{sampleProgram.venue}</span>
                  <strong>{sampleProgram.name}</strong>
                  <span>{sampleProgram.time}</span>
                </div>
                <p>
                  خانواده خانهٔ بازی را جست‌وجو می‌کند و همین رویداد را در
                  برنامه‌های صفحهٔ مرکز می‌بیند.
                </p>
                <Link className="r-text-link" href="/baranak#discover">
                  دیدن مسیر جست‌وجو در بارانک
                </Link>
              </li>
            </ol>
          </figure>
          <p className="r-program-note">
            اگر برنامه واجد شرایط فروش آنلاین باشد، خانواده می‌تواند بلیت را در
            بارانک بخرد.
          </p>
        </div>
      </section>

      <section className="r-section" aria-labelledby="roxin-products">
        <div className="r-shell">
          <div className="r-heading">
            <h2 id="roxin-products">محصولات روکسین لبز</h2>
            <p>از پیدا کردن یک برنامه برای کودک تا ادارهٔ خانهٔ بازی.</p>
          </div>
          <div className="r-products">
            <article className="r-product r-product-family">
              <div className="r-product-copy">
                <div className="r-product-brand">
                  <img
                    src="/media/baranak-mark.png"
                    alt=""
                    width="38"
                    height="38"
                  />
                  <h3>بارانک</h3>
                </div>
                <p>
                  خانه‌های بازی و برنامه‌های کودک را پیدا کنید، وضعیت پذیرش را
                  در مراکز متصل ببینید و برای بازی و یادگیری در بارانک زمان
                  مشخصی بگذارید.
                </p>
                <Link className="r-text-link" href="/baranak">
                  آشنایی با بارانک
                </Link>
              </div>
              <div className="r-product-media r-baranak-media">
                <img
                  src="/media/baranak-play-center.webp"
                  alt="دو کودک در یک فضای بازی سرپوشیده"
                  width="1350"
                  height="900"
                  loading="lazy"
                />
                <figure>
                  <a
                    href="/media/baranak-discovery.webp"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="بزرگ‌نمایی تصویر نتیجهٔ جست‌وجوی روکسالند در بارانک"
                  >
                    <img
                      src="/media/baranak-discovery.webp"
                      alt="جست‌وجوی روکسالند در بارانک و نمایش آن به‌عنوان خانهٔ بازی در رویان، مازندران"
                      width="816"
                      height="1040"
                      loading="lazy"
                    />
                  </a>
                  <figcaption>
                    نتیجهٔ واقعی جست‌وجوی روکسالند در بارانک
                  </figcaption>
                </figure>
              </div>
            </article>
            <article className="r-product r-product-venue">
              <div className="r-product-copy">
                <div className="r-product-brand">
                  <img
                    src="/media/taranak-mark.png"
                    alt=""
                    width="48"
                    height="38"
                  />
                  <h3>ترانک</h3>
                </div>
                <p>
                  پذیرش و تسویه را از یک میز انجام دهید، خرید فروشگاه را روی
                  همان صورت‌حساب ثبت کنید و وضعیت شعبه را در گزارش‌ها ببینید.
                </p>
                <Link className="r-text-link" href="/taranak">
                  آشنایی با ترانک
                </Link>
              </div>
              <div className="r-product-media">
                <figure>
                  <img
                    src="/media/taranak-report-row.webp"
                    alt="گزارش پرداخت ترانک با تفکیک هزینهٔ بازی و خرید فروشگاه"
                    width="390"
                    height="270"
                    loading="lazy"
                  />
                  <figcaption>نمای گزارش ترانک با دادهٔ نمونه</figcaption>
                </figure>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="r-section r-final" aria-labelledby="roxin-next">
        <div className="r-shell">
          <h2 id="roxin-next">سؤال یا پیشنهادی دربارهٔ محصولات دارید؟</h2>
          <div className="r-actions">
            <Link className="r-button r-primary" href="/contact">
              راه‌های ارتباط
            </Link>
            <Link className="r-button r-secondary" href="/updates">
              تازه‌های روکسین لبز
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
