import Link from "next/link";
import { pageMetadata } from "../../seo";
import { CompanySection } from "../company-section";

export const metadata = pageMetadata(
  "/products",
  "محصولات روکسین لبز | بارانک و ترانک",
  "بارانک را برای پیدا کردن خانه‌های بازی و برنامه‌های کودک و ترانک را برای مدیریت پذیرش، فروشگاه و گزارش‌های خانهٔ بازی بررسی کنید.",
);

export default function ProductsPage() {
  return (
    <CompanySection
      title="محصولات روکسین لبز"
      description="بارانک به خانواده‌ها کمک می‌کند برای فرزندشان برنامه پیدا کنند. ترانک به مدیران خانهٔ بازی کمک می‌کند پذیرش و عملیات مرکز را اداره کنند."
    >
      <div className="r-info-grid">
        <article className="r-info-card">
          <p className="r-label">برای خانواده‌ها</p>
          <h2>بارانک</h2>
          <p>
            خانهٔ بازی، کلاس یا رویداد پیدا کنید و برای برنامه‌های واجد شرایط
            بلیت بگیرید. در مراکز متصل، وضعیت و سابقهٔ مراجعهٔ فرزندتان را
            ببینید. در خانه هم فعالیت‌های بازی و یادگیری با زمان مشخص در اختیار
            کودک بگذارید.
          </p>
          <Link className="r-button r-primary" href="/baranak">
            دیدن معرفی بارانک
          </Link>
        </article>
        <article className="r-info-card">
          <p className="r-label">برای مدیران خانهٔ بازی</p>
          <h2>ترانک</h2>
          <p>
            پذیرش، زمان بازی و تسویه را از یک میز دنبال کنید، خرید فروشگاه را به
            صورت‌حساب همان مراجعه اضافه کنید و وضعیت شعبه را در گزارش‌ها ببینید.
          </p>
          <Link className="r-button r-secondary" href="/taranak">
            دیدن معرفی ترانک
          </Link>
        </article>
      </div>
    </CompanySection>
  );
}
