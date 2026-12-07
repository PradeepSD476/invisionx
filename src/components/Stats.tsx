"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { stats } from "@/data/site";
import { Photo, XMark } from "./ui";

/** Key numbers laid over a wide campus shot, scoreboard style. Numbers count up on entry. */
export default function Stats() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => (el.textContent = Math.round(obj.v).toString()),
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });
      gsap.fromTo(
        "[data-parallax]",
        { yPercent: -10 },
        { yPercent: 10, ease: "none", scrollTrigger: { trigger: root.current, scrub: true } }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-parchment p-[10px]">
      <div className="relative overflow-hidden bg-dark py-24 text-parchment md:py-32">
        <div data-parallax className="absolute -inset-y-[12%] inset-x-0 opacity-70">
          <Photo img={{ src: "/images/edition-1/hero.jpg", alt: "Panel on the InvisionX stage" }} />
        </div>
        <div className="absolute inset-0 bg-dark/45" />

        <div className="relative mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2 md:gap-x-20">
          {stats.map((s, i) => (
            <div key={s.label} className={i % 2 ? "md:translate-y-24" : ""}>
              <div className="h-[3px] bg-gold" />
              <div className="mt-1 h-[2px] bg-gold" />
              <div className="flex items-center justify-between gap-6 py-4">
                <div className="flex items-center gap-4">
                  <XMark className="h-10 w-10 shrink-0 text-gold" />
                  <span className="font-display text-3xl leading-none text-gold uppercase sm:text-5xl">{s.label}</span>
                </div>
                <span className="font-display text-6xl leading-none sm:text-7xl">
                  <span data-count={s.value}>{s.value}</span>
                  {s.suffix}
                </span>
              </div>
              <div className="h-[2px] bg-gold" />
              <div className="mt-1 h-[3px] bg-gold" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
