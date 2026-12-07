# InvisionX · Sovereign Opus

Website for InvisionX, the academia–industry conclave at IIT Patna.

Built with Next.js 16 (App Router), Tailwind CSS 4, GSAP ScrollTrigger and Lenis smooth scroll.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install      # first time only
npm run dev      # http://localhost:3000, reloads on save
```

Production build:

```bash
npm run build
npm start        # http://localhost:3000
```

## Editing content

All text, names, links and image paths live in **`src/data/site.ts`**. Search for `PLACEHOLDER`.

- **Images:** put files in `public/images/` and set `image: { src: "/images/your-file.jpg", alt: "..." }`.
  Any image without a `src` shows a labelled dark placeholder block.
- **Front-page video:** put the file in `public/videos/` (MP4, H.264, no audio, ideally under 10 MB) and set
  `heroVideo: "/videos/your-file.mp4"` in `event`. It plays muted on loop behind the ENTER screen, with
  `heroImage` shown while it loads.
- **Logos:** the X mark (`XMark` in `src/components/ui.tsx`) and the IITP crest (`HostCrest` in
  `src/components/Header.tsx`) are temporary drawings. Replace them with the official SVGs.

## Page structure (`src/app/page.tsx`)

| Section | Component |
|---|---|
| ENTER splash | `Splash.tsx` |
| Pinned header box + menu panel | `Header.tsx` |
| Bottom chapter indicator | `ChapterBar.tsx` |
| Intro paragraph + statement | `Intro.tsx` |
| Chapter I (Theme), Chapter II (Panels): arch reveal + horizontal story | `Chapter.tsx` |
| "Meet the panel" / closing headline | `SplitHeadline.tsx` |
| Speaker grid + detail popup | `Panelists.tsx` |
| Key numbers | `Stats.tsx` |
| Chapter III (Team, committees) | `Team.tsx` |
| Merch | `Merch.tsx` |
| Gallery + media wall | `Gallery.tsx` |
| Contact + footer | `Footer.tsx` |

Colours and fonts are defined in `src/app/globals.css` (`@theme`).
On phones and with "reduce motion" switched on, pinned and horizontal scroll effects are turned off and sections stack vertically.

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com) (no settings needed), or run
`npm run build && npm start` on any Node server.
