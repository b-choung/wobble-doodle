import type { ReactNode } from "react";
import { AccentRays } from "@/components/doodles/Doodles";

/** "Recently." style heading with a short note beside it. */
export function SectionTitle({
  id,
  title,
  note,
  rays = false,
  children,
}: {
  id: string;
  title: string;
  note: string;
  rays?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h2
          id={id}
          className="relative -rotate-1 font-display text-[34px] font-black tracking-[-0.03em] sm:text-4xl"
        >
          {rays && (
            <AccentRays className="-left-5 -top-4 w-12 -rotate-[40deg] sm:-left-7 sm:-top-6 sm:w-12" />
          )}
          {title}
        </h2>
        <p className="text-[15px] text-muted">{note}</p>
      </div>
      {children}
    </div>
  );
}
