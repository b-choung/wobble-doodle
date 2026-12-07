import Link from "next/link";
import { NavLinks } from "@/components/navigation/NavLinks";
import { CATEGORIES, CATEGORY_LABELS } from "@/lib/categories";

const NAV_ITEMS = [
  { href: "/blog", label: "Blog" },
  ...CATEGORIES.map((category) => ({ href: `/category/${category}`, label: CATEGORY_LABELS[category] })),
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-charcoal/15">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-5 py-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="group relative inline-block w-fit font-display text-2xl font-extrabold tracking-tight">
          Wobble Doodle
          <svg
            aria-hidden="true"
            viewBox="0 0 120 8"
            preserveAspectRatio="none"
            className="absolute -bottom-1.5 left-0 h-2 w-full text-lavender transition-transform duration-300 group-hover:-rotate-1"
          >
            <path
              d="M2 5 Q 12 1, 22 5 T 42 5 T 62 5 T 82 5 T 102 5 T 118 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </Link>
        <nav aria-label="주요 메뉴">
          <NavLinks items={NAV_ITEMS} />
        </nav>
      </div>
    </header>
  );
}
