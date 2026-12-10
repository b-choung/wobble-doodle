import Image from "next/image";
import { ArrowUpRight, Monitor } from "lucide-react";
import { AccentRays, CloudBackground } from "@/components/doodles/Doodles";

const LINK_CLASS =
  "inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-ink px-5 text-base font-bold transition hover:-translate-y-0.5 sm:px-6";

function GitHubMark() {
  // GitHub mark (Octicons, MIT). Lucide no longer ships brand icons.
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="h-5 w-5 fill-current"
    >
      <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
    </svg>
  );
}

export function MoreThanDoodles() {
  return (
    <section
      aria-labelledby="more-than-doodles-heading"
      className="relative isolate mb-10 mt-24 flex flex-col gap-6 px-7 pb-36 pt-10 sm:px-11 md:pb-10 md:pr-48 lg:min-h-[180px] lg:flex-row lg:items-center lg:gap-8 lg:py-8"
    >
      <CloudBackground />

      <div className="lg:flex-1">
        <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[oklch(from_var(--color-lavender)_0.5_0.15_h)]">
          Behind the doodles
        </p>
        <h2
          id="more-than-doodles-heading"
          className="relative mt-1 w-fit -rotate-1 font-display text-[32px] font-black tracking-[-0.03em] sm:text-4xl lg:text-[34px]"
        >
          More than doodles.
          <AccentRays className="-right-5 -top-3 w-8 rotate-[30deg]" />
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed">
          이곳에 생각을 기록하고,
          <br />
          다른 곳에서는 무언가를 만들고 있어요.
        </p>
      </div>

      <ul className="flex flex-wrap gap-3 sm:gap-5 lg:h-20 lg:items-center lg:border-l lg:border-ink/20 lg:pl-8">
        <li>
          <a
            href="https://github.com/b-choung"
            target="_blank"
            rel="noopener noreferrer"
            className={`${LINK_CLASS} bg-surface`}
          >
            <GitHubMark />
            GitHub
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">(새 탭에서 열림)</span>
          </a>
        </li>
        <li>
          <a
            href="https://bchoung.netlify.app"
            target="_blank"
            rel="noopener noreferrer"
            className={`${LINK_CLASS} bg-lavender`}
          >
            <Monitor className="h-5 w-5" aria-hidden="true" />
            Portfolio
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">(새 탭에서 열림)</span>
          </a>
        </li>
      </ul>

      <Image
        src="/images/decorations/home/footer-peeking-bunny.png"
        alt=""
        width={1276}
        height={579}
        sizes="180px"
        className="pointer-events-none absolute -bottom-20 right-10 h-auto w-[170px] object-contain lg:w-[180px]"
      />
    </section>
  );
}
