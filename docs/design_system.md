# Wobble Doodle — Design System

> Playful Editorial + Digital Scrapbook + Creative Laboratory

This document defines the visual and interaction rules for the Wobble Doodle website. These values reflect the current design. Update this document when the design changes.

## 1. Design Principles

The interface should balance expressive visuals with comfortable reading.

Priorities:

1. Readability
2. Usability and accessibility
3. Brand consistency
4. Visual personality
5. Decorative effects

The website should feel like a creative developer's notebook mixed with a digital scrapbook and a small experimentation lab.

Avoid generic developer-blog layouts, excessive minimalism, and decoration without a clear purpose.

## 2. Color Palette

### Brand colors

| Token      | Hex       | Intended use                     |
| ---------- | --------- | -------------------------------- |
| `paper`    | `#F5F1E8` | Main background                  |
| `surface`  | `#FBF8F1` | Cards and content surfaces       |
| `ink`      | `#292722` | Primary text                     |
| `muted`    | `#6E6A62` | Secondary text                   |
| `line`     | `#D8D2C7` | Dividers and borders             |
| `butter`   | `#F7E8A6` | Primary accent, highlights       |
| `lavender` | `#CDBBFA` | Secondary accent, featured areas |
| `lime`     | `#C8E8A4` | Small highlights, tags           |
| `peach`    | `#F4B9B2` | Decorative accent                |

### Usage rules

- Use Paper as the initial primary page background.
- Use Ink for primary text.
- Use Butter and Lavender as the main brand accents.
- Use Lime and Peach selectively.
- Avoid placing every accent color in the same component.
- Do not use pale brand colors for small text unless contrast is sufficient.
- Use semantic colors for success, warning, and error states; do not rely on decorative brand colors to communicate status.

### CSS variable starting point

```css
:root {
  --color-paper: #f5f1e8;
  --color-surface: #fbf8f1;
  --color-ink: #292722;
  --color-muted: #6e6a62;
  --color-line: #d8d2c7;
  --color-butter: #f7e8a6;
  --color-lavender: #cdbbfa;
  --color-lime: #c8e8a4;
  --color-peach: #f4b9b2;
}
```

Map these variables into the styling system used by the project. Avoid scattering raw hex values throughout components.

## 3. Typography

### Recommended fonts

- English display and headings: Nunito
- Korean body text: Pretendard
- Code: JetBrains Mono
- Handwritten accents: Caveat — short decorative English notes only, never body text

Confirm font availability and licensing before bundling font files. Prefer optimized local or framework-supported font loading where appropriate.

### Typography rules

- Headings may be bold, rounded, and expressive.
- Body text must prioritize readability.
- Long-form article text should use a comfortable line length and line height.
- Code snippets must use a monospaced font.
- Avoid decorative typefaces for paragraphs.
- Maintain a consistent heading hierarchy.

## 4. Layout and Spacing

- Use a consistent spacing scale.
- Establish a readable maximum width for article content.
- Keep navigation and page structure predictable.
- Use generous whitespace to let content breathe.
- Use cards and visual groupings where they improve scanning.
- Avoid excessive nested cards and borders.
- Ensure layouts adapt intentionally to mobile screens.

Exact spacing, container widths, and breakpoints should be defined in implementation tokens after the initial layout is validated. Do not invent many competing values.

## 5. Shape, Borders, and Surfaces

The visual language may include:

- Soft rounded corners
- Sticker-like labels
- Slightly irregular decorative shapes
- Subtle borders
- Occasional rotated cards or elements

Use irregularity as an accent, not as the default for every component. Functional controls should remain visually clear and easy to operate.

## 6. Doodle Graphics

Recommended motifs:

- Hand-drawn squiggly lines
- Stars and sparkles
- Flowers and clouds
- Speech bubbles
- Irregular geometric shapes
- Sketch marks and underlines
- Sticker-like decorations

Implementation guidance:

- Prefer CSS and lightweight SVG for simple decorative graphics.
- Keep decorative graphics separate from meaningful content.
- Use `aria-hidden="true"` for purely decorative elements.
- Avoid large image assets when a small vector or CSS shape is sufficient.
- Do not use doodles as substitutes for icons when clarity matters.

### Illustration assets

The cloud bunny is the brand character. Use the provided raster assets as-is (`object-fit: contain`, original aspect ratio, empty `alt`); do not redraw or swap the character, and do not crop ears or props.

| Asset                                                     | Role                                                      |
| --------------------------------------------------------- | --------------------------------------------------------- |
| `public/images/decorations/home/hero-workspace.png`       | Home hero only                                            |
| `public/images/decorations/home/topic-*.png`              | Home "Topics" category links only                         |
| `public/images/decorations/home/exploring-binoculars.png` | Home "Currently exploring" decoration                     |
| `public/images/decorations/home/footer-peeking-bunny.png` | Home "More than doodles" and the listings' end divider    |
| `public/images/decorations/blog/blog-hero.png`            | Blog listing hero only                                    |
| `public/images/decorations/search/search-hero.png`        | Search hero only                                          |
| `public/images/decorations/series/series-*.webp`          | Series illustrations: series index rows, series page hero and More series cards, home Start here covers |
| `public/images/decorations/series/*.svg`                  | Series index (closing note books, blob, squiggle); the blob and squiggle also on the home Start here |
| `public/images/decorations/series/series-hero.png`        | Series index hero illustration |
| `public/images/decorations/about/*.png`                   | About page only (hero, section bunnies, category icons)   |
| `src/app/opengraph-image.png`                             | Default share image (Open Graph and Twitter), 1200×630    |
| `public/images/decorations/banner.png`                    | Brand banner: README header and the About brand link      |
| `public/images/posts/<category>/thumb-<category>.png`     | Default article image when an article has no `coverImage` |
| `public/images/decorations/doodles/*.svg`                 | Hand-drawn decorations, used through `Doodles.tsx` only   |

Keep each asset to its role; do not reuse topic art as thumbnails or the reverse. Show article images (4:3) at their own ratio: never letterbox them on a colored fill.

The doodle SVGs carry their own colors and opacity; do not add CSS opacity on top. Stretch background shapes (cloud highlight, cloud banner, torn paper, brush underline) to the content box, and keep fixed shapes (accent rays, curly arrow, masking tape, wobbly line) at their original ratio.

### Home page

Section order: Hero → Start here → Recently → Topics → Currently exploring → More than doodles. Each section is its own component in `src/components/home/`.

- Start here is a reading guide for first-time visitors between Hero and Recently; its data lives in `src/lib/start-here.ts`. A header row holds the H2 "Start here." on a Lavender `BrushUnderline`, a short Ink/25 vertical rule, a two-line intro and `lavender-squiggle.svg` (title and intro stack on phones, without the rule or squiggle). Below it, two columns from `lg` (2fr / 3fr, picks first; stacked below): "Editor's picks." on a Lime cloud highlight and "Reading series." on a Lavender one. No AccentRays, sparkles, bunny, outer frame or background card.
- Editor's picks: a numbered list split by Line rules (none after the last). Each row is a number in a circle of the post's category colour, the full title and the one-line pick reason (never the description), and an up-right arrow; the title link covers the row, focus outlines the row, and on hover the arrow nudges up-right (motion-safe only).
- Reading series: three columns from `sm` (one below, each item at most 260px wide) on `series-butter-blob.svg`, which stays inside the column. Each item is one link to `/series/<id>`: a square notebook cover in a pale opaque mix of the series color with Surface, a 1.5px Ink border, an 18px radius and a light offset shadow, holding the series number, the name broken after its first word, the series illustration at the bottom and a paper clip over the top-right edge (inline SVG in `StartHere.tsx`, drawn from the kit's `note-clip.svg`: Surface frame, Ink outline, inner strip in the series color). Only the cover tilts (−5°, 0°, 5°; ±2° on phones) and on hover it straightens and lifts 2px (motion-safe only). Under it, level: the one-line description (clamped to two lines) and an "N stories ↗" pill (Paper, Ink outline), pinned to the bottom so the pills line up.

- Recently is a small editorial magazine: the newest article as a full-width featured card, the next six as an even grid below it (3 columns from `lg`, 2 from `sm`, 1 below). The featured card carries the hierarchy, so the grid can stay even; never a carousel, masonry or horizontal scroll.
- Recently is "the little archive", one file folder: a Surface body with an Ink border (CSS, no fixed height), a Butter front tab holding the H2, a pale Lavender back tab holding the note, and Lavender/Lime bookmarks peeking from behind (`public/images/decorations/home/folder-*.svg`, decorative). Every tab sits behind the body and stands on its top border (the border runs unbroken under the tabs); back to front: a short Butter back sheet (the same butter tab SVG, smaller), bookmarks, lavender tab, Butter front tab. The featured card puts its thumbnail beside the text from `sm` (about 44%), starts with a small muted "Latest doodle" label, and takes a solid offset in its category color that grows on hover as the card lifts; its "이야기 읽기" cue is plain text because the title link covers the card. Grid cards have no border or background: a 4:3 thumbnail, a category dot with its name, the full title (no clamp) and the date pinned to the bottom so a row lines up. On hover the thumbnail zooms 1.03× inside its clipped frame and the title is underlined in the category color. Below the grid, a Line long wave and a centered "MORE" pill (1px Ink outline, Lavender on hover) lead to `/blog`; there is no link in the header row. Bookmarks show from `lg`, the lavender tab from `md` (below it the note moves into the body).
- Topics have no card background or border; the illustration sits on Paper. All four titles share the Lavender brush underline; each category's color comes from the cloud in its illustration.
- Currently exploring is a torn Butter paper sheet with a Lavender tape strip; More than doodles is a compact Lavender cloud banner. Below `md`, the banner uses round CSS bumps instead of the SVG, which would stretch on the tall stacked layout.
- Headings may tilt by 1–3° (hero words, section titles); never rotate body text, dates or lists.
- Doodles live in `src/components/doodles/Doodles.tsx` (cloud highlight, accent rays, curly arrow, brush underline, masking tape, wobbly line, long wave, torn paper, cloud, checkbox). Position them relative to the content they decorate.
- Cloud highlights come in lavender, butter, lime, peach and sky; the brush underline in lavender and butter; the long wave in lavender, lime and line (a quiet grey divider, used in Recently). Each color variant is its own SVG file or prop, never a CSS tint on top.

### Blog listing

`/blog` and every category page share one layout (`BlogListing`): hero → category filter → post grid → pagination → wave divider with the peeking bunny. The hero (`PageHero`) and divider (`DoodleDivider`) live in `src/components/layout/` and are shared with Search.

- Filter pills sit left-aligned and wrap, and show each category's real post count. The active pill has a 2px Ink border, its category color (Butter for 전체) and small accent rays; the rest are Surface with a Line border.
- Post cards use the featured-card language from the home page: Surface, Ink border, 22px radius, and a solid offset in the article's category color. The 4:3 thumbnail comes from `articleImage()`; the date sits at the bottom so cards in a row line up.
- Six posts per page. The current page is a Butter circle; pagination hides when there is one page.

### Search

`/search` uses the shared hero and divider: hero → search pill → result summary and sort → result list → wave divider.

- The search field and the Butter 검색 button form one Ink-bordered pill; the button carries accent rays. Search runs on submit (Enter or the button), never mid-IME composition, and keeps `?q=` in the URL.
- Every match shows on one page: no category filter, pagination or load more. Sort is newest or oldest by date only.
- Results use `PostCard` in its `row` layout: thumbnail beside the text from `sm` up, no category badge, and the same category-colored offset as the blog cards.
- With no query, show only a short prompt; with no matches, a short "Nothing found. Yet!" note. No suggested posts or popular terms.

### Series

`/series` is the series index: hero → All series. → the "new series" note → the shared wave divider with the peeking bunny. `/series/[id]` is one series' reading list and ends with the same divider. Series colors are brand tokens only (Butter, Lime, Lavender), set per series in `src/lib/series.ts`, which is also the only place series are listed; adding one there adds a row.

- Hero: a small letter-spaced "READING SERIES" eyebrow, the H1 "Reading series." on a Lavender `BrushUnderline`, a two-line intro, and `series-hero.png` on the right from `md`, at most 400px wide (540px from `lg`; stacked below on phones). No AccentRays or sparkles; the bunny appears only in the closing divider.
- "All series." takes the Lime cloud highlight. Series are a numbered vertical list split by Line rules, not cards: no border, shadow or background on the row. Each row is the illustration in a rounded panel tinted with the series color (about 27-30% of the row), then a two-digit number pill, the H3 name, the description (its line break shows from `sm`), and a file icon with the published post count ("N stories"), then an arrow in a tinted circle. The name's link covers the whole row; focus outlines the row; on hover the panel lifts 2px and the arrow slides 4px (motion-safe only). Below `sm` the panel shrinks to a 96px square and the arrow circle hides.
- The illustration is the series' `image` in `src/lib/series.ts` (currently `public/images/decorations/series/series-*.webp`), decorative (`alt=""`). When the file is missing the panel shows the tint alone; the check runs at build time, so rebuild after adding one.
- The closing note sits on `series-butter-blob.svg` (stretched to the note) with `series-books.svg` on the left, an H2 and two lines on the right, and `lavender-squiggle.svg` at the bottom right. No border and no button; its copy never states how many series there are.
- The series page (`/series/[id]`), the same layout for every series: a small Lavender "← All series" pill linking to `/series`; a hero with a "Reading series 01" pill in the series tint (the number is the series' place in `SERIES`), the name as the H1, the description, and a file icon with "N stories" and a clock icon with "Last updated YYYY-MM-DD" (the newest `updated`, else `date`, among its published articles), with the series illustration on the right from `md`, as is: no added blob, card, border or shadow. A Lavender `LongWave` then separates "Reading order." and "More series.", both on the Lime cloud highlight.
- Reading order: articles in `seriesOrder`, split by Line rules, no card border or background. Each row is a two-digit number in a circle of the article's category color (decorative; the `<ol>` carries the order), the 4:3 thumbnail (`articleImage`), the H3 title and a two-line description, and an up-right arrow from `sm`. The title's link covers the row; focus outlines the row; on hover the arrow nudges up-right (motion-safe only). No reading time, tags or date.
- More series: the other series as small Paper cards with a Line border and rounded corners, no shadow: the illustration on its tint panel, the H3 name, "N stories" and an up-right arrow. Two columns from `sm`. The section is left out when there is no other series. The page closes with the shared divider.
- An article in a series shows, under its date and tags, the series name (a bold underlined link to `/series/<id>`) and "N편 중 M편", counted over published articles. After the body, a dashed rule and a `<nav>` hold the previous article on the left and the next on the right ("← 이전 글" / "다음 글 →" over the title), text only; the first and last articles show one side.

### About

`/about` is an illustrated storybook: hero → Why Wobble Doodle? → Behind the Doodles → What's Inside? → Stay Curious. → Old Footstep with the closing quote → lime wave divider.

- Each section has its own highlight color instead of repeating Lavender: hero Butter underline + Sky cloud, Why Peach, Behind Sky, What's Inside Butter, Stay Curious Lavender, Old Footstep Lime, closing quote Peach, divider Lime. Paper stays the page background.
- Sky (`#D6EDF8`) is an About-only decorative color. It lives in `cloud-highlight-sky.svg` and the Wobble definition bar, not in the theme tokens.
- Text sections alternate with illustrations. Why and Stay Curious split into a heading column and a text column with a Line divider from `lg` up; below that they stack.
- What's Inside? cards use each category's brand color for the thin border, a light tint, the name pill, the keyword pills and the offset. The whole card links to the category listing; the keyword pills are labels, not controls.

## 7. Component Direction

### Header and navigation

- Keep navigation simple and easy to scan.
- Give the brand name a distinctive typographic treatment.
- Ensure mobile navigation is accessible by keyboard.
- Keep active and focus states visible.

### Article cards

Show, as appropriate:

- Category
- Article title
- Short description
- Publication date
- Optional tags

Cards may use subtle hover movement or a small rotation. The entire card should have a clear interactive target when it links to an article.

### Markdown article body

- Render standard Markdown and GitHub Flavored Markdown consistently without requiring JSX.
- Use a comfortable reading width (approximately 65–75 characters) and generous line height.
- Style paragraphs, headings, lists, blockquotes, links, tables, inline code, fenced code, and task lists consistently.
- Allow wide tables and code blocks to scroll horizontally without overflowing the page.
- Keep images responsive and preserve meaningful alt text.
- Keep decoration away from the reading column when it distracts from content.

### Category badges

| Category     | Color      | Question          |
| ------------ | ---------- | ----------------- |
| Wobble Lab   | `lavender` | What if?          |
| Doodle Notes | `butter`   | What did I learn? |
| Playground   | `lime`     | What can I make?  |
| Oops!        | `peach`    | What went wrong?  |

Use this mapping consistently across badges, cards and category pages. Keep badge text in Ink for contrast, and always show the category name; do not rely on color alone to identify categories.

### Buttons and links

- Use clear action labels.
- Provide hover, focus, active, and disabled states.
- Keep hit targets comfortable on touch screens.
- Avoid button-like styling for ordinary text links when it is unnecessary.

### Code blocks

- Prioritize code readability.
- Use a clear language label when available.
- Support horizontal scrolling on narrow screens.
- Provide a copy action only if it works reliably.
- Do not let decorative styling reduce contrast.

## 8. Motion and Interaction

Motion should feel light, playful, and intentional.

Possible interactions:

- A small wobble on selected decorative elements
- Gentle card lift or rotation on hover
- Subtle scale transitions
- Small animated doodles
- Smooth but restrained state transitions

Rules:

- Keep motion short and unobtrusive.
- Do not animate every element.
- Avoid continuous motion that distracts from reading.
- Respect `prefers-reduced-motion`.
- Avoid layout shifts caused by animation.
- Prefer CSS transitions for simple effects.
- Introduce animation libraries only when their value is clear.

## 9. Responsive Design

Support desktop, tablet, and mobile layouts.

- Design mobile layouts intentionally rather than merely shrinking desktop.
- Preserve readable article widths and typography.
- Prevent horizontal overflow.
- Keep navigation and controls usable with touch.
- Scale or hide decorative elements when they compete with content.
- Test long titles, code blocks, and cards at narrow widths.

## 10. Accessibility

- Use semantic HTML.
- Maintain logical heading order.
- Provide visible keyboard focus.
- Ensure sufficient text and control contrast.
- Provide meaningful alternative text for informative images.
- Hide decorative graphics from assistive technology.
- Do not communicate meaning through color alone.
- Respect reduced-motion preferences.
- Ensure interactive elements have accessible names.

## 11. Design QA Checklist

Before considering a page complete, check:

- Does it feel like Wobble Doodle?
- Is the content easy to read?
- Are decorative elements purposeful?
- Are color combinations accessible?
- Does the layout work on mobile?
- Are hover and focus states clear?
- Can the page be used without a mouse?
- Does motion respect reduced-motion preferences?
- Are visual patterns consistent with other pages?
