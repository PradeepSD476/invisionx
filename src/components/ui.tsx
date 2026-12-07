import type { SVGProps } from "react";
import type { Img } from "@/data/site";

/** InvisionX "X" mark. Temporary outline drawing until the official SVG is supplied. */
export function XMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden {...props}>
      <path
        d="M10 10 H34 L50 34 L66 10 H90 L62 50 L90 90 H66 L50 66 L34 90 H10 L38 50 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Small eight-point ornament used either side of chapter pills and buttons. */
export function Ornament({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none">
        <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1" />
        <circle cx="12" cy="12" r="3.2" />
      </g>
    </svg>
  );
}

/** Two-line hamburger glyph. */
export function Lines({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 14" className={className} aria-hidden>
      <path d="M1 1.5h22M1 7h22M1 12.5h22" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** Double horizontal rule, as used to frame headers. */
export function DoubleRule({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full ${className}`} aria-hidden>
      <div className="h-[3px] bg-current" />
      <div className="mt-[5px] h-[2px] bg-current" />
    </div>
  );
}

/**
 * Renders an image if `src` is set, otherwise a labelled placeholder
 * so the team can see exactly which photo goes where.
 */
export function Photo({ img, className = "", priority }: { img: Img; className?: string; priority?: boolean }) {
  if (img.src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={img.src}
        alt={img.alt}
        className={`h-full w-full object-cover ${className}`}
        loading={priority ? "eager" : "lazy"}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={img.alt}
      className={`placeholder-photo flex h-full w-full items-end justify-start p-4 ${className}`}
    >
      <span className="font-display text-sm tracking-[0.2em] text-parchment/70 uppercase">{img.alt}</span>
    </div>
  );
}

/** Rotating circular label with a "+" in the middle. */
export function CircleBadge({ top, bottom = "", className = "" }: { top: string; bottom?: string; className?: string }) {
  const id = `arc-${top.replace(/\W/g, "")}-${bottom.replace(/\W/g, "")}`;
  return (
    <div className={`relative h-24 w-24 text-parchment ${className}`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 animate-[spin_18s_linear_infinite]">
        <defs>
          <path id={`${id}-t`} d="M 14 50 A 36 36 0 0 1 86 50" />
          <path id={`${id}-b`} d="M 10 50 A 40 40 0 0 0 90 50" />
        </defs>
        <text className="font-display" fontSize="13" letterSpacing="2" fill="currentColor">
          <textPath href={`#${id}-t`} startOffset="50%" textAnchor="middle">
            {top.toUpperCase()}
          </textPath>
        </text>
        {bottom && (
          <text className="font-display" fontSize="13" letterSpacing="2" fill="currentColor">
            <textPath href={`#${id}-b`} startOffset="50%" textAnchor="middle">
              {bottom.toUpperCase()}
            </textPath>
          </text>
        )}
      </svg>
      <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-current text-xl leading-none">
        +
      </div>
    </div>
  );
}
