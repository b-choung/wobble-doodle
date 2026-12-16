import { notFound } from "next/navigation";
import { PostCard } from "@/components/blog/PostCard";
import { DoodleDivider } from "@/components/layout/DoodleDivider";
import { PageHero } from "@/components/layout/PageHero";
import { CategoryFilter } from "@/components/navigation/CategoryFilter";
import { Pagination } from "@/components/navigation/Pagination";
import {
  CATEGORIES,
  CATEGORY_DESCRIPTIONS,
  CATEGORY_LABELS,
  type Category,
} from "@/lib/categories";
import { getAllArticles } from "@/lib/content";
import { PAGE_SIZE, pageCount } from "@/lib/pagination";

/**
 * The /blog listing, shared by the category pages and their later pages:
 * hero, category filter, a page of post cards, pagination and a doodle divider.
 * Calls notFound() for a page number past the end.
 */
export function BlogListing({
  category,
  page,
}: {
  category?: Category;
  page: number;
}) {
  const all = getAllArticles();
  const articles = category
    ? all.filter((article) => article.category === category)
    : all;
  const total = pageCount(articles.length);
  if (!Number.isInteger(page) || page < 1 || page > total) notFound();

  const counts = Object.fromEntries(
    CATEGORIES.map((c) => [
      c,
      all.filter((article) => article.category === c).length,
    ]),
  ) as Record<Category, number>;
  const shown = articles.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <PageHero
        eyebrow="A little wobbly, a lot curious."
        title="Blog."
        srSuffix={category && CATEGORY_LABELS[category]}
        description={
          category ? (
            CATEGORY_DESCRIPTIONS[category].desc
          ) : (
            <>
              코드, 실험, 도구, 그리고 배움의 기록.
              <br />
              조금 삐뚤어도 괜찮은, 나만의 개발 노트.
            </>
          )
        }
        image={{
          src: "/images/decorations/heros/blog-hero.png",
          width: 1790,
          height: 879,
          // The art has an opaque off-white backdrop. Multiply tints it toward Paper and keeps
          // the lavender cloud; the masked edges hide the rectangle's outline.
          className:
            "mix-blend-multiply [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent),linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)]",
        }}
      />
      <CategoryFilter current={category} counts={counts} />

      {shown.length === 0 ? (
        <div className="mt-10 rounded-[22px] border-[1.5px] border-dashed border-line px-6 py-12 text-center">
          <p className="font-hand text-3xl font-bold">
            Nothing doodled here yet.
          </p>
          <p className="mt-2 text-muted">아직 이곳에 기록된 이야기가 없어요.</p>
        </div>
      ) : (
        <ul className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((article) => (
            <li key={article.slug}>
              <PostCard article={article} />
            </li>
          ))}
        </ul>
      )}

      <Pagination
        base={category ? `/category/${category}` : "/blog"}
        current={page}
        total={total}
      />
      <DoodleDivider />
    </>
  );
}
