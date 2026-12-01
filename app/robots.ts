import type { MetadataRoute } from "next";
import { siteIndexable, siteOrigin } from "./seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(siteIndexable && { sitemap: `${siteOrigin}/sitemap.xml` }),
  };
}
