import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Wobble Doodle은 코드, AI, 그리고 호기심 가득한 실험을 위한 놀이터입니다.",
  alternates: { canonical: "/about" },
};

// Values from docs/brand.md §4.
const VALUES = [
  { name: "Curiosity", text: "낯선 기술에도 호기심을 잃지 않고 탐구합니다." },
  { name: "Experimentation", text: "직접 만들고, 테스트하고, 시도하면서 배웁니다." },
  { name: "Creativity", text: "아이디어와 기술을 재미있게 조합하는 방법을 찾습니다." },
  { name: "Documentation", text: "결과만이 아니라 과정을 기록합니다." },
];

export default function AboutPage() {
  return (
    <div className="max-w-[68ch]">
      <h1 className="font-display text-4xl font-extrabold tracking-tight">About</h1>

      {/* TODO: replace with the author's own introduction. */}
      <p className="mt-6 text-lg leading-relaxed">
        안녕하세요! 이곳은 만들고, 부수고, 끄적이는 작은 실험 노트입니다. (임시 소개 문구예요. 곧 진짜 이야기로
        바뀔 예정입니다.)
      </p>

      <h2 className="mt-12 font-display text-2xl font-extrabold">Wobble Doodle이라는 이름</h2>
      <p className="mt-4 leading-relaxed">
        <strong>Wobble</strong>은 낯선 것을 시도하고, 실수하고, 고쳐 나가는 배움의 불완전함을, <strong>Doodle</strong>은
        계획 없이 끄적이는 아이디어의 시작을 뜻합니다. 아이디어는 완벽하지 않아도 탐구할 가치가 있고, 작고 엉성한
        실험이 의미 있는 무언가가 될 수 있다는 믿음을 담았습니다.
      </p>

      <h2 className="mt-12 font-display text-2xl font-extrabold">소중히 여기는 것</h2>
      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
        {VALUES.map(({ name, text }) => (
          <div key={name} className="rounded-2xl border border-charcoal/15 bg-white/50 p-5">
            <dt className="font-display font-extrabold">{name}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-charcoal/85">{text}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-12 font-display text-xl font-extrabold">Make things. Break things. Learn something. Write it down.</p>
    </div>
  );
}
