import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  AccentRays,
  CloudHighlight,
  CurlyArrow,
} from "@/components/doodles/Doodles";

export function Hero() {
  return (
    <section className="grid items-center gap-8 pt-2 md:grid-cols-[auto_1fr] md:gap-0">
      {/* Above the illustration, whose transparent edge tucks under this column. */}
      <div className="relative z-10">
        <p className="-rotate-2 font-hand text-[22px] font-bold text-ink/85 lg:text-2xl">
          A little wobbly, a lot curious.
        </p>
        <h1 className="relative mt-4 w-fit font-display text-[46px] font-black leading-[1.12] tracking-[-0.03em] sm:text-6xl md:text-[54px] lg:text-[66px]">
          <span className="md:whitespace-nowrap">
            <CloudHighlight color="lavender" className="-rotate-3">
              Make.
            </CloudHighlight>{" "}
            <span className="relative inline-block">
              <CloudHighlight color="butter" className="rotate-2">
                Break.
              </CloudHighlight>
              <AccentRays className="-right-[0.46em] -top-[0.25em] w-[0.6em] rotate-45" />
            </span>
          </span>
          <br />
          <span className="relative ml-[0.5em] inline-block">
            <CloudHighlight color="lavender" className="-rotate-2">
              Doodle.
            </CloudHighlight>
            <CurlyArrow className="-right-[1.45em] top-[0.3em] w-[1.15em]" />
          </span>
        </h1>
        <p className="mt-7 text-[17px] leading-relaxed sm:text-lg">
          코드와 AI, 그리고 호기심에서 시작된
          <br />
          실험과 배움의 기록.
        </p>
        <Link
          href="/blog"
          className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-ink bg-ink px-6 font-bold text-paper transition hover:-translate-y-0.5"
        >
          모든 글 보기
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <Image
        src="/images/home/hero-workspace.png"
        alt=""
        width={697}
        height={362}
        priority
        sizes="(min-width: 1024px) 680px, (min-width: 768px) 60vw, 100vw"
        className="h-auto w-full max-w-none object-contain md:-ml-10 md:w-[calc(100%+2.5rem)] lg:-ml-28 lg:w-[calc(100%+9rem)]"
      />
    </section>
  );
}
