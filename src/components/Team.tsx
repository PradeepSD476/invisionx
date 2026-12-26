import { showPanels, team, type Person } from "@/data/site";
import ChapterHeader from "./ChapterHeader";
import { DoubleRule, Ornament, Photo } from "./ui";

function PersonCard({ p }: { p: Person }) {
  return (
    <figure className="group w-[calc(50%-12px)] sm:w-[calc((100%-48px)/3)] lg:w-[calc((100%-72px)/4)]">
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
        <span className="block font-display text-2xl tracking-wide uppercase">{p.name}</span>
        <span className="font-serif italic opacity-70">{p.role}</span>
      </figcaption>
    </figure>
  );
}

/** One group of people (coordinators or a committee): ruled heading, then centred cards. */
function Group({ name, members }: { name: string; members: Person[] }) {
  return (
    <div className="mx-auto mt-28 max-w-6xl px-6">
      <DoubleRule />
      <div className="flex items-center justify-center gap-4 py-4">
        <Ornament className="h-5 w-5 shrink-0 text-gold" />
        <h3 className="text-center font-display text-3xl tracking-[0.15em] uppercase sm:text-4xl">{name}</h3>
        <Ornament className="h-5 w-5 shrink-0 text-gold" />
      </div>
      <div className="h-[2px] bg-current" />
      <div className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-12">
        {members.map((p, i) => (
          <PersonCard key={i} p={p} />
        ))}
      </div>
    </div>
  );
}

/** The people behind InvisionX (Chapter II while the panels are hidden, otherwise III). */
export default function Team() {
  const numeral = showPanels ? "III" : "II";
  return (
    <section id="chapter-3" data-chapter={numeral} data-tone="light" className="marble bg-parchment pb-32 text-charcoal">
      <ChapterHeader title="The People" numeral={numeral} sideLabel="Meet the team" />
      <Group name="Overall Co-ordinators" members={team.coordinators} />
      {team.committees.map((c) => (
        <Group key={c.name} name={c.name} members={c.members} />
      ))}
    </section>
  );
}
