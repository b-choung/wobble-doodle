import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticleSearch } from "@/components/search/ArticleSearch";
import { getAllArticles, type ArticleSummary } from "@/lib/content";

export const metadata: Metadata = {
  title: "Search",
  description: "Wobble Doodle의 글을 제목, 설명, 태그, 카테고리로 찾아보세요.",
  alternates: { canonical: "/search" },
};

export default function SearchPage() {
  // Published articles only, without bodies, so the client payload stays small.
  const index: ArticleSummary[] = getAllArticles().map(({ body, ...summary }) => summary);

  return (
    <>
      <h1 className="font-display text-4xl font-extrabold tracking-tight">Search</h1>
      {/* useSearchParams needs a Suspense boundary so the rest of the page can prerender. */}
      <Suspense fallback={<p className="mt-6 text-sm text-charcoal/75">검색 준비 중…</p>}>
        <ArticleSearch articles={index} />
      </Suspense>
    </>
  );
}
