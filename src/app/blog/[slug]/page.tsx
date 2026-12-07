import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryBadge } from "@/components/blog/CategoryBadge";
import { Markdown } from "@/components/blog/Markdown";
import { getAllPublishedSlugs, getArticleBySlug } from "@/lib/content";
import { formatDate } from "@/lib/date";

export function generateStaticParams() {
  return getAllPublishedSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const article = getArticleBySlug((await params).slug);
  if (!article) return {};
  return { title: article.title, description: article.description };
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const article = getArticleBySlug((await params).slug);
  if (!article) notFound();

  return (
    <article>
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
