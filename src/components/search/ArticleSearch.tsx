"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { PostCard } from "@/components/blog/PostCard";
import { AccentRays, CloudHighlight } from "@/components/doodles/Doodles";
import type { ArticleSummary } from "@/lib/content";
import { searchArticles } from "@/lib/search";

/** Searches on submit (Enter or the 검색 button), keeps ?q= in the URL and lists every match. */
export function ArticleSearch({ articles }: { articles: ArticleSummary[] }) {
  const searchParams = useSearchParams();
  const initial = (searchParams.get("q") ?? "").trim();
  const [draft, setDraft] = useState(initial);
  const [query, setQuery] = useState(initial);
  const [order, setOrder] = useState<"newest" | "oldest">("newest");
  const input = useRef<HTMLInputElement>(null);

  // Articles arrive newest first, so oldest first is the same list reversed.
  const results = useMemo(() => {
    const found = query ? searchArticles(articles, query) : [];
    return order === "oldest" ? [...found].reverse() : found;
  }, [articles, query, order]);

  function run(value: string) {
    const q = value.trim();
    setDraft(q);
    setQuery(q);
    // Keep ?q= shareable without a server round trip; Next syncs native history updates.
    window.history.replaceState(
      null,
      "",
      q ? `?q=${encodeURIComponent(q)}` : window.location.pathname,
    );
  }

  return (
    <>
      <form
        role="search"
        className="mx-auto mt-10 w-full md:w-[92%]"
        onSubmit={(event) => {
          event.preventDefault();
          run(draft);
        }}
      >
        <label htmlFor="search-input" className="sr-only">
          검색어
        </label>
        <div className="flex h-14 items-center rounded-full border-2 border-ink bg-surface pl-4 sm:h-16 sm:pl-6">
          <Search
            className="h-6 w-6 shrink-0 sm:h-7 sm:w-7"
            aria-hidden="true"
          />
          <input
            ref={input}
            id="search-input"
            type="search"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            // Enter that only finishes a Hangul syllable must not search yet (Safari reports it as keyCode 229).
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                (event.nativeEvent.isComposing || event.keyCode === 229)
              )
                event.preventDefault();
            }}
            placeholder="어떤 이야기를 찾고 있나요?"
            autoComplete="off"
            enterKeyHint="search"
            className="h-full min-w-0 flex-1 bg-transparent px-3 text-[17px] placeholder:text-muted focus-visible:outline-none! sm:px-4 sm:text-lg [&::-webkit-search-cancel-button]:appearance-none"
          />
          {draft && (
            <button
              type="button"
              aria-label="검색어 지우기"
              onClick={() => {
                run("");
                input.current?.focus();
              }}
              className="mr-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted hover:text-ink focus-visible:outline-none!"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
          <button
            type="submit"
            className="relative -my-0.5 -mr-0.5 h-14 w-[84px] shrink-0 rounded-full cursor-pointer border-2 border-ink bg-butter font-display text-[17px] font-extrabold focus-visible:outline-none! sm:h-16 sm:w-32 sm:text-lg"
          >
            검색
            <AccentRays className="-right-4 -top-5 w-7 rotate-[60deg] sm:-right-5 sm:-top-6 sm:w-8" />
          </button>
        </div>
      </form>

      <div
        className={
          query
            ? "mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-3"
            : undefined
        }
      >
        <p
          role="status"
          className="min-w-0 text-[17px] leading-[1.7] break-keep sm:text-lg"
        >
          {query && (
            <>
              <CloudHighlight
                color="lavender"
                className="mr-1.5 max-w-full px-[0.35em] font-bold break-all"
              >
                “{query}”
              </CloudHighlight>
              에 대한 검색 결과 <strong>{results.length}개</strong>
            </>
          )}
        </p>
        {results.length > 1 && (
          <div className="relative">
            <select
              aria-label="정렬"
              value={order}
              onChange={(event) =>
                setOrder(event.target.value as "newest" | "oldest")
              }
              className="h-11 appearance-none rounded-full border-[1.5px] border-line bg-surface pl-5 pr-11 text-[15px] hover:border-ink focus-visible:outline-none!"
            >
              <option value="newest">최신순</option>
              <option value="oldest">오래된순</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2"
              aria-hidden="true"
            />
          </div>
        )}
      </div>

      {!query ? (
        <div className="mt-12 text-center">
          <p className="font-hand text-3xl font-bold">
            What are you curious about?
          </p>
          <p className="mt-2 text-muted">
            궁금한 키워드를 입력해 이야기를 찾아보세요.
          </p>
        </div>
      ) : results.length === 0 ? (
        <div className="mt-12 text-center">
          <p className="font-hand text-3xl font-bold">Nothing found. Yet!</p>
          <p className="mt-2 text-muted">
            아직 그 이야기는 찾지 못했어요.
            <br />
            다른 키워드로 다시 찾아볼까요?
          </p>
        </div>
      ) : (
        <ul className="mt-6 grid gap-6">
          {results.map((article) => (
            <li key={article.slug}>
              <PostCard article={article} layout="row" />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
