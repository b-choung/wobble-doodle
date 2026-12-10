import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogListing } from "@/components/blog/BlogListing";
import { CATEGORIES, CATEGORY_DESCRIPTIONS, CATEGORY_LABELS, isCategory } from "@/lib/categories";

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
  return <BlogListing category={category} page={1} />;
}
