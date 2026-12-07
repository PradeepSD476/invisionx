import { merch } from "@/data/site";
import { CtaButton } from "./Header";
import { CircleBadge, DoubleRule, Photo } from "./ui";

export default function Merch() {
  return (
    <section id="merch" className="marble-dark bg-charcoal px-[10px] pt-32 pb-24 text-parchment">
      <h2 className="text-center font-display text-[16vw] leading-[0.9] uppercase md:text-[9vw]">The Collection</h2>
      <p className="mt-4 text-center font-serif text-lg italic opacity-80">Official Sovereign Opus merchandise</p>

      <div className="mt-16 grid gap-3 md:grid-cols-2">
        {merch.map((m) => (
          <a key={m.name} href={m.href} className="group block">
            <div className="relative aspect-[4/3] overflow-hidden border border-gold">
              <Photo img={m.image} className="transition-transform duration-[1.2s] group-hover:scale-105" />
              <CircleBadge top="View" bottom="Item" className="absolute right-6 bottom-6" />
            </div>
            <h3 className="mt-6 text-center font-display text-4xl leading-none uppercase sm:text-5xl">
              {m.name}
              <span className="mt-1 block font-serif text-lg tracking-normal normal-case italic opacity-70">
                {m.subtitle}
              </span>
            </h3>
            <DoubleRule className="mt-6" />
          </a>
        ))}
      </div>

      <div className="mx-auto mt-16 flex max-w-3xl flex-col gap-2 sm:flex-row">
        <CtaButton label="Order merch" href="#" />
        <CtaButton label="Size guide" href="#" />
      </div>
    </section>
  );
}
