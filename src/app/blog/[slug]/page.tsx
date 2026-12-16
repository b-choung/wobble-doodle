import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryBadge } from "@/components/blog/CategoryBadge";
import { Markdown } from "@/components/blog/Markdown";
import { getAllArticles, getAllPublishedSlugs, getArticleBySlug, type Article } from "@/lib/content";
import { formatDate } from "@/lib/date";
import { getSeries, seriesArticles } from "@/lib/series";
import { FEED_TYPES, SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return getAllPublishedSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const article = getArticleBySlug((await params).slug);
  if (!article) return {};
  const url = `/blog/${article.slug}`;
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: url, types: FEED_TYPES },
    // openGraph replaces the inherited object (including the default image from
    // src/app/opengraph-image.png), so siteName, locale and the fallback image are set here.
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description: article.description,
      siteName: SITE_NAME,
      locale: "ko_KR",
      publishedTime: article.date,
      modifiedTime: article.updated,
      tags: article.tags,
      images: [article.coverImage ?? "/opengraph-image.png"],
    },
  };
}

function jsonLd(article: Article): string {
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    dateModified: article.updated ?? article.date,
    keywords: article.tags,
    url: `${SITE_URL}/blog/${article.slug}`,
    ...(article.coverImage && { image: new URL(article.coverImage, SITE_URL).href }),
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
  // Escape "<" so article text can never close the <script> tag.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** The article's place in its series, counted over published articles only. */
function seriesPlace(article: Article) {
  const series = article.series && getSeries(article.series);
  if (!series) return undefined;
  const articles = seriesArticles(series.id, getAllArticles());
  const index = articles.findIndex((a) => a.slug === article.slug);
  return { series, total: articles.length, number: index + 1, prev: articles[index - 1], next: articles[index + 1] };
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const article = getArticleBySlug((await params).slug);
  if (!article) notFound();
  const place = seriesPlace(article);

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(article) }} />
      <header className="max-w-[68ch]">
        <CategoryBadge category={article.category} link />
        <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight break-keep sm:text-5xl">
          {article.title}
        </h1>
        <p className="mt-4 text-lg text-ink/80">{article.description}</p>
        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm text-ink/75">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          {article.updated && (
            <span>
              (수정: <time dateTime={article.updated}>{formatDate(article.updated)}</time>)
            </span>
          )}
          {article.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
        {place && (
          <p className="mt-3 text-sm">
            <Link href={`/series/${place.series.id}`} className="font-bold underline decoration-2 underline-offset-4">
              {place.series.name}
            </Link>
            <span className="text-ink/75">
              {" "}
              · {place.total}편 중 {place.number}편
            </span>
          </p>
        )}
      </header>
      <hr className="my-8 max-w-[68ch] border-t-2 border-dashed border-ink/20" />
      <Markdown>{article.body}</Markdown>
      {place && (place.prev || place.next) && (
        <nav
          aria-label={`${place.series.name} 시리즈의 다른 글`}
          className="mt-16 grid max-w-[68ch] gap-6 border-t-2 border-dashed border-ink/20 pt-8 sm:grid-cols-2"
        >
          {place.prev && (
            <Link href={`/blog/${place.prev.slug}`} className="group block">
              <span className="block text-sm text-muted">← 이전 글</span>
              <span className="mt-1 block font-display font-extrabold leading-[1.4] break-keep underline-offset-4 group-hover:underline">
                {place.prev.title}
              </span>
            </Link>
          )}
          {place.next && (
            <Link href={`/blog/${place.next.slug}`} className="group block sm:col-start-2 sm:text-right">
              <span className="block text-sm text-muted">다음 글 →</span>
              <span className="mt-1 block font-display font-extrabold leading-[1.4] break-keep underline-offset-4 group-hover:underline">
                {place.next.title}
              </span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
