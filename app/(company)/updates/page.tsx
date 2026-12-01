import Link from "next/link";
import { pageMetadata } from "../../seo";
import { CompanySection } from "../company-section";

export const metadata = pageMetadata(
  "/updates",
  "تازه‌های روکسین لبز | خبرهای بارانک و ترانک",
  "صفحهٔ اطلاعیه‌ها و تازه‌های روکسین لبز دربارهٔ بارانک و ترانک.",
);

export default function UpdatesPage() {
  return (
    <CompanySection
      title="تازه‌های روکسین لبز"
      description="اطلاعیه‌های بارانک و ترانک را در این صفحه بخوانید."
    >
      <section className="r-info-card" aria-labelledby="updates-status">
        <h2 id="updates-status">هنوز اطلاعیه‌ای منتشر نشده</h2>
        <p>
          برای دیدن قابلیت‌ها و نمونه‌های هر محصول، صفحهٔ معرفی آن را باز کنید.
        </p>
        <div className="r-actions">
          <Link className="r-button r-primary" href="/baranak">
            معرفی بارانک
          </Link>
          <Link className="r-button r-secondary" href="/taranak">
            معرفی ترانک
          </Link>
        </div>
      </section>
    </CompanySection>
  );
}
