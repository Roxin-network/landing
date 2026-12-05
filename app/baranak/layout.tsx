import Link from "next/link";
import type { ReactNode } from "react";
import { baranakAppUrl, baranakServices } from "./services";
import "./baranak.css";

export const metadata = { icons: { icon: "/media/baranak-mark.png" } };

export default function BaranakLayout({ children }: { children: ReactNode }) {
  return (
    <div className="baranak-page">
      <a className="skip-link" href="#baranak-main">رفتن به محتوای اصلی</a>
      <header className="b-header">
        <div className="shell b-nav">
          <Link className="b-brand" href="/baranak">
            <img src="/media/baranak-mark.png" alt="" width="44" height="44" />
            <span>بارانک</span>
          </Link>
          <nav className="b-links" aria-label="خدمات بارانک">
            <Link href={baranakServices.playhouses.href}>خانه بازی</Link>
            <Link href={baranakServices.workshops.href}>کلاس و کارگاه</Link>
            <Link href={baranakServices.games.href}>بازی و یادگیری</Link>
            <Link href={baranakServices.growth.href}>رشد کودک</Link>
          </nav>
          <a className="b-button b-primary" href={baranakAppUrl}>ورود به بارانک</a>
        </div>
      </header>
      {children}
      <footer className="b-footer">
        <div className="shell">
          <span>بارانک، برای خانواده و کودک</span>
          <Link className="b-footer-brand" href="/" aria-label="روکسین لبز، صفحهٔ اصلی">
            <img src="/media/roxin-mark.png" alt="" width="32" height="32" />
            <span lang="en" dir="ltr">Roxin Labs</span>
          </Link>
        </div>
      </footer>
    </div>
  );
}
