const BATCH = 5;

/** The page numbers shown together with `page`: 1 to 5, 6 to 10 and so on. */
export function pageBatch(page: number, pages: number) {
  const first = Math.floor((page - 1) / BATCH) * BATCH + 1;
  const last = Math.min(first + BATCH - 1, pages);
  return Array.from({ length: last - first + 1 }, (_, i) => first + i);
}
