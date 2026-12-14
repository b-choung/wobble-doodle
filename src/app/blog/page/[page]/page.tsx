import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogListing } from "@/components/blog/BlogListing";
import { getAllArticles } from "@/lib/content";
import { pageCount } from "@/lib/pagination";
import { FEED_TYPES } from "@/lib/site";

// Page 1 is /blog itself; this route serves pages 2 and up.
// cacheComponents needs at least one param, so with a single page "2" is built and renders as 404.
export function generateStaticParams() {
  const total = pageCount(getAllArticles().length);
  return Array.from({ length: Math.max(1, total - 1) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: PageProps<"/blog/page/[page]">): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Blog · ${page}페이지`,
    alternates: { canonical: `/blog/page/${page}`, types: FEED_TYPES },
  };
}

export default async function BlogPagedPage({ params }: PageProps<"/blog/page/[page]">) {
  const page = Number((await params).page);
  if (page < 2) notFound();
  return <BlogListing page={page} />;
}
