// NEXT_PUBLIC_SITE_URL overrides (e.g. a custom domain). On Vercel, VERCEL_PROJECT_PRODUCTION_URL
// is the production domain even in preview builds, so canonical URLs always point to production.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const SITE_NAME = "Wobble Doodle";
export const SITE_DESCRIPTION = "A playful playground for code, AI, and curious experiments.";

// RSS autodiscovery link. Next.js merges metadata one level deep, so a page that sets its own
// `alternates` (e.g. a canonical) drops the layout's; such pages repeat `types: FEED_TYPES`.
export const FEED_TYPES = {
  "application/rss+xml": [{ url: "/feed.xml", title: `${SITE_NAME} RSS Feed` }],
};
