import type { Metadata } from "next";
import Image from "next/image";
import { CATEGORY_COLORS } from "@/components/blog/CategoryBadge";
import {
  CATEGORIES,
  CATEGORY_DESCRIPTIONS,
  CATEGORY_LABELS,
  type Category,
} from "@/lib/categories";

export const metadata: Metadata = {
  title: "About",
  description:
    "Wobble Doodle은 코드, AI, 그리고 호기심 가득한 실험을 위한 놀이터입니다.",
  alternates: { canonical: "/about" },
};

// Icons and labels come from lib/categories; only the About wording lives here.
const CONTENTS: Record<Category, string> = {
  "wobble-lab": "호기심에서 시작된 기술 탐구와 실험",
  "doodle-notes": "하나씩 쌓아가는 개발 지식과 학습 기록",
  playground: "엉뚱한 아이디어를 현실로 만드는 작은 프로젝트",
  oops: "예상 밖의 결과와 실패에서 발견한 것들",
};

export default function AboutPage() {
  return (
    <div className="max-w-[68ch]">
      <h1 className="font-display text-4xl font-extrabold tracking-tight">
        About
      </h1>
      <p className="font-display font-extrabold">
        A little wobbly, a lot curious.
      </p>
      <p className="mt-6 text-lg leading-relaxed">
        안녕하세요! 이곳은 만들고, 부수고, 끄적이는 작은 실험 노트입니다.
      </p>
      <div>
        <Image
          src="/banner.svg"
          alt="Wobble Doodle — Make. Break. Doodle."
          width={680}
          height={310}
        />
      </div>
      <h2 className="mt-12 font-display text-2xl font-extrabold">
        Why Wobble Doodle?
      </h2>
      <p className="mt-4 leading-relaxed">
        <strong>Wobble</strong> — 흔들리다, 비틀거리다. <br />
        <strong>Doodle</strong> — 자유롭게 낙서하다, 끄적이다. <br />
        <br />
        무언가를 배우고 만드는 과정은 언제나 반듯하지는 않습니다. 예상치 못한
        에러를 만나기도 하고, 꽤 괜찮다고 생각했던 아이디어가 엉뚱한 방향으로
        흘러가기도 하니까요. 하지만 그런 과정에서 오히려 재미있는 발견이
        시작된다고 생각합니다. <br />
        <br />
        조금 비틀거려도, 엉뚱한 낙서에서 시작해도 괜찮은 곳. <br />
        낯선 것을 시도하고, 실수하고, 고쳐 나가는 배움의 불완전함을, 계획 없이
        끄적이는 아이디어의 시작을 담은 곳.
        <br />
        <strong>Wobble Doodle</strong>
        입니다.
      </p>
      <h2 className="mt-12 font-display text-2xl font-extrabold">
        Behind the Doodles
      </h2>
      <p className="mt-4 leading-relaxed">
        저는 웹 프론트엔드 개발자로, 기술을 통해 재미있고 즐거운 경험을 만드는
        일에 관심이 많습니다. 인터랙션과 시각적 표현을 좋아하고, 최근에는 AI와
        AI-assisted Development를 비롯해 기존의 개발 영역을 넘어 다양한 기술적 가능성을
        탐구하고 있습니다. 새로운 기술을 발견하면 직접 만들어 보고, 궁금한 것이
        생기면 파고들고, 재미있는 아이디어가 떠오르면 작은 프로젝트로 구현해
        보는 것을 좋아합니다. 이곳은 그 과정에서 생겨난 생각과 발견들을 모아두는
        공간입니다.
      </p>
      <h2 className="mt-12 font-display text-2xl font-extrabold">
        What&apos;s Inside?
      </h2>
      <ul className="mt-4 space-y-2 leading-relaxed">
        {CATEGORIES.map((category) => {
          const Icon = CATEGORY_DESCRIPTIONS[category].icon;
          return (
            <li key={category} className="block">
              <strong
                className={`mr-2 inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-3 py-0.5 ${CATEGORY_COLORS[category]}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {CATEGORY_LABELS[category]}
              </strong>
              {CONTENTS[category]}
            </li>
          );
        })}
      </ul>
      <p className="mt-4 leading-relaxed">
        잘 정리된 기술 지식부터 아직 답을 찾지 못한 질문까지, 다양한 형태의
        기록이 이곳에 쌓여갈 예정입니다.
      </p>
      <h2 className="mt-12 font-display text-2xl font-extrabold">
        Stay Curious.
      </h2>
      <p className="mt-4 leading-relaxed">
        이곳의 모든 기록이 완벽한 정답일 필요는 없다고 생각합니다. 어제의 생각이
        오늘은 달라질 수도 있고, 실패한 실험이 내일의 새로운 아이디어가 될 수도
        있으니까요. 완벽함보다는 호기심을, 정답보다는 탐구를, 망설임보다는 작은
        시도를 선택하려 합니다. 그러니 가볍게 둘러보고, 재미있는 무언가를
        발견하고 가시길 바랍니다.
      </p>
      <h2 className="mt-12 font-display text-2xl font-extrabold">
        Old Footstep
      </h2>
      <p className="mt-4 leading-relaxed">
        <a
          href="https://lunabright.netlify.app"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-2xl hover:bg-butter"
        >
          <strong>Luna Log</strong> (지난 기술 블로그 / 2021-2023)
        </a>
      </p>
      <br />
      <br />
      <p className="mt-12 font-display text-xl font-extrabold">
        Make things. Break things. Learn something. Write it down.
        <br />
        That&apos;s what Wobble Doodle is all about!
      </p>
    </div>
  );
}
