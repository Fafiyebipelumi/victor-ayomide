export const profile = {
  name: "Victor Ayomide Awesu",
  shortName: "Victor Ayomide",
  role: "Product Designer",
  location: "Lagos, Nigeria",
  timeZone: "Africa/Lagos",
  email: "victorawesu04@gmail.com",
  years: 4,
  resume: "/Victor-Ayomide-Awesu-CV.pdf",
  behance: "https://www.behance.net/victorawesu",
};

export const socials = [
  { label: "Behance", href: "https://www.behance.net/victorawesu" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/victor-awesu-2401273a2/" },
  { label: "X / Twitter", href: "https://x.com/icon_ux" },
  { label: "Instagram", href: "https://www.instagram.com/iconuiux" },
];

export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  platforms: string;
  year: string;
  cover: GalleryImage;
  /** Internal case study page, or an external link (Figma / Behance). */
  href: string;
  external?: boolean;
  behance?: string;
  summary: string;
  caseStudy?: {
    intro: string;
    challenge: string;
    solution: string;
    meta: { label: string; value: string }[];
    gallery: GalleryImage[];
  };
};

const planner = (file: string, alt: string, height: number): GalleryImage => ({
  src: `/work/planner/${file}`,
  alt,
  width: 1920,
  height,
});

export const projects: Project[] = [
  {
    slug: "planner",
    title: "Planner",
    tagline: "A calm calendar for busy days",
    category: "Productivity",
    platforms: "iPhone, iPad & Web",
    year: "2026",
    cover: planner("01-hero.jpg", "Planner app shown on iPhone and desktop in dark mode", 1200),
    href: "/work/planner",
    behance: "https://www.behance.net/gallery/259801785/Planner-A-calm-calendar-for-busy-days",
    summary:
      "Events, tasks and notes on one calm, colour-coded timeline. 101 screens across mobile, web and iPad, in light and dark mode.",
    caseStudy: {
      intro:
        "Most people use three apps to plan one day: a calendar for meetings, a to-do list for tasks and a notes app for everything else. Planner brings it all onto one calm timeline, colour-coded into four categories: Fitness, Work, Personal and Focus. I designed the full product end to end, from research and flows to a design system, clickable prototypes, a logo and two promo films.",
      challenge:
        "Most people juggle three apps to plan one day. Nothing talks to each other, so the day feels scattered and it's hard to see where the time actually goes.",
      solution:
        "Planner puts events, tasks and notes on one calm timeline, colour-coded into four simple categories. Add a plan in seconds, see your whole day at a glance, and get a weekly view of where your time went, on phone, iPad or laptop.",
      meta: [
        { label: "Role", value: "Product designer: UX, UI, prototyping, motion and brand" },
        { label: "Platforms", value: "iPhone, iPad and web, in light and dark mode" },
        { label: "Tools", value: "Figma and Figma Motion" },
        { label: "Delivered", value: "60 mobile screens, 41 web & iPad screens, prototypes, logo, 2 promo films" },
      ],
      gallery: [
        planner("03-problem.jpg", "From scattered to calm: pain points and goals", 1056),
        planner("04-brand.jpg", "Planner logo, the 'now' dot, colour palette and type", 1250),
        planner("05-design-system.jpg", "Design system tokens for light and dark mode", 1250),
        planner("06-onboarding.jpg", "Onboarding flow: set up in under a minute", 1240),
        planner("07-home-calendar.jpg", "Home and calendar views: day, week and month", 1240),
        planner("08-create.jpg", "Adding a plan in five quick steps", 1160),
        planner("09-tasks-notes-insights.jpg", "Tasks, notes and weekly insights screens", 1240),
        planner("10-light-dark.jpg", "Light and dark mode side by side", 1200),
        planner("11-web.jpg", "Planner web app calendar view", 1400),
        planner("12-web-screens.jpg", "Web screens: create, board and insights", 1600),
        planner("13-web-onboarding.jpg", "Web onboarding screens", 1600),
        planner("14-ipad-widgets.jpg", "Planner on iPad and as home screen widgets", 1200),
        planner("15-prototype.jpg", "Clickable prototype details", 1250),
      ],
    },
  },
  {
    slug: "amora",
    title: "Amora",
    tagline: "Dating, made intentional",
    category: "Dating app",
    platforms: "Mobile",
    year: "Concept",
    cover: {
      src: "/work/amora.jpg",
      alt: "Amora dating app screens in a dark interface with pink accents",
      width: 1600,
      height: 1260,
    },
    href: "https://www.figma.com/file/tW3NR5mz4UL1MqdWrI2h1h?type=design",
    external: true,
    summary:
      "A dark-themed dating app that trades swipe fatigue for deeper profiles and more thoughtful conversations, without losing readability.",
  },
  {
    slug: "roamly",
    title: "Roamly",
    tagline: "An AI travel planner",
    category: "Travel app",
    platforms: "Mobile",
    year: "Concept",
    cover: {
      src: "/work/roamly.jpg",
      alt: "Roamly travel app screens arranged diagonally on a soft blue background",
      width: 1600,
      height: 1243,
    },
    href: "https://www.figma.com/file/5pSwFKd3MNOKv0EslAyoMO?type=design",
    external: true,
    summary:
      "Inspiration, booking and itineraries in one place, with personalised recommendations that make trip planning feel effortless.",
  },
];

export const moreProjects = [
  {
    title: "Lumic",
    description: "Fintech app for simple, trustworthy money management",
    type: "Concept",
  },
  {
    title: "Chopstop",
    description: "Food ordering with fast menus, checkout and live tracking",
    type: "Concept",
  },
  {
    title: "Pagechap",
    description: "Mobile product features, user flows and a design system",
    type: "Client · 2024",
  },
];

export const experience = [
  {
    period: "2025 – Present",
    role: "Product Designer",
    company: "Independent",
    location: "Remote",
    points: [
      "Designed Planner end to end: 101 screens across iPhone, iPad and web, a design system, prototypes, brand and promo films.",
      "Shipped concept products in travel (Roamly), dating (Amora), fintech (Lumic) and food delivery (Chopstop).",
    ],
  },
  {
    period: "Feb 2024 – Dec 2024",
    role: "UI/UX Designer (Contract)",
    company: "Pagechap",
    location: "Lagos, Nigeria",
    points: [
      "Co-designed the mobile app for new product features, turning business goals and user needs into clear flows.",
      "Built and maintained a scalable design system and reusable components, speeding up development.",
    ],
  },
  {
    period: "2023 – 2024",
    role: "UI/UX Design Intern",
    company: "IntelByT Technologies",
    location: "Nigeria",
    points: [
      "Supported product teams with wireframes, user flows and high-fidelity screens, and learned to hand off cleanly to engineers.",
    ],
  },
];

export const education = {
  period: "2020 – 2025",
  degree: "B.Eng. Computer Engineering",
  school: "Federal University Oye-Ekiti",
};

export const capabilities = [
  {
    title: "Product & UI",
    items: ["Mobile & web product design", "Interaction design", "Responsive design", "Visual design"],
  },
  {
    title: "UX",
    items: ["User research & audits", "User flows", "Wireframing", "Usability testing"],
  },
  {
    title: "Systems & craft",
    items: ["Design systems", "Prototyping", "Motion design", "Brand & logo design"],
  },
];

export const tools = ["Figma", "Figma Motion", "FigJam", "Framer", "Adobe CC", "Notion"];

export const process = [
  { title: "Discover", text: "Research, audits and conversations to understand the real problem." },
  { title: "Define", text: "Flows, structure and priorities that turn insight into direction." },
  { title: "Design", text: "From wireframes to high-fidelity, systemised, accessible UI." },
  { title: "Deliver", text: "Prototypes, specs and close collaboration through handoff." },
];
