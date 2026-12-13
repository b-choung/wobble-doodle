import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CloudHighlight } from "@/components/doodles/Doodles";
import { DoodleDivider } from "@/components/layout/DoodleDivider";
import { getAllArticles } from "@/lib/content";
import { formatDate } from "@/lib/date";
import { SERIES, getSeries, seriesArticles, seriesSummary } from "@/lib/series";
import { SITE_NAME } from "@/lib/site";

export function generateStaticParams() {
  return SERIES.map((series) => ({ id: series.id }));
}

export async function generateMetadata({ params }: PageProps<"/series/[id]">): Promise<Metadata> {
  const series = getSeries((await params).id);
  if (!series) return {};
  const description = seriesSummary(series);
  return {
    title: series.name,
    description,
    alternates: { canonical: `/series/${series.id}` },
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

/** One series: its name and line, then its published articles in seriesOrder, set apart by space and rules, not cards. */
export default async function SeriesPage({ params }: PageProps<"/series/[id]">) {
  const series = getSeries((await params).id);
  if (!series) notFound();
  const articles = seriesArticles(series.id, getAllArticles());

  return (
    <>
      <header className="max-w-[68ch]">
        <p className="-rotate-2 font-hand text-[22px] font-bold text-ink/85 sm:text-2xl">Series.</p>
        <h1 className="mt-3 w-fit font-display text-[44px] font-black leading-[1.15] tracking-[-0.02em] break-keep sm:text-6xl">
          <CloudHighlight color={series.color} className="-rotate-1">
            {series.name}
          </CloudHighlight>
        </h1>
        <p className="mt-6 text-[17px] leading-[1.7] break-keep sm:text-lg sm:whitespace-pre-line">{series.description}</p>
        <p className="mt-2 text-sm text-muted">
          {articles.length} {articles.length === 1 ? "story" : "stories"}
        </p>
      </header>
      {articles.length === 0 ? (
        <p className="mt-12 text-muted">아직 공개된 글이 없어요.</p>
      ) : (
        <ol className="mt-12 max-w-[68ch] divide-y divide-line border-y border-line">
          {articles.map((article, index) => (
            <li key={article.slug} className="flex gap-5 py-7">
              <span aria-hidden="true" className="w-8 shrink-0 font-display text-2xl font-black text-ink/40">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="font-display text-[21px] font-extrabold leading-[1.4] break-keep">
                  <Link href={`/blog/${article.slug}`} className="underline-offset-4 hover:underline">
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-2 text-[15px] leading-[1.6] text-muted break-keep">{article.description}</p>
                <time dateTime={article.date} className="mt-3 block text-[13px] text-muted">
                  {formatDate(article.date)}
                </time>
              </div>
            </li>
          ))}
        </ol>
      )}
      <DoodleDivider />
    </>
  );
}
