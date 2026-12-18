import Link from "next/link";
import type { ReactNode } from "react";
import { siteOrigin } from "../seo";
import { taranakAppUrl, taranakFeatures } from "./features";

export function TaranakFeaturePage({
  feature,
  visual,
  children,
}: {
  feature: (typeof taranakFeatures)[keyof typeof taranakFeatures];
  visual: ReactNode;
  children: ReactNode;
}) {
  const breadcrumbs = siteOrigin && {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "روکسین لبز", item: siteOrigin },
      { "@type": "ListItem", position: 2, name: "ترانک", item: new URL("/taranak", siteOrigin).href },
      { "@type": "ListItem", position: 3, name: feature.name, item: new URL(feature.href, siteOrigin).href },
    ],
  };

  return (
    <div className="t-guide">
      <a className="skip-link" href="#guide-main">رفتن به محتوای اصلی</a>
      <header className="t-guide-header">
        <div className="shell t-guide-nav">
          <Link className="t-guide-brand" href="/taranak">
            <img src="/media/taranak-mark.png" width="40" height="36" alt="" />
            <span>ترانک</span>
          </Link>
          <nav className="t-guide-links" aria-label="راهنمای امکانات ترانک">
            {Object.values(taranakFeatures).map((item) => (
              <Link key={item.href} href={item.href} aria-current={item.href === feature.href ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>
          <a className="t-guide-button t-guide-primary" href={taranakAppUrl}>{feature.actionLabel}</a>
        </div>
      </header>
      <main id="guide-main" className="shell">
        {breadcrumbs && (
          <script type="application/ld+json" dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c"),
          }} />
        )}
        <nav className="t-guide-breadcrumbs" aria-label="مسیر صفحه">
          <Link href="/">روکسین لبز</Link>
          <span aria-hidden="true">/</span>
          <Link href="/taranak">ترانک</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{feature.label}</span>
        </nav>
        <header className="t-guide-hero">
          <div>
            <p className="t-guide-kicker">راهنمای امکانات ترانک</p>
            <h1>{feature.name}</h1>
            <p className="t-guide-description">{feature.description}</p>
            <div className="t-guide-actions">
              <a className="t-guide-button t-guide-primary" href={taranakAppUrl}>{feature.actionLabel}</a>
              <Link className="t-guide-button t-guide-secondary" href="/taranak#demo">درخواست مشاوره</Link>
            </div>
          </div>
          {visual}
        </header>
        <div className="t-guide-reading">{children}</div>
        <section className="t-guide-offer" aria-labelledby="guide-offer-title">
          <div>
            <h2 id="guide-offer-title">کدام بخش رایگان است؟</h2>
            <p>
              جذب مشتری و فروش آنلاین از طریق بارانک، برای همیشه رایگان است.
              این خدمات به پایان دورهٔ رایگان مدیریت وابسته نیستند.
            </p>
          </div>
          <div>
            <h3>مدیریت کسب‌وکار: ۱ ماه رایگان</h3>
            <p>
              پس از ۱ ماه، برای ادامهٔ مدیریت اشتراک لازم است.
              اشتراک برای یک سال کامل از ۴۰٬۰۰۰٬۰۰۰ ریال
              (۴٬۰۰۰٬۰۰۰ تومان) شروع می‌شود.
              جزئیات گزینه‌ها را در کاتالوگ اشتراک داخل ترانک بررسی کنید.
            </p>
            <Link className="taranak-guide-link" href="/taranak#pricing">هزینه و راهنمای شروع ترانک</Link>
          </div>
        </section>
        <aside className="t-guide-related" aria-labelledby="guide-related-title">
          <h2 id="guide-related-title">بخش‌های دیگر ترانک</h2>
          <ul>
            {Object.values(taranakFeatures).filter((item) => item.href !== feature.href).map((item) => (
              <li key={item.href}><Link className="taranak-guide-link" href={item.href}>{item.name}</Link></li>
            ))}
          </ul>
          <Link className="taranak-guide-link" href="/taranak">معرفی کامل ترانک</Link>
        </aside>
      </main>
      <footer className="t-guide-footer">
        <div className="shell">
          <span>ترانک، برای کار روزانهٔ خانهٔ بازی</span>
          <Link href="/" lang="en" dir="ltr">Roxin Labs</Link>
        </div>
      </footer>
    </div>
  );
}
