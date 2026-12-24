import fs from "node:fs";
import path from "node:path";

/** Brand color tokens a series can take. */
export type SeriesColor = "butter" | "lime" | "lavender" | "peach";

/** Reading series. Articles join one with the `series` and `seriesOrder` frontmatter fields. */
export const SERIES = [
  {
    id: "ai-work",
    name: "AI와 일하는 법",
    description:
      "Claude Code, 규칙, 워크플로우까지\n나만의 AI 협업 방식을 만들고, 실험하고, 기록합니다.",
    color: "lavender",
    image:
      "https://github.com/user-attachments/assets/def8360d-eb1d-453f-be16-05022e9ef041",
  },
  {
    id: "regroove",
    name: "REGROOVE 만들기",
    description: "채용 트래커를 만들고,\n측정하고, 개선한 기록입니다.",
    color: "lime",
    image:
      "https://github.com/user-attachments/assets/dcab506e-fdcc-41dc-b817-8177dbbe09f7",
  },
  {
    id: "bedrock",
    name: "Bedrock 탐구 노트",
    description: "개념부터 실습까지,\nAmazon Bedrock 탐구기입니다.",
    color: "butter",
    image:
      "https://github.com/user-attachments/assets/f2845555-aab5-4cbe-b30f-b1517fbde247",
  },
  {
    id: "working-as-a-team",
    name: "팀으로 일하는 법",
    description:
      "혼자 잘 만드는 것에서 함께 잘 만드는 것으로,\n협업하며 배운 것들을 기록합니다.",
    color: "peach",
    image:
      "https://github.com/user-attachments/assets/e39c650f-722f-485f-94b1-364e2b2178a1",
  },
  {
    id: "RAG",
    name: "RAG 탐구 노트",
    description: "개념부터 실습까지,\nRAG 탐구기입니다.",
    color: "lavender",
    image:
      "https://github.com/user-attachments/assets/24014b8e-2bda-4d73-a5c3-5bb33be13229",
  },
] as const satisfies readonly {
  id: string;
  name: string;
  /** "\n" marks a line break on wide screens; metadata turns it into a space (seriesSummary). */
  description: string;
  color: SeriesColor;
  /** Decorative illustration under public/. */
  image: string;
}[];

export type Series = (typeof SERIES)[number];
export type SeriesId = Series["id"];

export function isSeriesId(value: unknown): value is SeriesId {
  return SERIES.some((series) => series.id === value);
}

/** The description on one line, for metadata and other plain-text uses. */
export function seriesSummary(series: { description: string }): string {
  return series.description.replace(/\s*\n\s*/g, " ");
}

export function getSeries(id: string): Series | undefined {
  return SERIES.find((series) => series.id === id);
}

/** The series' place in SERIES as two digits ("01"), shown as its number. */
export function seriesNumber(id: SeriesId): string {
  return String(SERIES.findIndex((series) => series.id === id) + 1).padStart(
    2,
    "0",
  );
}

/** Pale tints of each series color: the illustration panel, the number pill and the arrow circle. */
export const SERIES_TINTS: Record<
  SeriesColor,
  { panel: string; pill: string; circle: string }
> = {
  lavender: {
    panel: "bg-lavender/35",
    pill: "bg-lavender/60",
    circle: "bg-lavender/50",
  },
  lime: { panel: "bg-lime/35", pill: "bg-lime/60", circle: "bg-lime/50" },
  butter: {
    panel: "bg-butter/45",
    pill: "bg-butter/80",
    circle: "bg-butter/70",
  },
  peach: { panel: "bg-peach/35", pill: "bg-peach/60", circle: "bg-peach/50" },
};

/**
 * The illustration is a GitHub attachment URL or a file under public/. A missing local file is
 * optional: callers then show the series tint only.
 */
export function seriesImage(series: Series): string | undefined {
  if (!series.image.startsWith("/")) return series.image;
  const file = path.join(process.cwd(), "public", series.image);
  return fs.existsSync(/*turbopackIgnore: true*/ file)
    ? series.image
    : undefined;
}

/** The newest "updated" (else "date") among the given articles, or undefined when there are none. */
export function seriesLastUpdated(
  articles: { date: string; updated?: string }[],
): string | undefined {
  return articles
    .map((article) => article.updated ?? article.date)
    .sort()
    .at(-1);
}

/** A series' articles in seriesOrder. Pass published articles only (getAllArticles()). */
export function seriesArticles<
  T extends { series?: SeriesId; seriesOrder?: number },
>(id: SeriesId, articles: T[]): T[] {
  return articles
    .filter((article) => article.series === id)
    .sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0));
}
