import type { Metadata } from "next";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { getAllArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Wobble Doodle의 모든 글: 실험, 노트, 만들기, 그리고 실수의 기록.",
};

export default function BlogPage() {
  const articles = getAllArticles();

  return (
    <>
      <h1 className="font-display text-4xl font-extrabold tracking-tight">Blog</h1>
      <p className="mt-3 text-charcoal/80">실험하고, 부수고, 배운 것들의 기록.</p>
      {articles.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-charcoal/30 p-8 text-center">
          아직 발행된 글이 없어요. 곧 첫 낙서가 올라올 거예요.
        </p>
      ) : (
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {articles.map((article) => (
            <li key={article.slug}>
              <ArticleCard article={article} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
