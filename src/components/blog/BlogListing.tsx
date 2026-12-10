import Image from "next/image";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/blog/PostCard";
import {
  AccentRays,
  CloudHighlight,
  LongWave,
} from "@/components/doodles/Doodles";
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
      <BlogHero category={category} />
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

function BlogHero({ category }: { category?: Category }) {
  return (
    <section className="grid items-center gap-6 md:grid-cols-[2fr_3fr] md:gap-4">
      <div className="relative z-10">
        <p className="-rotate-2 font-hand text-[22px] font-bold text-ink/85 sm:text-2xl lg:text-[26px]">
          A little wobbly, a lot curious.
        </p>
        <h1 className="relative mt-3 w-fit font-display text-[60px] font-black leading-[1.05] tracking-[-0.03em] sm:text-7xl md:text-[80px] lg:text-[100px]">
          <CloudHighlight color="lavender" className="-rotate-2">
            Blog.
          </CloudHighlight>
          {category && (
            <span className="sr-only"> {CATEGORY_LABELS[category]}</span>
          )}
          <AccentRays className="-right-[0.45em] -top-[0.2em] w-[0.42em] rotate-[60deg]" />
        </h1>
        <p className="mt-6 text-[17px] leading-[1.7] break-keep sm:text-lg">
          {category ? (
            CATEGORY_DESCRIPTIONS[category].desc
          ) : (
            <>
              코드, 실험, 도구, 그리고 배움의 기록.
              <br />
              조금 삐뚤어도 괜찮은, 나만의 개발 노트.
            </>
          )}
        </p>
      </div>
      {/* The art has an opaque off-white backdrop. Multiply tints it toward Paper and keeps
          the lavender cloud; the masked edges hide the rectangle's outline. */}
      <Image
        src="/images/blog/blog-hero.png"
        alt=""
        width={573}
        height={282}
        priority
        sizes="(min-width: 1024px) 573px, (min-width: 768px) 58vw, 100vw"
        className="mx-auto h-auto w-full max-w-[573px] mix-blend-multiply [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent),linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)]"
      />
    </section>
  );
}

/** Long lavender squiggle with the peeking bunny, closing the listing above the footer. */
function DoodleDivider() {
  return (
    <div aria-hidden="true" className="relative mt-14 h-24 sm:h-28">
      <LongWave className="inset-x-0 bottom-3 h-4 w-full" />
      <Image
        src="/images/home/footer-peeking-bunny.png"
        alt=""
        width={261}
        height={152}
        sizes="160px"
        className="absolute -bottom-1 right-3 h-auto w-[120px] sm:w-[160px]"
      />
    </div>
  );
}
