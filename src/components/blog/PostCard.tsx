import Image from "next/image";
import Link from "next/link";
import { CATEGORY_SHADOWS, CategoryBadge } from "@/components/blog/CategoryBadge";
import { articleImage } from "@/lib/categories";
import type { ArticleSummary } from "@/lib/content";
import { formatDate } from "@/lib/date";

/**
 * Thumbnail card for the listings, on an offset in the article's category color.
 * "grid" (blog and categories) stacks the thumbnail over a category badge;
 * "row" (search results) puts the thumbnail beside the text from sm up and drops the badge.
 */
export function PostCard({ article, layout = "grid" }: { article: ArticleSummary; layout?: "grid" | "row" }) {
  const row = layout === "row";
  return (
    <article
      className={`relative flex h-full flex-col rounded-[22px] border-[1.5px] border-ink bg-surface p-4 ${CATEGORY_SHADOWS[article.category]} ${
        row ? "gap-4 sm:flex-row sm:gap-6 sm:p-3 sm:pr-6" : ""
      } transition has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-ink motion-safe:hover:-translate-y-0.5`}
    >
      {/* Thumbnails are 4:3, so contain never crops or letterboxes them. */}
      <Image
        src={articleImage(article)}
        alt=""
        width={1448}
        height={1086}
        sizes={row ? "(min-width: 1024px) 232px, (min-width: 640px) 184px, 100vw" : "(min-width: 1024px) 290px, (min-width: 640px) 45vw, 100vw"}
        className={`aspect-[4/3] rounded-2xl object-contain ${row ? "w-full sm:w-[184px] sm:shrink-0 lg:w-[232px]" : "w-full"}`}
      />
      <div className={`flex flex-1 flex-col ${row ? "sm:py-2" : "mt-4"}`}>
        {!row && (
          <div>
            <CategoryBadge category={article.category} soft />
          </div>
        )}
        <h2
          className={`font-display font-extrabold leading-[1.4] break-keep ${
            row ? "text-[21px] lg:text-[23px]" : "mt-2.5 line-clamp-3 text-[21px]"
          }`}
        >
          {/* The ::after overlay makes the whole card the link target; its own outline moves to the card. */}
          <Link
            href={`/blog/${article.slug}`}
            className="after:absolute after:inset-0 after:rounded-[22px] focus-visible:outline-none!"
          >
            {article.title}
          </Link>
        </h2>
        <p className={`mt-2 line-clamp-2 leading-[1.6] text-muted ${row ? "text-[15px] lg:text-base" : "text-[15px]"}`}>
          {article.description}
        </p>
        <time dateTime={article.date} className="mt-auto block pt-4 text-[13px] text-muted">
          {formatDate(article.date)}
        </time>
      </div>
    </article>
  );
}
