import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_COLORS } from "@/components/blog/CategoryBadge";
import { AccentRays } from "@/components/doodles/Doodles";
import { SectionTitle } from "@/components/home/SectionTitle";
import { CATEGORY_LABELS, articleImage, type Category } from "@/lib/categories";
import type { ArticleSummary } from "@/lib/content";
import { formatDate } from "@/lib/date";

// The featured card's offset "paper" takes the article's category color.
// Full class names so Tailwind can see them.
const CARD_SHADOWS: Record<Category, string> = {
  "wobble-lab": "shadow-[0_7px_0_var(--color-lavender)]",
  "doodle-notes": "shadow-[0_7px_0_var(--color-butter)]",
  playground: "shadow-[0_7px_0_var(--color-lime)]",
  oops: "shadow-[0_7px_0_var(--color-peach)]",
};

export function Recently({ articles }: { articles: ArticleSummary[] }) {
  const [featured, ...rest] = articles;

  return (
    <section aria-labelledby="recently-heading" className="mt-16">
      <SectionTitle
        id="recently-heading"
        title="Recently."
        note="최근에 끄적인 이야기들."
        rays
      >
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-sm font-bold underline decoration-lavender decoration-2 underline-offset-4 hover:decoration-ink"
        >
          최신 글 더보기
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </SectionTitle>

      {!featured ? (
        <p className="mt-6 text-muted">
          아직 발행된 글이 없어요. 곧 첫 낙서가 올라올 거예요.
        </p>
      ) : (
        <div className="mt-7 grid gap-8 lg:grid-cols-[3fr_2fr] lg:gap-10">
          <article
            className={`relative grid gap-5 rounded-[22px] border-2 border-muted bg-surface p-3 ${CARD_SHADOWS[featured.category]} transition hover:-translate-y-0.5 sm:grid-cols-[49%_1fr] sm:items-center`}
          >
            {/* Thumbnails are 4:3; h-auto keeps the file's own ratio, so nothing is cropped or letterboxed. */}
            <Image
              src={articleImage(featured)}
              alt=""
              width={1448}
              height={1086}
              sizes="(min-width: 1024px) 270px, (min-width: 640px) 48vw, 100vw"
              className="h-auto w-full rounded-2xl"
            />
            <div className="pb-2 pr-2 sm:py-2 sm:pr-4">
              <span
                className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${CATEGORY_COLORS[featured.category]}`}
              >
                {CATEGORY_LABELS[featured.category]}
              </span>
              <h3 className="mt-3 font-display text-[21px] font-extrabold leading-snug break-keep">
                {/* The ::after overlay makes the whole card the link target. */}
                <Link
                  href={`/blog/${featured.slug}`}
                  className="after:absolute after:inset-0 after:rounded-[22px]"
                >
                  {featured.title}
                </Link>
              </h3>
              <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted">
                {featured.description}
              </p>
              <time
                dateTime={featured.date}
                className="mt-3 block text-[13px] text-muted"
              >
                {formatDate(featured.date)}
              </time>
            </div>
            <AccentRays className="-right-5 -top-6 w-9 rotate-[30deg]" />
          </article>

          {rest.length > 0 && (
            <ul className="divide-y divide-line border-b border-line">
              {rest.map((article) => (
                <li
                  key={article.slug}
                  className="group relative flex items-center gap-3 py-4"
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 h-3.5 w-3.5 shrink-0 self-start rounded-full ${CATEGORY_COLORS[article.category]}`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wide text-muted">
                      {CATEGORY_LABELS[article.category]}
                    </p>
                    <h3 className="mt-0.5 text-[17px] font-bold leading-snug break-keep">
                      <Link
                        href={`/blog/${article.slug}`}
                        className="after:absolute after:inset-0"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <time
                      dateTime={article.date}
                      className="mt-0.5 block text-[13px] text-muted"
                    >
                      {formatDate(article.date)}
                    </time>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
