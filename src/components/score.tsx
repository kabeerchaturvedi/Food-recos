const color = (score: number) =>
  score >= 7 ? "bg-score-high text-white" : score >= 6 ? "bg-score-mid text-white" : "bg-score-low text-coal";

export function Score({ value, className = "size-12 text-[17px]" }: { value: number; className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full font-extrabold tabular-nums ${color(value)} ${className}`}>
      <span className="sr-only">Score </span>
      {value.toFixed(1)}
    </span>
  );
}
