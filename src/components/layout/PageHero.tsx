import Image from "next/image";
import type { ReactNode } from "react";
import { AccentRays, CloudHighlight } from "@/components/doodles/Doodles";

/**
 * Two-column hero shared by /blog and /search: a Caveat eyebrow, a big title in the
 * lavender cloud with accent rays, a short description, and the page's illustration.
 */
export function PageHero({
  eyebrow,
  title,
  srSuffix,
  description,
  image,
}: {
  eyebrow: string;
  title: string;
  /** Extra words only screen readers hear after the title, e.g. the category name. */
  srSuffix?: string;
  description: ReactNode;
  image: { src: string; width: number; height: number; className?: string };
}) {
  return (
    <section className="grid items-center gap-6 md:grid-cols-[2fr_3fr] md:gap-4">
      <div className="relative z-10">
        <p className="-rotate-2 font-hand text-[22px] font-bold text-ink/85 sm:text-2xl lg:text-[26px]">{eyebrow}</p>
        <h1 className="relative mt-3 w-fit font-display text-[60px] font-black leading-[1.05] tracking-[-0.03em] sm:text-7xl md:text-[80px] lg:text-[100px]">
          <CloudHighlight color="lavender" className="-rotate-2">
            {title}
          </CloudHighlight>
          {srSuffix && <span className="sr-only"> {srSuffix}</span>}
          <AccentRays className="-right-[0.45em] -top-[0.2em] w-[0.42em] rotate-[60deg]" />
        </h1>
        <p className="mt-6 text-[17px] leading-[1.7] break-keep sm:text-lg">{description}</p>
      </div>
      <Image
        src={image.src}
        alt=""
        width={image.width}
        height={image.height}
        priority
        sizes={`(min-width: 1024px) ${image.width}px, (min-width: 768px) 58vw, 100vw`}
        style={{ maxWidth: image.width }}
        className={`mx-auto h-auto w-full ${image.className ?? ""}`}
      />
    </section>
  );
}
