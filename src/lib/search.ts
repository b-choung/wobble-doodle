import { CATEGORY_LABELS, type Category } from "./categories.ts";

type Searchable = { title: string; description: string; tags: string[]; category: Category };

function normalize(text: string): string {
  return text.normalize("NFC").toLocaleLowerCase();
}

/**
 * Case-insensitive match on title, description, tags and category label.
 * Every whitespace-separated term must match. An empty query returns everything.
 */
// ponytail: linear scan over all articles; switch to a prebuilt index if content grows to thousands.
export function searchArticles<T extends Searchable>(articles: T[], query: string): T[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return articles;

  return articles.filter((article) => {
    const haystack = normalize(
      [article.title, article.description, CATEGORY_LABELS[article.category], ...article.tags].join(" "),
    );
    return terms.every((term) => haystack.includes(term));
  });
}
