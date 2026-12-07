import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryBadge } from "@/components/blog/CategoryBadge";
import { Markdown } from "@/components/blog/Markdown";
import { getAllPublishedSlugs, getArticleBySlug, type Article } from "@/lib/content";
import { formatDate } from "@/lib/date";
import { SITE_NAME, SITE_URL } from "@/lib/site";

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
    alternates: { canonical: url },
    // openGraph replaces the inherited object (including the default image from
    // src/app/opengraph-image.tsx), so siteName, locale and the fallback image are set here.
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
      images: [article.coverImage ?? "/opengraph-image"],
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
    ...(article.coverImage && { image: `${SITE_URL}${article.coverImage}` }),
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
  // Escape "<" so article text can never close the <script> tag.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const article = getArticleBySlug((await params).slug);
  if (!article) notFound();

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(article) }} />
      <header className="max-w-[68ch]">
        <CategoryBadge category={article.category} link />
        <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight break-keep sm:text-5xl">
          {article.title}
        </h1>
        <p className="mt-4 text-lg text-charcoal/80">{article.description}</p>
        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm text-charcoal/75">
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
      </header>
      <hr className="my-8 max-w-[68ch] border-t-2 border-dashed border-charcoal/20" />
      <Markdown>{article.body}</Markdown>
    </article>
  );
}
