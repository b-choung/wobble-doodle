import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_COLORS } from "@/components/blog/CategoryBadge";
import { BrushUnderline, CloudHighlight } from "@/components/doodles/Doodles";
import { getAllArticles } from "@/lib/content";
import {
  type SeriesColor,
  seriesArticles,
  seriesImage,
  seriesNumber,
  seriesSummary,
} from "@/lib/series";
import { editorsPicks, startHereSeries } from "@/lib/start-here";

// Full class names so Tailwind sees them.
// Opaque pale covers: a translucent tint would turn muddy over the butter blob.
const COVER_COLORS: Record<SeriesColor, string> = {
  lavender:
    "bg-[color-mix(in_srgb,var(--color-lavender)_60%,var(--color-surface))]",
  lime: "bg-[color-mix(in_srgb,var(--color-lime)_60%,var(--color-surface))]",
  butter:
    "bg-[color-mix(in_srgb,var(--color-butter)_75%,var(--color-surface))]",
  peach:
    "bg-[color-mix(in_srgb,var(--color-peach)_60%,var(--color-surface))]",
};
const CLIP_COLORS: Record<SeriesColor, string> = {
  lavender: "text-lavender",
  lime: "text-lime",
  butter: "text-butter",
  peach: "text-peach",
};

/** Paper clip from note-clip.svg, inlined so its inner strip takes the series color (currentColor). */
function NoteClip({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 40 60" aria-hidden="true" className={className}>
      <g
        transform="rotate(22 20 30)"
        stroke="var(--color-ink)"
        strokeWidth="2"
        strokeLinejoin="round"
      >
        <rect
          x="10"
          y="5"
          width="20"
          height="49"
          rx="3"
          fill="var(--color-surface)"
        />
        <rect x="14" y="9" width="12" height="36" rx="2" fill="currentColor" />
        <path d="M17 12v30" stroke="var(--color-surface)" />
      </g>
    </svg>
  );
}

// Only the cover tilts, gentler on phones; the text and pill under it stay level.
const COVER_TILTS = [
  "-rotate-2 sm:-rotate-5",
  "rotate-0",
  "rotate-2 sm:rotate-5",
];

/** "AI와 일하는 법" → "AI와" / "일하는 법". ponytail: breaks after the first word; add a cover-title field if a name ever needs another break. */
function coverTitle(name: string) {
  const space = name.indexOf(" ");
  if (space === -1) return name;
  return (
    <>
      {name.slice(0, space)}
      <br />
      {name.slice(space + 1)}
    </>
  );
}

/** A reading guide for first-time visitors: hand-picked posts and the reading series. */
export function StartHere() {
  const articles = getAllArticles();
  const picks = editorsPicks(articles);

  return (
    <section aria-labelledby="start-here" className="mt-12 mb-10 sm:mt-14">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
        <h2
          id="start-here"
          className="relative isolate w-fit shrink-0 font-display text-[38px] font-black tracking-[-0.03em] sm:text-[44px]"
        >
          Start here.
          <BrushUnderline className="-bottom-1 -inset-x-1 -z-10 h-3" />
        </h2>
        <span
          aria-hidden="true"
          className="hidden h-12 w-px shrink-0 bg-ink/25 sm:block"
        />
        <p className="text-[15px] leading-[1.6] text-ink/80 break-keep">
          처음 오셨다면, 이 글과 시리즈 어때요?
        </p>
        <Image
          src="/images/decorations/series/lavender-squiggle.svg"
          alt=""
          width={200}
          height={45}
          className="hidden h-auto w-28 shrink-0 sm:block"
        />
      </div>

      <div className="mt-8 grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-10">
        <div>
          <h3 className="w-fit font-display text-2xl font-black">
            <CloudHighlight color="lime" className="-rotate-1">
              Editor&apos;s picks.
            </CloudHighlight>
          </h3>
          <ol className="mt-5 divide-y divide-line">
            {picks.map((article, index) => (
              <li
                key={article.slug}
                className="group relative flex items-center gap-4 py-4 has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-ink"
              >
                {/* The <ol> already announces the position, so the visible number is decorative. */}
                <span
                  aria-hidden="true"
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full font-display text-[15px] font-black ${CATEGORY_COLORS[article.category]}`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  {/* The ::after overlay makes the whole row the link target; its outline moves to the row. */}
                  <Link
                    href={`/blog/${article.slug}`}
                    className="font-display text-[17px] font-extrabold leading-[1.4] break-keep after:absolute after:inset-0 focus-visible:outline-none!"
                  >
                    {article.title}
                  </Link>
                  <p className="mt-1 text-sm leading-[1.55] text-ink/70 break-keep">
                    {article.reason}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 shrink-0 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </li>
            ))}
          </ol>
        </div>

        <div className="relative isolate">
          {/* Stays inside the column's gap, so it never reaches the picks. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-4 -top-4 -bottom-6 -z-10"
          >
            <Image
              src="/images/decorations/series/series-butter-blob.svg"
              alt=""
              fill
              className="object-fill"
            />
          </div>
          <h3 className="w-fit font-display text-2xl font-black">
            <CloudHighlight color="lavender" className="-rotate-1">
              Reading series.
            </CloudHighlight>
          </h3>
          <ul className="mt-8 grid gap-10 sm:grid-cols-3 sm:gap-6">
            {startHereSeries().map((series, index) => {
              const image = seriesImage(series);
              const count = seriesArticles(series.id, articles).length;
              return (
                <li
                  key={series.id}
                  className="mx-auto w-full max-w-65 sm:max-w-none"
                >
                  <Link
                    href={`/series/${series.id}`}
                    className="group flex h-full flex-col rounded-[18px]"
                  >
                    <div
                      className={`relative aspect-square rounded-[18px] border-[1.5px] border-ink p-3.5 shadow-[3px_3px_0_rgb(41_39_34/0.18)] transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:rotate-0 ${COVER_COLORS[series.color]} ${COVER_TILTS[index % COVER_TILTS.length]}`}
                    >
                      <NoteClip
                        className={`absolute -top-5 right-4 w-7 ${CLIP_COLORS[series.color]}`}
                      />
                      <span className="block font-display text-lg font-black">
                        {seriesNumber(series.id)}
                      </span>
                      <span className="mt-0.5 relative z-10 font-display text-[21px] font-black leading-[1.2] break-keep sm:text-lg lg:text-[19px]">
                        {coverTitle(series.name)}
                      </span>
                      {image && (
                        <div className="absolute inset-x-3 bottom-3 h-[46%]">
                          <Image
                            src={image}
                            alt=""
                            fill
                            sizes="160px"
                            className="object-contain"
                          />
                        </div>
                      )}
                    </div>
                    <p className="mt-5 line-clamp-2 text-[13px] leading-[1.6] text-ink/80 break-keep">
                      {seriesSummary(series)}
                    </p>
                    <span className="mt-auto self-center pt-3">
                      <span className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-ink bg-paper px-3 py-1 text-[13px] font-bold">
                        {count} {count === 1 ? "story" : "stories"}
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
