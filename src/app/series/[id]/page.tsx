import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock, FileText } from "lucide-react";
import { CATEGORY_COLORS } from "@/components/blog/CategoryBadge";
import { CloudHighlight, LongWave } from "@/components/doodles/Doodles";
import { articleImage } from "@/lib/categories";
import { getAllArticles } from "@/lib/content";
import {
  SERIES,
  SERIES_TINTS,
  getSeries,
  seriesArticles,
  seriesImage,
  seriesLastUpdated,
  seriesNumber,
  seriesSummary,
} from "@/lib/series";
import { FEED_TYPES, SITE_NAME } from "@/lib/site";

export function generateStaticParams() {
  return SERIES.map((series) => ({ id: series.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/series/[id]">): Promise<Metadata> {
  const series = getSeries((await params).id);
  if (!series) return {};
  const description = seriesSummary(series);
  return {
    title: series.name,
    description,
    alternates: { canonical: `/series/${series.id}`, types: FEED_TYPES },
    // openGraph replaces the inherited object, so siteName, locale and the image are repeated here.
    openGraph: {
      type: "website",
      url: `/series/${series.id}`,
      title: series.name,
      description,
      siteName: SITE_NAME,
      locale: "ko_KR",
      images: ["/opengraph-image.png"],
    },
  };
}

function stories(count: number): string {
  return `${count} ${count === 1 ? "story" : "stories"}`;
}

/** Lavender squiggle between the page's sections. */
function Wave() {
  return (
    <div className="relative mt-12 h-4 sm:mt-14">
      <LongWave className="inset-0 h-4 w-full" />
    </div>
  );
}

/** One series: hero, its published articles in seriesOrder, then the other series. */
export default async function SeriesPage({
  params,
}: PageProps<"/series/[id]">) {
  const series = getSeries((await params).id);
  if (!series) notFound();
  const all = getAllArticles();
  const articles = seriesArticles(series.id, all);
  const lastUpdated = seriesLastUpdated(articles);
  const image = seriesImage(series);
  const others = SERIES.filter((other) => other.id !== series.id);

  return (
    <>
      <Link
        href="/series"
        className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-lavender/50 px-3.5 text-sm font-semibold transition-colors hover:bg-lavender"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        All series
      </Link>

      <section className="mt-6 grid items-center gap-8 md:grid-cols-[3fr_2fr] md:gap-6">
        <div>
          <p>
            <span
              className={`inline-block rounded-full px-3 py-1 text-sm font-bold ${SERIES_TINTS[series.color].pill}`}
            >
              Reading series {seriesNumber(series.id)}
            </span>
          </p>
          <h1 className="mt-4 font-display text-[42px] font-black leading-[1.15] tracking-[-0.02em] break-keep sm:text-5xl lg:text-6xl">
            {series.name}
          </h1>
          <p className="mt-5 text-[17px] leading-[1.7] break-keep sm:text-lg sm:whitespace-pre-line">
            {series.description}
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
            <li className="flex items-center gap-1.5">
              <FileText aria-hidden="true" className="size-4" />
              {stories(articles.length)}
            </li>
            {lastUpdated && (
              <li className="flex items-center gap-1.5">
                <Clock aria-hidden="true" className="size-4" />
                Last updated <time dateTime={lastUpdated}>{lastUpdated}</time>
              </li>
            )}
          </ul>
        </div>
        {image && (
          <div className="relative mx-auto aspect-[4/3] w-full max-w-[280px] sm:max-w-[340px] md:mr-0 lg:max-w-[380px]">
            <Image
              src={image}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 380px, (min-width: 640px) 340px, 280px"
              className="object-contain"
            />
          </div>
        )}
      </section>

      <Wave />

      <section aria-labelledby="reading-order" className="mt-10">
        <h2
          id="reading-order"
          className="w-fit font-display text-3xl font-black sm:text-4xl"
        >
          <CloudHighlight color="lime" className="-rotate-1">
            Reading order.
          </CloudHighlight>
        </h2>
        {articles.length === 0 ? (
          <p className="mt-8 text-muted">아직 공개된 글이 없어요.</p>
        ) : (
          <ol className="mt-6 divide-y divide-line">
            {articles.map((article, index) => (
              <li
                key={article.slug}
                className="group relative grid grid-cols-[auto_80px_1fr] items-center gap-3 py-5 has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-ink sm:grid-cols-[auto_168px_1fr_auto] sm:gap-6 lg:grid-cols-[auto_200px_1fr_auto]"
              >
                {/* The <ol> already announces the position, so the visible number is decorative. */}
                <span
                  aria-hidden="true"
                  className={`flex size-8 items-center justify-center rounded-full font-display text-sm font-black sm:size-12 sm:text-lg ${CATEGORY_COLORS[article.category]}`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {/* Thumbnails are 4:3, so contain never crops or letterboxes them. */}
                <Image
                  src={articleImage(article)}
                  alt=""
                  width={1448}
                  height={1086}
                  sizes="(min-width: 1024px) 200px, (min-width: 640px) 168px, 80px"
                  className="aspect-[4/3] w-full rounded-xl object-contain sm:rounded-2xl"
                />
                <div className="min-w-0">
                  <h3 className="font-display text-[17px] font-extrabold leading-[1.4] break-keep sm:text-[21px]">
                    {/* The ::after overlay makes the whole row the link target; its outline moves to the row. */}
                    <Link
                      href={`/blog/${article.slug}`}
                      className="after:absolute after:inset-0 focus-visible:outline-none!"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-[1.6] text-ink/75 break-keep sm:text-[15px]">
                    {article.description}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="hidden size-5 transition-transform sm:block motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </li>
            ))}
          </ol>
        )}
      </section>

      {others.length > 0 && (
        <>
          <Wave />
          <section aria-labelledby="more-series" className="mt-10">
            <h2
              id="more-series"
              className="w-fit font-display text-3xl font-black sm:text-4xl"
            >
              <CloudHighlight color="lime" className="-rotate-1">
                More series.
              </CloudHighlight>
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {others.map((other) => {
                const otherImage = seriesImage(other);
                return (
                  <li
                    key={other.id}
                    className="group relative flex items-center gap-4 rounded-2xl border border-line bg-paper p-3 pr-5 has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-ink"
                  >
                    <div
                      className={`relative aspect-[4/3] w-24 shrink-0 rounded-xl sm:w-28 ${SERIES_TINTS[other.color].panel}`}
                    >
                      {otherImage && (
                        <Image
                          src={otherImage}
                          alt=""
                          fill
                          sizes="112px"
                          className="object-contain p-1.5"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-extrabold leading-[1.35] break-keep">
                        <Link
                          href={`/series/${other.id}`}
                          className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none!"
                        >
                          {other.name}
                        </Link>
                      </h3>
                      <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold">
                        {stories(seriesArticles(other.id, all).length)}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                        />
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        </>
      )}
    </>
  );
}
