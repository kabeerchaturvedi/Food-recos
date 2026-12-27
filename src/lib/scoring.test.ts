import assert from "node:assert/strict";
import { test } from "node:test";
import type { ReviewSource } from "@/types/food";
import { type Opinion, scoreReviews } from "./scoring.ts";

const review = (sentiment: number, source: ReviewSource = "reddit"): Opinion => ({ source, sentiment });

test("no reviews means no score", () => {
  assert.equal(scoreReviews([]), null);
});

test("opposite opinions cancel out to the middle", () => {
  assert.equal(scoreReviews([review(1), review(-1)])?.value, 5);
});

test("many good reviews beat a single perfect one", () => {
  const one = scoreReviews([review(1)])!;
  const many = scoreReviews(Array.from({ length: 30 }, () => review(0.8)))!;
  assert.ok(many.value > one.value);
});

test("out-of-range sentiment stays within 0-10", () => {
  const { value } = scoreReviews(Array.from({ length: 1000 }, () => review(9)))!;
  assert.ok(value <= 10);
});

test("counts reviews by source", () => {
  const score = scoreReviews([review(1), review(1, "x"), review(0, "x")])!;
  assert.deepEqual(score.bySource, { reddit: 1, x: 2 });
  assert.equal(score.reviewCount, 3);
});

test("a lighter opinion moves the score less", () => {
  const full = scoreReviews([review(1)])!;
  const half = scoreReviews([{ ...review(1), weight: 0.5 }])!;
  assert.ok(half.value < full.value && half.value > 5);
});
