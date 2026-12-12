import type { CSSProperties, ReactNode } from "react";

// Decorations drawn from the SVG assets in public/images/decorations/doodles/.
// Each renders as a CSS background on an empty aria-hidden span, so it stays out of
// the accessibility tree and never blocks clicks. Position doodles relative to the
// content they decorate, never to the page. Colors live inside the SVG files.

type DoodleName =
  | "accent-rays"
  | "brush-underline"
  | "brush-underline-butter"
  | "cloud-banner"
  | "cloud-highlight-butter"
  | "cloud-highlight-lavender"
  | "cloud-highlight-lime"
  | "cloud-highlight-peach"
  | "cloud-highlight-sky"
  | "curly-arrow"
  | "masking-tape"
  | "torn-paper"
  | "wobbly-line";

/** Stretches the SVG to the span's box; fixed-ratio doodles add an aspect-* class. */
function Doodle({ name, className }: { name: DoodleName; className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute bg-[length:100%_100%] bg-no-repeat ${className}`}
      style={{ backgroundImage: `url(/images/decorations/doodles/${name}.svg)` }}
    />
  );
}

/** Soft cloud-shaped marker that wraps a whole word. */
export function CloudHighlight({
  children,
  color,
  className = "",
}: {
  children: ReactNode;
  /** Sky is an About-only decorative color, not a site token; it lives only in its SVG. */
  color: "lavender" | "butter" | "lime" | "peach" | "sky";
  className?: string;
}) {
  return (
    <span className={`relative isolate inline-block ${className}`}>
      <Doodle name={`cloud-highlight-${color}`} className="-inset-x-[0.2em] -inset-y-[0.12em] -z-10" />
      {children}
    </span>
  );
}

/** Three outlined yellow strokes, like a "ta-da" mark. Size it with a w-* class. */
export function AccentRays({ className = "" }: { className?: string }) {
  return <Doodle name="accent-rays" className={`aspect-square ${className}`} />;
}

/** Loopy hand-drawn arrow pointing down-left. Size it with a w-* class. */
export function CurlyArrow({ className = "" }: { className?: string }) {
  return <Doodle name="curly-arrow" className={`aspect-[100/65] ${className}`} />;
}

/** Lavender (or butter) brush stroke. Stretches to the box its className gives it. */
export function BrushUnderline({ className = "", color = "lavender" }: { className?: string; color?: "lavender" | "butter" }) {
  return <Doodle name={color === "butter" ? "brush-underline-butter" : "brush-underline"} className={className} />;
}

/** Strip of lavender masking tape. Size it with a w-* class. */
export function MaskingTape({ className = "" }: { className?: string }) {
  return <Doodle name="masking-tape" className={`aspect-[100/40] ${className}`} />;
}

/** Loose lavender squiggle. Size it with a w-* class. */
export function WobblyLine({ className = "" }: { className?: string }) {
  return <Doodle name="wobbly-line" className={`aspect-[200/32] ${className}`} />;
}

// Path from footer-wave.svg: fifteen even waves.
const LONG_WAVE = "M 2 12 Q 34 -8 66 12 T 130 12 T 194 12 T 258 12 T 322 12 T 386 12 T 450 12 T 514 12 T 578 12 T 642 12 T 706 12 T 770 12 T 834 12 T 898 12 T 962 12";

/**
 * Long squiggle that spans its box, drawn from footer-wave.svg. The path is inlined so the
 * stroke can take currentColor (lavender, lime or line) and keep its weight at any width.
 */
const LONG_WAVE_COLORS = { lavender: "text-lavender", lime: "text-lime", line: "text-line" } as const;

export function LongWave({ className = "", color = "lavender" }: { className?: string; color?: keyof typeof LONG_WAVE_COLORS }) {
  return (
    <svg
      viewBox="0 0 964 26"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${LONG_WAVE_COLORS[color]} ${className}`}
      fill="none"
    >
      <path d={LONG_WAVE} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Fills its positioned parent with a butter sheet of torn paper. */
export function TornPaper() {
  return <Doodle name="torn-paper" className="inset-0 -z-10" />;
}

/** Empty hand-drawn checkbox (decoration only, not an input). */
export function DoodleCheckbox({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`pointer-events-none shrink-0 text-ink ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.2 4.4 C 9 3.4, 14.5 4.6, 20 3.7 C 20.9 9.2, 19.8 14.8, 20.5 20.1 C 15 21.1, 9.4 19.7, 3.9 20.6 C 3.1 15, 4.6 9.6, 4.2 4.4 Z" />
    </svg>
  );
}

// Circles that overhang a rounded base give an irregular cloud outline. They stay
// round at any height, so this is the narrow-screen variant of the banner cloud,
// whose SVG would stretch out of shape on a tall, stacked layout.
const CLOUD_BUMPS: CSSProperties[] = [
  { left: "1%", top: -12, width: "22%" },
  { left: "19%", top: -20, width: "26%" },
  { left: "43%", top: -10, width: "18%" },
  { left: "59%", top: -18, width: "24%" },
  { left: "80%", top: -11, width: "18%" },
  { left: "3%", bottom: -14, width: "20%" },
  { left: "22%", bottom: -9, width: "24%" },
  { left: "44%", bottom: -16, width: "26%" },
  { left: "68%", bottom: -11, width: "18%" },
  { left: "83%", bottom: -15, width: "15%" },
];
const CLOUD_FILL = "bg-[color-mix(in_srgb,var(--color-lavender)_45%,var(--color-surface))]";

/** Fills its positioned parent with a lavender cloud: the SVG from md up, circles below. */
export function CloudBackground() {
  return (
    <>
      <Doodle name="cloud-banner" className="-inset-x-3 -inset-y-4 -z-10 hidden md:block" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 md:hidden">
        <div className={`absolute inset-0 rounded-[3rem] ${CLOUD_FILL}`} />
        {CLOUD_BUMPS.map((style, i) => (
          <div key={i} className={`absolute aspect-square max-h-[140%] rounded-full ${CLOUD_FILL}`} style={style} />
        ))}
      </div>
    </>
  );
}
