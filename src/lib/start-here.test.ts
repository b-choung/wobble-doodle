import assert from "node:assert/strict";
import { test } from "node:test";
import { getAllArticles } from "./content.ts";
import { START_HERE_SERIES, editorsPicks, startHereSeries } from "./start-here.ts";

test("editorsPicks keeps pick order and adds the reason", () => {
  const articles = [{ slug: "a" }, { slug: "b" }, { slug: "c" }];
  const picks = [
    { slug: "c", reason: "third first" },
    { slug: "a", reason: "then first" },
  ];
  assert.deepEqual(editorsPicks(articles, picks), [
    { slug: "c", reason: "third first" },
    { slug: "a", reason: "then first" },
  ]);
});

test("editorsPicks throws on a missing or unpublished pick", () => {
  assert.throws(() => editorsPicks([{ slug: "a" }], [{ slug: "draft", reason: "x" }]), /"draft" is not a published article/);
});

test("every real pick is a published article", () => {
  assert.equal(editorsPicks(getAllArticles()).length, 3);
});

test("startHereSeries follows START_HERE_SERIES", () => {
  assert.deepEqual(startHereSeries().map((series) => series.id), [...START_HERE_SERIES]);
});
