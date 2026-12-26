import Link from "next/link";
import type { ReactNode } from "react";
import "./roxin.css";
import "./pricing/pricing.css";

const navigation = [
  ["/about", "دربارهٔ ما"],
  ["/contact", "تماس با ما"],
] as const;

export default function CompanyLayout({ children }: { children: ReactNode }) {
  return (
    <div className="roxin-site">
      <a className="skip-link" href="#main">
        رفتن به محتوای اصلی
      </a>
      <header className="r-header">
        <div className="r-shell r-nav">
          <Link
            href="/"
            className="r-brand"
            aria-label="Roxin Labs، صفحهٔ اصلی"
          >
            <img src="/media/roxin-mark.png" alt="" width="35" height="35" />
            <span lang="en" dir="ltr">
              Roxin Labs
            </span>
          </Link>
          <nav aria-label="منوی روکسین لبز" className="r-nav-links">
            {navigation.map(([href, label]) => (
              <Link href={href} key={href}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      {children}
      <footer className="r-footer">
        <div className="r-shell r-footer-grid">
          <nav className="r-footer-group" aria-labelledby="footer-quick-links">
            <h2 id="footer-quick-links">دسترسی سریع</h2>
            <Link href="/about">دربارهٔ ما</Link>
            <Link href="/contact">تماس با ما</Link>
          </nav>
          <nav className="r-footer-group" aria-labelledby="footer-site-guide">
            <h2 id="footer-site-guide">راهنمای سایت</h2>
            <Link href="/baranak">بارانک، برای والدین</Link>
            <Link href="/taranak">ترانک، برای کسب و کار</Link>
          </nav>
          <section className="r-footer-group" aria-labelledby="footer-contact">
            <h2 id="footer-contact">ارتباط با ما</h2>
            <span dir="ltr">+989119077338</span>
            <a href="mailto:hi@baranak.app" dir="ltr">hi@baranak.app</a>
          </section>
        </div>
        <div className="r-shell r-footer-bottom">
          <Link href="/" className="r-brand">
            <img src="/media/roxin-mark.png" alt="" width="35" height="35" />
            <span lang="en" dir="ltr">
              Roxin Labs
            </span>
          </Link>
          <p>تمامی حقوق محفوظ می‌باشد.</p>
        </div>
      </footer>
    </div>
  );
}
