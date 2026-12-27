import type { ReviewSource, Score } from "@/types/food";

export interface Opinion {
  source: ReviewSource;
  /** From -1 (hated it) to 1 (loved it). */
  sentiment: number;
  /** How much it counts, 1 unless told otherwise. */
  weight?: number;
}

/**
 * Neutral reviews assumed before any real ones arrive. They stop a single
 * glowing post from outranking a place that many people like.
 */
const PRIOR_REVIEWS = 5;

/**
 * Pools every review into one 0-10 score, whatever its source.
 * Returns null when there is nothing to score.
 */
export function scoreReviews(reviews: Opinion[]): Score | null {
  if (reviews.length === 0) return null;

  const bySource: Score["bySource"] = {};
  let total = 0;
  let weights = 0;
  for (const { source, sentiment, weight = 1 } of reviews) {
    total += Math.min(1, Math.max(-1, sentiment)) * weight;
    weights += weight;
    bySource[source] = (bySource[source] ?? 0) + 1;
  }

  const mean = total / (weights + PRIOR_REVIEWS);
  return {
    value: Math.round((mean + 1) * 50) / 10,
    reviewCount: reviews.length,
    bySource,
  };
}
