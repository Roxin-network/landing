import Link from "next/link";
import { pageMetadata } from "../../seo";
import { CompanySection } from "../company-section";

export const metadata = pageMetadata(
  "/social",
  "شبکه‌ها و کانال‌های روکسین لبز",
  "پیوند گیت‌هاب روکسین و مسیر دنبال کردن تازه‌ها و اطلاعیه‌های محصولات روکسین لبز.",
);

export default function SocialPage() {
  return (
    <CompanySection
      title="شبکه‌ها و کانال‌های روکسین لبز"
      description="از این مسیرها می‌توانید روکسین را در گیت‌هاب پیدا کنید و تازه‌های بارانک و ترانک را دنبال کنید."
    >
      <div className="r-info-grid">
        <article className="r-info-card">
          <h2>
            <bdi>GitHub</bdi>
          </h2>
          <p>صفحهٔ سازمان روکسین در گیت‌هاب.</p>
          <a className="r-text-link" href="https://github.com/Roxin-network">
            روکسین در گیت‌هاب
          </a>
        </article>
        <article className="r-info-card">
          <h2>تازه‌های روکسین لبز</h2>
          <p>محل انتشار اطلاعیه‌های بارانک و ترانک در همین وب‌سایت.</p>
          <Link className="r-text-link" href="/updates">
            دیدن تازه‌ها
          </Link>
        </article>
      </div>
    </CompanySection>
  );
}
