import type { SVGProps } from "react";
import type { Img } from "@/data/site";

/** InvisionX "X" logo (traced from the official artwork). Coloured with currentColor. */
export function XMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 1167 965" aria-hidden {...props}>
      <path fill="currentColor" fillRule="evenodd" d="M31.7 963.9C11.4 959.1 -2.5 939.3 0.9 919.8C2.6 910.0 6.8 902.7 17.7 890.9C76.1 827.9 102.0 799.6 135.5 762.1C147.1 749.2 165.2 728.9 175.9 717.1C186.5 705.2 214.7 673.7 238.4 647.0C262.2 620.3 291.1 587.9 302.6 575.0C342.4 530.3 351.5 519.3 353.0 513.9C354.7 508.1 358.0 512.9 294.6 430.0C278.8 409.4 257.3 381.1 246.7 367.2C236.1 353.3 224.8 338.4 221.5 334.1C218.2 329.8 210.0 319.2 203.4 310.4C182.1 282.5 166.8 262.7 154.9 247.4C148.6 239.2 141.2 229.6 138.5 226.0C133.5 219.3 84.2 155.6 71.6 139.5C67.8 134.6 61.8 126.9 58.4 122.5C54.9 118.1 44.4 104.6 34.9 92.5C25.5 80.4 16.6 68.1 15.3 65.2C4.1 41.2 16.2 14.7 43.5 3.4L50.5 0.5 L213.7 0.2C396.8 -0.1 384.4 -0.5 400.5 7.4C413.1 13.6 419.4 19.8 438.8 44.7C470.9 86.1 478.3 95.6 492.0 113.5C499.6 123.4 511.3 138.5 518.0 147.0C531.5 164.3 541.3 176.9 564.5 207.0C583.9 232.2 584.5 233.0 586.2 233.0C588.1 233.0 592.3 228.4 610.6 206.0C633.7 177.8 643.2 166.2 654.5 152.5C685.8 114.6 714.6 79.3 740.5 47.4C761.4 21.7 769.1 13.8 779.2 8.2C795.1 -0.6 780.7 -0.0 964.4 0.0C1140.4 0.0 1130.8 -0.3 1142.6 5.5C1164.9 16.4 1174.0 45.3 1161.7 66.0C1160.5 67.9 1157.1 72.5 1154.0 76.1C1138.0 95.1 1088.1 152.3 1066.4 176.5C1036.8 209.6 1015.2 234.2 987.5 266.5C903.9 363.9 893.8 374.1 858.6 396.0C790.5 438.5 720.3 453.4 660.2 438.1C623.4 428.6 587.4 405.9 561.1 375.5C556.9 370.6 542.8 352.6 530.0 335.5C517.1 318.4 501.2 297.5 494.8 289.0C488.3 280.5 475.8 264.1 467.0 252.5C458.3 240.9 447.5 226.8 443.0 221.0C438.6 215.2 428.2 201.5 419.8 190.5C380.1 138.2 352.3 102.5 348.1 98.3C345.6 95.7 340.6 92.3 337.0 90.6L330.5 87.5 L269.0 87.0C235.2 86.7 199.3 86.6 189.2 86.8L171.0 87.2 L173.2 90.3C174.4 92.1 180.4 99.8 186.5 107.5C192.6 115.2 203.9 129.6 211.6 139.5C219.3 149.4 231.9 165.4 239.6 175.2C247.2 184.9 259.9 201.1 267.7 211.2C275.5 221.2 287.0 236.1 293.3 244.1C299.6 252.2 311.2 267.3 319.1 277.6C326.9 288.0 336.9 301.0 341.2 306.5C345.5 312.0 358.1 328.5 369.3 343.2C380.4 357.8 404.6 389.5 423.0 413.5C441.4 437.6 460.5 462.5 465.4 468.9C476.5 483.5 480.9 492.3 481.7 501.7C482.9 516.7 479.3 524.7 461.9 544.5C446.6 561.9 442.7 566.4 397.6 617.8C379.2 638.9 360.5 660.0 356.2 664.8C335.4 687.7 325.6 698.6 315.0 710.5C308.7 717.6 290.0 738.2 273.5 756.3C257.0 774.5 241.1 792.0 238.1 795.4C235.1 798.8 227.9 806.7 222.0 813.0C216.0 819.3 209.3 826.8 206.9 829.6C201.3 836.1 178.3 861.5 166.2 874.3C161.2 879.8 155.6 886.0 153.9 888.1L150.8 892.1 L220.6 891.8L290.5 891.5 L297.2 888.9C308.8 884.4 313.0 880.7 340.2 852.2C354.6 837.0 370.8 820.0 376.1 814.5C381.3 809.0 396.9 792.6 410.5 778.0C452.8 733.0 481.6 702.5 503.1 680.0C514.4 668.2 529.7 652.0 537.1 644.0C571.4 606.8 590.1 591.5 620.1 575.6C655.6 556.8 691.1 547.8 729.5 547.8C789.0 547.7 843.6 570.2 882.1 610.7C886.2 615.0 898.3 629.1 909.1 642.0C941.6 680.9 969.2 713.9 975.0 721.0C978.0 724.7 985.3 733.5 991.1 740.6C997.0 747.7 1010.5 764.1 1021.1 777.0C1031.8 790.0 1051.7 814.0 1065.5 830.5C1079.2 847.0 1093.4 864.1 1097.0 868.5C1100.6 872.9 1107.8 881.5 1112.8 887.7C1124.8 902.2 1128.5 908.4 1130.0 916.6C1134.1 938.2 1121.7 956.8 1098.9 963.4C1093.9 964.9 1077.5 965.0 928.9 964.8L764.5 964.5 L758.6 962.2C743.0 956.3 738.7 952.1 708.5 912.1C654.2 840.4 634.8 815.2 590.2 758.2C585.0 751.5 580.2 746.0 579.5 746.0C578.9 746.0 564.5 760.3 547.5 777.7C515.2 810.8 438.7 888.2 397.5 929.5C374.9 952.2 373.0 953.8 365.0 957.8C349.3 965.5 362.5 965.0 190.0 964.9C103.1 964.8 33.8 964.4 31.7 963.9ZM972.0 888.5C972.0 888.2 965.8 880.2 958.3 870.7C950.8 861.2 938.1 845.2 930.1 835.1C865.2 753.4 797.8 669.5 793.2 664.7C770.0 640.7 731.6 632.5 690.0 642.6C675.1 646.1 652.4 656.1 644.5 662.4L641.6 664.7 L647.7 672.1C651.1 676.2 660.6 687.7 669.0 697.8C677.3 707.8 686.5 718.9 689.3 722.4C692.2 725.9 704.1 740.4 715.7 754.6C727.4 768.9 742.5 787.3 749.2 795.6C820.8 883.8 822.5 885.5 839.0 888.3C842.8 888.9 972.0 889.1 972.0 888.5ZM722.1 349.0C755.8 345.6 789.5 330.5 818.4 305.9C828.5 297.4 839.6 285.0 909.0 204.0C925.8 184.5 955.2 150.3 974.3 128.0L1009.2 87.5 L1004.9 86.9C1002.6 86.6 967.1 86.5 926.1 86.7C847.0 87.1 848.1 87.0 838.5 91.8C829.3 96.3 828.3 97.4 778.1 156.4C749.7 189.9 721.9 222.2 707.5 238.5C680.8 268.8 661.6 290.6 653.5 299.5C648.6 305.0 643.7 310.5 642.7 311.7C640.9 313.7 641.1 313.9 648.6 321.9C663.5 337.7 679.7 346.4 699.2 348.9C708.3 350.1 710.6 350.1 722.1 349.0Z" />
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
