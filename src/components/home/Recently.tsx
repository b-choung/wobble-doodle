import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_COLORS } from "@/components/blog/CategoryBadge";
import { AccentRays, LongWave } from "@/components/doodles/Doodles";
import { CATEGORY_LABELS, articleImage } from "@/lib/categories";
import type { Category } from "@/lib/categories";
import type { ArticleSummary } from "@/lib/content";
import { formatDate } from "@/lib/date";

/** Exposes the category color as --accent for arbitrary values (offsets, underlines). */
function accentStyle(category: Category): CSSProperties {
  return { "--accent": `var(--color-${CATEGORY_COLORS[category].replace("bg-", "")})` } as CSSProperties;
}

const NOTE = "최근에 끄적인 따끈한 이야기들";

/**
 * "The little archive": the section is one file folder. All tabs sit behind the folder body
 * and stand on its top border, back to front: a short butter back sheet, the bookmarks, the
 * lavender tab, then the butter front tab with the title.
 */
export function Recently({ articles }: { articles: ArticleSummary[] }) {
  const [featured, ...rest] = articles;

  return (
    <section
      aria-labelledby="recently-heading"
      className="relative isolate mt-8"
    >
      <div className="flex items-end justify-between gap-3">
        <div className="relative flex items-end pl-6 sm:pl-8">
          {/* The tab SVGs leave their bottom edge open; -mb-1 tucks it under the body's top border. */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-4 left-0 -mb-1 aspect-[360/88] w-[150px] bg-[url(/images/decorations/home/folder-tab-butter.svg)] bg-contain bg-no-repeat sm:w-[190px]"
          />
          <div className="relative z-20 -mb-1 flex aspect-[360/88] w-[220px] items-center justify-center bg-[url(/images/decorations/home/folder-tab-butter.svg)] bg-contain bg-no-repeat pr-[8%] sm:w-[260px] lg:w-[280px]">
            <h2
              id="recently-heading"
              className="pt-1 font-display text-[33px] font-black leading-[1.15] tracking-[-0.03em] sm:text-[38px] lg:text-[42px]"
            >
              Recently.
            </h2>
          </div>
          <div className="relative z-1 -mb-1 -ml-14 hidden aspect-[430/76] w-[290px] items-center justify-center bg-[url(/images/decorations/home/folder-tab-lavender.svg)] bg-contain bg-no-repeat pl-6 pr-[6%] md:flex lg:w-[320px]">
            <p className="text-[14px] font-medium text-ink">{NOTE}</p>
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none relative -mb-1 ml-12 hidden aspect-[116/60] w-[96px] bg-[url(/images/decorations/home/folder-bookmarks.svg)] bg-contain bg-no-repeat lg:block"
          />
        </div>
      </div>

      <div className="relative z-10 rounded-[22px] border-2 border-ink bg-surface p-5 sm:p-7 lg:p-8">
        <p className="mb-5 text-[15px] font-medium text-muted md:hidden">
          {NOTE}
        </p>

        {!featured ? (
          <p className="text-muted">
            아직 발행된 글이 없어요. 곧 첫 낙서가 올라올 거예요.
          </p>
        ) : (
          <div className="flex flex-col gap-10">
            {/* --accent is the category color, so the offset can grow on hover. */}
            <article
              style={accentStyle(featured.category)}
              className="group relative grid gap-5 rounded-[20px] border-[1.5px] border-ink bg-surface p-4 shadow-[0_7px_0_var(--accent)] transition duration-200 has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-ink hover:shadow-[0_10px_0_var(--accent)] motion-safe:hover:-translate-y-[3px] sm:grid-cols-[44%_1fr] sm:items-center sm:gap-7 sm:p-6 lg:gap-9 lg:p-8"
            >
              {/* Thumbnails are 4:3; h-auto keeps the file's own ratio, so nothing is cropped. */}
              <Image
                src={articleImage(featured)}
                alt=""
                width={1448}
                height={1086}
                sizes="(min-width: 1024px) 370px, (min-width: 640px) 40vw, 100vw"
                className="h-auto w-full rounded-2xl"
              />
              <div>
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-muted">
                  <span className="relative h-4 w-4 shrink-0">
                    <AccentRays className="inset-0 w-4" />
                  </span>
                  Latest doodle
                </p>
                <span
                  className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${CATEGORY_COLORS[featured.category]}`}
                >
                  {CATEGORY_LABELS[featured.category]}
                </span>
                <h3 className="mt-3 font-display text-[26px] font-extrabold leading-[1.3] break-keep sm:text-[28px] lg:text-[32px]">
                  {/* The ::after overlay makes the whole card the link target. */}
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="after:absolute after:inset-0 after:rounded-[20px] focus-visible:outline-none!"
                  >
                    {featured.title}
                  </Link>
                </h3>
                <p className="mt-3 line-clamp-3 text-[15px] leading-[1.65] text-muted lg:text-base">
                  {featured.description}
                </p>
                <time
                  dateTime={featured.date}
                  className="mt-4 block text-[13px] text-muted"
                >
                  {formatDate(featured.date)}
                </time>
                {/* Visual cue only: the title link already covers the card. */}
                <span
                  aria-hidden="true"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-bold"
                >
                  이야기 읽기
                  <ArrowUpRight className="h-4 w-4 transition duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                </span>
              </div>
            </article>

            {rest.length > 0 && (
              <ul className="grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((article) => (
                  <li
                    key={article.slug}
                    style={accentStyle(article.category)}
                    className="group relative flex flex-col rounded-[14px] has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-ink"
                  >
                    {/* The frame clips the hover zoom, so the card itself never moves. */}
                    <div className="overflow-hidden rounded-[14px]">
                      <Image
                        src={articleImage(article)}
                        alt=""
                        width={1448}
                        height={1086}
                        sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 100vw"
                        className="aspect-[4/3] w-full object-contain transition duration-200 motion-safe:group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-4 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-muted">
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full ${CATEGORY_COLORS[article.category]}`}
                      />
                      {CATEGORY_LABELS[article.category]}
                    </p>
                    <h3 className="mt-2 font-display text-[18px] font-extrabold leading-[1.4] break-keep decoration-(--accent) decoration-2 underline-offset-4 group-hover:underline lg:text-[19px]">
                      {/* The ::after overlay makes the whole card the link target. */}
                      <Link
                        href={`/blog/${article.slug}`}
                        className="after:absolute after:inset-0 focus-visible:outline-none!"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    {/* mt-auto pins the date to the bottom, so dates in a row line up. */}
                    <time
                      dateTime={article.date}
                      className="mt-auto block pt-2 text-[13px] text-muted"
                    >
                      {formatDate(article.date)}
                    </time>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-col items-center gap-7">
              <div className="relative h-3 w-full">
                <LongWave
                  color="line"
                  className="inset-0 h-full w-[80%] mx-auto"
                />
              </div>
              <Link
                href="/blog"
                className="inline-flex min-h-11 items-center gap-1 rounded-full border border-ink px-6 text-sm font-bold transition-colors duration-200 hover:bg-lavender sm:text-[15px]"
              >
                MORE
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
