import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrushUnderline, WobblyLine } from "@/components/doodles/Doodles";
import { SectionTitle } from "@/components/home/SectionTitle";
import { CATEGORIES, CATEGORY_LABELS, type Category } from "@/lib/categories";

// Each category's own color is the pastel cloud inside its illustration;
// the underline is lavender for all four.
const TOPICS: Record<
  Category,
  { image: string; width: number; height: number; note: string }
> = {
  "wobble-lab": {
    image: "/images/decorations/home/topic-explore.png",
    width: 311,
    height: 203,
    note: "실험하고, 측정하고, 직접 확인한 이야기",
  },
  "doodle-notes": {
    image: "/images/decorations/home/topic-learn.png",
    width: 308,
    height: 204,
    note: "배우고 정리한 개발과 기술 이야기",
  },
  playground: {
    image: "/images/decorations/home/topic-build.png",
    width: 313,
    height: 203,
    note: "만들고 적용해 본 작업과 도구들",
  },
  oops: {
    image: "/images/decorations/home/topic-reflect.png",
    width: 313,
    height: 203,
    note: "예상대로 되지 않았던 시행착오와 회고",
  },
};

export function Topics() {
  return (
    <section aria-labelledby="topics-heading" className="mt-30">
      <SectionTitle
        id="topics-heading"
        title="Topics."
        note="네 가지 방식으로 끄적이고 있어요."
      />
      <ul className="relative mt-6 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-6">
        <WobblyLine className="-top-9 left-1/2 hidden w-[180px] -translate-x-1/2 lg:block" />
        {CATEGORIES.map((category) => {
          const topic = TOPICS[category];
          return (
            <li key={category}>
              <Link
                href={`/category/${category}`}
                className="group flex flex-col items-center text-center"
              >
                <Image
                  src={topic.image}
                  alt=""
                  width={topic.width}
                  height={topic.height}
                  sizes="(min-width: 1024px) 220px, 45vw"
                  className="aspect-[3/2] h-auto w-full max-w-[220px] object-contain transition group-hover:-translate-y-1"
                />
                <span className="mt-2 inline-flex items-center gap-1 font-display text-xl font-black sm:text-[22px]">
                  <span className="relative isolate">
                    {CATEGORY_LABELS[category]}
                    <BrushUnderline className="-bottom-1.5 -inset-x-1.5 -z-10 h-2.5" />
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-4 max-w-[9rem] text-[15px] leading-[1.6] text-ink/80 break-keep sm:text-base">
                  {topic.note}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
