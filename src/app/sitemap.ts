import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/lib/categories";
import { getAllArticles } from "@/lib/content";
import { SERIES } from "@/lib/series";
import { SITE_URL } from "@/lib/site";

// getAllArticles() returns published articles only, so drafts never reach the sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getAllArticles();
  const latest = articles[0]?.updated ?? articles[0]?.date;

  return [
    { url: SITE_URL, lastModified: latest },
    { url: `${SITE_URL}/blog`, lastModified: latest },
    { url: `${SITE_URL}/series` },
    ...SERIES.map((series) => ({ url: `${SITE_URL}/series/${series.id}` })),
    { url: `${SITE_URL}/about` },
    ...CATEGORIES.map((category) => ({ url: `${SITE_URL}/category/${category}` })),
    ...articles.map((article) => ({
      url: `${SITE_URL}/blog/${article.slug}`,
      lastModified: article.updated ?? article.date,
    })),
  ];
}
