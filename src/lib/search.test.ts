import assert from "node:assert/strict";
import { test } from "node:test";
import type { Category } from "./categories.ts";
import { searchArticles } from "./search.ts";

const articles = [
  { slug: "rag", title: "Understanding RAG", description: "검색 증강 생성 입문", tags: ["AI"], category: "wobble-lab" as Category },
  { slug: "hydration", title: "Hydration 오류 잡기", description: "Next.js 디버깅 기록", tags: ["React"], category: "oops" as Category },
];

const slugs = (query: string) => searchArticles(articles, query).map((a) => a.slug);

test("empty or blank query returns everything", () => {
  assert.deepEqual(slugs(""), ["rag", "hydration"]);
  assert.deepEqual(slugs("   "), ["rag", "hydration"]);
});

test("matches title, description, tags and category label case-insensitively", () => {
  assert.deepEqual(slugs("rag"), ["rag"]);
  assert.deepEqual(slugs("디버깅"), ["hydration"]);
  assert.deepEqual(slugs("react"), ["hydration"]);
  assert.deepEqual(slugs("oops!"), ["hydration"]);
});

test("requires every term to match", () => {
  assert.deepEqual(slugs("next 오류"), ["hydration"]);
  assert.deepEqual(slugs("rag 디버깅"), []);
});

test("matches Korean typed in decomposed (NFD) form", () => {
  assert.deepEqual(slugs("검색".normalize("NFD")), ["rag"]);
});
