import Link from "next/link";
import { CATEGORY_LABELS, type Category } from "@/lib/categories";

export const CATEGORY_COLORS: Record<Category, string> = {
  "wobble-lab": "bg-lavender",
  "doodle-notes": "bg-butter",
  playground: "bg-lime",
  oops: "bg-peach",
};

/** Solid offset "paper" under a card, in the category color. Full class names so Tailwind sees them. */
export const CATEGORY_SHADOWS: Record<Category, string> = {
  "wobble-lab": "shadow-[0_7px_0_var(--color-lavender)]",
  "doodle-notes": "shadow-[0_7px_0_var(--color-butter)]",
  playground: "shadow-[0_7px_0_var(--color-lime)]",
  oops: "shadow-[0_7px_0_var(--color-peach)]",
};

const BASE = "inline-block rounded-full font-bold";
const OUTLINED = "border border-ink/20 px-3 py-0.5 text-xs";
// Borderless pastel pill for card listings.
const SOFT = "px-3 py-1 text-[13px]";

export function CategoryBadge({
  category,
  link = false,
  soft = false,
}: {
  category: Category;
  link?: boolean;
  soft?: boolean;
}) {
  const className = `${BASE} ${soft ? SOFT : OUTLINED} ${CATEGORY_COLORS[category]}`;
  if (!link) return <span className={className}>{CATEGORY_LABELS[category]}</span>;
  return (
    <Link href={`/category/${category}`} className={`${className} hover:border-ink`}>
      {CATEGORY_LABELS[category]}
    </Link>
  );
}
