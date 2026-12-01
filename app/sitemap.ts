import type { MetadataRoute } from "next";
import { indexablePaths, siteIndexable, siteOrigin } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteIndexable || !siteOrigin) return [];
  return indexablePaths.map((path) => ({
    url: new URL(path, siteOrigin).href,
  }));
}
