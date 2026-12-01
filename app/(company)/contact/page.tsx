import Link from "next/link";
import { pageMetadata } from "../../seo";
import { CompanySection } from "../company-section";

export const metadata = pageMetadata(
  "/contact",
  "تماس با روکسین لبز | راه‌های ارتباط دربارهٔ بارانک و ترانک",
  "راه ارتباط با بارانک، مشاهدهٔ مسیر درخواست دموی ترانک و کانال‌های روکسین لبز را پیدا کنید.",
);

export default function ContactPage() {
  return (
    <CompanySection
      title="تماس با ما"
      description="برای سؤال دربارهٔ بارانک، یا آشنایی با ترانک برای خانهٔ بازی، مسیر مربوط را انتخاب کنید."
    >
      <div className="r-info-grid">
        <article className="r-info-card">
          <h2>سؤال یا بازخورد دربارهٔ بارانک</h2>
          <p>
            برای پرسش‌های مربوط به برنامهٔ بارانک می‌توانید به نشانی پشتیبانی
            بارانک ایمیل بزنید.
          </p>
          <a className="r-text-link" href="mailto:hi@baranak.app" dir="ltr">
            hi@baranak.app
          </a>
        </article>
        <article className="r-info-card">
          <h2>آشنایی با ترانک برای خانهٔ بازی</h2>
          <p>
            در این پیش‌نمایش می‌توانید موضوع دمو و مراحل فرم را ببینید. فرم
            نمونه اطلاعاتی ارسال نمی‌کند.
          </p>
          <Link className="r-text-link" href="/taranak#demo">
            دیدن مسیر درخواست دموی ترانک
          </Link>
        </article>
        <article className="r-info-card">
          <h2>تازه‌ها و کانال‌های مجموعه</h2>
          <p>
            برای اطلاعیه‌های محصول و پیوندهای تأییدشده، صفحهٔ کانال‌ها را
            ببینید.
          </p>
          <Link className="r-text-link" href="/social">
            شبکه‌ها و کانال‌های روکسین لبز
          </Link>
        </article>
      </div>
    </CompanySection>
  );
}
