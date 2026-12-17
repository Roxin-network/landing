import type { Metadata } from "next";
import type { ReactNode } from "react";
import GoogleAnalytics from "./google-analytics";
import "./globals.css";

export const metadata: Metadata = {
  icons: { icon: "/media/roxin-icon.png" },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
