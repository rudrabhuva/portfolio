// Central portfolio configuration & software engineering dataset.
// Edit any values below to customize your personal details, projects, and copy.

export const SITE_META = {
  name: "RUĐRA BHUVA",
  roleLocation: "SOFTWARE DEVELOPER — INDIA",
  bookingLabel: "AVAILABLE 2026",
  ctaLabel: "Let's talk",
  tagline: "Code, built cleanly.",
  heroBio:
    "Full-stack web applications, scalable Node.js APIs, and interactive digital products built for teams that care about speed and craft. Based in Surat, working worldwide.",
  exifStrip: "REACT 19 · NODE.JS · TYPESCRIPT · POSTGRES · CLOUD",
  frameIndex: "VER. 01 / 09",
  email: "rudrabhuvaa@gmail.com",
  linkedin: "Rudra Bhuva",
  linkedinUrl: "https://www.linkedin.com/in/rudra-bhuva-a5a0a53a2/",
  studioAddress: "Surat, Gujarat · India",
  github: "github.com/rudrabhuva",
  githubUrl: "https://github.com/rudrabhuva",
};

export const HERO_STATS = [
  { target: 5, suffix: "+", labelTop: "YEARS BUILDING", labelBottom: "SOFTWARE" },
  { target: 48, suffix: "+", labelTop: "PROJECTS", labelBottom: "SHIPPED" },
  { target: 14, suffix: "", labelTop: "TECH STACKS", labelBottom: "MASTERED" },
];

export const MARQUEE_ITEMS = [
  { text: "Frontend", muted: false },
  { text: "Backend APIs", muted: true },
  { text: "React & Next.js", muted: false },
  { text: "Node.js", muted: true },
  { text: "System Design", muted: false },
];

export const SELECTED_WORKS = [
  {
    id: "pulse-analytics",
    title: "Pulse Cloud Analytics",
    category: "FULL-STACK",
    location: "REACT · NODE.JS",
    year: "2026",
    stack: "React 19 · Express · PostgreSQL · WebSockets",
    description:
      "Real-time SaaS telemetry dashboard streaming 50k+ events per minute with sub-100ms query filters, role-based access, and interactive Canvas/SVG charts.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "veloce-pay",
    title: "Veloce Pay Engine",
    category: "BACKEND API",
    location: "TYPESCRIPT · REDIS",
    year: "2026",
    stack: "Node.js · TypeScript · Redis · Stripe Webhooks",
    description:
      "Idempotent payment orchestration service handling multi-currency payouts, webhook retries, and automated ledger reconciliation.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "atlas-docs",
    title: "Atlas Live Workspace",
    category: "REAL-TIME",
    location: "CRDT · WEBSOCKETS",
    year: "2025",
    stack: "React · Yjs CRDT · Node.js · Docker",
    description:
      "Collaborative engineering notebook with live multiplayer cursors, offline sync, syntax-highlighted blocks, and instant markdown export.",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "kinetix-ui",
    title: "Kinetix Motion System",
    category: "UI ENGINEERING",
    location: "FRAMER MOTION · VITE",
    year: "2026",
    stack: "React · Framer Motion · Design Tokens · Storybook",
    description:
      "Accessible 40-component UI kit and animation primitive library engineered for 60fps transitions and zero layout shift.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=80",
  },
];

export const DISCIPLINES = [
  {
    id: "frontend",
    title: "FRONTEND",
    frames: "18 PROJECTS",
    description:
      "Responsive, motion-rich web interfaces built with React, TypeScript, and modern CSS.",
    image:
      "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "backend",
    title: "BACKEND",
    frames: "22 PROJECTS",
    description:
      "Resilient Node.js, Express, and REST/GraphQL services engineered for scale.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "databases",
    title: "DATABASES",
    frames: "15 PROJECTS",
    description:
      "Low-latency PostgreSQL, MongoDB, and Redis schemas tuned for reliability.",
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "devops",
    title: "CLOUD & CI/CD",
    frames: "12 PROJECTS",
    description:
      "Automated build pipelines, Docker containers, and edge deployments.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "ai-tooling",
    title: "AI & AUTOMATION",
    frames: "09 PROJECTS",
    description:
      "LLM integrations, workflow engines, and custom developer productivity tools.",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
  },
];

export const ABOUT_DATA = {
  eyebrow: "(03) ABOUT",
  quoteLead: "Most of my best software feels effortless ",
  quoteItalic: "the moment",
  quoteTail: " someone uses it.",
  bio: "I wrote my first script at fifteen and never stopped shipping. Today I build full-stack JavaScript, React, and Node.js systems—obsessed with clean architecture, snappy response times, and interfaces that feel alive.",
  metrics: [
    { value: "99.9%", label: "PROD UPTIME RECORD" },
    { value: "<100MS", label: "API RESPONSE TARGET" },
    { value: "TS/JS", label: "FULL-STACK CORE" },
  ],
  signature: "Ruđra Bhuva",
  primaryImage:
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80",
  secondaryImage:
    "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=1000&q=80",
};

export const PROCESS_STEPS = [
  {
    number: "01",
    frameCode: "01A",
    timing: "DAY 0",
    title: "Discover",
    description:
      "Share your product goals, tech constraints, and timeline. I reply within 24 hours with scope and approach.",
  },
  {
    number: "02",
    frameCode: "02A",
    timing: "WEEK 1",
    title: "Architect",
    description:
      "We map database schemas, API contracts, and UI flows into a clear technical blueprint before writing code.",
  },
  {
    number: "03",
    frameCode: "03A",
    timing: "SPRINTS",
    title: "Build",
    description:
      "Iterative React and Node.js engineering with weekly live staging previews and automated tests.",
  },
  {
    number: "04",
    frameCode: "04A",
    timing: "LAUNCH",
    title: "Deploy",
    description:
      "Production rollout, Core Web Vitals optimization, clean documentation, and seamless source handoff.",
  },
];

export const COLLECTIONS = [
  {
    index: "N° 01",
    meta: "USD · FIXED SCOPE",
    title: "Frontend Sprint",
    price: "FROM $800",
    featured: false,
    features: [
      "Interactive React & Vite build",
      "Custom Framer Motion animations",
      "Responsive & SEO-ready",
      "Clean source code handoff",
    ],
  },
  {
    index: "N° 02",
    meta: "USD · END-TO-END",
    title: "Full-Stack MVP",
    price: "FROM $2,800",
    featured: true,
    badge: "MOST BOOKED",
    features: [
      "React frontend + Node.js API",
      "Database & auth architecture",
      "Weekly staging deployments",
      "Production launch & docs",
    ],
  },
  {
    index: "N° 03",
    meta: "USD · DEDICATED",
    title: "Engineering Retainer",
    price: "FROM $4,200",
    featured: false,
    features: [
      "Ongoing feature development",
      "Performance & API audits",
      "CI/CD & DevOps maintenance",
      "Direct Slack collaboration",
    ],
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    quote:
      "Rudra rebuilt our entire React dashboard and Node API in three weeks. Load times dropped by 65% on day one.",
    author: "Rohan Mehta",
    context: "Founder, Veloce Pay",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    quote:
      "He thinks like both an engineer and a designer. Every interaction felt deliberate and our launch shipped zero-bug.",
    author: "A. Costa",
    context: "Product Lead, Studio Aurel",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    quote:
      "Clean TypeScript contracts, thoughtful database indexing, and fast communication across time zones.",
    author: "Elena Vance",
    context: "CTO, Atlas Labs",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=80",
  },
];

export const FRAME_RAIL_SECTIONS = [
  { id: "hero", label: "00 — INTRO" },
  { id: "work", label: "01 — PROJECTS" },
  { id: "disciplines", label: "02 — STACK" },
  { id: "about", label: "03 — ABOUT" },
  { id: "process", label: "04 — PROCESS" },
  { id: "testimonials", label: "05 — KIND WORDS" },
  { id: "contact", label: "06 — CONTACT" },
];
