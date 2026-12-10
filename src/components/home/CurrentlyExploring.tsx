import Image from "next/image";
import {
  AccentRays,
  BrushUnderline,
  DoodleCheckbox,
  MaskingTape,
  TornPaper,
} from "@/components/doodles/Doodles";
import { EXPLORING } from "@/lib/exploring";

export function CurrentlyExploring() {
  return (
    <section
      aria-labelledby="exploring-heading"
      className="relative isolate mt-24 grid gap-6 px-7 py-9 sm:px-11 lg:grid-cols-[36%_1fr] lg:gap-0"
    >
      <TornPaper />
      <MaskingTape className="-top-1 left-8 w-[70px] -rotate-6 opacity-40" />
      <AccentRays className="-top-1 -right-2 w-9 rotate-[30deg]" />

      <div className="lg:pr-6">
        <h2
          id="exploring-heading"
          className="-rotate-2 font-display text-[34px] font-black leading-tight tracking-[-0.03em]"
        >
          Currently
          <br />
          exploring...
        </h2>
        <div className="mt-3 flex items-end justify-between gap-3">
          <p className="whitespace-nowrap text-[15px] text-muted sm:text-base">
            요즘 특히 궁금한 것들.
          </p>
          <Image
            src="/images/decorations/home/exploring-binoculars.png"
            alt=""
            width={250}
            height={134}
            sizes="120px"
            className="h-auto w-[120px] object-contain"
          />
        </div>
      </div>

      <ul className="flex flex-col justify-center gap-5 border-t border-ink/20 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
        {EXPLORING.map(({ question, keyword }) => (
          <li key={keyword} className="flex items-start gap-3 text-[17px]">
            <DoodleCheckbox className="mt-0.5 h-[22px] w-[22px]" />
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="break-keep text-[15px]">{question}</span>
              <span className="relative isolate font-hand text-[18px] font-bold leading-none">
                {keyword}:
                <BrushUnderline className="-inset-x-1 -bottom-0.5 -z-10 h-[0.5em]" />
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
