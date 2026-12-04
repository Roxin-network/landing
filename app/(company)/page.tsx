import Link from "next/link";
import "./home.css";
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
    <main id="main" className="r-home">
      {organization && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <section className="r-shell home-chooser" aria-labelledby="roxin-title">
        <header className="home-intro">
          <h1 id="roxin-title">دو محصول، یک ارتباط نزدیک‌تر</h1>
          <p>برای خانواده‌هایی که دنبال برنامهٔ کودک‌اند و مدیرانی که خانهٔ بازی را اداره می‌کنند.</p>
        </header>
        <div className="home-products">
          <article className="home-product home-baranak" aria-labelledby="home-baranak-title">
            <p className="home-audience">برای خانواده‌ها</p>
            <div className="home-product-name">
              <img src="/media/baranak-mark.png" alt="" width="48" height="48" />
              <h2 id="home-baranak-title">بارانک</h2>
            </div>
            <p className="home-description">
              سرگرمی و رشد، متناسب با بچه‌تون.
            </p>
            <div className="home-preview" aria-label="امکانات بارانک">
              <strong>برای خوش‌گذرونی بچه‌ها</strong>
              <div className="home-categories">
                <span><span aria-hidden="true">◒</span>خانهٔ بازی</span>
                <span><span aria-hidden="true">✳</span>کلاس و کارگاه</span>
                <span><span aria-hidden="true">▦</span>رویدادها</span>
              </div>
            </div>
            <Link className="r-button home-button" href="/baranak">ببینید بارانک چطور کمک می‌کنه <span aria-hidden="true">←</span></Link>
          </article>
          <article className="home-product home-taranak" aria-labelledby="home-taranak-title">
            <p className="home-audience">برای مدیران خانهٔ بازی</p>
            <div className="home-product-name">
              <img src="/media/taranak-mark.png" alt="" width="56" height="48" />
              <h2 id="home-taranak-title">ترانک</h2>
            </div>
            <p className="home-description">درگیر کارهای روزمره نشید؛ به رشد کسب‌وکارتون برسید.</p>
            <div className="home-preview" aria-label="امکانات ترانک">
              <strong>کارهای روزانهٔ مرکز</strong>
              <ul className="home-operations">
                <li><span>پذیرش و زمان بازی</span><span aria-hidden="true">↤</span></li>
                <li><span>فروش و صورت‌حساب</span><span aria-hidden="true">≡</span></li>
                <li><span>گزارش‌های مدیریت</span><span aria-hidden="true">▥</span></li>
              </ul>
            </div>
            <Link className="r-button home-button" href="/taranak">ببینید ترانک چطور کمک می‌کنه <span aria-hidden="true">←</span></Link>
          </article>
        </div>
      </section>
    </main>
  );
}
