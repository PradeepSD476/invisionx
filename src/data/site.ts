/**
 * All editable site content lives here.
 * Anything marked PLACEHOLDER should be replaced with real content.
 * `image` paths are relative to /public (e.g. "/images/auditorium.jpg").
 * Leave `image` undefined to show a labelled placeholder block.
 */

export type Img = { src?: string; alt: string };

export const event = {
  name: "InvisionX",
  // The edition theme is not announced yet. When it is revealed, show it again (it was "Sovereign Opus").
  theme: "To be revealed",
  tagline: "Where Academia Meets Industry",
  host: "IIT Patna",
  venue: "Auditorium, IIT Patna",
  date: "23–24 January 2027",
  // Front-page video of the institute. Put the file in public/videos/ and set e.g. "/videos/iitp.mp4".
  // Until then (and while the video loads) heroImage is shown.
  // ENTER-page background: opening shot of campusLife.mp4, slowed ~10x, looped forward/back (16s).
  splashVideo: "/videos/campus-life-hero.mp4" as string | undefined,
  splashVideoPoster: "/images/campus-life-poster.jpg",
  heroVideo: "/videos/campus-drone.mp4" as string | undefined,
  heroVideoPoster: "/images/campus-poster.jpg", // first frame of the video, shown while it loads
  heroImage: { src: "/images/edition-1/hero-graded.jpg", alt: "Panellists on the InvisionX stage at IIT Patna" } as Img,
  manifesto:
    "True leadership is not about following trends or keeping pace with the industry. It is about creating something so impactful that it defines the future itself.",
  statement: ["Where academia", "meets industry."],
};

/**
 * Panels and speakers are hidden until they are announced.
 * Set to true to bring back Chapter II (the three panels), "Meet the panel" and the speaker grid.
 */
export const showPanels = false;

export const nav = [
  { label: "About", href: "#intro" },
  { label: "Theme", href: "#chapter-1" },
  ...(showPanels
    ? [
        { label: "Panels", href: "#chapter-2" },
        { label: "Speakers", href: "#panel" },
      ]
    : []),
  { label: "Team", href: "#chapter-3" },
  { label: "Merch", href: "#merch" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const ctas = [
  { label: "Register", href: "#register" }, // PLACEHOLDER link
  { label: "Sponsor InvisionX", href: "#contact" },
];

export type Story = {
  title: string;
  body: string;
  image: Img;
  badge?: string; // circular badge label, e.g. a speaker name
  meta?: string[]; // small lines such as time / venue
};

export type Chapter = {
  id: string;
  numeral: string;
  title: string;
  sideLabel: string;
  watermark: string;
  tone: "light" | "dark";
  arches: Img[]; // 5 images; the middle one expands
  stories: Story[];
};

export const chapters: Chapter[] = [
  {
    id: "chapter-1",
    numeral: "I",
    title: "To Be Revealed",
    sideLabel: "The Theme",
    watermark: "Theme",
    tone: "light",
    arches: [
      { src: "/images/edition-1/lamp.jpg", alt: "Lamp lighting at the opening ceremony" },
      { src: "/images/edition-1/seats.jpg", alt: "Auditorium seating" },
      { src: "/images/edition-1/stage.jpg", alt: "The InvisionX stage" },
      { src: "/images/edition-1/panel-wide.jpg", alt: "Panel discussion on stage" },
      { src: "/images/edition-1/candid-1.jpg", alt: "Attendees after the conclave" },
    ],
    stories: [
      {
        title: "Architects of tomorrow",
        body: "The journey from participant in an industry to architect of tomorrow. InvisionX brings together leaders, innovators and changemakers who are building legacies, setting new benchmarks and shaping the future through their ideas and actions.",
        image: { src: "/images/edition-1/speakers-outdoor.jpg", alt: "Speakers and team at IIT Patna" },
      },
    ],
  },
  {
    id: "chapter-2",
    numeral: "II",
    title: "The Panels",
    sideLabel: "Auditorium",
    watermark: "Panels",
    tone: "dark",
    arches: [
      { src: "/images/edition-1/panel-1.jpg", alt: "Panel discussion" },
      { src: "/images/edition-1/panel-stage.jpg", alt: "Panellists on stage" },
      { src: "/images/edition-1/panel-wide.jpg", alt: "Panel discussion, wide view" },
      { src: "/images/edition-1/panel-2.jpg", alt: "Panel discussion" },
      { src: "/images/edition-1/panel-3.jpg", alt: "Panel discussion" },
    ],
    stories: [
      {
        title: "Panel Discussion I",
        meta: ["10:00 AM onwards", "Auditorium, IIT Patna"],
        body: "This event will host industry leaders from KPMG to give insights into corporate life.",
        image: { src: "/images/edition-1/panel-a.jpg", alt: "Panel discussion" },
        badge: "Speaker",
      },
      {
        title: "Panel Discussion II",
        meta: ["Time TBA", "Auditorium, IIT Patna"],
        body: "PLACEHOLDER: topic, companies and format of the second panel.",
        image: { src: "/images/edition-1/panel-b.jpg", alt: "Panel discussion" },
        badge: "Speaker",
      },
      {
        title: "Panel Discussion III",
        meta: ["Time TBA", "Auditorium, IIT Patna"],
        body: "PLACEHOLDER: topic, companies and format of the third panel.",
        image: { src: "/images/edition-1/panel-c.jpg", alt: "Panel discussion" },
        badge: "Speaker",
      },
    ],
  },
];

export type Person = { name: string; role: string; image: Img; linkedin?: string };

const member = (name: string, role: string): Person => ({ name, role, image: { alt: name }, linkedin: "#" });

export const team: { coordinators: Person[]; committees: { name: string; members: Person[] }[] } = {
  coordinators: [member("Yash Modi", "Overall Co-ordinator"), member("Himanshu Daya", "Overall Co-ordinator")],
  // PLACEHOLDER committees and members
  committees: [
    { name: "Revenue Operations", members: [member("Member Name", "Head"), member("Member Name", "Head"), member("Member Name", "Coordinator")] },
    { name: "Industrial Outreach & Guest Experience", members: [member("Member Name", "Head"), member("Member Name", "Coordinator"), member("Member Name", "Coordinator")] },
    { name: "Creative Studio", members: [member("Member Name", "Head"), member("Member Name", "Coordinator"), member("Member Name", "Coordinator")] },
    { name: "Marketing & Event Management", members: [member("Member Name", "Head"), member("Member Name", "Coordinator")] },
  ],
};

/* ── Speakers ─────────────────────────────────────────── */
export type Panelist = { name: string; title: string; company: string; panel: string; image: Img; bio: string };

const speaker = (n: number, panel: string): Panelist => ({
  name: `Speaker Name ${n}`,
  title: "Designation", // PLACEHOLDER
  company: "Company",
  panel,
  image: { alt: `Speaker ${n} portrait` },
  bio: "PLACEHOLDER: two lines about the speaker's role and experience.",
});

export const panelists: Panelist[] = [
  speaker(1, "Panel I"),
  speaker(2, "Panel I"),
  speaker(3, "Panel II"),
  speaker(4, "Panel II"),
  speaker(5, "Panel III"),
  speaker(6, "Panel III"),
];

/* ── Merch ────────────────────────────────────────────── */
export const merch = [
  { name: "InvisionX Tee", subtitle: "Official edition", image: { alt: "InvisionX t-shirt" } as Img, href: "#" }, // PLACEHOLDER
  { name: "InvisionX Hoodie", subtitle: "Official edition", image: { alt: "InvisionX hoodie" } as Img, href: "#" },
];

/* ── Key numbers ──────────────────────────────────────── */
export const stats = [
  { value: 18, suffix: "", label: "Industry speakers" },
  { value: 18, suffix: "", label: "Companies" },
  { value: 4000, suffix: "+", label: "Attendees" },
  { value: 3, suffix: "", label: "Panel discussions" },
];

/* ── Gallery & media ──────────────────────────────────── */
// InvisionX 1.0 (1 Feb 2026)
export const gallery: Img[] = [
  ["group-1", "Team and attendees on stage"],
  ["felicitation-2", "Felicitation at the opening ceremony"],
  ["group-2", "The InvisionX team"],
  ["felicitation-3", "Speaker felicitation"],
  ["candid-2", "Organisers after the conclave"],
  ["felicitation-4", "Speaker felicitation"],
  ["candid-3", "Backstage moment"],
  ["speakers-outdoor-2", "Speakers and team at IIT Patna"],
].map(([n, alt]) => ({ src: `/images/edition-1/${n}.jpg`, alt }));

// Recent Instagram posts, shown as official Instagram embeds. Add or remove post links here.
export const media = [
  "https://www.instagram.com/p/Db3jWGLoC8U/",
  "https://www.instagram.com/p/Dgh2Lszh2VH/",
  "https://www.instagram.com/p/DhVNKX7Grhr/",
];

/* ── Closing + contact ───────────────────────────────── */
export const closing = {
  top: "One stage,",
  bottom: "many visions",
  sideLeft: "Academia",
  sideRight: "Industry",
  image: { src: "/images/edition-1/closing.jpg", alt: "Team and attendees on stage" } as Img,
};

export const contacts: {
  title: string;
  blurb: string;
  email: string;
  phone?: string; // hidden when empty
  socials: { instagram: string; linkedin: string; email: string };
}[] = [
  {
    title: "General",
    blurb: "Questions about the conclave, registration or the venue.",
    email: "invisionx@iitp.ac.in",
    phone: "", // PLACEHOLDER: Himanshu's number, e.g. "+91 98765 43210"
    socials: { instagram: "https://www.instagram.com/invisionx.iitp/", linkedin: "#", email: "mailto:invisionx@iitp.ac.in" },
  },
  {
    title: "Sponsorships",
    blurb: "Partner with InvisionX and meet the next generation of talent.",
    email: "sponsorship.invisionx@iitp.ac.in",
    phone: "+91 63520 20828",
    socials: { instagram: "https://www.instagram.com/invisionx.iitp/", linkedin: "#", email: "mailto:sponsorship.invisionx@iitp.ac.in" },
  },
];
