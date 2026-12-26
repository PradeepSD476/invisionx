import { contacts, event } from "@/data/site";
import { Ornament, XMark } from "./ui";

const ICONS = {
  instagram: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="m3.5 6 8.5 7 8.5-7" />
    </svg>
  ),
} as const;

export default function Footer() {
  return (
    <footer id="contact" className="bg-parchment text-charcoal">
      <div className="grid gap-3 p-[10px] md:grid-cols-2">
        {contacts.map((c) => (
          <div key={c.title} className="marble flex flex-col items-center px-6 pt-16 pb-14 text-center">
            <div className="grid w-full max-w-md grid-cols-[auto_1fr_auto] border border-charcoal">
              <div className="flex w-16 items-center justify-center border-r border-charcoal text-gold">
                <XMark className="h-8 w-8" />
              </div>
              <h2 className="py-5 font-display text-3xl tracking-[0.12em] uppercase sm:text-4xl">Contact · {c.title}</h2>
              <div className="flex w-16 items-center justify-center border-l border-charcoal text-gold">
                <XMark className="h-8 w-8" />
              </div>
            </div>
            <p className="mt-8 max-w-sm font-serif text-lg italic opacity-80">{c.blurb}</p>
            <a href={`mailto:${c.email}`} className="mt-6 font-display text-lg tracking-[0.25em] uppercase hover:text-gold">
              {c.email}
            </a>
            {c.phone && (
              <>
                <span className="my-2 text-gold">◆</span>
                <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="font-display text-lg tracking-[0.25em] hover:text-gold">
                  {c.phone}
                </a>
              </>
            )}
            <div className="mt-8 flex gap-10">
              {(Object.keys(c.socials) as (keyof typeof ICONS)[]).map((k) => (
                <a key={k} href={c.socials[k]} aria-label={`${c.title} ${k}`} className="transition-colors hover:text-gold">
                  {ICONS[k]}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-[10px] pt-0">
        <div className="marble-dark bg-charcoal px-6 py-24 text-center text-parchment">
          <XMark className="mx-auto h-20 w-20 text-parchment/25" />
          <p className="wordmark mt-8 text-[10vw] leading-none text-parchment/25 sm:text-[6vw]">{event.name}</p>
          <div className="mt-10 flex items-center justify-center gap-4 text-parchment/50">
            <Ornament className="h-4 w-4" />
            <p className="font-serif text-sm">
              {event.host} · {event.tagline}
            </p>
            <Ornament className="h-4 w-4" />
          </div>
        </div>
      </div>
    </footer>
  );
}
