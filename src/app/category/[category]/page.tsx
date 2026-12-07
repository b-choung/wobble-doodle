import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleList } from "@/components/blog/ArticleList";
import { CategoryFilter } from "@/components/navigation/CategoryFilter";
import {
  CATEGORIES,
  CATEGORY_DESCRIPTIONS,
  CATEGORY_LABELS,
  isCategory,
} from "@/lib/categories";
import { getArticlesByCategory } from "@/lib/content";

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: PageProps<"/category/[category]">): Promise<Metadata> {
  const { category } = await params;
  if (!isCategory(category)) return {};
  return {
    title: CATEGORY_LABELS[category],
    description: CATEGORY_DESCRIPTIONS[category].desc,
    alternates: { canonical: `/category/${category}` },
  };
}

export default async function CategoryPage({
  params,
}: PageProps<"/category/[category]">) {
  const { category } = await params;
  if (!isCategory(category)) notFound();

  return (
    <>
      <h1 className="font-display text-4xl font-extrabold tracking-tight">
        {CATEGORY_LABELS[category]}
      </h1>
      <p className="mt-3 text-charcoal/80">
        {CATEGORY_DESCRIPTIONS[category].desc}
      </p>
      <CategoryFilter current={category} />
      <ArticleList
        articles={getArticlesByCategory(category)}
        emptyMessage="아직 이 카테고리에 발행된 글이 없어요."
      />
    </>
  );
}
