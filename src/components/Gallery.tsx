"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import { event, gallery, media } from "@/data/site";
import { Photo, XMark } from "./ui";

/** Emblem with circular lettering — the centrepiece of the gallery. */
function Emblem() {
  const text = `${event.name} · ${event.host} · `.toUpperCase();
  return (
    <div className="relative mx-auto h-44 w-44 text-gold">
      <svg viewBox="0 0 100 100" className="absolute inset-0 animate-[spin_40s_linear_infinite]">
        <defs>
          <path id="emblem-ring" d="M50 50 m-40 0 a40 40 0 1 1 80 0 a40 40 0 1 1 -80 0" />
        </defs>
        <text className="font-display" fontSize="9" letterSpacing="3.2" fill="currentColor">
          {/* textLength spreads the lettering evenly round the whole ring */}
          <textPath href="#emblem-ring" textLength="249" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <XMark className="absolute top-1/2 left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}

/*
 * Scattered layout slots for desktop: left / top / width (vw) and parallax speed.
 * Photos stay in the left (≤ 35vw) and right (≥ 64vw) columns so the sticky emblem in the
 * middle never passes over or between them.
 */
const SLOTS = [
  { l: 8, t: 6, w: 15, s: -14 },
  { l: 77, t: 4, w: 15, s: 10 },
  { l: 20, t: 40, w: 14, s: 18 },
  { l: 64, t: 38, w: 15, s: -10 },
  { l: 5, t: 70, w: 15, s: 8 },
  { l: 80, t: 74, w: 14, s: -16 },
  { l: 22, t: 100, w: 13, s: 12 },
  { l: 66, t: 104, w: 13, s: -8 },
];

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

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

  // Instagram embeds grow once they load; re-measure the scroll triggers below them when they do.
  const mediaGrid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    window.instgrm?.Embeds.process();
    const grid = mediaGrid.current;
    if (!grid) return;
    let t: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(() => {
      clearTimeout(t);
      t = setTimeout(() => ScrollTrigger.refresh(), 300);
    });
    ro.observe(grid);
    return () => {
      clearTimeout(t);
      ro.disconnect();
    };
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
          <div ref={mediaGrid} className="relative mx-auto mt-16 grid max-w-6xl items-start gap-10 md:grid-cols-3">
            {media.map((url, i) => (
              <div key={url} className={`flex flex-col items-center ${["", "md:mt-24", "md:mt-10"][i % 3]}`}>
                <div className="w-full border border-gold bg-parchment p-1">
                  <blockquote
                    className="instagram-media"
                    data-instgrm-permalink={`${url}?utm_source=ig_embed`}
                    data-instgrm-version="14"
                    style={{ margin: 0, minWidth: 0, width: "100%", maxWidth: "100%", border: 0, background: "#fff" }}
                  >
                    <a href={url} target="_blank" rel="noopener noreferrer" className="block p-6 text-center font-display tracking-[0.2em] text-charcoal uppercase">
                      View this post on Instagram
                    </a>
                  </blockquote>
                </div>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 font-display tracking-[0.25em] text-gold uppercase transition-colors hover:text-parchment"
                >
                  View on Instagram ↗
                </a>
              </div>
            ))}
          </div>
          <Script src="https://www.instagram.com/embed.js" strategy="lazyOnload" onLoad={() => window.instgrm?.Embeds.process()} />
        </div>
      </div>
    </section>
  );
}
