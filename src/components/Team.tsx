import { team, type Person } from "@/data/site";
import ChapterHeader from "./ChapterHeader";
import { DoubleRule, Ornament, Photo } from "./ui";

function PersonCard({ p, size = "md" }: { p: Person; size?: "lg" | "md" }) {
  return (
    <figure className={`group ${size === "lg" ? "w-64 sm:w-72" : "w-full"}`}>
      <div className="relative aspect-[3/4] overflow-hidden border border-gold">
        <Photo img={p.image} className="transition-transform duration-700 group-hover:scale-105" />
        {p.linkedin && (
          <a
            href={p.linkedin}
            aria-label={`${p.name} on LinkedIn`}
            className="absolute inset-x-0 bottom-0 translate-y-full bg-dark/75 py-2 text-center font-display tracking-[0.3em] text-parchment uppercase transition-transform duration-500 group-hover:translate-y-0 group-focus-within:translate-y-0"
          >
            LinkedIn
          </a>
        )}
      </div>
      <figcaption className="mt-4 text-center">
        <span className={`block font-display tracking-wide uppercase ${size === "lg" ? "text-3xl" : "text-2xl"}`}>
          {p.name}
        </span>
        <span className="font-serif italic opacity-70">{p.role}</span>
      </figcaption>
    </figure>
  );
}

/** Chapter III — the people behind InvisionX. */
export default function Team() {
  return (
    <section id="chapter-3" data-chapter="III" data-tone="light" className="marble bg-parchment pb-32 text-charcoal">
      <ChapterHeader title="The People" numeral="III" sideLabel="Meet the team" />

      <h3 className="mt-24 text-center font-display text-4xl tracking-[0.15em] uppercase sm:text-5xl">
        Overall Co-ordinators
      </h3>
      <div className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-10 px-6">
        {team.coordinators.map((p) => (
          <PersonCard key={p.name} p={p} size="lg" />
        ))}
      </div>

      {team.committees.map((c) => (
        <div key={c.name} className="mx-auto mt-28 max-w-6xl px-6">
          <DoubleRule />
          <div className="flex items-center justify-center gap-4 py-4">
            <Ornament className="h-5 w-5 text-gold" />
            <h3 className="font-display text-3xl tracking-[0.15em] uppercase sm:text-4xl">{c.name}</h3>
            <Ornament className="h-5 w-5 text-gold" />
          </div>
          <div className="h-[2px] bg-current" />
          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
            {c.members.map((p, i) => (
              <PersonCard key={i} p={p} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
