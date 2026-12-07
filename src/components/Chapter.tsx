"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Chapter as ChapterData, Story } from "@/data/site";
import ChapterHeader from "./ChapterHeader";
import { CircleBadge, DoubleRule, Photo } from "./ui";

/* Arch geometry (desktop): each arch is 24vw wide, sits from 30vh to 96vh. */
const ARCH_LEFTS = ["-18vw", "10vw", "38vw", "66vw", "94vw"];
const CLIP_ARCH = "inset(30% 38% 4% 38% round 12vw 12vw 0vw 0vw)";
const CLIP_FULL = "inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)";

function StoryBlock({ story, index }: { story: Story; index: number }) {
  // Alternate vertical offsets for the staggered editorial rhythm.
  const offset = ["md:mt-[4vh]", "md:mt-[10vh]", "md:mt-[6vh]"][index % 3];
  return (
    <article data-story className={`flex shrink-0 flex-col gap-6 md:flex-row md:gap-[2vw] ${offset}`}>
      <div className="relative aspect-[3/4] w-full shrink-0 border border-gold md:aspect-auto md:h-[60vh] md:w-[25vw]">
        <Photo img={story.image} />
        {story.badge && <CircleBadge top={story.badge} className="absolute right-6 bottom-6" />}
      </div>
      <div className="md:w-[24vw]">
        <DoubleRule />
        <h3 className="py-3 font-display text-3xl leading-none uppercase lg:text-4xl">{story.title}</h3>
        <div className="mb-5 h-[2px] bg-current" />
        {story.meta && (
          <ul className="mb-4 font-display text-base tracking-[0.2em] text-gold uppercase">
            {story.meta.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        )}
        <p className="font-serif text-lg leading-snug text-justify opacity-90">{story.body}</p>
      </div>
    </article>
  );
}

export default function Chapter({ data }: { data: ChapterData }) {
  const root = useRef<HTMLElement>(null);
  const dark = data.tone === "dark";
  const hero = data.arches[2];

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      /*
       * One pinned scene per chapter, so nothing is duplicated or seamed:
       *   1. the centre arch opens to full screen (side arches slide out)
       *   2. the opened image becomes the first panel of the track, which then slides left
       */
      const pin = el.querySelector<HTMLElement>("[data-pin]")!;
      const track = el.querySelector<HTMLElement>("[data-track]")!;
      const archLen = () => window.innerHeight * 1.4;
      // Story track path: the first move (lead image -> first card) is purely sideways;
      // from the first card on, the path tilts: for every 100px left it also climbs TILT*100px,
      // so later cards enter low on the right and rise as they travel (as on the reference site).
      const TILT = 0.45;
      const stories = gsap.utils.toArray<HTMLElement>("[data-story]", el);
      const firstLeft = () => stories[0]?.offsetLeft ?? 0; // offsetLeft ignores transforms: stable
      const placeOnSlope = () =>
        stories.forEach((s) => gsap.set(s, { y: Math.max(0, s.offsetLeft - firstLeft()) * TILT }));
      placeOnSlope();
      const distance = () => track.scrollWidth - window.innerWidth;

      ScrollTrigger.create({
        trigger: pin,
        start: "top top",
        end: () => `+=${archLen() + distance()}`,
        pin: true,
        invalidateOnRefresh: true,
      });

      gsap
        .timeline({
          scrollTrigger: { trigger: el, start: "top top", end: () => `+=${archLen()}`, scrub: true, invalidateOnRefresh: true },
        })
        .fromTo("[data-arch-center]", { clipPath: CLIP_ARCH }, { clipPath: CLIP_FULL, ease: "power2.inOut" }, 0)
        .fromTo("[data-arch-center] [data-zoom]", { scale: 1.25 }, { scale: 1, ease: "none" }, 0)
        .to("[data-arch-side='left']", { xPercent: -160, opacity: 0, ease: "power2.in" }, 0)
        .to("[data-arch-side='right']", { xPercent: 160, opacity: 0, ease: "power2.in" }, 0)
        .to("[data-stage-header]", { color: "#f0e3cf" }, 0.15)
        .fromTo("[data-lead]", { opacity: 0 }, { opacity: 1, ease: "power1.out", duration: 0.35 }, 0.65);

      // sideways over the whole track
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          onRefreshInit: placeOnSlope,
          trigger: el,
          start: () => `top+=${archLen()} top`,
          end: () => `+=${distance()}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      // ...and climbing, only once the first card has arrived at the left edge
      gsap.fromTo(
        track,
        { y: 0 },
        {
          y: () => -Math.max(0, distance() - firstLeft()) * TILT,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: () => `top+=${archLen() + firstLeft()} top`,
            end: () => `top+=${archLen() + distance()} top`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
    }, el);

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      id={data.id}
      data-chapter={data.numeral}
      data-tone={data.tone}
      className={`relative ${dark ? "marble-dark bg-charcoal text-parchment" : "marble bg-parchment text-charcoal"}`}
    >
      <div data-pin className="relative md:h-screen md:overflow-hidden">
        <div data-track className="flex flex-col md:h-full md:w-max md:flex-row md:items-start md:gap-[8vw]">
          {/* ── Panel 1: arch stage; once opened it is the lead image of the track ── */}
          <div data-stage className="relative h-screen w-full shrink-0 overflow-hidden md:mr-[calc(4vh-8vw)] md:w-screen">
            <div data-arch-center className="arch-center absolute inset-0 overflow-hidden">
              <div data-zoom className="h-full w-full">
                <Photo img={hero} />
              </div>
              <div className="absolute inset-0 bg-dark/25" />
              {/* Lead treatment, faded in once the arch is fully open (desktop) */}
              <div data-lead className="pointer-events-none absolute inset-0 hidden opacity-0 md:block">
                <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent" />
                <p className="absolute -bottom-[0.25em] left-[3vw] font-script text-[22vw] leading-none whitespace-nowrap text-gold/90">
                  {data.watermark}
                </p>
              </div>
            </div>

            {ARCH_LEFTS.map((left, i) =>
              i === 2 ? null : (
                <div
                  key={i}
                  data-arch-side={i < 2 ? "left" : "right"}
                  style={{ left }}
                  className="absolute top-[30vh] hidden h-[66vh] w-[24vw] overflow-hidden rounded-t-[12vw] border border-gold md:block"
                >
                  <Photo img={data.arches[i]} />
                </div>
              )
            )}

            <div data-stage-header className="relative z-10">
              <ChapterHeader title={data.title} numeral={data.numeral} sideLabel={data.sideLabel} bleed />
            </div>
          </div>

          {/* ── Stories (stacked on phones, part of the sliding track on desktop) ── */}
          <div className="flex flex-col gap-20 px-6 pt-16 pb-24 md:contents">
            {data.stories.map((s, i) => (
              <StoryBlock key={s.title} story={s} index={i} />
            ))}
            <div aria-hidden className="hidden shrink-0 md:block md:w-[6vw]" />
          </div>
        </div>
      </div>
    </section>
  );
}
