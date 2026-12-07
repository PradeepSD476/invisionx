"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
// Phones resize the viewport when the address bar hides; don't recalculate (and jump) on that.
ScrollTrigger.config({ ignoreMobileResize: true });

type Ctx = {
  entered: boolean;
  enter: () => void;
  scrollTo: (target: string | number) => void;
  lock: (locked: boolean) => void;
};

const ScrollCtx = createContext<Ctx | null>(null);

export function useSite() {
  const ctx = useContext(ScrollCtx);
  if (!ctx) throw new Error("useSite must be used inside <SmoothScroll>");
  return ctx;
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({ autoRaf: false, smoothWheel: !reduce, lerp: 0.09 });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Late-loading fonts and images change section heights: re-measure the triggers then.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    // Start locked behind the splash screen.
    lenis.stop();
    document.documentElement.classList.add("is-locked");

    return () => {
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const lock = (locked: boolean) => {
    const lenis = lenisRef.current;
    if (locked) {
      lenis?.stop();
      document.documentElement.classList.add("is-locked");
    } else {
      lenis?.start();
      document.documentElement.classList.remove("is-locked");
    }
  };

  const value: Ctx = {
    entered,
    enter: () => {
      setEntered(true);
      lock(false);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
    scrollTo: (target) => {
      lenisRef.current?.scrollTo(target as string, { offset: 0, duration: 1.4 });
    },
    lock,
  };

  return <ScrollCtx.Provider value={value}>{children}</ScrollCtx.Provider>;
}
