import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  CATEGORY_COLORS,
  CATEGORY_SHADOWS,
} from "@/components/blog/CategoryBadge";
import {
  AccentRays,
  BrushUnderline,
  CloudHighlight,
} from "@/components/doodles/Doodles";
import { DoodleDivider } from "@/components/layout/DoodleDivider";
import { CATEGORIES, CATEGORY_LABELS, type Category } from "@/lib/categories";
import { FEED_TYPES } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Wobble Doodle은 코드, AI, 그리고 호기심 가득한 실험을 위한 놀이터입니다.",
  alternates: { canonical: "/about", types: FEED_TYPES },
};

// Labels and slugs come from lib/categories; only the About wording and art live here.
const CONTENTS: Record<
  Category,
  { desc: string; keywords: string[]; icon: string; card: string; tag: string }
> = {
  "wobble-lab": {
    desc: "호기심에서 시작된 기술 탐구와 실험",
    keywords: ["기술 탐구", "가설 검증", "실험"],
    icon: "/images/decorations/about/icon-lab.png",
    card: "border-lavender bg-lavender/15",
    tag: "bg-lavender/55",
  },
  "doodle-notes": {
    desc: "하나씩 쌓아가는 개발 지식과 학습 기록",
    keywords: ["개념 이해", "지식 정리", "학습"],
    icon: "/images/decorations/about/icon-notes.png",
    card: "border-butter bg-butter/20",
    tag: "bg-butter/80",
  },
  playground: {
    desc: "엉뚱한 아이디어를 현실로 만드는 작은 프로젝트",
    keywords: ["아이디어", "프로젝트", "제작"],
    icon: "/images/decorations/about/icon-playground.png",
    card: "border-lime bg-lime/15",
    tag: "bg-lime/60",
  },
  oops: {
    desc: "예상 밖의 결과와 실패에서 발견한 것들",
    keywords: ["실패", "문제 해결", "회고"],
    icon: "/images/decorations/about/icon-oops.png",
    card: "border-peach bg-peach/15",
    tag: "bg-peach/55",
  },
};

/** Section heading in a cloud highlight of the section's color, with accent rays at its top right. */
function Heading({
  color,
  children,
  accent = false,
}: {
  color: "peach" | "sky" | "butter" | "lavender" | "lime";
  children: ReactNode;
  accent?: boolean;
}) {
  return (
    <h2 className="relative w-fit font-display text-[28px] font-black tracking-[-0.02em] sm:text-[32px]">
      <CloudHighlight color={color} className="-rotate-1 px-[0.2em]">
        {children}
      </CloudHighlight>
      {accent && <AccentRays className="-right-5 -top-3 w-7 rotate-60" />}
    </h2>
  );
}

/** Illustrations are decorative; they keep their own ratio and never grow past their file size. */
function Art({
  src,
  width,
  height,
  className = "",
}: {
  src: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt=""
      width={width}
      height={height}
      className={`h-auto object-contain ${className}`}
    />
  );
}

export default function AboutPage() {
  return (
    <>
      {/* Hero: Butter + Sky */}
      <section className="grid items-center gap-8 md:grid-cols-2 lg:grid-cols-[2fr_3fr] lg:gap-12">
        <div>
          <h1 className="relative font-display text-[42px] font-black leading-[1.15] tracking-[-0.03em] md:text-[40px] lg:text-[52px]">
            <AccentRays className="-left-4 -top-3 w-8 rotate-[-40deg]" />A
            little{" "}
            <span className="relative isolate inline-block">
              wobbly,
              <BrushUnderline
                color="butter"
                className="-inset-x-1 bottom-[0.02em] -z-10 h-[0.4em]"
              />
            </span>
            <br />a lot{" "}
            <CloudHighlight color="sky" className="rotate-1">
              curious.
            </CloudHighlight>
          </h1>
          <p className="mt-6 text-[17px] leading-[1.7] break-keep sm:text-lg">
            안녕하세요! 이곳은 만들고, 부수고, 끄적이는 작은 실험 노트입니다.
          </p>
          <a
            href="/images/decorations/banner.png"
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-6 inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full border-[1.5px] border-ink bg-butter px-4 font-display text-sm sm:px-6 sm:text-[15px] font-extrabold transition motion-safe:hover:-translate-y-0.5"
          >
            Wobble Doodle — Make. Break. Doodle.
            <span className="sr-only"> (배너 이미지, 새 탭)</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
        <Art
          src="/images/decorations/about/about-hero.png"
          width={575}
          height={280}
          className="mx-auto w-full max-w-[575px]"
        />
      </section>

      {/* Why Wobble Doodle?: Peach */}
      <section className="mt-16 grid gap-8 md:mt-20 lg:grid-cols-[2fr_3fr] lg:gap-0">
        <div className="lg:pr-8">
          <Heading color="peach">Why Wobble Doodle?</Heading>
          <dl className="mt-6 space-y-3 text-[17px]">
            <div className="border-l-4 border-[#D6EDF8] pl-3">
              <dt className="inline font-display font-extrabold">Wobble</dt>
              <dd className="inline"> — 흔들리다, 비틀거리다.</dd>
            </div>
            <div className="border-l-4 border-butter pl-3">
              <dt className="inline font-display font-extrabold">Doodle</dt>
              <dd className="inline"> — 자유롭게 낙서하다, 끄적이다.</dd>
            </div>
          </dl>
          <Art
            src="/images/decorations/about/bunny-why.png"
            width={257}
            height={83}
            className="mt-6 w-[220px]"
          />
        </div>
        <div className="space-y-4 leading-[1.8] break-keep lg:border-l lg:border-line lg:pl-10">
          <p>
            무언가를 배우고 만드는 과정은 언제나 반듯하지는 않습니다. 예상치
            못한 에러를 만나기도 하고, 꽤 괜찮다고 생각했던 아이디어가 엉뚱한
            방향으로 흘러가기도 하니까요. 하지만 그런 과정에서 오히려 재미있는
            발견이 시작된다고 생각합니다.
          </p>
          <p>
            조금 비틀거려도, 엉뚱한 낙서에서 시작해도 괜찮은 곳.
            <br />
            낯선 것을 시도하고, 실수하고, 고쳐 나가는 배움의 불완전함을, 계획
            없이 끄적이는 아이디어의 시작을 담은 곳.{" "}
            <strong>Wobble Doodle</strong>입니다.
          </p>
        </div>
      </section>

      {/* Behind the Doodles: Sky */}
      <section className="mt-16 grid items-center gap-8 md:mt-20 md:grid-cols-[11fr_9fr] lg:gap-4">
        <div>
          <Heading accent color="sky">
            Behind the Doodles
          </Heading>
          <p className="mt-6 leading-[1.8] break-keep sm:text-[17px]">
            저는 웹 프론트엔드 개발자로, 기술을 통해 재미있고 즐거운 경험을
            만드는 일에 관심이 많습니다. 인터랙션과 시각적 표현을 좋아하고,
            최근에는 AI와 AI-assisted Development를 비롯해 기존의 개발 영역을
            넘어 다양한 기술적 가능성을 탐구하고 있습니다. 새로운 기술을
            발견하면 직접 만들어 보고, 궁금한 것이 생기면 파고들고, 재미있는
            아이디어가 떠오르면 작은 프로젝트로 구현해 보는 것을 좋아합니다.
            이곳은 그 과정에서 생겨난 생각과 발견들을 모아두는 공간입니다.
          </p>
        </div>
        <Art
          src="/images/decorations/about/about-behind.png"
          width={402}
          height={249}
          className="mx-auto w-full max-w-[425px]"
        />
      </section>

      {/* What's Inside?: Butter */}
      <section className="mt-16 md:mt-20">
        <Heading color="butter">What&apos;s Inside?</Heading>
        <ul className="mt-8 grid gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const { desc, keywords, icon, card, tag } = CONTENTS[category];
            return (
              <li key={category}>
                <article
                  className={`relative flex h-full flex-col items-center rounded-[22px] border-[1.5px] px-4 pb-5 pt-4 text-center ${card} ${CATEGORY_SHADOWS[category]} transition has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-ink motion-safe:hover:-translate-y-0.5`}
                >
                  <Art
                    src={icon}
                    width={180}
                    height={85}
                    className="h-[84px] w-auto"
                  />
                  <h3 className="mt-2">
                    {/* The ::after overlay makes the whole card a link to the category listing. */}
                    <span
                      className={`inline-block rounded-full px-3.5 py-0.5 font-display text-xl font-black after:absolute after:inset-0 after:rounded-[22px] focus-visible:outline-none! ${CATEGORY_COLORS[category]}`}
                    >
                      {CATEGORY_LABELS[category]}
                    </span>
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] break-keep">
                    {desc}
                  </p>
                  <ul
                    aria-label="키워드"
                    className="mt-auto flex flex-wrap justify-center gap-1.5 pt-4"
                  >
                    {keywords.map((keyword) => (
                      <li
                        key={keyword}
                        className={`rounded-full px-2.5 py-1 text-[13px] font-bold ${tag}`}
                      >
                        {keyword}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ul>
        <p className="mt-8 leading-[1.7] break-keep md:text-center">
          잘 정리된 기술 지식부터 아직 답을 찾지 못한 질문까지, 다양한 형태의
          기록이 이곳에 쌓여갈 예정입니다.
        </p>
      </section>

      {/* Stay Curious.: Lavender */}
      <section className="mt-16 grid items-center gap-8 md:mt-20 lg:grid-cols-[7fr_13fr] lg:gap-0">
        <div className="lg:pr-10">
          <Heading color="lavender">Stay Curious.</Heading>
          <Art
            src="/images/decorations/about/bunny-rest.png"
            width={281}
            height={98}
            className="mt-4 w-[220px]d w-full"
          />
        </div>
        <p className="leading-[1.8] break-keep lg:border-l lg:border-line lg:py-2 lg:pl-10">
          이곳의 모든 기록이 완벽한 정답일 필요는 없다고 생각합니다. 어제의
          생각이 오늘은 달라질 수도 있고, 실패한 실험이 내일의 새로운 아이디어가
          될 수도 있으니까요. 완벽함보다는 호기심을, 정답보다는 탐구를,
          망설임보다는 작은 시도를 선택하려 합니다. 그러니 가볍게 둘러보고,
          재미있는 무언가를 발견하고 가시길 바랍니다.
        </p>
      </section>

      {/* Old Footstep: Lime · Closing quote: Peach */}
      <div className="mt-16 grid items-center gap-12 md:mt-20 lg:grid-cols-[9fr_11fr] lg:gap-0">
        <section className="lg:pr-8">
          <Heading color="lime">Old Footstep</Heading>
          <div className="mt-6 flex items-center gap-3">
            <Art
              src="/images/decorations/about/old-footstep.png"
              width={81}
              height={58}
              className="w-14 shrink-0"
            />
            <a
              href="https://lunabright.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 -ml-3 items-center gap-2 rounded-full border-[1.5px] border-ink bg-surface px-5 text-[15px] transition hover:bg-butter"
            >
              <span>
                <strong className="font-display">Luna Log</strong> (지난 기술
                블로그 / 2021-2023)
                <span className="sr-only"> (새 탭)</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </section>
        <div className="relative flex justify-center lg:border-l lg:border-line lg:pl-10">
          <p className="relative -rotate-5 text-center font-display text-lg font-black leading-[1.4] sm:text-xl">
            <CloudHighlight color="peach" className="px-5 py-5 sm:px-7">
              Make things. Break things.
              <br />
              Learn something. Write it down.
              <br />
              That&apos;s what Wobble Doodle is all about!
            </CloudHighlight>
            <AccentRays className="-left-2 -top-2 w-10 -rotate-[40deg]" />
          </p>
        </div>
      </div>

      <DoodleDivider color="lime" />
    </>
  );
}
