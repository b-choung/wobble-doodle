import Link from "next/link";
import { CATEGORY_LABELS, type Category } from "@/lib/categories";

export const CATEGORY_COLORS: Record<Category, string> = {
  "wobble-lab": "bg-lavender",
  "doodle-notes": "bg-butter",
  playground: "bg-lime",
  oops: "bg-peach",
};

const BASE = "inline-block rounded-full border border-charcoal/20 px-3 py-0.5 text-xs font-bold";

export function CategoryBadge({ category, link = false }: { category: Category; link?: boolean }) {
  const className = `${BASE} ${CATEGORY_COLORS[category]}`;
  if (!link) return <span className={className}>{CATEGORY_LABELS[category]}</span>;
  return (
    <Link href={`/category/${category}`} className={`${className} hover:border-charcoal`}>
      {CATEGORY_LABELS[category]}
    </Link>
  );
}
