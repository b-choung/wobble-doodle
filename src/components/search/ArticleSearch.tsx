"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ArticleCard } from "@/components/blog/ArticleCard";
import type { ArticleSummary } from "@/lib/content";
import { searchArticles } from "@/lib/search";

export function ArticleSearch({ articles }: { articles: ArticleSummary[] }) {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const results = useMemo(() => searchArticles(articles, query), [articles, query]);

  function updateQuery(value: string) {
    setQuery(value);
    // Keep ?q= shareable without a server round trip; Next syncs native history updates.
    const url = value.trim() ? `?q=${encodeURIComponent(value)}` : window.location.pathname;
    window.history.replaceState(null, "", url);
  }

  return (
    <>
      <form role="search" className="mt-6" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="search-input" className="text-sm font-semibold">
          검색어
        </label>
        <input
          id="search-input"
          type="search"
          value={query}
          onChange={(event) => updateQuery(event.target.value)}
          placeholder="제목, 설명, 태그, 카테고리"
          autoComplete="off"
          className="mt-2 block min-h-12 w-full max-w-xl rounded-xl border-2 border-charcoal bg-white/70 px-4 text-base shadow-[3px_3px_0_var(--color-charcoal)] placeholder:text-charcoal/50 focus-visible:outline-hidden!"
        />
      </form>

      <p role="status" className="mt-6 text-sm text-charcoal/75">
        {query.trim() ? `"${query.trim()}" 검색 결과 ${results.length}개` : `전체 글 ${articles.length}개`}
      </p>

      {results.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-charcoal/30 p-8 text-center">
          {articles.length === 0 ? "아직 발행된 글이 없어요." : "찾는 글이 없어요. 다른 단어로 끄적여 볼까요?"}
        </p>
      ) : (
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {results.map((article) => (
            <li key={article.slug}>
              <ArticleCard article={article} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
