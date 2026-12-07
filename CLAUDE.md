# Wobble Doodle — Claude Code Project Guide

> A playful playground for code, AI, and curious experiments.
>
> **Make. Break. Doodle.**

## 1. Project Purpose

Wobble Doodle is a personal technology blog and experimental playground focused on development, AI, creative coding, and learning through experimentation.

It should feel like a creative developer's notebook: playful, curious, approachable, and thoughtfully designed. It is not a conventional corporate blog or a generic developer portfolio.

The website must balance a distinctive visual identity with excellent readability, accessibility, performance, and maintainability.

## 2. Read These Documents

Before making substantial changes, read the relevant project documentation:

- `docs/brand.md` — brand identity, philosophy, personality, and messaging.
- `docs/design_system.md` — visual language, colors, typography, components, and motion.
- `docs/architecture.md` — technology stack, application structure, and engineering conventions.
- `docs/content_guide.md` — content categories, article structure, and editorial rules.

These documents are the source of truth for their respective areas. Do not duplicate their full contents here.

If a requested change conflicts with a documented decision, explain the conflict and ask before making a significant change.

## 3. Working Principles

### Before implementation

1. Inspect the existing repository and identify its current framework, dependencies, conventions, and scripts.
2. Read this file and the relevant documentation.
3. Understand the requested scope and identify affected areas.
4. For substantial changes, propose an implementation plan before editing files.
5. Do not assume the repository is empty or replace existing choices without a reason.

### During implementation

- Follow the documented brand and design direction.
- Prefer small, reusable, maintainable components.
- Keep content data separate from presentation.
- Use plain `.md` articles, not MDX. Follow the frontmatter schema and publishing rules in `docs/architecture.md` and `docs/content_guide.md`.
- Never expose unpublished articles through public routes, lists, search, feeds, or sitemaps.
- Use TypeScript and preserve type safety.
- Prefer server-rendered solutions where appropriate; add client-side interactivity only when needed.
- Reuse existing dependencies before adding new ones.
- Avoid unnecessary abstractions, configuration, and features.
- Keep changes focused; do not modify unrelated files.
- Do not invent personal experiences, article content, metrics, or test results.

### After implementation

Run the relevant checks available in the repository, such as:

- TypeScript checks
- ESLint
- Unit or integration tests
- Production build

Report what changed, which files were affected, what checks were actually run, and any remaining issues. Never claim a check passed unless it was executed successfully.

## 4. Design Decision Priorities

When making design or implementation decisions, prioritize:

1. Content readability
2. Usability and accessibility
3. Brand consistency
4. Maintainability and performance
5. Visual creativity and decorative effects

Playful visuals should enhance the experience, never obstruct it.

Avoid generic blog templates, excessive decoration, distracting motion, and visual effects that compromise usability.

## Publishing and Deployment

- Store articles in `content/<category>/<slug>.md`.
- Draft with `published: false`; set `published: true` on a working branch when ready for preview.
- Review the Vercel Preview Deployment before merging into `main`.
- Use Vercel native Git integration for automatic production deployment on changes to `main`. GitHub Actions is optional for validation, not required for deployment.
- Do not commit confidential drafts to a public repository.
- Validate metadata, duplicate slugs, draft exclusion, and the production build.
- Do not push, merge, or deploy on the author’s behalf without authorization.

## 5. Scope Control

- Do not redesign the entire website unless explicitly requested.
- Do not add features outside the agreed scope.
- Do not install dependencies or introduce external services without a clear need.
- Ask before significant architectural changes, data migrations, or destructive operations.
- Prefer incremental implementation and verification over large, unverified changes.

## 6. Initial Product Direction

The initial website is expected to include:

- A homepage introducing the Wobble Doodle identity
- Article listing and article detail pages
- Four primary content categories
- Category navigation and filtering
- Search, when practical
- An About page
- Responsive layouts
- SEO metadata and basic technical SEO
- Accessible navigation and interactions

Treat this as a product direction, not permission to implement every feature at once. Build incrementally and confirm scope when necessary.

## 7. Definition of Done

A task is complete when:

- The requested behavior is implemented.
- The design follows the relevant documentation.
- Responsive behavior has been considered.
- Accessibility basics have been preserved.
- Relevant checks have been run.
- No unrelated changes have been introduced.
- The implementation and any limitations are clearly summarized.

## 8. Git Branch Convention

Use consistent branch names based on the purpose of the change.

### Content branches

- `post/<category>/<slug>` — Create a new article.
- `edit/<category>/<slug>` — Update an existing article.

Allowed categories:

- `wobble-lab`
- `doodle-notes`
- `playground`
- `oops`

The slug must match the Markdown filename without its extension.

### Development branches

- `feat/<description>` — New features
- `fix/<description>` — Bug fixes
- `design/<description>` — UI and design improvements
- `refactor/<description>` — Code restructuring
- `docs/<description>` — Project documentation
- `chore/<description>` — Configuration and maintenance

### Naming rules

- Use lowercase English characters and kebab-case.
- Keep branch names concise and descriptive.
- Do not include unnecessary dates or sequence numbers.
- Use one content branch per article.
- Delete branches after merging.

### Commit convention

Use `<type>: <description>`.

types: `feat`, `fix`, `design`, `refactor`, `docs`, `chore`, `post`, `edit`

## 9. Brand Reminder

Wobble Doodle is:

- A playground, not a classroom.
- A notebook, not a textbook.
- An experiment, not a finished answer.
- A creative space, not a corporate website.

**Make things. Break things. Learn something. Write it down.**
