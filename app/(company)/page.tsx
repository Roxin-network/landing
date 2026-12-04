import Link from "next/link";
import { pageMetadata, siteIndexable, siteOrigin } from "../seo";

export const metadata = pageMetadata(
  "/",
  "روکسین لبز | سازندهٔ بارانک و ترانک",
  "با روکسین لبز آشنا شوید. بارانک برای یافتن خانهٔ بازی، برنامه‌های کودک و بازی هدفمند، و ترانک نرم‌افزار مدیریت پذیرش، فروش و گزارش خانه‌های بازی است.",
);

export default function RoxinHomePage() {
  const organization = siteIndexable &&
    siteOrigin && {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Roxin Labs",
      alternateName: "روکسین لبز",
      url: siteOrigin,
      logo: new URL("/media/roxin-mark.png", siteOrigin).href,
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

      <section className="r-section r-final" aria-labelledby="roxin-contact">
        <div className="r-shell">
          <h2 id="roxin-contact">تماس با ما</h2>
          <p>مازندران، رویان، روبه‌روی سیاهرود، طبقه فوقانی کافه اکسپلور</p>
          <p><span dir="ltr">+989119077338</span> · <a className="r-text-link" href="mailto:hi@baranak.app" dir="ltr">hi@baranak.app</a></p>
          <div className="r-actions">
            <a className="r-button r-secondary" href="https://www.google.com/maps/dir/?api=1&destination=36.569094%2C51.938897">مشاهده روی نقشه</a>
          </div>
        </div>
      </section>
    </main>
  );
}
