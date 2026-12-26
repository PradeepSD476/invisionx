"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { event } from "@/data/site";
import { Photo, XMark } from "./ui";

export default function Intro() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Pinned manifesto, in the order of the scroll:
      // 1. the background zooms in slowly while the words light up one by one
      // 2. the image shrinks into a framed card on parchment, still zooming in,
      //    while the text dims again
      // 3. the card fades to dark, the pin releases and the statement slides up over it
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: "[data-manifesto-stage]",
          start: "top top",
          end: "+=260%",
          pin: true,
          scrub: true,
        },
      });
      tl.to("[data-scroll-hint]", { opacity: 0, duration: 0.08 }, 0)
        .to("[data-media]", { scale: 1.18, duration: 1 }, 0)
        .fromTo("[data-word]", { opacity: 0.6 }, { opacity: 1, stagger: 0.5 / 40, duration: 0.05 }, 0.04)
        // 2. shrink into a card
        .fromTo(
          "[data-frame]",
          { clipPath: "inset(0% 0% 0% 0%)" },
          { clipPath: "inset(14% 10% 14% 10%)", duration: 0.25, ease: "power1.inOut" },
          0.62
        )
        .to("[data-media]", { scale: 1.45, duration: 0.38 }, 0.62)
        .to("[data-manifesto]", { opacity: 0.35, duration: 0.2 }, 0.66)
        // explicit start: the browser reports the clip as the shorthand "inset(14% 10%)",
        // which GSAP would otherwise misread and animate lopsided
        .fromTo(
          "[data-frame]",
          { clipPath: "inset(14% 10% 14% 10%)" },
          { clipPath: "inset(26% 28% 30% 28%)", duration: 0.13, ease: "power1.in", immediateRender: false },
          0.87
        )
        // only a light dim at the very end: the image stays visible while the next section slides over it
        .to("[data-shade]", { opacity: 0.35, duration: 0.08, ease: "power1.in" }, 0.92)
        .to("[data-manifesto]", { opacity: 0, duration: 0.08 }, 0.9);

      // After the pin: the framed image drifts up slowly (counter-moves 80% of the scroll)
      // while the statement panel rises over it at full speed and takes its place.
      gsap.fromTo(
        "[data-stage-inner]",
        { y: 0 },
        {
          y: () => window.innerHeight * 0.8,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-statement-panel]",
            start: "top bottom",
            end: "top top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );

      // Statement lines rise in.
      gsap.from("[data-statement] > *", {
        yPercent: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.12,
        scrollTrigger: { trigger: "[data-statement]", start: "top 80%" },
      });
    }, root); // scope selectors to this section only
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="intro">
      {/* Manifesto: full-screen image that later shrinks into a card on parchment */}
      <div data-manifesto-stage className="relative h-screen overflow-hidden bg-parchment text-parchment">
        <div data-stage-inner className="absolute inset-0 will-change-transform">
          <div data-frame className="absolute inset-0 overflow-hidden bg-dark">
            <div data-media className="absolute inset-0 will-change-transform">
              {event.heroVideo ? (
                <video
                  className="h-full w-full object-cover"
                  src={event.heroVideo}
                  poster={event.heroVideoPoster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden
                />
              ) : (
                <Photo img={{ src: "/images/edition-1/intro.jpg", alt: "The InvisionX auditorium" }} />
              )}
            </div>
            <div className="absolute inset-0 bg-dark/70" />
            <div data-shade className="absolute inset-0 bg-dark opacity-0" />
          </div>

          <div className="relative flex h-full items-center justify-center px-6">
            <div data-manifesto className="max-w-2xl text-center [text-shadow:0_2px_18px_rgb(11_9_10/0.9)]">
              <p className="wordmark mb-6 text-sm text-gold">{event.name}</p>
              <p className="font-serif text-2xl leading-snug sm:text-[2.25rem]">
                {event.manifesto.split(" ").map((w, i) => (
                  <span key={i} data-word className="inline-block whitespace-pre">
                    {w}{" "}
                  </span>
                ))}
              </p>
            </div>
          </div>
          <span
            data-scroll-hint
            className="absolute bottom-10 left-1/2 -translate-x-1/2 font-display text-sm tracking-[0.4em] text-parchment/80 uppercase"
          >
            Scroll
          </span>
        </div>
      </div>

      {/* Statement headline */}
      <div data-statement-panel className="marble-dark relative z-10 flex min-h-screen items-center justify-center overflow-hidden bg-charcoal px-6 py-32 text-parchment">
        <XMark className="absolute top-1/2 left-[6vw] hidden h-28 w-28 -translate-y-1/2 text-gold lg:block" />
        <XMark className="absolute top-1/2 right-[6vw] hidden h-28 w-28 -translate-y-1/2 text-gold lg:block" />
        <h2 data-statement className="text-center font-display text-[15vw] leading-[0.92] uppercase sm:text-[10vw] lg:text-[7.5vw]">
          {event.statement.map((line) => (
            <span key={line} className="block overflow-hidden">
              <span className="block">{line}</span>
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
