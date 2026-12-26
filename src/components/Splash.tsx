"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { event } from "@/data/site";
import { useSite } from "./SmoothScroll";
import { Ornament, XMark } from "./ui";

export default function Splash() {
  const { enter } = useSite();
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  // Intro animation of the splash contents.
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-splash-in]", {
        opacity: 0,
        y: 24,
        duration: 1.4,
        ease: "power3.out",
        stagger: 0.18,
        delay: 0.2,
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const onEnter = () => {
    gsap
      .timeline({ onComplete: () => setGone(true) })
      .to("[data-splash-in]", { opacity: 0, y: -20, duration: 0.5, stagger: 0.05, ease: "power2.in" })
      .fromTo(
        root.current,
        { clipPath: "inset(0% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "power4.inOut" },
        "-=0.1"
      )
      .add(enter, "-=0.6");
  };

  if (gone) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[60] overflow-hidden bg-dark text-parchment [clip-path:inset(0%_0%_0%_0%)]"
    >
      {/* Slow campus drone glide, darkened so the lettering stays crisp (warm glow if no video is set) */}
      {event.splashVideo ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={event.splashVideo}
          poster={event.splashVideoPoster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
        />
      ) : (
        <div className="placeholder-photo absolute inset-0" />
      )}
      <div className="absolute inset-0 bg-dark/60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(11_9_10/0.55)_100%)]" />

      <div className="relative flex h-full flex-col items-center justify-center px-6 pb-[6vh] text-center [text-shadow:0_2px_20px_rgb(11_9_10/0.7)]">
        <XMark data-splash-in className="mb-5 h-20 w-20 text-gold sm:mb-8 sm:h-28 sm:w-28" />
        <h1 data-splash-in className="wordmark text-[10vw] leading-none text-gold sm:text-[9vw] lg:text-[7.5vw]">
          {event.name}
        </h1>
        <p data-splash-in className="mt-2 font-script text-4xl text-parchment sm:text-6xl">
          {event.tagline}
        </p>
        <p data-splash-in className="mt-6 font-display text-sm tracking-[0.4em] text-parchment/90 uppercase">
          {event.venue} · {event.date}
        </p>

        <button
          data-splash-in
          onClick={onEnter}
          className="group absolute bottom-[8vh] flex items-center gap-10 overflow-hidden border-y border-parchment px-12 py-5 font-display text-xl tracking-[0.35em] uppercase [text-shadow:none] transition-colors duration-500 hover:border-gold hover:text-dark focus-visible:border-gold focus-visible:text-dark focus-visible:outline-none"
        >
          {/* Gold fill that opens from the centre on hover */}
          <span
            aria-hidden
            className="absolute inset-0 origin-center scale-x-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
          />
          <Ornament className="relative h-6 w-6 transition-transform duration-700 group-hover:rotate-180" />
          <span className="relative">Enter</span>
          <Ornament className="relative h-6 w-6 transition-transform duration-700 group-hover:-rotate-180" />
        </button>
      </div>
    </div>
  );
}
