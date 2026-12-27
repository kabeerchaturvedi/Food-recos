import assert from "node:assert/strict";
import { test } from "node:test";
import type { Review, ReviewSource } from "@/types/food";
import { scoreReviews } from "./scoring.ts";

const review = (sentiment: number, source: ReviewSource = "reddit"): Review => ({
  id: "r",
  source,
  url: "https://example.com",
  restaurantId: "p",
  dishId: null,
  sentiment,
  postedAt: "2026-01-01",
});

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
