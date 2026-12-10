import assert from "node:assert/strict";
import { test } from "node:test";
import { pageCount, pageHref, pageItems } from "./pagination.ts";

test("pageCount rounds up and never drops below one page", () => {
  assert.equal(pageCount(0), 1);
  assert.equal(pageCount(6), 1);
  assert.equal(pageCount(7), 2);
});

test("pageHref keeps page 1 on the base URL", () => {
  assert.equal(pageHref("/blog", 1), "/blog");
  assert.equal(pageHref("/category/oops", 3), "/category/oops/page/3");
});

test("pageItems collapses only gaps of two or more pages", () => {
  assert.deepEqual(pageItems(1, 1), [1]);
  assert.deepEqual(pageItems(1, 5), [1, 2, "…", 5]);
  assert.deepEqual(pageItems(4, 5), [1, 2, 3, 4, 5]);
  assert.deepEqual(pageItems(5, 9), [1, "…", 4, 5, 6, "…", 9]);
});
