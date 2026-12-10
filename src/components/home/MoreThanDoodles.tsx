import type { CSSProperties } from "react";
import Image from "next/image";
import { Caveat } from "next/font/google";
import { ArrowUpRight, Monitor } from "lucide-react";

const caveat = Caveat({ subsets: ["latin"], display: "swap" });

// Bumps that overhang the base shape and give it an irregular cloud outline.
// Circles stay round at any width, so the outline never stretches on mobile.
const BUMPS: CSSProperties[] = [
  { left: "1%", top: -12, width: "24%" },
  { left: "21%", top: -20, width: "27%" },
  { left: "46%", top: -10, width: "18%" },
  { left: "61%", top: -18, width: "25%" },
  { left: "81%", top: -11, width: "18%" },
  { left: "3%", bottom: -16, width: "21%" },
  { left: "22%", bottom: -9, width: "24%" },
  { left: "43%", bottom: -18, width: "28%" },
  { left: "68%", bottom: -12, width: "19%" },
  { left: "82%", bottom: -17, width: "16%" },
  { left: -14, top: "22%", width: "26%" },
  { right: -12, top: "28%", width: "22%" },
];

const LINK_CLASS =
  "inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-ink px-4 text-[15px] font-bold transition hover:-translate-y-0.5 sm:px-6";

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

function Sparks({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`pointer-events-none absolute h-6 w-6 text-(--spark) ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <path d="M5 3 l2.5 6 M12 2 v6.5 M19 5 l-4 4.5" />
    </svg>
  );
}

export function MoreThanDoodles() {
  return (
    <section
      aria-labelledby="more-than-doodles-heading"
      className="relative isolate mt-36 mb-24 [--cloud:color-mix(in_srgb,var(--color-butter)_45%,var(--color-surface))] [--spark:oklch(from_var(--color-butter)_0.8_0.15_h)]"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 rounded-[3rem] bg-(--cloud)" />
        {BUMPS.map((style, i) => (
          <div
            key={i}
            className="absolute aspect-square rounded-full bg-(--cloud)"
            style={style}
          />
        ))}
      </div>

      <div className="grid items-center gap-8 px-6 py-9 sm:px-12 md:grid-cols-[3fr_2fr] md:py-10 lg:px-16">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-lavender">
            Behind the doodles
          </p>
          <h2
            id="more-than-doodles-heading"
            className="relative mt-2 inline-block font-display text-[30px] font-extrabold tracking-tight sm:text-4xl lg:text-[44px]"
          >
            More than doodles.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed sm:text-base">
            이곳에 생각을 기록하고, 다른 곳에서는 무언가를 만들고 있어요.
          </p>

          <ul className="mt-6 flex flex-wrap gap-3 sm:gap-4">
            <li>
              <a
                href="https://github.com/b-choung"
                target="_blank"
                rel="noopener noreferrer"
                className={`${LINK_CLASS} hover:bg-surface`}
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

          <p
            className={`${caveat.className} relative mt-7 inline-block px-3 text-xl`}
          >
            <svg
              viewBox="0 0 300 40"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 -z-10 h-full w-full text-lavender/60"
            >
              <path
                d="M6 12 C 60 4, 140 9, 210 5 S 290 6, 296 13 C 299 22, 294 31, 286 35 C 220 38, 150 33, 80 37 S 10 36, 4 28 C 1 22, 2 16, 6 12 Z"
                fill="currentColor"
              />
            </svg>
            Same human, different little corners of the internet.
          </p>
        </div>

        <Image
          src="/images/doodles/cloud-bunny-footer.png"
          alt=""
          width={324}
          height={232}
          className="mx-auto h-auto w-[200px] object-contain sm:w-[240px] md:w-full md:max-w-[320px]"
        />
      </div>
    </section>
  );
}
