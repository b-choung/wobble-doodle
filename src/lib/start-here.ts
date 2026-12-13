import { getSeries, type Series, type SeriesId } from "./series.ts";

/** Hand-picked posts for first-time visitors, in display order. The reason is shown instead of the description. */
export const EDITORS_PICKS: readonly { slug: string; reason: string }[] = [
  {
    slug: "less-automation",
    reason: "기술보다 먼저 해결해야 할 문제를 생각하는 방식.",
  },
  {
    slug: "from-solo-to-team",
    reason: "머릿속에만 있던 설계를 꺼내 팀이 함께 쓰게 만드는 방식.",
  },
  {
    slug: "developer-branding",
    reason: "만든 것만큼, 그것을 보여주는 방법도 직접 설계하는 방식.",
  },
];

/** Series shown on the home page, in display order. */
export const START_HERE_SERIES: readonly SeriesId[] = [
  "ai-work",
  "regroove",
  "bedrock",
];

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
    if (!article)
      throw new Error(`Editor's pick "${slug}" is not a published article`);
    return { ...article, reason };
  });
}

export function startHereSeries(): Series[] {
  return START_HERE_SERIES.map((id) => getSeries(id)!);
}
