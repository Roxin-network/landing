import Link from "next/link";
import type { ReactNode } from "react";
import "./roxin.css";

const navigation = [
  ["/products", "محصولات"],
  ["/about", "دربارهٔ ما"],
  ["/updates", "تازه‌ها"],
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
          <Link className="r-button r-primary r-nav-action" href="/products">
            دیدن محصولات
          </Link>
        </div>
      </header>
      {children}
      <footer className="r-footer">
        <div className="r-shell r-footer-grid">
          <div>
            <Link href="/" className="r-brand">
              <img src="/media/roxin-mark.png" alt="" width="35" height="35" />
              <span lang="en" dir="ltr">
                Roxin Labs
              </span>
            </Link>
            <p>سازندهٔ بارانک و ترانک</p>
          </div>
          <nav aria-label="پیوندهای پایین صفحه">
            <Link href="/baranak">بارانک</Link>
            <Link href="/taranak">ترانک</Link>
            <Link href="/contact">تماس با ما</Link>
            <Link href="/social">شبکه‌ها و کانال‌ها</Link>
            <Link href="/privacy">حریم خصوصی</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
