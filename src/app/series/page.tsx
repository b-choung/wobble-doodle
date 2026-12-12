import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CloudHighlight } from "@/components/doodles/Doodles";
import { DoodleDivider } from "@/components/layout/DoodleDivider";
import { getAllArticles } from "@/lib/content";
import { SERIES, seriesArticles, type Series } from "@/lib/series";

export const metadata: Metadata = {
  title: "Series",
  description: "한 편으로 끝나지 않은 이야기들을 순서대로 묶었습니다.",
  alternates: { canonical: "/series" },
};

const SERIES_BG: Record<Series["color"], string> = {
  butter: "bg-butter",
  lime: "bg-lime",
  lavender: "bg-lavender",
};

/** The illustration is optional: until public/images/series/<id>.png exists, the card shows its color only. */
function seriesImage(id: string): string | undefined {
  const file = path.join(process.cwd(), "public", "images", "series", `${id}.png`);
  return fs.existsSync(/*turbopackIgnore: true*/ file) ? `/images/series/${id}.png` : undefined;
}

export default function SeriesIndexPage() {
  const articles = getAllArticles();

  return (
    <>
      <header>
        <h1 className="w-fit font-display text-[60px] font-black leading-[1.05] tracking-[-0.03em] sm:text-7xl">
          <CloudHighlight color="lavender" className="-rotate-2">
            Series.
          </CloudHighlight>
        </h1>
        <p className="mt-6 text-[17px] leading-[1.7] break-keep sm:text-lg">
          한 편으로 끝나지 않은 이야기들을 순서대로 묶었습니다.
        </p>
      </header>
      <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {SERIES.map((series) => {
          const image = seriesImage(series.id);
          const count = seriesArticles(series.id, articles).length;
          return (
            <li
              key={series.id}
              className="group relative flex flex-col overflow-hidden rounded-[22px] border-[1.5px] border-ink bg-surface transition has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-ink motion-safe:hover:-translate-y-0.5"
            >
              <div className={`relative aspect-[3/2] border-b-[1.5px] border-ink ${SERIES_BG[series.color]}`}>
                {image && (
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 310px, (min-width: 640px) 45vw, 100vw"
                    className="object-contain"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-display text-[22px] font-extrabold leading-[1.4] break-keep">
                  {/* The ::after overlay makes the whole card the link target; its outline moves to the card. */}
                  <Link
                    href={`/series/${series.id}`}
                    className="after:absolute after:inset-0 focus-visible:outline-none! group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4"
                  >
                    {series.name}
                  </Link>
                </h2>
                <p className="mt-2 text-[15px] leading-[1.6] text-muted break-keep">{series.description}</p>
                <p className="mt-auto pt-4 text-[13px] font-bold">{count} {count === 1 ? "story" : "stories"}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <DoodleDivider />
    </>
  );
}
