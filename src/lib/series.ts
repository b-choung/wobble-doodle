/** Reading series. Articles join one with the `series` and `seriesOrder` frontmatter fields. */
export const SERIES = [
  {
    id: "ai-work",
    name: "AI와 일하는 법",
    description: "규칙을 적는 것에서, 같이 일하는 방식까지",
    color: "butter",
  },
  {
    id: "regroove",
    name: "REGROOVE 만들기",
    description: "채용 공고 트래커를 만들고, 재고, 고친 기록",
    color: "lime",
  },
  {
    id: "bedrock",
    name: "Bedrock 탐구 노트",
    description: "공부하고, 직접 호출해 보고, 코드로 공개하기까지",
    color: "lavender",
  },
] as const satisfies readonly { id: string; name: string; description: string; color: "butter" | "lime" | "lavender" }[];

export type Series = (typeof SERIES)[number];
export type SeriesId = Series["id"];

export function isSeriesId(value: unknown): value is SeriesId {
  return SERIES.some((series) => series.id === value);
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
