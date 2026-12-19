import { pageMetadata } from "../../seo";
import DemoForm from "../../demo-form";

export const metadata = pageMetadata(
  "/contact",
  "تماس با روکسین لبز | راه‌های ارتباط دربارهٔ بارانک و ترانک",
  "راه‌های تماس با روکسین لبز، سازندهٔ بارانک و ترانک.",
);

const address = "مازندران، فریدونکنار، دهفري، آستانه سـرا، کوچه شهيد سـليماني، کوچه حافظ، پلاک 5";

export default function ContactPage() {
  return (
    <main className="r-shell r-inner-page" id="main">
      <header className="r-heading">
        <h1>تماس با ما</h1>
      </header>
      <div className="r-info-card">
          <p>تلفن: <span dir="ltr">+989119077338</span></p>
          <p>ایمیل: <a className="r-text-link" href="mailto:hi@baranak.app" dir="ltr">hi@baranak.app</a></p>
          <p>{address}</p>
      </div>
      <DemoForm variant="contact" />
    </main>
  );
}
