/** Brand color tokens a series can take. */
export type SeriesColor = "butter" | "lime" | "lavender";

/** Reading series. Articles join one with the `series` and `seriesOrder` frontmatter fields. */
export const SERIES = [
  {
    id: "ai-work",
    name: "AI와 일하는 법",
    description: "Claude Code, 규칙, 워크플로우까지\n나만의 AI 협업 방식을 만들고, 실험하고, 기록합니다.",
    color: "lavender",
    image: "/images/decorations/series/series-ai.webp",
  },
  {
    id: "regroove",
    name: "REGROOVE 만들기",
    description: "채용 트래커를 만들고,\n측정하고, 개선한 기록입니다.",
    color: "lime",
    image: "/images/decorations/series/series-regroove.webp",
  },
  {
    id: "bedrock",
    name: "Bedrock 탐구 노트",
    description: "개념부터 실습까지,\nAmazon Bedrock 탐구기입니다.",
    color: "butter",
    image: "/images/decorations/series/series-bedrock.webp",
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

/** A series' articles in seriesOrder. Pass published articles only (getAllArticles()). */
export function seriesArticles<T extends { series?: SeriesId; seriesOrder?: number }>(id: SeriesId, articles: T[]): T[] {
  return articles
    .filter((article) => article.series === id)
    .sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0));
}
