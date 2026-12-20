import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/articles";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/archive", "/about"].map((path) => ({ url: SITE.url + path })),
    ...getArticles().map((a) => ({ url: `${SITE.url}/articles/${a.slug}`, lastModified: a.published })),
  ];
}
