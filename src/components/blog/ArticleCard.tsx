import Link from "next/link";
import { CategoryBadge } from "@/components/blog/CategoryBadge";
import type { ArticleSummary } from "@/lib/content";
import { formatDate } from "@/lib/date";

export function ArticleCard({ article, headingLevel: Heading = "h2" }: { article: ArticleSummary; headingLevel?: "h2" | "h3" }) {
  return (
    <article className="relative rounded-2xl border border-charcoal/15 bg-white/50 p-6 transition hover:-translate-y-1 hover:rotate-[-0.4deg] hover:shadow-[4px_4px_0_var(--color-charcoal)]">
      <CategoryBadge category={article.category} />
      <Heading className="mt-3 font-display text-xl font-extrabold leading-snug break-keep">
        {/* The ::after overlay makes the whole card the link target. */}
        <Link href={`/blog/${article.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
          {article.title}
        </Link>
      </Heading>
      <p className="mt-2 text-charcoal/80">{article.description}</p>
      <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm text-charcoal/75">
        <time dateTime={article.date}>{formatDate(article.date)}</time>
        {article.tags.map((tag) => (
          <span key={tag}>#{tag}</span>
        ))}
      </div>
    </article>
  );
}
