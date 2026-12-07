"use client";

import { useEffect, useState } from "react";
import { panelists, type Panelist } from "@/data/site";
import { useSite } from "./SmoothScroll";
import { CircleBadge, DoubleRule, Photo } from "./ui";

/** Grid of speakers; clicking a card opens a detail sheet. */
export default function Panelists() {
  const [active, setActive] = useState<Panelist | null>(null);
  const { lock, entered } = useSite();

  useEffect(() => {
    if (!entered) return;
    lock(active !== null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, entered]);

  return (
    <section className="marble bg-parchment px-[10px] pb-32 text-charcoal">
      <div className="grid gap-x-3 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {panelists.map((p, i) => (
          <button
            key={i}
            onClick={() => setActive(p)}
            className="group text-left"
            aria-label={`More about ${p.name}`}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Photo img={p.image} className="transition-transform duration-[1.2s] group-hover:scale-105" />
              <CircleBadge top="View" bottom="Profile" className="absolute right-5 bottom-5" />
            </div>
            <p className="mt-5 text-center font-serif text-sm tracking-[0.2em] text-gold uppercase">{p.panel}</p>
            <h3 className="mt-1 text-center font-display text-4xl leading-none uppercase">{p.name}</h3>
            <p className="mb-4 text-center font-serif italic opacity-70">
              {p.title}, {p.company}
            </p>
            <DoubleRule />
          </button>
        ))}
      </div>

      {/* Detail sheet */}
      <div
        className={`fixed inset-0 z-[55] flex items-center justify-center bg-dark/70 p-4 transition-opacity duration-500 ${
          active ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setActive(null)}
        aria-hidden={!active}
      >
        {active && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={active.name}
            onClick={(e) => e.stopPropagation()}
            className="marble grid max-h-[90vh] w-[min(100%,900px)] overflow-auto bg-parchment p-2 text-charcoal md:grid-cols-2"
          >
            <div className="aspect-[4/5]">
              <Photo img={active.image} />
            </div>
            <div className="flex flex-col p-6 md:p-10">
              <button onClick={() => setActive(null)} className="self-end text-3xl leading-none" aria-label="Close">
                ×
              </button>
              <DoubleRule className="mt-4" />
              <h3 className="py-3 font-display text-5xl leading-none uppercase">{active.name}</h3>
              <div className="h-[2px] bg-current" />
              <p className="mt-4 font-display text-lg tracking-[0.2em] text-gold uppercase">
                {active.title} · {active.company}
              </p>
              <p className="mt-1 font-serif italic opacity-70">{active.panel}</p>
              <p className="mt-6 font-serif text-lg leading-snug text-justify">{active.bio}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
