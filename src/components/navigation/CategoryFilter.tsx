import Link from "next/link";
import { CATEGORIES, CATEGORY_LABELS, type Category } from "@/lib/categories";

const ITEMS = [
  { href: "/blog", label: "전체", category: undefined },
  ...CATEGORIES.map((category) => ({ href: `/category/${category}`, label: CATEGORY_LABELS[category], category })),
];

/** Link-based category filter; `current` is undefined on the all-articles page. */
export function CategoryFilter({ current }: { current?: Category }) {
  return (
    <nav aria-label="카테고리 필터" className="mt-6">
      <ul className="flex flex-wrap gap-2">
        {ITEMS.map(({ href, label, category }) => {
          const active = category === current;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold transition-colors ${
                  active ? "border-charcoal bg-charcoal text-cream" : "border-charcoal/25 hover:bg-butter"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
