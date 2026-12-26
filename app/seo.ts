import type { Metadata } from "next";
import { baranakServices } from "./baranak/services";
import { taranakFeatures } from "./taranak/features";

function getSiteOrigin() {
  try {
    const url = new URL(process.env.ROXIN_SITE_URL || "https://www.roxinlabs.ir");
    if (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      url.pathname === "/" &&
      !url.search &&
      !url.hash
    ) {
      return url.origin;
    }
  } catch {
    return undefined;
  }
}

export const siteOrigin = getSiteOrigin();
export const siteIndexable =
  Boolean(siteOrigin) &&
  process.env.ROXIN_ENABLE_INDEXING !== "false" &&
  process.env.VERCEL_ENV !== "preview" &&
  process.env.VERCEL_ENV !== "development";

export const indexablePaths = [
  "/",
  "/products",
  "/baranak",
  ...Object.values(baranakServices).map((service) => service.href),
  "/taranak",
  "/pricing",
  ...Object.values(taranakFeatures).map((feature) => feature.href),
  "/about",
  "/contact",
] as const;

export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const canonical = siteOrigin ? new URL(path, siteOrigin).href : undefined;
  const pageIndexable =
    siteIndexable && indexablePaths.some((route) => route === path);

  return {
    title,
    description,
    robots: { index: pageIndexable, follow: siteIndexable },
    ...(canonical && {
      alternates: { canonical },
      openGraph: {
        type: "website",
        locale: "fa_IR",
        siteName: "Roxin Labs",
        title,
        description,
        url: canonical,
        images: [
          {
            url: new URL("/media/roxin-social-banner.png", canonical).href,
            width: 1500,
            height: 500,
            alt: "Roxin Labs",
          },
        ],
      },
    }),
  };
}
