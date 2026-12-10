import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_COLORS } from "@/components/blog/CategoryBadge";
import { CATEGORY_LABELS, articleImage } from "@/lib/categories";
import type { ArticleSummary } from "@/lib/content";
import { formatDate } from "@/lib/date";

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
        <Link
          href="/blog"
          className="mb-3 inline-flex shrink-0 items-center gap-1 text-sm font-bold decoration-lavender decoration-2 underline-offset-4 hover:underline sm:text-[15px]"
        >
          MORE
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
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
          <div className="grid gap-7 lg:grid-cols-[57fr_43fr] lg:gap-8">
            <article className="relative grid gap-5 rounded-[22px] border-[1.5px] border-ink bg-surface p-4 shadow-[0_6px_0_var(--color-butter)] transition duration-200 has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-ink hover:shadow-[0_8px_0_var(--color-butter)] motion-safe:hover:-translate-y-0.5 sm:grid-cols-[47%_1fr] sm:items-center sm:p-5">
              {/* Thumbnails are 4:3; h-auto keeps the file's own ratio, so nothing is cropped. */}
              <Image
                src={articleImage(featured)}
                alt=""
                width={1448}
                height={1086}
                sizes="(min-width: 1024px) 230px, (min-width: 640px) 45vw, 100vw"
                className="h-auto w-full rounded-2xl"
              />
              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${CATEGORY_COLORS[featured.category]}`}
                >
                  {CATEGORY_LABELS[featured.category]}
                </span>
                <h3 className="mt-3 font-display text-[21px] font-extrabold leading-[1.4] break-keep sm:text-[22px]">
                  {/* The ::after overlay makes the whole card the link target. */}
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="after:absolute after:inset-0 after:rounded-[22px] focus-visible:outline-none!"
                  >
                    {featured.title}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-3 text-[15px] leading-[1.6] text-muted">
                  {featured.description}
                </p>
                <time
                  dateTime={featured.date}
                  className="mt-3 block text-[13px] text-muted"
                >
                  {formatDate(featured.date)}
                </time>
              </div>
            </article>

            {rest.length > 0 && (
              <ul className="divide-y divide-line lg:border-l lg:border-line lg:pl-8">
                {rest.map((article) => (
                  <li
                    key={article.slug}
                    className="group relative flex items-center gap-4 py-3.5 transition-colors duration-200 first:pt-0 last:pb-0 hover:bg-paper has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-ink lg:first:pt-1 lg:last:pb-1"
                  >
                    <Image
                      src={articleImage(article)}
                      alt=""
                      width={1448}
                      height={1086}
                      sizes="96px"
                      className="h-auto w-[72px] shrink-0 rounded-[10px] sm:w-24"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-muted">
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 rounded-full ${CATEGORY_COLORS[article.category]}`}
                        />
                        {CATEGORY_LABELS[article.category]}
                      </p>
                      <h3 className="mt-1 line-clamp-2 text-[17px] font-extrabold leading-[1.4] break-keep decoration-lavender decoration-2 underline-offset-4 group-hover:underline">
                        <Link
                          href={`/blog/${article.slug}`}
                          className="after:absolute after:inset-0 focus-visible:outline-none!"
                        >
                          {article.title}
                        </Link>
                      </h3>
                      <time
                        dateTime={article.date}
                        className="mt-1 block text-[13px] text-muted"
                      >
                        {formatDate(article.date)}
                      </time>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 transition duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
