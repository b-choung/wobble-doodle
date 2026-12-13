import { getSeries, type Series, type SeriesId } from "./series.ts";

/** Hand-picked posts for first-time visitors, in display order. The reason is shown instead of the description. */
export const EDITORS_PICKS: readonly { slug: string; reason: string }[] = [
  { slug: "working-with-claude-code-commit-by-commit", reason: "AI에게 구현을 맡기되, 판단은 사람이 한다." },
  { slug: "less-automation", reason: "기술보다 먼저 해결해야 할 문제를 생각하는 방식." },
  { slug: "measuring-llm-job-posting-parser", reason: "기술의 효과를 가정하지 않고 직접 측정한 기록." },
];

/** Series shown on the home page, in display order. */
export const START_HERE_SERIES: readonly SeriesId[] = ["ai-work", "regroove", "bedrock"];

/**
 * The picks as articles, in pick order. Pass published articles only (getAllArticles()).
 * Throws when a pick is missing or unpublished, so the build fails instead of showing a broken link.
 */
export function editorsPicks<T extends { slug: string }>(
  articles: T[],
  picks: readonly { slug: string; reason: string }[] = EDITORS_PICKS,
): (T & { reason: string })[] {
  return picks.map(({ slug, reason }) => {
    const article = articles.find((candidate) => candidate.slug === slug);
    if (!article) throw new Error(`Editor's pick "${slug}" is not a published article`);
    return { ...article, reason };
  });
}

export function startHereSeries(): Series[] {
  return START_HERE_SERIES.map((id) => getSeries(id)!);
}
