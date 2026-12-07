"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import type { Img } from "@/data/site";
import { Photo } from "./ui";

/**
 * Big two-line headline that parts as you scroll to reveal photos between the lines,
 * e.g.  MEET  [photo][photo]  THE PANEL
 */
export default function SplitHeadline({
  top,
  bottom,
  images,
  sideLeft,
  sideRight,
  id,
}: {
  top: string;
  bottom: string;
  images: Img[];
  sideLeft?: string;
  sideRight?: string;
  id?: string;
}) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=120%", pin: true, scrub: true },
        })
        .fromTo("[data-strip]", { height: 0 }, { height: "48vh", ease: "power2.inOut" })
        .fromTo("[data-strip] [data-zoom]", { scale: 1.3 }, { scale: 1, ease: "none" }, 0);
    }, root);
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id={id} className="marble relative flex min-h-screen flex-col justify-center bg-parchment py-24 text-charcoal">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-6 px-4">
        <span className="hidden text-right font-serif text-lg leading-tight text-gold uppercase md:block">{sideLeft}</span>
        <h2 className="col-start-2 text-center font-display text-[17vw] leading-[0.9] uppercase md:text-[8vw]">{top}</h2>
        <span className="hidden font-serif text-lg leading-tight text-gold uppercase md:block">{sideRight}</span>
      </div>
      <div
        data-strip
        className="mx-auto my-4 flex h-[48vh] w-[min(92vw,1000px)] gap-3 overflow-hidden md:my-2"
      >
        {images.map((img, i) => (
          <div key={i} className="relative flex-1 overflow-hidden">
            <div data-zoom className="h-full w-full">
              <Photo img={img} />
            </div>
          </div>
        ))}
      </div>
      <h2 className="text-center font-display text-[17vw] leading-[0.9] uppercase md:text-[8vw]">{bottom}</h2>
    </section>
  );
}
