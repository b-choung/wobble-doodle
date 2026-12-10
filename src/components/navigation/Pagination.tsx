import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { pageHref, pageItems } from "@/lib/pagination";

const CIRCLE = "inline-flex h-11 w-11 items-center justify-center rounded-full font-display font-extrabold";
const ARROW = `${CIRCLE} border-[1.5px] border-line bg-surface`;

/** Numbered page links under a listing; hidden when there is only one page. */
export function Pagination({ base, current, total }: { base: string; current: number; total: number }) {
  if (total <= 1) return null;

  return (
    <nav aria-label="페이지" className="mt-14 flex justify-center">
      <ul className="flex items-center gap-2 sm:gap-3">
        <li>
          {current > 1 ? (
            <Link href={pageHref(base, current - 1)} aria-label="이전 페이지" className={`${ARROW} hover:border-ink`}>
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </Link>
          ) : (
            <span aria-hidden="true" className={`${ARROW} text-ink/30`}>
              <ChevronLeft className="h-5 w-5" />
            </span>
          )}
        </li>
        {pageItems(current, total).map((item, i) =>
          item === "…" ? (
            <li key={`gap-${i}`} aria-hidden="true" className="w-6 text-center text-muted">
              …
            </li>
          ) : (
            <li key={item}>
              {item === current ? (
                <span aria-current="page" className={`${CIRCLE} bg-butter`}>
                  <span className="sr-only">현재 페이지, </span>
                  {item}
                </span>
              ) : (
                <Link href={pageHref(base, item)} className={`${CIRCLE} hover:bg-butter/50`}>
                  <span className="sr-only">페이지 </span>
                  {item}
                </Link>
              )}
            </li>
          ),
        )}
        <li>
          {current < total ? (
            <Link href={pageHref(base, current + 1)} aria-label="다음 페이지" className={`${ARROW} hover:border-ink`}>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          ) : (
            <span aria-hidden="true" className={`${ARROW} text-ink/30`}>
              <ChevronRight className="h-5 w-5" />
            </span>
          )}
        </li>
      </ul>
    </nav>
  );
}
