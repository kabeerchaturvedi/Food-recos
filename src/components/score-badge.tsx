import type { Score } from "@/types/food";

export function ScoreBadge({ score }: { score: Score | null }) {
  if (!score) {
    return <span className="shrink-0 text-sm text-maroon/70">No score yet</span>;
  }
  return (
    <span
      className="shrink-0 rounded-md bg-marigold px-2 py-0.5 font-semibold tabular-nums"
      title={`From ${score.reviewCount} reviews`}
    >
      {score.value.toFixed(1)}
    </span>
  );
}
