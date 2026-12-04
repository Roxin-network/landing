import { pageMetadata } from "../../seo";

export const metadata = pageMetadata(
  "/privacy",
  "حریم خصوصی | روکسین لبز",
  "نحوهٔ حفاظت از حریم خصوصی و اطلاعات کاربران در روکسین لبز.",
);

export default function PrivacyPage() {
  return (
    <main className="r-shell r-inner-page" id="main">
      <header className="r-heading">
        <h1>حریم خصوصی</h1>
      </header>
      <div className="r-info-card">
        <p>
          ما به حریم خصوصی شما احترام می‌گذاریم، فقط حداقل اطلاعات موردنیاز را
          درخواست می‌کنیم و از آن‌ها با روش‌های استاندارد صنعت محافظت می‌کنیم.
          اطلاعات را فقط به میزانی که قوانین جمهوری اسلامی ایران الزام می‌کند
          نگهداری می‌کنیم و در صورت الزام قانونی، به‌ویژه در موارد سوءاستفاده از
          پلتفرم، اطلاعات لازم را در اختیار مراجع قانونی قرار می‌دهیم.
        </p>
      </div>
    </main>
  );
}
