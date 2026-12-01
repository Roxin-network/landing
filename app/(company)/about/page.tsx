import Link from "next/link";
import { pageMetadata } from "../../seo";
import { CompanySection } from "../company-section";

export const metadata = pageMetadata(
  "/about",
  "دربارهٔ روکسین لبز | Roxin Labs",
  "با روکسین لبز و هدف مشترک بارانک و ترانک آشنا شوید؛ ساده‌تر کردن پیدا کردن برنامه برای خانواده و مدیریت خانهٔ بازی برای تیم مرکز.",
);

export default function AboutPage() {
  return (
    <CompanySection
      title="دربارهٔ روکسین لبز"
      description="ما در روکسین لبز برای یک تجربهٔ مشترک از دو زاویه محصول می‌سازیم: خانواده‌ای که برای فرزندش دنبال برنامه است و تیمی که آن برنامه را در خانهٔ بازی برگزار می‌کند."
    >
      <section className="r-section" aria-labelledby="about-work">
        <div className="r-heading">
          <h2 id="about-work">چطور این دو تجربه به هم می‌رسند؟</h2>
          <p>
            خانواده‌ها در بارانک خانه‌های بازی و برنامه‌های منتشرشده را پیدا
            می‌کنند. تیم مرکز در ترانک پذیرش و برنامه‌ها را مدیریت می‌کند.
            برنامه‌های عمومی واجد شرایط می‌توانند در بارانک دیده شوند.
          </p>
        </div>
        <div className="r-info-grid">
          <article className="r-info-card">
            <h3>بارانک برای خانواده‌ها</h3>
            <p>
              پیدا کردن یک برنامه برای امروز، پیگیری مراجعه در مراکز متصل و بازی
              و یادگیری با زمان مشخص.
            </p>
            <Link className="r-text-link" href="/baranak">
              آشنایی با بارانک
            </Link>
          </article>
          <article className="r-info-card">
            <h3>ترانک برای خانه‌های بازی</h3>
            <p>
              از ورود کودک و ثبت خرید تا گزارش شعبه و معرفی برنامه به
              خانواده‌ها.
            </p>
            <Link className="r-text-link" href="/taranak">
              آشنایی با ترانک
            </Link>
          </article>
        </div>
      </section>
      <div className="r-actions">
        <Link className="r-button r-secondary" href="/contact">
          راه‌های ارتباط
        </Link>
      </div>
    </CompanySection>
  );
}
