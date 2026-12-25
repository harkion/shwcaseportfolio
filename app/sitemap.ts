import type { MetadataRoute } from "next";
import { origin, pages } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pages).map(({ path }) => ({ url: new URL(path, origin).href }));
}
