import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { BrushUnderline, CloudHighlight } from "@/components/doodles/Doodles";
import { DoodleDivider } from "@/components/layout/DoodleDivider";
import { getAllArticles } from "@/lib/content";
import { SERIES, seriesArticles, type Series, type SeriesColor } from "@/lib/series";
import { SITE_NAME } from "@/lib/site";

const DESCRIPTION = "하나의 주제를 조금 더 깊이, 여러 편의 글로 이어가는 시리즈입니다.";

export const metadata: Metadata = {
  title: "Series",
  description: DESCRIPTION,
  alternates: { canonical: "/series" },
  // openGraph replaces the inherited object, so siteName, locale and the image are repeated here.
  openGraph: {
    type: "website",
    url: "/series",
    title: "Reading series",
    description: DESCRIPTION,
    siteName: SITE_NAME,
    locale: "ko_KR",
    images: ["/opengraph-image.png"],
  },
};

// Pale tints of each series color: the illustration panel, the number pill and the arrow circle.
const TINTS: Record<SeriesColor, { panel: string; pill: string; circle: string }> = {
  lavender: { panel: "bg-lavender/35", pill: "bg-lavender/60", circle: "bg-lavender/50" },
  lime: { panel: "bg-lime/35", pill: "bg-lime/60", circle: "bg-lime/50" },
  butter: { panel: "bg-butter/45", pill: "bg-butter/80", circle: "bg-butter/70" },
};

/** The illustration is optional: while its file is missing, the panel shows the series tint only. */
function seriesImage(series: Series): string | undefined {
  const file = path.join(process.cwd(), "public", series.image);
  return fs.existsSync(/*turbopackIgnore: true*/ file) ? series.image : undefined;
}

export default function SeriesIndexPage() {
  const articles = getAllArticles();

  return (
    <>
      <section className="grid items-center gap-8 md:grid-cols-[3fr_2fr] md:gap-6">
        <div>
          <p className="text-xs font-bold tracking-[0.3em] text-ink/75">READING SERIES</p>
          <h1 className="mt-4 font-display text-5xl font-black leading-[1.1] tracking-[-0.02em] sm:text-6xl">
            <span className="relative isolate inline-block">
              Reading series.
              <BrushUnderline className="-bottom-2 -inset-x-1 -z-10 h-3" />
            </span>
          </h1>
          <p className="mt-7 text-[17px] leading-[1.7] break-keep sm:text-lg">
            하나의 주제를 조금 더 깊이,
            <br />
            여러 편의 글로 이어가는 시리즈입니다.
          </p>
        </div>
        <Image
          src="/images/decorations/series/series-notebooks.svg"
          alt=""
          width={320}
          height={250}
          priority
          className="mx-auto h-auto w-[240px] sm:w-[280px] md:mr-0 lg:w-[320px]"
        />
      </section>

      <section aria-labelledby="all-series" className="mt-16">
        <h2 id="all-series" className="w-fit font-display text-3xl font-black sm:text-4xl">
          <CloudHighlight color="lime" className="-rotate-1">
            All series.
          </CloudHighlight>
        </h2>
        <ol className="mt-8 divide-y divide-line">
          {SERIES.map((series, index) => {
            const tint = TINTS[series.color];
            const image = seriesImage(series);
            const count = seriesArticles(series.id, articles).length;
            return (
              <li
                key={series.id}
                className="group relative grid grid-cols-[96px_1fr] items-center gap-5 py-6 has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-ink sm:grid-cols-[30%_1fr_auto] sm:gap-8 lg:grid-cols-[27%_1fr_auto]"
              >
                <div
                  className={`relative aspect-square overflow-hidden rounded-2xl transition-transform sm:aspect-[4/3] motion-safe:group-hover:-translate-y-0.5 ${tint.panel}`}
                >
                  {image && (
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 260px, (min-width: 640px) 30vw, 96px"
                      className="object-contain p-2.5 sm:p-5"
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <span className={`inline-block rounded-full px-2.5 py-0.5 text-[13px] font-bold ${tint.pill}`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-[22px] font-extrabold leading-[1.35] break-keep sm:text-[26px]">
                    {/* The ::after overlay makes the whole row the link target; its outline moves to the row. */}
                    <Link
                      href={`/series/${series.id}`}
                      className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none!"
                    >
                      {series.name}
                    </Link>
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-ink/80 break-keep sm:text-base sm:whitespace-pre-line">
                    {series.description}
                  </p>
                  <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold">
                    <FileText aria-hidden="true" className="size-4" />
                    {count} {count === 1 ? "story" : "stories"}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className={`hidden size-12 items-center justify-center rounded-full sm:flex ${tint.circle}`}
                >
                  <ArrowRight className="size-5 transition-transform motion-safe:group-hover:translate-x-1" />
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      <aside className="relative isolate mx-auto mt-16 max-w-3xl">
        <Image
          src="/images/decorations/series/series-butter-blob.svg"
          alt=""
          fill
          className="-z-10 object-fill"
        />
        <div className="flex flex-col items-center gap-5 px-8 pt-10 pb-14 text-center sm:flex-row sm:gap-8 sm:px-14 sm:text-left">
          <Image
            src="/images/decorations/series/series-books.svg"
            alt=""
            width={160}
            height={120}
            className="h-auto w-28 shrink-0 sm:w-32"
          />
          <div>
            <h2 className="font-display text-xl font-extrabold break-keep sm:text-2xl">새로운 시리즈도 준비 중이에요.</h2>
            <p className="mt-2 text-[15px] leading-[1.7] text-ink/80 break-keep sm:text-base">
              지금은 이 주제들로 이야기를 이어가고 있어요.
              <br className="hidden sm:block" /> 새로운 실험과 기록도 곧 추가될 예정이에요.
            </p>
          </div>
        </div>
        <Image
          src="/images/decorations/series/lavender-squiggle.svg"
          alt=""
          width={200}
          height={45}
          className="absolute right-6 bottom-3 h-auto w-24 sm:right-10 sm:w-32"
        />
      </aside>
      <DoodleDivider />
    </>
  );
}
