import { DoubleRule, Ornament } from "./ui";

/**
 * Double-ruled chapter title:  SIDE LABEL   T I T L E   SIDE LABEL
 *                                     ✳ ( CHAPTER I ) ✳
 * Colour is inherited (currentColor) so it can sit on light, dark or photo backgrounds.
 */
export default function ChapterHeader({
  title,
  numeral,
  sideLabel,
  className = "",
  bleed = false,
}: {
  title: string;
  numeral: string;
  sideLabel: string;
  className?: string;
  /** Run the rules edge to edge (no side padding), e.g. over a full-bleed photo. */
  bleed?: boolean;
}) {
  return (
    <div className={`w-full pt-[10px] ${bleed ? "" : "px-[10px]"} ${className}`}>
      <DoubleRule />
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 py-3 sm:py-4">
        <span className="hidden text-right font-serif text-sm tracking-[0.2em] uppercase opacity-80 sm:block lg:text-lg">
          {sideLabel}
        </span>
        <h2 className="wordmark col-start-2 text-center text-[9vw] leading-none sm:text-[6vw] lg:text-[5vw]">{title}</h2>
        <span className="hidden font-serif text-sm tracking-[0.2em] uppercase opacity-80 sm:block lg:text-lg">
          {sideLabel}
        </span>
      </div>
      <div className="h-[2px] bg-current" />
      <div className="flex items-center justify-center gap-4 py-2.5">
        <Ornament className="h-5 w-5" />
        <span className="chapter-pill rounded-full px-3 py-0.5 font-display text-lg tracking-[0.2em] uppercase">
          Chapter {numeral}
        </span>
        <Ornament className="h-5 w-5" />
      </div>
      <div className="h-[2px] bg-current" />
    </div>
  );
}
