/**
 * All editable site content lives here.
 * Anything marked PLACEHOLDER should be replaced with real content.
 * `image` paths are relative to /public (e.g. "/images/auditorium.jpg").
 * Leave `image` undefined to show a labelled placeholder block.
 */

export type Img = { src?: string; alt: string };

export const event = {
  name: "InvisionX",
  edition: "Sovereign Opus",
  tagline: "Where Academia Meets Industry",
  host: "IIT Patna",
  date: "Date TBA", // PLACEHOLDER
  // Front-page video of the institute. Put the file in public/videos/ and set e.g. "/videos/iitp.mp4".
  // Until then (and while the video loads) heroImage is shown.
  heroVideo: "/videos/campus-drone.mp4" as string | undefined,
  heroVideoPoster: "/images/campus-poster.jpg", // first frame of the video, shown while it loads
  heroImage: { src: "/images/edition-1/hero-graded.jpg", alt: "Panellists on the InvisionX stage at IIT Patna" } as Img,
  manifesto:
    "True leadership is not about following trends or keeping pace with the industry. It is about creating something so impactful that it defines the future itself.",
  statement: ["Where academia", "meets industry."],
};

export const nav = [
  { label: "About", href: "#intro" },
  { label: "Theme", href: "#chapter-1" },
  { label: "Panels", href: "#chapter-2" },
  { label: "Speakers", href: "#panel" },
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
    title: "Sovereign Opus",
    sideLabel: "The Theme",
    watermark: "Opus",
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
        title: "Sovereign",
        body: "Sovereign stands for authority, vision and leadership: the will to set the direction rather than follow it.",
        image: { src: "/images/edition-1/felicitation-1.jpg", alt: "Speaker felicitation" },
      },
      {
        title: "Opus",
        body: "Opus is a masterpiece, the finest work one can create. Together, Sovereign Opus is work so impactful that it defines the future itself.",
        image: { src: "/images/edition-1/lamp-2.jpg", alt: "Opening ceremony" },
      },
      {
        title: "Architects of tomorrow",
        body: "The journey from participant in an industry to architect of tomorrow. InvisionX 2.0 brings together leaders, innovators and changemakers who are building legacies, setting new benchmarks and shaping the future through their ideas and actions.",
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
        meta: ["Time TBA", "Venue TBA"],
        body: "PLACEHOLDER: topic, companies and format of the second panel.",
        image: { src: "/images/edition-1/panel-b.jpg", alt: "Panel discussion" },
        badge: "Speaker",
      },
      {
        title: "Panel Discussion III",
        meta: ["Time TBA", "Venue TBA"],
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
    { name: "Events", members: [member("Member Name", "Head"), member("Member Name", "Head"), member("Member Name", "Coordinator")] },
    { name: "Creatives & Design", members: [member("Member Name", "Head"), member("Member Name", "Coordinator"), member("Member Name", "Coordinator")] },
    { name: "Sponsorship", members: [member("Member Name", "Head"), member("Member Name", "Coordinator"), member("Member Name", "Coordinator")] },
    { name: "Public Relations", members: [member("Member Name", "Head"), member("Member Name", "Coordinator")] },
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
  { name: "InvisionX Tee", subtitle: "Sovereign Opus edition", image: { alt: "InvisionX t-shirt" } as Img, href: "#" }, // PLACEHOLDER
  { name: "InvisionX Hoodie", subtitle: "Sovereign Opus edition", image: { alt: "InvisionX hoodie" } as Img, href: "#" },
];

/* ── Key numbers (PLACEHOLDER figures) ───────────────── */
export const stats = [
  { value: 12, suffix: "+", label: "Industry speakers" },
  { value: 3, suffix: "", label: "Panel discussions" },
  { value: 800, suffix: "+", label: "Attendees" },
  { value: 20, suffix: "+", label: "Companies" },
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

export const media = [
  { outlet: "Outlet name", headline: "PLACEHOLDER headline about InvisionX", href: "#", image: { alt: "Press coverage 1" } as Img },
  { outlet: "Instagram", headline: "PLACEHOLDER post caption", href: "#", image: { alt: "Social post 1" } as Img },
  { outlet: "LinkedIn", headline: "PLACEHOLDER post caption", href: "#", image: { alt: "Social post 2" } as Img },
  { outlet: "Outlet name", headline: "PLACEHOLDER headline about InvisionX", href: "#", image: { alt: "Press coverage 2" } as Img },
  { outlet: "Instagram", headline: "PLACEHOLDER post caption", href: "#", image: { alt: "Social post 3" } as Img },
];

/* ── Closing + contact ───────────────────────────────── */
export const closing = {
  top: "One stage,",
  bottom: "many visions",
  sideLeft: "Academia",
  sideRight: "Industry",
  image: { src: "/images/edition-1/closing.jpg", alt: "Team and attendees on stage" } as Img,
};

export const contacts = [
  {
    title: "General",
    blurb: "Questions about the conclave, registration or the venue.",
    email: "invisionx@example.com", // PLACEHOLDER
    phone: "+91 00000 00000",
    socials: { instagram: "#", linkedin: "#", email: "mailto:invisionx@example.com" },
  },
  {
    title: "Sponsorships",
    blurb: "Partner with InvisionX and meet the next generation of talent.",
    email: "sponsor.invisionx@example.com", // PLACEHOLDER
    phone: "+91 00000 00000",
    socials: { instagram: "#", linkedin: "#", email: "mailto:sponsor.invisionx@example.com" },
  },
];
