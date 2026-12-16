import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { CATEGORIES, isCategory, type Category } from "./categories.ts";
import { SERIES, isSeriesId, type SeriesId } from "./series.ts";

export type ArticleMetadata = {
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: Category;
  tags: string[];
  published: boolean;
  coverImage?: string;
  series?: SeriesId;
  seriesOrder?: number;
};

export type Article = ArticleMetadata & { slug: string; body: string };

/** An article without its body: what cards and the client-side search index need. */
export type ArticleSummary = Omit<Article, "body">;

const CONTENT_DIR = path.join(process.cwd(), "content");
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const ALLOWED_FIELDS = new Set([
  "title",
  "description",
  "date",
  "updated",
  "category",
  "tags",
  "published",
  "coverImage",
  "series",
  "seriesOrder",
]);

function isRealDate(value: unknown): value is string {
  if (typeof value !== "string" || !DATE_PATTERN.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

// Images are either files under public/ or GitHub attachments (allowed in next.config.ts remotePatterns).
const GITHUB_ASSETS = "https://github.com/user-attachments/assets/";

function isImageSource(value: string): boolean {
  return (value.startsWith("/") && !value.startsWith("//")) || value.startsWith(GITHUB_ASSETS);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

function parseArticle(file: string, raw: string, folder: Category): Article {
  const slug = path.basename(file, ".md");
  const { data, content } = matter(raw);
  const errors: string[] = [];

  if (!SLUG_PATTERN.test(slug)) {
    errors.push(`filename "${slug}" must use lowercase letters, digits and single hyphens`);
  }
  for (const key of Object.keys(data)) {
    if (!ALLOWED_FIELDS.has(key)) errors.push(`unknown field "${key}"`);
  }
  if (!isNonEmptyString(data.title)) errors.push(`"title" must be a non-empty string`);
  if (!isNonEmptyString(data.description)) errors.push(`"description" must be a non-empty string`);
  if (!isRealDate(data.date)) errors.push(`"date" must be a quoted, real "YYYY-MM-DD" date`);
  if (data.updated !== undefined) {
    if (!isRealDate(data.updated)) errors.push(`"updated" must be a quoted, real "YYYY-MM-DD" date`);
    else if (isRealDate(data.date) && data.updated < data.date) errors.push(`"updated" must not precede "date"`);
  }
  if (!isCategory(data.category)) {
    errors.push(`"category" must be one of: ${CATEGORIES.join(", ")}`);
  } else if (data.category !== folder) {
    errors.push(`"category" is "${data.category}" but the file is in content/${folder}/`);
  }
  if (!Array.isArray(data.tags) || !data.tags.every(isNonEmptyString)) {
    errors.push(`"tags" must be a list of non-empty strings (use tags: [] when empty)`);
  }
  if (typeof data.published !== "boolean") errors.push(`"published" must be true or false`);
  if (data.coverImage !== undefined && !(isNonEmptyString(data.coverImage) && isImageSource(data.coverImage))) {
    errors.push(
      `"coverImage" must be a ${GITHUB_ASSETS}<id> URL or a root-relative path such as /images/thumbnails/thumb-${folder}.png`,
    );
  }
  if ((data.series === undefined) !== (data.seriesOrder === undefined)) {
    errors.push(`"series" and "seriesOrder" must be set together`);
  } else if (data.series !== undefined) {
    if (!isSeriesId(data.series)) errors.push(`"series" must be one of: ${SERIES.map((s) => s.id).join(", ")}`);
    if (!Number.isInteger(data.seriesOrder) || data.seriesOrder < 1) {
      errors.push(`"seriesOrder" must be a positive whole number`);
    }
  }

  if (errors.length > 0) {
    throw new Error(`Invalid article ${file}:\n  - ${errors.join("\n  - ")}`);
  }

  return {
    slug,
    body: content,
    title: data.title,
    description: data.description,
    date: data.date,
    ...(data.updated !== undefined && { updated: data.updated }),
    category: data.category,
    tags: data.tags,
    published: data.published,
    ...(data.coverImage !== undefined && { coverImage: data.coverImage }),
    ...(data.series !== undefined && { series: data.series, seriesOrder: data.seriesOrder }),
  };
}

/**
 * Reads and validates every article, drafts included. Throws on malformed content.
 * Public pages must use the published-only getters below instead.
 */
export function loadArticles(contentDir: string = CONTENT_DIR): Article[] {
  // turbopackIgnore: the path is a parameter, so tracing would pull in the whole project.
  // content/ is bundled explicitly via outputFileTracingIncludes in next.config.ts.
  if (!fs.existsSync(/*turbopackIgnore: true*/ contentDir)) return [];

  const articles: Article[] = [];
  for (const entry of fs.readdirSync(/*turbopackIgnore: true*/ contentDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (!isCategory(entry.name)) {
      throw new Error(`Unknown content folder content/${entry.name}/. Allowed: ${CATEGORIES.join(", ")}`);
    }
    const folder = entry.name;
    for (const fileName of fs.readdirSync(path.join(/*turbopackIgnore: true*/ contentDir, folder))) {
      if (!fileName.endsWith(".md")) continue;
      const file = `content/${folder}/${fileName}`;
      const raw = fs.readFileSync(path.join(/*turbopackIgnore: true*/ contentDir, folder, fileName), "utf8");
      articles.push(parseArticle(file, raw, folder));
    }
  }

  const seen = new Map<string, Category>();
  for (const article of articles) {
    const other = seen.get(article.slug);
    if (other) {
      throw new Error(
        `Duplicate slug "${article.slug}" in content/${other}/ and content/${article.category}/`,
      );
    }
    seen.set(article.slug, article.category);
  }

  // Drafts count too, so publishing one later can never collide.
  const seriesSlots = new Map<string, string>();
  for (const article of articles) {
    if (!article.series) continue;
    const slot = `${article.series} #${article.seriesOrder}`;
    const other = seriesSlots.get(slot);
    if (other) throw new Error(`Duplicate seriesOrder: "${other}" and "${article.slug}" are both ${slot}`);
    seriesSlots.set(slot, article.slug);
  }

  return articles.sort((a, b) =>
    a.date === b.date ? a.slug.localeCompare(b.slug) : b.date.localeCompare(a.date),
  );
}

export function getAllArticles(): Article[] {
  return loadArticles().filter((article) => article.published);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find((article) => article.slug === slug);
}

export function getArticlesByCategory(category: Category): Article[] {
  return getAllArticles().filter((article) => article.category === category);
}

export function getAllPublishedSlugs(): string[] {
  return getAllArticles().map((article) => article.slug);
}
