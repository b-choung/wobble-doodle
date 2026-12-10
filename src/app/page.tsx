import type { Metadata } from "next";
import Link from "next/link";
import { ArticleList } from "@/components/blog/ArticleList";
import { CATEGORY_COLORS } from "@/components/blog/CategoryBadge";
import { MoreThanDoodles } from "@/components/home/MoreThanDoodles";
import {
  CATEGORIES,
  CATEGORY_DESCRIPTIONS,
  CATEGORY_LABELS,
} from "@/lib/categories";
import { getAllArticles } from "@/lib/content";

const LATEST_COUNT = 4;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const latest = getAllArticles().slice(0, LATEST_COUNT);

  return (
    <>
      <section className="relative py-10 sm:py-16">
        <p className="inline-block -rotate-3 rounded-lg border border-ink bg-butter px-3 py-1 text-sm font-bold shadow-[3px_3px_0_var(--color-ink)] hover:animate-wobble">
          A little wobbly, a lot curious.
        </p>
        <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-7xl">
          Make. Break.
          <br />
          <span className="relative inline-block">
            Doodle.
            <svg
              aria-hidden="true"
              viewBox="0 0 200 12"
              preserveAspectRatio="none"
              className="absolute -bottom-2 left-0 h-3 w-full text-lavender"
            >
              <path
                d="M3 8 Q 20 2, 38 8 T 74 8 T 110 8 T 146 8 T 182 8 T 197 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/85">
          코드와 AI, 그리고 호기심에서 시작된 실험들을 위한 놀이터. 완벽하지
          않아도 일단 만들어 보고, 부서지면 고쳐 보고, 그 과정을 낙서처럼
          기록합니다.
        </p>
        <Link
          href="/blog"
          className="mt-8 inline-flex min-h-11 items-center rounded-full border border-ink bg-lavender px-6 font-bold shadow-[3px_3px_0_var(--color-ink)] transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_var(--color-ink)]"
        >
          모든 글 보기
        </Link>

        {/* Decorative doodles: hidden from assistive tech and on small screens. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 200"
          className="absolute right-0 top-12 hidden h-64 w-64 lg:block"
        >
          <path
            d="M100 22 L118 78 L176 80 L130 114 L148 170 L100 136 L52 170 L70 114 L24 80 L82 78 Z"
            fill="var(--color-butter)"
            stroke="var(--color-ink)"
            strokeWidth="3"
            strokeLinejoin="round"
            transform="rotate(8 100 100)"
          />
          <circle
            cx="168"
            cy="160"
            r="16"
            fill="var(--color-lime)"
            stroke="var(--color-ink)"
            strokeWidth="3"
          />
          <path
            d="M28 150 l8 -8 m0 8 l-8 -8"
            stroke="var(--color-ink)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M172 30 v16 m-8 -8 h16"
            stroke="var(--color-peach)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      </section>

      <section aria-labelledby="latest-heading" className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2
            id="latest-heading"
            className="font-display text-3xl font-extrabold tracking-tight"
          >
            최근 글
          </h2>
          <Link
            href="/blog"
            className="text-sm font-semibold underline decoration-lavender decoration-2 underline-offset-4 hover:decoration-ink"
          >
            전체 보기
          </Link>
        </div>
        <ArticleList
          articles={latest}
          headingLevel="h3"
          emptyMessage="아직 발행된 글이 없어요. 곧 첫 낙서가 올라올 거예요."
        />
      </section>

      <section aria-labelledby="categories-heading" className="mt-20">
        <h2
          id="categories-heading"
          className="font-display text-3xl font-extrabold tracking-tight"
        >
          무엇을 끄적이나요?
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {CATEGORIES.map((category, index) => {
            const { icon: Icon, question, purpose } =
              CATEGORY_DESCRIPTIONS[category];
            return (
            <li key={category}>
              <div
                className={`flex h-full flex-col rounded-2xl border border-ink p-6 transition hover:-translate-y-1 hover:shadow-[4px_4px_0_var(--color-ink)] ${CATEGORY_COLORS[category]} ${
                  index % 2 === 0 ? "sm:rotate-[-0.5deg]" : "sm:rotate-[0.5deg]"
                }`}
              >
                <h3 className="font-display text-xl font-extrabold">
                  <Icon className="mr-2 inline-block h-5 w-5" aria-hidden="true" />
                  {CATEGORY_LABELS[category]}
                </h3>
                <p className="mt-2 text-sm font-bold leading-relaxed">{question}</p>
                <p className="mt-auto flex flex-wrap justify-end gap-1.5 pt-3 text-xs font-semibold">
                  {purpose.split(" · ").map((keyword) => (
                    <span
                      key={keyword}
                      className="rounded-full border border-ink/15 bg-white/60 px-2 py-0.5"
                    >
                      #{keyword}
                    </span>
                  ))}
                </p>
              </div>
            </li>
            );
          })}
        </ul>
      </section>

      <MoreThanDoodles />
    </>
  );
}
