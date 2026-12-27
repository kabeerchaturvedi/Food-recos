const BUTTON =
  "min-h-12 rounded-full border-[1.5px] border-accent px-5 font-bold text-accent hover:bg-wash disabled:border-line disabled:text-muted disabled:opacity-60";

export function Pager({ page, pages, onChange }: { page: number; pages: number; onChange: (page: number) => void }) {
  return (
    <nav aria-label="Pages of the list" className="flex items-center justify-between gap-3 border-t border-line pt-5">
      <button type="button" disabled={page === 1} onClick={() => onChange(page - 1)} className={BUTTON}>Previous</button>
      <span className="font-bold tabular-nums">{page} of {pages}</span>
      <button type="button" disabled={page === pages} onClick={() => onChange(page + 1)} className={BUTTON}>Next</button>
    </nav>
  );
}
