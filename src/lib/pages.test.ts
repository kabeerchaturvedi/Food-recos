import assert from "node:assert/strict";
import { test } from "node:test";
import { pageBatch } from "./pages.ts";

test("shows page numbers in batches of five", () => {
  assert.deepEqual(pageBatch(1, 18), [1, 2, 3, 4, 5]);
  assert.deepEqual(pageBatch(5, 18), [1, 2, 3, 4, 5]);
  assert.deepEqual(pageBatch(6, 18), [6, 7, 8, 9, 10]);
  assert.deepEqual(pageBatch(18, 18), [16, 17, 18]);
  assert.deepEqual(pageBatch(2, 2), [1, 2]);
});
