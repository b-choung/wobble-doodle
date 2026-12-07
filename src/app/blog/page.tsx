import type { Metadata } from "next";
import { ArticleList } from "@/components/blog/ArticleList";
import { CategoryFilter } from "@/components/navigation/CategoryFilter";
import { getAllArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Wobble Doodle의 모든 글: 실험, 노트, 만들기, 그리고 실수의 기록.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <h1 className="font-display text-4xl font-extrabold tracking-tight">Blog</h1>
      <p className="mt-3 text-charcoal/80">실험하고, 부수고, 배운 것들의 기록.</p>
      <CategoryFilter />
      <ArticleList articles={getAllArticles()} emptyMessage="아직 발행된 글이 없어요. 곧 첫 낙서가 올라올 거예요." />
    </>
  );
}
