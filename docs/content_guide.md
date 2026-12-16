# Wobble Doodle — Content Guide

> Make. Break. Doodle.

This document defines the editorial direction, category system, and article conventions for Wobble Doodle.

## 1. Editorial Philosophy

Wobble Doodle documents curiosity in action.

The blog is not only a collection of finished tutorials. It also records experiments, implementation decisions, mistakes, and discoveries.

The most important principle is:

**Document the process, not just the result.**

Articles should be useful, honest, approachable, and clear.

## 2. Primary Categories

### 2.1 Wobble Lab

**Purpose:** Explore and experiment with technology.

Suitable topics:

- AI and LLM
- RAG and AI applications
- New libraries and frameworks
- Technical proof of concepts
- Technology comparisons
- Experimental implementations

Use this category when the main focus is investigating how a technology works or whether an idea is feasible.

### 2.2 Doodle Notes

**Purpose:** Organize and share technical knowledge.

Suitable topics:

- JavaScript and TypeScript
- React and Next.js
- Frontend architecture
- Computer science fundamentals
- Technical concepts and explanations
- Learning notes

Use this category when the main focus is explaining or organizing knowledge.

### 2.3 Playground

**Purpose:** Build things and document the process.

Suitable topics:

- AI-assisted Development projects
- AI-powered mini applications
- Side projects
- UI and interaction experiments
- Prototypes and personal tools

Use this category when the main focus is a thing being built and the decisions made along the way.

### 2.4 Oops!

**Purpose:** Document mistakes, debugging, and lessons learned.

Suitable topics:

- Bugs and debugging
- Unexpected behavior
- Performance improvements
- Failed experiments
- Technical challenges
- Lessons learned

Use this category when the main focus is a problem, an unexpected result, or a lesson learned from failure.

## 3. Choosing a Category

Choose one primary category based on the article's main purpose.

Examples:

| Article idea                                         | Category     |
| ---------------------------------------------------- | ------------ |
| Understanding embeddings and vector databases        | Doodle Notes |
| Testing an unfamiliar AI SDK                         | Wobble Lab   |
| Building a small AI-powered application              | Playground   |
| Debugging a hydration mismatch                       | Oops!        |
| Comparing two frontend libraries through a prototype | Wobble Lab   |
| Documenting a side project's development process     | Playground   |

Tags can describe overlapping topics without creating unnecessary categories.

## 4. Article Structure

A suggested article structure:

1. Title
2. Short introduction
3. Background or motivation
4. Main content or experiment
5. Implementation details
6. Results and observations
7. What I learned
8. References, when applicable

This is a flexible guideline, not a mandatory template. Short notes and simple discoveries do not need every section.

## 5. Writing Style

### Voice

Follow the Brand Voice defined in `docs/brand.md`.

### Writing rules

- Explain the problem before presenting a solution.
- Prefer concrete examples.
- Break up long paragraphs.
- Use headings to support scanning.
- Explain unfamiliar terms when needed.
- Distinguish verified facts from personal observations.
- Include code only when it helps understanding.
- Link to reliable references for external claims.

### Avoid

- Excessively formal or academic language
- Unnecessary introductions
- Repeating the same point
- Unsupported claims or fabricated metrics
- Overly promotional language
- Publishing AI-generated explanations without review

## 6. AI-assisted Development and Experiment Articles

When documenting work created with AI tools, go beyond saying that an AI tool built something.

Where relevant, include:

1. **The idea:** What problem or curiosity started the project?
2. **The approach:** Which tools and workflow were used?
3. **The instructions:** What prompts or constraints meaningfully shaped the result?
4. **The implementation:** What was built and how was it structured?
5. **The friction:** What failed, behaved unexpectedly, or needed manual correction?
6. **The evaluation:** What worked, what did not, and how was that determined?
7. **The takeaway:** What was learned and what would be changed next time?

Do not expose secrets, API keys, private user data, or sensitive project information in published examples.

## 7. Markdown Authoring and Publishing

Write one plain `.md` file per article at `content/<category>/<slug>.md`. The filename is the slug; do not add a separate slug field.

### Article template

```md
---
title: "Understanding RAG"
description: "A practical introduction to retrieval-augmented generation."
date: "2026-12-07"
category: "wobble-lab"
tags:
  - AI
  - RAG
published: false
---

## Why I started

Write the motivation here.

## What I learned

Write the article here.
```

Field definitions, date format and validation rules are in `docs/architecture.md` (Content Model). Set the original publication date when ready to publish. Do not use the old `draft`, `publishedAt`, `updatedAt`, or `slug` fields.

The page renders the title from frontmatter as the only H1, so start body sections at H2. Use standard Markdown and GFM tables, task lists, links, images, and fenced code. Avoid raw HTML and JSX. Article images (`coverImage` and images in the body) are GitHub attachments: upload the image to a GitHub issue or comment, post it so it opens without signing in, and use its `https://github.com/user-attachments/assets/<id>` URL. Non-image files, such as a linked prompt file, stay under `public/images/posts/<category>/<slug>/` with root-relative paths.

### Publishing workflow

1. Create a branch named `post/<category>/<slug>`, such as `post/wobble-lab/understanding-rag`. Branch conventions are defined in `CLAUDE.md`.
2. Write the Markdown article with `published: false`.
3. When ready for review, change it to `published: true`, commit and push the branch.
4. Open a pull request and inspect the Vercel Preview Deployment, including mobile layout and metadata.
5. Merge into `main` after review. Vercel automatically builds and deploys the updated branch.
6. Confirm the production deployment and article URL.

Editing or removing an article follows the same workflow. To unpublish an article, set `published: false` and merge the change. Drafts are hidden even on previews, so setting `published: true` on a working branch is necessary to preview them.

Direct pushes to `main` trigger production builds; do not push to `main` without explicit authorization. A public Git repository exposes its source files regardless of publication status; never commit confidential drafts or secrets.

For how deployment works, see `docs/architecture.md`.

### Adding an article to a series

Series (id, name, description, color, illustration) are defined in one place, `src/lib/series.ts`. To add an article to one, put two fields in its frontmatter:

```md
series: "bedrock"
seriesOrder: 3
```

`seriesOrder` is the article's position in the series, starting at 1. Use the next free number; the build fails if two articles in the same series share one, drafts included. Joining a series does not move or rename the file, so the article's `/blog/<slug>` URL stays the same. To add a new series, add it to `src/lib/series.ts` first.

### Home page Start here

The home page's Start here section is set in `src/lib/start-here.ts`. `EDITORS_PICKS` lists three articles by slug, in display order, each with a one-line reason shown instead of its description; picks are chosen by hand, never by date. `START_HERE_SERIES` lists the series ids shown, in order, so new series do not appear there automatically. The build fails if a pick's slug is missing or the article is a draft.

## 8. Code, Images, and References

### Code

- Include only relevant code.
- Specify the language for fenced code blocks.
- Explain non-obvious implementation choices.
- Remove secrets and environment-specific values.
- Verify code examples before presenting them as working solutions.

### Images and diagrams

- Use images when they clarify an idea.
- Provide meaningful alternative text for informative images.
- Keep decorative images separate from essential information.
- Optimize assets for web delivery.
- `coverImage` is optional. Without it, cards fall back to the category thumbnail `public/images/posts/<category>/thumb-<category>.png`; set it only when an article has its own image.
- Respect image licenses and attribution requirements.

### References

- Link to official documentation where practical.
- Cite external sources for factual claims.
- Clearly identify personal experiments and observations.
- Do not imply that an unverified result is universally true.

## 9. Content Quality Checklist

Before publishing, check:

- [ ] Is the article's purpose clear?
- [ ] Is the category appropriate?
- [ ] Is the title specific and useful?
- [ ] Does the introduction explain why the topic matters?
- [ ] Are technical claims and code examples checked?
- [ ] Are personal observations distinguished from established facts?
- [ ] Are images accessible and optimized?
- [ ] Are references included where needed?
- [ ] Are metadata and tags complete and valid?
- [ ] Does the category match the folder and is the slug unique?
- [ ] Is `published: true` intentional?
- [ ] Has the preview been reviewed before merging?
- [ ] Have secrets and private information been removed?

## 10. Editorial Principle

Wobble Doodle does not need every experiment to become a polished tutorial.

A short note about an unexpected behavior, a prototype that did not work, or a small technical discovery can be valuable content.

**Stay curious. Try things. Keep the doodles.**
