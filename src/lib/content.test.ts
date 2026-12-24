import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { loadArticles } from "./content.ts";
import { SERIES, seriesArticles, seriesLastUpdated, seriesNumber, seriesSummary } from "./series.ts";

function article(fields: Record<string, string>): string {
  const base: Record<string, string> = {
    title: '"Title"',
    description: '"Description"',
    date: '"2026-12-07"',
    category: '"wobble-lab"',
    tags: "[]",
    published: "true",
  };
  const merged = { ...base, ...fields };
  const lines = Object.entries(merged)
    .filter(([, value]) => value !== "")
    .map(([key, value]) => `${key}: ${value}`);
  return `---\n${lines.join("\n")}\n---\n\n## Body\n`;
}

function contentDir(files: Record<string, string>): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "wd-content-"));
  for (const [file, raw] of Object.entries(files)) {
    fs.mkdirSync(path.join(dir, path.dirname(file)), { recursive: true });
    fs.writeFileSync(path.join(dir, file), raw);
  }
  return dir;
}

test("loads valid articles, sorted by date desc then slug", () => {
  const dir = contentDir({
    "wobble-lab/b-post.md": article({ date: '"2026-01-02"' }),
    "wobble-lab/a-post.md": article({ date: '"2026-01-02"' }),
    "oops/newer.md": article({ category: '"oops"', date: '"2026-03-01"', published: "false" }),
  });
  assert.deepEqual(
    loadArticles(dir).map((a) => a.slug),
    ["newer", "a-post", "b-post"],
  );
});

test("returns an empty list when the content folder is missing", () => {
  assert.deepEqual(loadArticles(path.join(os.tmpdir(), "wd-does-not-exist")), []);
});

const invalidCases: [string, Record<string, string>, string, RegExp][] = [
  ["missing title", { "wobble-lab/x.md": article({ title: "" }) }, "x", /"title"/],
  ["impossible date", { "wobble-lab/x.md": article({ date: '"2026-02-30"' }) }, "x", /"date"/],
  ["unquoted date", { "wobble-lab/x.md": article({ date: "2026-12-07" }) }, "x", /"date"/],
  ["updated before date", { "wobble-lab/x.md": article({ updated: '"2026-01-01"' }) }, "x", /"updated" must not precede/],
  ["category mismatch", { "oops/x.md": article({}) }, "x", /content\/oops\//],
  ["string published", { "wobble-lab/x.md": article({ published: '"true"' }) }, "x", /"published"/],
  ["non-list tags", { "wobble-lab/x.md": article({ tags: '"AI"' }) }, "x", /"tags"/],
  ["legacy field", { "wobble-lab/x.md": article({ draft: "true" }) }, "x", /unknown field "draft"/],
  ["bad filename", { "wobble-lab/Bad_Name.md": article({}) }, "Bad_Name", /filename/],
  ["relative coverImage", { "wobble-lab/x.md": article({ coverImage: '"cover.png"' }) }, "x", /"coverImage"/],
  ["other host coverImage", { "wobble-lab/x.md": article({ coverImage: '"https://example.com/cover.png"' }) }, "x", /"coverImage"/],
  ["unknown series", { "wobble-lab/x.md": article({ series: '"nope"', seriesOrder: "1" }) }, "x", /"series" must be one of/],
  ["series without order", { "wobble-lab/x.md": article({ series: '"bedrock"' }) }, "x", /set together/],
  ["order without series", { "wobble-lab/x.md": article({ seriesOrder: "1" }) }, "x", /set together/],
  ["non-integer seriesOrder", { "wobble-lab/x.md": article({ series: '"bedrock"', seriesOrder: '"1"' }) }, "x", /"seriesOrder"/],
];

for (const [name, files, slug, message] of invalidCases) {
  test(`rejects ${name} with the file name`, () => {
    assert.throws(() => loadArticles(contentDir(files)), (error: unknown) => {
      assert.ok(error instanceof Error);
      assert.match(error.message, new RegExp(`${slug}\\.md`));
      assert.match(error.message, message);
      return true;
    });
  });
}

test("accepts a GitHub attachment coverImage", () => {
  const cover = "https://github.com/user-attachments/assets/1c547bb9-4ccb-4613-a882-31419170e967";
  const [loaded] = loadArticles(contentDir({ "wobble-lab/x.md": article({ coverImage: `"${cover}"` }) }));
  assert.equal(loaded.coverImage, cover);
});

test("keeps series fields on series articles only", () => {
  const dir = contentDir({
    "wobble-lab/in.md": article({ series: '"bedrock"', seriesOrder: "2" }),
    "wobble-lab/out.md": article({}),
  });
  const [inSeries, outside] = loadArticles(dir);
  assert.equal(inSeries.series, "bedrock");
  assert.equal(inSeries.seriesOrder, 2);
  assert.equal("series" in outside, false);
});

test("rejects a seriesOrder used twice in one series, drafts included", () => {
  const dir = contentDir({
    "wobble-lab/a.md": article({ series: '"bedrock"', seriesOrder: "1" }),
    "wobble-lab/b.md": article({ series: '"bedrock"', seriesOrder: "1", published: "false" }),
    "wobble-lab/c.md": article({ series: '"regroove"', seriesOrder: "1" }),
  });
  assert.throws(() => loadArticles(dir), /Duplicate seriesOrder: "a" and "b" are both bedrock #1/);
});

test("rejects duplicate slugs across categories", () => {
  const dir = contentDir({
    "wobble-lab/same.md": article({}),
    "oops/same.md": article({ category: '"oops"' }),
  });
  assert.throws(() => loadArticles(dir), /Duplicate slug "same"/);
});

test("rejects unknown content folders", () => {
  assert.throws(() => loadArticles(contentDir({ "misc/x.md": article({}) })), /Unknown content folder/);
});

test("seriesArticles keeps one series in seriesOrder", () => {
  const dir = contentDir({
    "wobble-lab/second.md": article({ series: '"bedrock"', seriesOrder: "2", date: '"2026-01-01"' }),
    "wobble-lab/first.md": article({ series: '"bedrock"', seriesOrder: "1", date: '"2026-02-01"' }),
    "wobble-lab/other.md": article({ series: '"regroove"', seriesOrder: "1" }),
    "wobble-lab/none.md": article({}),
  });
  assert.deepEqual(seriesArticles("bedrock", loadArticles(dir)).map((a) => a.slug), ["first", "second"]);
});

test("seriesSummary puts a multi-line description on one line", () => {
  assert.equal(seriesSummary({ ...SERIES[0], description: "첫 줄,\n둘째 줄." }), "첫 줄, 둘째 줄.");
  for (const series of SERIES) assert.doesNotMatch(seriesSummary(series), /\n/);
});

test("seriesLastUpdated takes the newest updated-or-date", () => {
  assert.equal(seriesLastUpdated([]), undefined);
  assert.equal(
    seriesLastUpdated([
      { date: "2026-03-01" },
      { date: "2026-01-01", updated: "2026-04-02" },
      { date: "2026-04-01" },
    ]),
    "2026-04-02",
  );
});

test("seriesNumber is the two-digit place in SERIES", () => {
  assert.deepEqual(SERIES.map((series) => seriesNumber(series.id)), [
    "01",
    "02",
    "03",
    "04",
    "05",
  ]);
});
