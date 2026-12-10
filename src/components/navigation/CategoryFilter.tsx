import Link from "next/link";
import { BookOpen, CircleHelp, FlaskConical, Monitor, type LucideIcon } from "lucide-react";
import { CATEGORY_COLORS } from "@/components/blog/CategoryBadge";
import { AccentRays } from "@/components/doodles/Doodles";
import { CATEGORIES, CATEGORY_LABELS, type Category } from "@/lib/categories";

const ICONS: Record<Category, LucideIcon> = {
  "wobble-lab": FlaskConical,
  "doodle-notes": BookOpen,
  playground: Monitor,
  oops: CircleHelp,
};

/**
 * Link-based category filter; `current` is undefined on the all-articles listing.
 * Each link goes to page 1 of its listing, so no stale page number survives a filter change.
 */
export function CategoryFilter({ current, counts }: { current?: Category; counts: Record<Category, number> }) {
  const total = CATEGORIES.reduce((sum, category) => sum + counts[category], 0);
  const items = [
    { href: "/blog", label: "전체", category: undefined, count: total },
    ...CATEGORIES.map((category) => ({
      href: `/category/${category}`,
      label: CATEGORY_LABELS[category],
      category,
      count: counts[category],
    })),
  ];

  return (
    <nav aria-label="카테고리 필터" className="mt-10">
      <ul className="flex flex-wrap gap-3">
        {items.map(({ href, label, category, count }) => {
          const active = category === current;
          const Icon = category && ICONS[category];
          const activeColor = category ? CATEGORY_COLORS[category] : "bg-butter";
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex min-h-12 items-center gap-2 rounded-full px-5 font-display text-[15px] font-extrabold transition-colors ${
                  active ? `border-2 border-ink ${activeColor}` : "border-[1.5px] border-line bg-surface hover:border-ink"
                }`}
              >
                {active && <AccentRays className="-left-3 -top-4 w-6 -rotate-[40deg]" />}
                {Icon && <Icon className="h-5 w-5" aria-hidden="true" />}
                {label}
                <span className="text-xs font-bold text-ink/65">
                  {count}
                  <span className="sr-only">개</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
