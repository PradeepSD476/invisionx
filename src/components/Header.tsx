"use client";

import { useEffect, useState } from "react";
import { ctas, nav } from "@/data/site";
import { useSite } from "./SmoothScroll";
import { Lines, Ornament, XMark } from "./ui";

/** Placeholder crest for the host institute; swap for the official IIT Patna logo SVG. */
function HostCrest() {
  return (
    <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-gold sm:h-12 sm:w-12 font-display text-[11px] tracking-widest text-gold">
      IITP
    </div>
  );
}

export function CtaButton({ label, href, onClick }: { label: string; href: string; onClick?: (e: React.MouseEvent) => void }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="group relative flex flex-1 items-center justify-between gap-4 overflow-hidden bg-ink px-6 py-5 font-display text-lg tracking-[0.25em] text-parchment uppercase transition-colors duration-500 hover:text-dark focus-visible:text-dark focus-visible:outline-none"
    >
      {/* Gold fill that opens from the centre on hover (same as the ENTER button) */}
      <span
        aria-hidden
        className="absolute inset-0 origin-center scale-x-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
      />
      <Ornament className="relative h-5 w-5 shrink-0 transition-transform duration-500 group-hover:rotate-90" />
      <span className="relative text-center">{label}</span>
      <Ornament className="relative h-5 w-5 shrink-0 transition-transform duration-500 group-hover:-rotate-90" />
    </a>
  );
}

export default function Header() {
  const { entered, scrollTo, lock } = useSite();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Hide the header box while scrolling down, bring it back on any scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 6) return; // ignore tiny jitters
      setHidden(y > lastY && y > 120);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!entered) return;
    lock(open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, entered]);

  const go = (href: string) => (e: React.MouseEvent) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    setOpen(false);
    // wait one frame so the scroll lock is released first
    requestAnimationFrame(() => scrollTo(href));
  };

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-dark/60 transition-opacity duration-500 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Menu panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        className={`marble fixed top-0 left-1/2 z-40 flex h-[min(88vh,720px)] w-[min(100vw,760px)] -translate-x-1/2 flex-col bg-parchment p-2 pt-32 transition-[clip-path] duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <nav className="flex flex-1 flex-col items-center justify-center gap-4">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={go(item.href)}
              tabIndex={open ? 0 : -1}
              style={{ transitionDelay: open ? `${200 + i * 50}ms` : "0ms" }}
              className={`font-display text-2xl tracking-[0.3em] text-charcoal/70 uppercase transition-all duration-500 hover:text-gold ${
                open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex flex-col gap-2 sm:flex-row">
          {ctas.map((c) => (
            <CtaButton key={c.label} label={c.label} href={c.href} onClick={go(c.href)} />
          ))}
        </div>
      </div>

      {/* The pinned box: [X | menu | crest] */}
      <header
        className={`fixed top-2 left-1/2 z-50 -translate-x-1/2 bg-parchment p-1 transition-all duration-700 ${
          !entered
            ? "pointer-events-none -translate-y-full opacity-0"
            : hidden && !open
              ? "pointer-events-none -translate-y-[130%]"
              : "translate-y-0 opacity-100"
        }`}
      >
        <div className="grid grid-cols-3 border border-ink">
          <a
            href="#top"
            onClick={go("#top")}
            aria-label="InvisionX home"
            className="flex h-14 w-14 items-center justify-center border-r border-ink text-gold sm:h-24 sm:w-24"
          >
            <XMark className="h-8 w-8 sm:h-11 sm:w-11" />
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-14 w-14 items-center justify-center text-ink sm:h-24 sm:w-24"
          >
            {open ? (
              <span className="text-3xl leading-none font-light">×</span>
            ) : (
              <Lines className="h-3.5 w-6 sm:h-4 sm:w-7" />
            )}
          </button>
          <a
            href="https://iitp.ac.in"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="IIT Patna website (opens in a new tab)"
            className="flex h-14 w-14 items-center justify-center border-l border-ink transition-opacity hover:opacity-70 sm:h-24 sm:w-24"
          >
            <HostCrest />
          </a>
        </div>
      </header>
    </>
  );
}
