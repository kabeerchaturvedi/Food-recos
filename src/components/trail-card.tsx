import Link from "next/link";
import { Icon } from "@/components/icon";
import type { TrailSummary } from "@/lib/food";

const CARD = "flex h-full flex-col justify-between gap-4 rounded-lg border border-outline-variant bg-surface-lowest p-6";

export function TrailCard({ trail }: { trail: TrailSummary }) {
  const ready = trail.stopCount > 0;
  const body = (
    <>
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between font-mono text-mono-sm text-primary tabular-nums">
          {ready ? `${trail.stopCount} STOPS · ON FOOT` : `${trail.placeCount} PLACES FOUND`}
          <Icon name="route" className="size-4 text-accent" />
        </div>
        <h3 className="text-title-lg">{trail.name}</h3>
        <p className="text-body-md text-pretty text-on-surface-variant">{trail.summary}</p>
      </div>
      {ready ? (
        <span className="inline-flex items-center gap-1 text-label-sm text-primary">
          Explore Trail <Icon name="chevron_right" className="size-3.5" />
        </span>
      ) : (
        <span className="text-label-sm text-on-surface-variant">Trail coming soon</span>
      )}
    </>
  );
  return ready ? (
    <Link href={`/neighborhoods/${trail.slug}`} className={`${CARD} card-lift hover:border-primary`}>{body}</Link>
  ) : (
    <div className={CARD}>{body}</div>
  );
}
