export const PAGE_SIZE = 6;

export function pageCount(itemCount: number): number {
  return Math.max(1, Math.ceil(itemCount / PAGE_SIZE));
}

/** Page 1 lives at the listing's own URL; later pages at <base>/page/<n>. */
export function pageHref(base: string, page: number): string {
  return page === 1 ? base : `${base}/page/${page}`;
}

/** Page numbers to show: first, last and current ±1, with "…" for gaps of two or more. */
export function pageItems(current: number, total: number): (number | "…")[] {
  const shown = (p: number) => p === 1 || p === total || Math.abs(p - current) <= 1;
  const items: (number | "…")[] = [];
  for (let p = 1; p <= total; p++) {
    if (shown(p) || (shown(p - 1) && shown(p + 1))) items.push(p);
    else if (items.at(-1) !== "…") items.push("…");
  }
  return items;
}
