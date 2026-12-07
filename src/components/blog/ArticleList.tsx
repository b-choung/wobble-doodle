import { ArticleCard } from "@/components/blog/ArticleCard";
import type { Article } from "@/lib/content";

export function ArticleList({ articles, emptyMessage }: { articles: Article[]; emptyMessage: string }) {
  if (articles.length === 0) {
    return (
      <p className="mt-10 rounded-2xl border border-dashed border-charcoal/30 p-8 text-center">{emptyMessage}</p>
    );
  }

  return (
    <ul className="mt-10 grid gap-6 md:grid-cols-2">
      {articles.map((article) => (
        <li key={article.slug}>
          <ArticleCard article={article} />
        </li>
      ))}
    </ul>
  );
}
