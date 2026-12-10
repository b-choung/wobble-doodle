import Image from "next/image";
import Link from "next/link";
import { CATEGORY_SHADOWS, CategoryBadge } from "@/components/blog/CategoryBadge";
import { articleImage } from "@/lib/categories";
import type { ArticleSummary } from "@/lib/content";
import { formatDate } from "@/lib/date";

/** Thumbnail card for the blog and category listings. Search keeps the text-only ArticleCard. */
export function PostCard({ article }: { article: ArticleSummary }) {
  return (
    <article
      className={`relative flex h-full flex-col rounded-[22px] border-[1.5px] border-ink bg-surface p-4 ${CATEGORY_SHADOWS[article.category]} transition has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-ink motion-safe:hover:-translate-y-0.5`}
    >
      {/* Thumbnails are 4:3, so contain never crops or letterboxes them. */}
      <Image
        src={articleImage(article)}
        alt=""
        width={1448}
        height={1086}
        sizes="(min-width: 1024px) 290px, (min-width: 640px) 45vw, 100vw"
        className="aspect-[4/3] w-full rounded-2xl object-contain"
      />
      <div className="mt-4 flex flex-1 flex-col">
        <div>
          <CategoryBadge category={article.category} soft />
        </div>
        <h2 className="mt-2.5 line-clamp-3 font-display text-[21px] font-extrabold leading-[1.4] break-keep">
          {/* The ::after overlay makes the whole card the link target; its own outline moves to the card. */}
          <Link
            href={`/blog/${article.slug}`}
            className="after:absolute after:inset-0 after:rounded-[22px] focus-visible:outline-none"
          >
            {article.title}
          </Link>
        </h2>
        <p className="mt-2 line-clamp-2 text-[15px] leading-[1.6] text-muted">{article.description}</p>
        <time dateTime={article.date} className="mt-auto block pt-4 text-[13px] text-muted">
          {formatDate(article.date)}
        </time>
      </div>
    </article>
  );
}
