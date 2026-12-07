"use client";

import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { event } from "@/data/site";
import { useSite } from "./SmoothScroll";
import { Lines, Ornament, XMark } from "./ui";

type Entry = { numeral: string; id: string; title: string };

/** Small × glyph that replaces the bar's lines while the chapter menu is open. */
function Cross({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 14 14" className={className} aria-hidden>
      <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Fixed "≡ CHAPTER II ≡" indicator. Clicking it opens a full-screen chapter menu
 * (logo, title and the list of chapters, the current one highlighted).
 */
export default function ChapterBar() {
  const { entered, scrollTo, lock } = useSite();
  const [chapters, setChapters] = useState<Entry[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!entered) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChapters(
      sections.map((s) => ({
        numeral: s.dataset.chapter!,
        id: s.id,
        title: s.querySelector("h2")?.textContent ?? "",
      }))
    );
    const triggers = sections.map((s) =>
      ScrollTrigger.create({
        trigger: s,
        start: "top 60%",
        end: "bottom 40%",
        onToggle: (self) => {
          if (self.isActive) setActive(s.dataset.chapter!);
          else setActive((cur) => (cur === s.dataset.chapter ? null : cur));
        },
      })
    );
    return () => triggers.forEach((t) => t.kill());
  }, [entered]);

  // Freeze the page behind the menu; Escape closes it.
  useEffect(() => {
    if (!entered) return;
    lock(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, entered]);

  const go = (id: string) => {
    setOpen(false);
    // wait one frame so the scroll lock is released first
    requestAnimationFrame(() => scrollTo(`#${id}`));
  };

  const visible = entered && (active !== null || open);

  return (
    <>
      {/* Full-screen chapter menu */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Chapters"
        aria-hidden={!open}
        className={`marble-dark fixed inset-0 z-[60] flex flex-col items-center justify-center gap-[10vh] px-6 text-parchment transition-[clip-path] duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(100%_0_0_0)]"
        }`}
      >
        <div
          className={`flex flex-col items-center text-center transition-all duration-700 ${
            open ? "translate-y-0 opacity-100 delay-200" : "translate-y-4 opacity-0"
          }`}
        >
          <XMark className="h-12 w-12 text-gold sm:h-14 sm:w-14" />
          <p className="wordmark mt-4 text-4xl leading-none text-gold sm:text-6xl">{event.name}</p>
          <p className="mt-3 font-script text-3xl sm:text-4xl">{event.edition}</p>
        </div>

        <nav>
          <ul className="flex flex-col items-center gap-8">
            {chapters.map((c, i) => {
              const current = c.numeral === active;
              return (
                <li
                  key={c.id}
                  style={{ transitionDelay: open ? `${300 + i * 80}ms` : "0ms" }}
                  className={`transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
                >
                  <button
                    onClick={() => go(c.id)}
                    tabIndex={open ? 0 : -1}
                    aria-current={current ? "location" : undefined}
                    className={`group relative flex flex-col items-center gap-1.5 px-16 transition-opacity hover:opacity-100 ${
                      current ? "opacity-100" : "opacity-55"
                    }`}
                  >
                    {current && (
                      <>
                        <Ornament className="absolute top-1/2 left-0 h-5 w-5 -translate-y-1/2" />
                        <Ornament className="absolute top-1/2 right-0 h-5 w-5 -translate-y-1/2" />
                      </>
                    )}
                    <span className="font-display text-sm tracking-[0.2em] uppercase">Chapter {c.numeral}</span>
                    <span className="font-serif text-lg tracking-[0.2em] uppercase sm:text-xl">{c.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* The bar itself (stays on top of the menu and becomes its close button) */}
      <div
        className={`fixed bottom-2 left-1/2 z-[61] -translate-x-1/2 transition-all duration-500 ${
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[150%] opacity-0"
        }`}
      >
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Close chapters" : "Open chapters"}
          className={`p-1 transition-colors duration-500 ${open ? "bg-transparent text-parchment" : "bg-parchment text-charcoal"}`}
        >
          <span
            className={`flex items-center gap-5 border px-5 py-2.5 font-display text-sm whitespace-nowrap transition-colors duration-500 sm:gap-8 sm:px-8 sm:py-3 sm:text-base tracking-[0.25em] uppercase ${
              open ? "border-parchment/25" : "border-ink"
            }`}
          >
            {open ? <Cross className="h-3.5 w-3.5" /> : <Lines className="h-3 w-5" />}
            Chapter {active ?? ""}
            {open ? <Cross className="h-3.5 w-3.5" /> : <Lines className="h-3 w-5" />}
          </span>
        </button>
      </div>
    </>
  );
}
