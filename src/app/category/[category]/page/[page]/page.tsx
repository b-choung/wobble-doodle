import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogListing } from "@/components/blog/BlogListing";
import { CATEGORIES, CATEGORY_LABELS, isCategory } from "@/lib/categories";
import { getArticlesByCategory } from "@/lib/content";
import { pageCount } from "@/lib/pagination";
import { FEED_TYPES } from "@/lib/site";

// Page 1 is /category/<category> itself; this route serves pages 2 and up.
// cacheComponents needs at least one param; with no second page anywhere, a placeholder renders as 404.
export function generateStaticParams() {
  const params = CATEGORIES.flatMap((category) => {
    const total = pageCount(getArticlesByCategory(category).length);
    return Array.from({ length: total - 1 }, (_, i) => ({ category, page: String(i + 2) }));
  });
  return params.length ? params : [{ category: CATEGORIES[0], page: "2" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/category/[category]/page/[page]">): Promise<Metadata> {
  const { category, page } = await params;
  if (!isCategory(category)) return {};
  return {
    title: `${CATEGORY_LABELS[category]} · ${page}페이지`,
    alternates: { canonical: `/category/${category}/page/${page}`, types: FEED_TYPES },
  };
}

export default async function CategoryPagedPage({
  params,
}: PageProps<"/category/[category]/page/[page]">) {
  const { category, page } = await params;
  if (!isCategory(category) || Number(page) < 2) notFound();
  return <BlogListing category={category} page={Number(page)} />;
}
