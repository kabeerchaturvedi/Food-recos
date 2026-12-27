import type { Review, Score } from "@/types/food";

/**
 * Neutral reviews assumed before any real ones arrive. They stop a single
 * glowing post from outranking a dish that many people like.
 */
const PRIOR_REVIEWS = 5;

/**
 * Pools every review into one 0-10 score, whatever its source.
 * Returns null when there is nothing to score.
 */
export function scoreReviews(reviews: Review[]): Score | null {
  if (reviews.length === 0) return null;

  const bySource: Score["bySource"] = {};
  let total = 0;
  for (const { source, sentiment } of reviews) {
    total += Math.min(1, Math.max(-1, sentiment));
    bySource[source] = (bySource[source] ?? 0) + 1;
  }

  const mean = total / (reviews.length + PRIOR_REVIEWS);
  return {
    value: Math.round((mean + 1) * 50) / 10,
    reviewCount: reviews.length,
    bySource,
  };
}
