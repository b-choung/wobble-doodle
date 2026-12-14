import type { Metadata } from "next";
import { Suspense } from "react";
import { DoodleDivider } from "@/components/layout/DoodleDivider";
import { PageHero } from "@/components/layout/PageHero";
import { ArticleSearch } from "@/components/search/ArticleSearch";
import { getAllArticles, type ArticleSummary } from "@/lib/content";
import { FEED_TYPES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Search",
  description: "Wobble Doodle의 글을 제목, 설명, 태그, 카테고리로 찾아보세요.",
  alternates: { canonical: "/search", types: FEED_TYPES },
};

export default function SearchPage() {
  // Published articles only, without bodies, so the client payload stays small.
  const index: ArticleSummary[] = getAllArticles().map(
    ({ body, ...summary }) => summary,
  );

  return (
    <>
      <PageHero
        eyebrow="Find something wobbly!"
        title="Search."
        description={
          <>
            코드, 실험, 도구, 그리고 배움의 기록 중
            <br />
            궁금한 이야기를 찾아보세요.
          </>
        }
        image={{
          src: "/images/decorations/search/search-hero.png",
          width: 1798,
          height: 875,
        }}
      />
      {/* useSearchParams needs a Suspense boundary so the rest of the page can prerender. */}
      <Suspense
        fallback={<p className="mt-10 text-center text-muted">검색 준비 중…</p>}
      >
        <ArticleSearch articles={index} />
      </Suspense>
      <DoodleDivider />
    </>
  );
}
