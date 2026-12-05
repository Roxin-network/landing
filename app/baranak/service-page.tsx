import Link from "next/link";
import type { ReactNode } from "react";
import { siteOrigin } from "../seo";
import { baranakAppUrl, baranakServices } from "./services";

export function BaranakServicePage({
  service,
  children,
}: {
  service: (typeof baranakServices)[keyof typeof baranakServices];
  children: ReactNode;
}) {
  const breadcrumbs = siteOrigin && {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "روکسین لبز", item: siteOrigin },
      { "@type": "ListItem", position: 2, name: "بارانک", item: new URL("/baranak", siteOrigin).href },
      { "@type": "ListItem", position: 3, name: service.name, item: new URL(service.href, siteOrigin).href },
    ],
  };

  return (
    <main id="baranak-main" className="shell b-service">
      {breadcrumbs && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c"),
        }} />
      )}
      <nav className="b-breadcrumbs" aria-label="مسیر صفحه">
        <Link href="/">روکسین لبز</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/baranak">بارانک</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{service.name}</span>
      </nav>
      <header className="b-service-intro">
        <p className="b-eyebrow">خدمات بارانک برای خانواده‌ها</p>
        <h1>{service.name}</h1>
        <p>{service.description}</p>
        <div className="b-actions">
          <a className="b-button b-primary" href={baranakAppUrl}>ورود به بارانک</a>
        </div>
      </header>
      <div className="b-service-content">{children}</div>
      <aside className="b-service-related" aria-labelledby="related-services-title">
        <h2 id="related-services-title">دیگر خدمات بارانک</h2>
        <ul>
          {Object.values(baranakServices).filter((item) => item.href !== service.href).map((item) => (
            <li key={item.href}><Link className="b-text-link" href={item.href}>{item.name}</Link></li>
          ))}
        </ul>
        <Link className="b-text-link" href="/baranak">همهٔ خدمات بارانک برای خانواده‌ها</Link>
      </aside>
    </main>
  );
}
