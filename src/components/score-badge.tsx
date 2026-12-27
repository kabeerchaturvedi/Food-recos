import { guides } from "@/lib/format";
import type { Score } from "@/types/food";

export function ScoreBadge({ score }: { score: Score | null }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-outline-variant bg-surface-lowest px-3 py-1 font-mono text-mono-sm tabular-nums">
      {score ? (
        <>
          <strong>{score.value.toFixed(1)}</strong> · {guides(score.reviewCount)}
        </>
      ) : (
        "No score yet"
      )}
    </span>
  );
}
