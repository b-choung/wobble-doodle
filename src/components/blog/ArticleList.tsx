import { ArticleCard } from "@/components/blog/ArticleCard";
import type { Article } from "@/lib/content";

type Props = { articles: Article[]; emptyMessage: string; headingLevel?: "h2" | "h3" };

export function ArticleList({ articles, emptyMessage, headingLevel }: Props) {
  if (articles.length === 0) {
    return (
      <p className="mt-10 rounded-2xl border border-dashed border-charcoal/30 p-8 text-center">{emptyMessage}</p>
    );
  }

  return (
    <ul className="mt-10 grid gap-6 md:grid-cols-2">
      {articles.map((article) => (
        <li key={article.slug}>
          <ArticleCard article={article} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
