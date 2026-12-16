# Wobble Doodle — Technical Architecture

This document defines the current technical architecture and engineering conventions for the Wobble Doodle website.

Inspect the current codebase before changing its stack or structure.

## 1. Architecture Goals

- Keep the application easy to understand and maintain.
- Separate content from presentation.
- Use type-safe, reusable components.
- Prefer simple solutions over unnecessary abstractions.
- Keep the site fast and accessible.
- Support future growth in articles, categories, and experiments.

## 2. Technology Stack

| Area            | Current                         |
| --------------- | ------------------------------- |
| Framework       | Next.js                         |
| UI              | React                           |
| Language        | TypeScript                      |
| Styling         | Tailwind CSS                    |
| Content         | Plain Markdown (`.md`)          |
| Frontmatter     | `gray-matter`                   |
| Rendering       | `react-markdown` + `remark-gfm` |
| Icons           | Lucide                          |
| Deployment      | Vercel                          |
| Version control | Git and GitHub                  |

Keep this stack unless there is a clear reason to change it, and follow the Architecture Change Policy (§12) before changing it.

Before adding a library, check whether existing platform features or dependencies already solve the problem.

## 3. Rendering Strategy

- Prefer Server Components for content-driven pages.
- Use Client Components only when browser APIs, local state, or user interaction require them.
- Prefer static generation for published articles when practical.
- Avoid unnecessary client-side data fetching.
- Keep interactive UI isolated from content rendering where possible.

## 4. Suggested Project Structure

```text
wobble-doodle/
├── public/
│   ├── fonts/
│   ├── images/
│   └── doodles/
│
├── content/
│   ├── wobble-lab/
│   ├── doodle-notes/
│   ├── playground/
│   └── oops/
│
├── docs/
│   ├── brand.md
│   ├── design_system.md
│   ├── architecture.md
│   └── content_guide.md
│
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── about/
│   │   ├── blog/
│   │   ├── category/
│   │   └── layout.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── blog/
│   │   ├── ui/
│   │   └── doodles/
│   │
│   ├── features/
│   ├── hooks/
│   ├── lib/
│   ├── styles/
│   └── types/
│
├── CLAUDE.md
├── package.json
└── README.md
```

Adapt this structure to the actual routing and content model. Do not create empty folders or abstraction layers without a concrete use case.

## 5. Application Responsibilities

### `src/app`

Owns route definitions, layouts, and page-level composition.

Potential routes:

- `/` — homepage
- `/blog` — article listing
- `/blog/page/[page]` — later pages of the listing (page 1 stays at `/blog`)
- `/blog/[slug]` — article detail
- `/category/[category]` — category listing
- `/category/[category]/page/[page]` — later pages of a category listing
- `/series` — reading series, one card each
- `/series/[id]` — one series' published articles in `seriesOrder` (never under `/blog`, which belongs to article slugs)
- `/about` — about page

Adjust route names if a different URL structure is chosen. Keep URLs readable and stable.

### `src/components`

Contains reusable presentation components.

Suggested groups:

- `layout/` — site shell, header, footer, containers
- `navigation/` — menus, breadcrumbs, pagination
- `blog/` — article cards, metadata, table of contents
- `ui/` — buttons, badges, inputs, shared primitives
- `doodles/` — decorative brand illustrations
- `home/` — home page sections (Hero, Recently, Topics, Currently exploring, More than doodles)

### `src/lib`

Contains shared utilities and content access functions.

Examples:

- Server-only Markdown discovery, parsing, and publication filtering
- Article metadata validation
- Slug and URL helpers
- Search utilities
- Category metadata, including `CATEGORY_THUMBNAILS` and `articleImage()`, which returns an article's `coverImage` or its category's default thumbnail
- Small static content such as `exploring.ts` (the home page "Currently exploring" list)

### `src/types`

Contains shared TypeScript types when they are used across multiple modules.

Avoid creating a type file for every small component.

### `content`

Contains authored articles, organized by the four primary categories. Keep content independent of page layout and component implementation.

## 6. Content Model

Each article is a `.md` file in `content/<category>/<slug>.md`. The filename without extension is the globally unique slug; use lowercase ASCII letters, digits and hyphens. For example, `content/wobble-lab/understanding-rag.md` maps to `/blog/understanding-rag`.

```ts
type Category = "wobble-lab" | "doodle-notes" | "playground" | "oops";
type ArticleMetadata = {
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: Category;
  tags: string[];
  published: boolean;
  coverImage?: string;
  series?: SeriesId; // an id from SERIES in src/lib/series.ts
  seriesOrder?: number; // position in the series, from 1
};
type Article = ArticleMetadata & { slug: string; body: string };
```

All fields except `updated`, `coverImage`, `series` and `seriesOrder` are required in YAML frontmatter. `slug` and `body` are derived, not frontmatter fields. Dates are quoted `YYYY-MM-DD` strings; `date` is the original publication date and `updated` must not precede it. Validate real calendar dates, non-empty titles/descriptions, tag types, explicit booleans, allowed categories, `coverImage` as a root-relative path or a `https://github.com/user-attachments/assets/` URL, category-folder consistency and globally unique slugs. `series` and `seriesOrder` are set together or not at all: `series` must be an id defined in `src/lib/series.ts`, `seriesOrder` a positive whole number, and no two articles in one series (drafts included) may share a `seriesOrder`. Series membership never changes an article's slug or URL. Fail the build with a clear filename-specific error for malformed content. Keep published slugs stable; use redirects if renamed.

## 7. Markdown Content Pipeline

- Discover `.md` files under the four category directories using server-only filesystem utilities.
- Parse YAML frontmatter with `gray-matter`; render the body using `react-markdown` and `remark-gfm`.
- Keep raw HTML disabled and never execute article content as code. No MDX or JSX is required.
- Provide shared functions such as `getAllArticles()`, `getArticleBySlug(slug)`, `getArticlesByCategory(category)` and `getAllPublishedSlugs()`.
- Filter to `published: true` before exposing content to any public route or client payload. Sort by `date` descending with a stable slug tie-breaker.
- Use `generateStaticParams()` for published article routes and `generateMetadata()` for per-article SEO. Return `notFound()` for missing or unpublished slugs. Exclude drafts from lists, categories, search, feeds and sitemap.
- Article images are GitHub attachment URLs (`https://github.com/user-attachments/assets/<id>`), allowed for `next/image` in `next.config.ts` `remotePatterns`; markdown body images render as plain `<img>`. Other article files go in `public/attachments/` with root-relative URLs; category thumbnails live in `public/images/thumbnails/`. Public assets, public Git repositories and posted GitHub attachments are not private storage.
- Do not introduce a database or CMS without a concrete requirement.

#### GitHub and Vercel deployment

Connect the GitHub repository to Vercel, select the Next.js framework preset and set the Production Branch to `main`. Use the repository's normal install and build settings.

| Git event                       | Expected result with Git integration enabled |
| ------------------------------- | -------------------------------------------- |
| Push to a non-production branch | Preview Deployment                           |
| Update a pull request           | Updated Preview Deployment                   |
| Push or merge to `main`         | Production Deployment                        |

Articles with `published: false` are excluded in every environment, including Preview Deployments. A successful build on `main` is promoted to production; a failed build does not publish the new version. Restrict preview access if confidentiality matters.

The authoring and publishing steps (branch, `published` flag, preview review, merge) are defined in `docs/content_guide.md`. Do not duplicate them here.

GitHub Actions is optional for PR checks (metadata validation, lint, type-check, tests and build). Do not create a redundant deployment workflow. Consider requiring successful checks before merging.

## 8. State and Data Management

- Prefer URL state for shareable filters, search queries, and pagination when appropriate.
- Keep local UI state local.
- Avoid global state libraries unless multiple parts of the application genuinely need shared client state.
- Do not add a backend solely to support static blog content.
- Treat search as a lightweight local feature initially, unless content scale requires a dedicated service.

## 9. SEO and Performance

Implement where relevant:

- Page-specific title and description
- Open Graph metadata
- Canonical URLs
- XML sitemap
- `robots.txt`
- Semantic article markup
- Structured data when appropriate
- Optimized images
- Appropriate font loading
- Static generation for suitable content pages

Avoid unnecessary JavaScript, heavy animation dependencies, and layout shifts.

## 10. Quality and Tooling

Use the scripts already defined in `package.json`.

As appropriate, verify:

- TypeScript
- ESLint
- Tests
- Production build

Do not add test frameworks or tooling without considering project needs.

## 11. Engineering Conventions

- Use clear, descriptive names.
- Keep components focused.
- Prefer composition over deeply configurable components.
- Avoid `any` unless there is a documented reason.
- Handle loading, empty, and error states.
- Keep accessibility in mind while building, not as a final patch.
- Avoid premature optimization.
- Do not duplicate content or design tokens across files.

## 12. Architecture Change Policy

Before making a significant architectural change:

1. Explain the current limitation.
2. Describe the proposed change.
3. Identify affected routes, components, and content.
4. Explain trade-offs and migration impact.
5. Wait for approval when the change is substantial or destructive.

The architecture should evolve with real requirements, not hypothetical future complexity.
