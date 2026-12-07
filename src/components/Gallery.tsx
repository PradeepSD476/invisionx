"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { event, gallery, media } from "@/data/site";
import { Photo, XMark } from "./ui";

/** Emblem with circular lettering — the centrepiece of the gallery. */
function Emblem() {
  const text = `${event.name} · ${event.edition} · `.toUpperCase();
  return (
    <div className="relative mx-auto h-44 w-44 text-gold">
      <svg viewBox="0 0 100 100" className="absolute inset-0 animate-[spin_40s_linear_infinite]">
        <defs>
          <path id="emblem-ring" d="M50 50 m-40 0 a40 40 0 1 1 80 0 a40 40 0 1 1 -80 0" />
        </defs>
        <text className="font-display" fontSize="9" letterSpacing="3.2" fill="currentColor">
          <textPath href="#emblem-ring">{text}</textPath>
        </text>
      </svg>
      <XMark className="absolute top-1/2 left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}

/* Scattered layout slots for desktop: left / top / width (vw) and parallax speed. */
const SLOTS = [
  { l: 12, t: 6, w: 15, s: -14 },
  { l: 74, t: 4, w: 15, s: 10 },
  { l: 7, t: 46, w: 15, s: 18 },
  { l: 76, t: 44, w: 15, s: -10 },
  { l: 31, t: 72, w: 15, s: 8 },
  { l: 54, t: 76, w: 15, s: -16 },
  { l: 18, t: 98, w: 13, s: 12 },
  { l: 68, t: 100, w: 13, s: -8 },
];

export default function Gallery() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        gsap.to(el, {
          yPercent: Number(el.dataset.speed) * 4,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      gsap.to("[data-watermark]", {
        xPercent: -20,
        ease: "none",
        scrollTrigger: { trigger: "[data-media]", start: "top bottom", end: "bottom top", scrub: true },
      });
    }, root);
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="gallery">
      {/* Scattered gallery around a sticky emblem */}
      <div className="marble relative bg-parchment px-6 py-24 text-charcoal md:h-[140vw] md:px-0 md:py-0">
        <div className="top-0 flex h-[60vh] items-center justify-center md:sticky md:h-screen">
          <div className="text-center">
            <Emblem />
            <h2 className="wordmark mt-6 text-3xl md:text-4xl">Gallery</h2>
            <p className="mt-2 font-serif italic opacity-70">Moments from past editions</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 md:block">
          {gallery.map((img, i) => {
            const s = SLOTS[i % SLOTS.length];
            return (
              <div
                key={i}
                data-speed={s.s}
                className="aspect-[3/4] md:absolute md:top-(--t) md:left-(--l) md:aspect-[5/7] md:w-(--w)"
                style={{ ["--l" as string]: `${s.l}vw`, ["--t" as string]: `${s.t}vw`, ["--w" as string]: `${s.w}vw` }}
              >
                <Photo img={img} />
              </div>
            );
          })}
        </div>
      </div>

      {/* Media wall */}
      <div data-media className="relative overflow-hidden bg-parchment p-[10px]">
        <div className="marble-dark relative overflow-hidden bg-charcoal px-6 py-24 text-parchment md:px-[6vw] md:py-32">
          <p
            data-watermark
            aria-hidden
            className="pointer-events-none absolute bottom-[-0.2em] left-0 font-script text-[42vw] leading-none whitespace-nowrap text-mist/40 md:text-[26vw]"
          >
            Media · Media
          </p>
          <h2 className="wordmark relative text-center text-3xl md:text-4xl">In the Media</h2>
          <div className="relative mt-16 grid gap-10 sm:grid-cols-2 md:grid-cols-3">
            {media.map((m, i) => (
              <a
                key={i}
                href={m.href}
                className={`group block ${["", "md:mt-40", "md:mt-12", "md:-mt-10", "md:mt-24"][i % 5]}`}
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <Photo img={m.image} className="transition-transform duration-[1.2s] group-hover:scale-105" />
                </div>
                <p className="mt-4 font-display tracking-[0.25em] text-gold uppercase">{m.outlet}</p>
                <p className="font-serif text-lg leading-snug">{m.headline}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
