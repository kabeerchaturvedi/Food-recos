import { Icon } from "@/components/icon";
import { pageBatch } from "@/lib/pages";

const BUTTON = "grid size-11 place-items-center rounded-full font-bold tabular-nums";
const IDLE = `${BUTTON} text-accent hover:bg-wash disabled:text-muted disabled:opacity-40`;

/** The arrows move to the neighbouring batch of page numbers. */
export function Pager({ page, pages, onChange }: { page: number; pages: number; onChange: (page: number) => void }) {
  const batch = pageBatch(page, pages);
  const before = batch[0] - 1;
  const after = batch[batch.length - 1] + 1;
  return (
    <nav aria-label="Pages of the list" className="flex items-center justify-center gap-1 border-t border-line pt-5">
      <button type="button" disabled={before < 1} onClick={() => onChange(before)} aria-label="Earlier pages" className={IDLE}>
        <Icon name="chevron_right" className="size-6 rotate-180" />
      </button>
      {batch.map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`Page ${n}`}
          aria-current={n === page ? "page" : undefined}
          onClick={() => onChange(n)}
          className={n === page ? `${BUTTON} bg-accent text-paper` : IDLE}
        >
          {n}
        </button>
      ))}
      <button type="button" disabled={after > pages} onClick={() => onChange(after)} aria-label="Later pages" className={IDLE}>
        <Icon name="chevron_right" className="size-6" />
      </button>
    </nav>
  );
}
