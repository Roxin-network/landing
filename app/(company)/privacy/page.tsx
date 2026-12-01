import Link from "next/link";
import { pageMetadata } from "../../seo";
import { CompanySection } from "../company-section";

export const metadata = pageMetadata(
  "/privacy",
  "حریم خصوصی پیش‌نمایش وب‌سایت | روکسین لبز",
  "اطلاعات حریم خصوصی پیش‌نمایش روکسین لبز، شامل مرور صفحه‌ها، فرم نمونهٔ ترانک و پیوند به برنامه‌ها.",
);

export default function PrivacyPage() {
  return (
    <CompanySection
      title="حریم خصوصی پیش‌نمایش وب‌سایت"
      description="این صفحه نحوهٔ کار پیش‌نمایش وب‌سایت معرفی روکسین لبز را توضیح می‌دهد."
    >
      <div className="r-info-grid">
        <article className="r-info-card">
          <h2>مرور صفحه‌ها</h2>
          <p>
            برای دیدن صفحه‌های معرفی برند و محصول در این پیش‌نمایش، حساب کاربری
            لازم نیست.
          </p>
        </article>
        <article className="r-info-card">
          <h2>فرم نمونهٔ ترانک</h2>
          <p>
            فرم نمونه برای امتحان مراحل درخواست دمو است. اطلاعات واردشده در فرم
            به سرور یا تیم فروش ارسال نمی‌شوند و در برنامه ذخیره نمی‌شوند.
          </p>
        </article>
        <article className="r-info-card">
          <h2>ورود به برنامه‌ها</h2>
          <p>
            با ورود به یک برنامه یا وب‌سایت دیگر، شیوهٔ کار با داده‌ها تابع
            توضیحات همان سرویس است.
          </p>
        </article>
      </div>
      <div className="r-actions">
        <Link className="r-button r-secondary" href="/contact">
          راه‌های ارتباط
        </Link>
      </div>
    </CompanySection>
  );
}
