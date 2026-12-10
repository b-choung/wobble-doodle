import type { ReactNode } from "react";

/** Section heading (Topics) with a short note beside it. */
export function SectionTitle({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h2
          id={id}
          className="relative -rotate-1 font-display text-[34px] font-black tracking-[-0.03em] sm:text-4xl"
        >
          {title}
        </h2>
        <p className="text-[15px] text-muted">{note}</p>
      </div>
      {children}
    </div>
  );
}
