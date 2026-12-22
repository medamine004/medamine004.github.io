// Single source of truth for the portfolio. Every claim here is backed by the project's own
// repository, test report or live site (see "evidence"). Nothing is planned-but-claimed.

export const person = {
  name: "Med Amine Labaoui",
  role: "Full-Stack Developer",
  location: "Tunisia",
  email: "aminelapa2021@gmail.com",
  github: "https://github.com/medamine004",
  site: "https://medamine004.github.io/",
};

export const projects = [
  {
    slug: "loyalty-club",
    name: "Loyalty Club",
    tagline: "Multi-tenant loyalty and customer-engagement platform for cafés and local businesses",
    status: ["s-dev", "In development · tested on emulators and staging, not launched"],
    stack: ["Flutter", "React", "TypeScript", "Firebase", "Cloud Functions", "Firestore", "Cloudflare Workers", "Playwright"],
    cover: { phone: ["loyalty-home.png", "loyalty-card.png"] },
    code: "Private repository (business code). Available for review on request.",
    problem:
      "Small cafés and shops in Tunisia rely on paper stamp cards or nothing at all. They have no simple way to reward regular customers, see who comes back, or send them an offer, and customers do not want one app per shop.",
    solution:
      "One customer app (Flutter and an installable web app) holds a card for every business the customer joins by scanning a QR code at the counter. Each business gets its own dashboard for staff, rewards, campaigns and statistics. One backend serves every business with strict tenant isolation.",
    architecture: `Customer app (Flutter, Android)  ─┐
Customer web app (PWA, TypeScript) ├─► Callable API ─► Firebase Cloud Functions (TypeScript)
Business dashboard (React + TS)   ─┘        │            or a Cloudflare Worker (same code)
QR landing page (Vite)                       ▼
                              Firestore (default-deny rules) · Auth · FCM push · Hosting`,
    features: [
      "Join a business by scanning its QR code; one wallet for every loyalty card",
      "Points, rewards and redemptions processed server-side with idempotency and anti-fraud checks",
      "Business dashboard for owners, staff and a platform super-admin",
      "Push notifications and in-app inbox in the customer's language",
      "Arabic (right-to-left), French and English throughout",
      "Subscription states per business: active, grace, expired, suspended, reactivated",
      "Optional AI writing help for offers, off by default and never sending customer data",
    ],
    evidence: [
      ["Automated tests", "734 tests across backend, dashboard, web app, landing page, browser journeys and Flutter (project report W8, 16 Dec 2026)"],
      ["Environment", "Firebase emulators and a staging project; acceptance run on staging recorded in the repository"],
      ["Not yet done", "Store release, production launch and testing on a wide range of real phones"],
    ],
    gallery: [["loyalty-home.png", "Customer home (English)"], ["loyalty-home-ar.png", "Customer home (Arabic, right-to-left)"], ["loyalty-card.png", "Loyalty card"], ["loyalty-wallet.png", "Rewards wallet"]],
    phones: true,
    contribution:
      "Product owner and lead developer. I defined the product and its specification, made the architecture and scope decisions, and directed an AI coding assistant (Claude Code) that generated most of the code. I reviewed each phase, decided what to fix and approved every release step.",
    next: ["Real-device testing on more Android and iPhone models", "Production deployment and the first pilot businesses", "Store listings for the Android app"],
  },
  {
    slug: "ai-receptionist-platform",
    name: "AI Receptionist Platform",
    tagline: "SaaS where an AI receptionist answers customers for salons and clinics in Arabic, French and English",
    status: ["s-dev", "In development · runs locally, real AI model not yet evaluated"],
    stack: ["PHP 8.4", "Slim 4", "MySQL 8.4", "React 19", "Tailwind CSS", "Docker", "PHPUnit", "Playwright"],
    cover: { img: "arp-dashboard.png" },
    code: "Private repository. Available for review on request.",
    problem:
      "Salons, clinics and studios lose bookings when nobody answers messages after hours. A generic chatbot is risky: it can invent prices, services or opening hours and give customers wrong information.",
    solution:
      "A multi-tenant platform where each business enters its own services, team, hours and knowledge. An AI receptionist answers customers using only that data, verifies every claim against it before replying, and hands over to a human when needed. Channels such as WhatsApp are adapters; the core never depends on one channel.",
    architecture: `Browser (React 19, Vite, Tailwind, i18n ar/fr/en)
        │  one origin via Caddy
        ▼
API (PHP 8.4, Slim 4, PHP-DI) ── MySQL 8.4 (tenant-scoped tables)
        │
        ├─ Job queue + worker + scheduler (MySQL-backed)
        └─ AI pipeline: context → model provider (OpenAI adapter / scripted test provider)
                        → claim verifier → reply or human handoff`,
    features: [
      "Sign-up, e-mail verification and a nine-step business setup wizard (services, team, hours, knowledge, AI personality)",
      "Strict tenant isolation, checked by a tenant matrix test and an SQL lint",
      "AI replies verified against the business's own data; unbacked claims are blocked",
      "Human handoff, kill switch and per-tenant pause",
      "150-scenario evaluation set for the AI pipeline",
      "Arabic right-to-left interface, French and English",
    ],
    evidence: [
      ["Backend tests", "1,027 PHPUnit tests on real MySQL, all passing; PHPStan level 8 clean (project evidence, 9 Oct 2026)"],
      ["Frontend tests", "477 unit tests; 144 browser tests across three regression suites (Playwright)"],
      ["AI evaluation", "Run with a scripted provider: 149 of 150 scenarios, all pipeline gates pass. The real-model run is blocked until an API key is configured"],
      ["Not yet done", "Real AI model evaluation, WhatsApp channel, deployment, CI on a hosted runner"],
    ],
    gallery: [["arp-dashboard.png", "Business overview"], ["arp-services.png", "Setup wizard: services"], ["arp-hours.png", "Setup wizard: opening hours"], ["arp-hours-ar.png", "Arabic, right-to-left"]],
    contribution:
      "Product owner and lead developer. I wrote the product brief, approved the architecture plan and each phase's scope, and directed an AI coding assistant that generated the code, tests and documentation. I reviewed the evidence of each phase before approving the next.",
    next: ["Evaluate with a real model and a native-speaker review", "Connect the WhatsApp channel", "Deploy a pilot for one salon or clinic"],
  },
  {
    slug: "discover-tunisia",
    name: "Discover Tunisia",
    tagline: "Offline Android tourism guide: 25 destinations, search, favourites, trip planner and maps",
    status: ["s-done", "Working app · university team project"],
    stack: ["Flutter", "Dart", "OpenStreetMap", "Local storage"],
    cover: { phone: ["dt-01_home_release.webp", "dt-07_map_release.webp"] },
    team: "Team of four · I was team leader",
    code: "Private team repository.",
    problem:
      "Visitors to Tunisia need a simple guide that works without a reliable connection: what to see in each region, how to find it, and how to plan a route.",
    solution:
      "A Flutter Android app with a catalogue of 25 sites across 16 governorates and four categories, accent-insensitive search with filters, favourites and ordered trips saved on the phone, and an in-app OpenStreetMap view. Everything except map tiles works offline.",
    architecture: `lib/
├─ app/ + core/        app shell, routing, theme, shared widgets
├─ features/tourism    catalogue and details
├─ features/search     search and filters
├─ features/favorites  favourites (local storage)
├─ features/map        OpenStreetMap view, "open in Maps"
└─ features/itinerary  trips: create, rename, reorder`,
    features: [
      "25 destinations with licensed photos and source credits",
      "Search that ignores case and accents; filters by governorate and category",
      "Favourites and trips saved locally; trips reordered by drag or arrows",
      "Map view and hand-off to Google Maps or any map app",
    ],
    evidence: [
      ["Automated tests", "53 unit and widget tests, plus an on-device integration journey (project test report)"],
      ["Release", "Release APK built and checked on an Android emulator"],
      ["Not yet done", "Human code review by each member and testing on a physical phone, as the project's own contribution record states"],
    ],
    gallery: [["dt-01_home_release.webp", "Home"], ["dt-02_explore_release.webp", "Explore and filters"], ["dt-05_trip_after_restart.webp", "Trip planner"], ["dt-07_map_release.webp", "Map"]],
    phones: true,
    contribution:
      "Team leader (member 1 of 4): foundation, architecture, integration and release. The repository's contribution record states that the code, tests and documentation were generated by an AI coding assistant, with members assigned to review their own areas. The other members' responsibilities are credited in the project's team page.",
    next: ["Complete each member's human review", "Test on physical phones", "Localise into Arabic and French"],
  },
  {
    slug: "campus-booking",
    name: "Campus Booking",
    tagline: "Room, lab and sports-field booking for a university campus, with an AI booking assistant",
    status: ["s-done", "Works on emulators · production Firebase not configured yet"],
    stack: ["Flutter", "Firebase Auth", "Firestore", "Firebase AI Logic", "App Check"],
    cover: { phone: ["cb-03_student_home.png", "cb-07_calendar.png"] },
    team: "University mini-project (ISAE Gafsa)",
    code: "Repository in a university organisation (private).",
    problem:
      "Students book rooms, labs and sports fields informally, which leads to double bookings, no-shows and no visibility for the staff who manage them.",
    solution:
      "A Flutter app where students book one or two consecutive slots inside a Firestore transaction, with a weekly quota, cancellation rules and QR check-in within 15 minutes. Unconfirmed bookings are released. Staff get a dashboard of today's bookings and occupancy. An AI assistant turns a sentence such as \"a room for 20 people tomorrow afternoon\" into up to three valid proposals.",
    architecture: `Flutter app (students + staff roles)
   ├─ Firebase Auth (role fixed to "student" at sign-up; staff role set by an admin)
   ├─ Firestore: resources, bookings, quotas (security rules + transactions)
   └─ Firebase AI Logic + App Check: AI suggestions validated against real availability`,
    features: [
      "Book one or two slots; a taken slot is refused even under simultaneous requests",
      "Weekly 4-hour quota that a modified client cannot bypass",
      "QR check-in window; automatic release of no-shows",
      "AI booking assistant with validation and at most three proposals",
      "Staff dashboard with today's bookings and occupancy",
    ],
    evidence: [
      ["Automated tests", "45 Flutter unit and widget tests, 27 Firestore security-rule and transaction tests, 8 on-device integration tests (Android emulator)"],
      ["Not yet done", "Production Firebase configuration: the deployed rules are outdated and AI Logic and App Check are disabled, as the test report states"],
    ],
    gallery: [["cb-03_student_home.png", "Student home"], ["cb-07_calendar.png", "Calendar"], ["cb-15_manual_search_3_slots.png", "Search results"], ["cb-19_responsable_dashboard.png", "Staff dashboard"]],
    phones: true,
    contribution:
      "Built with AI-assisted development: I started from the course brief and existing code, directed the audit and the implementation, and approved the results. The documented tests were run on an Android emulator and a real phone.",
    next: ["Deploy the current security rules and enable App Check", "Turn on AI Logic in the production project"],
  },
  {
    slug: "digital-menus",
    name: "Digital Menus for Cafés and Restaurants",
    tagline: "QR menus with photos and categories, plus a Firebase dashboard to edit them",
    status: ["s-live", "Live · published menu sites"],
    stack: ["HTML", "CSS", "JavaScript", "Firebase", "GitHub Pages"],
    cover: { img: "menu-nextra.jpg" },
    code: "Public repositories on my GitHub (client menus are not listed here by name).",
    problem:
      "Cafés reprint paper menus whenever a price changes, and customers cannot see photos of the dishes.",
    solution:
      "Fast static menu sites opened from a QR code on the table, organised by category with photos, and an admin dashboard backed by Firebase so the owner can update items and prices. A sales page (\"Nextra\") presents the product in Tunisian Arabic, French and English.",
    architecture: `QR code on table ─► menu site (static HTML/CSS/JS on GitHub Pages)
                          ▲
Owner ─► menu dashboard (JavaScript + Firebase) ─► Firestore data`,
    features: [
      "Category navigation and photo menu that loads quickly on phones",
      "Dashboard for editing items and prices (Firebase)",
      "WhatsApp, maps and social links for each venue",
    ],
    evidence: [
      ["Live", "More than ten menu sites published on GitHub Pages and reachable today (checked 22 Dec 2026)"],
      ["Not documented yet", "No automated tests; dashboard security rules still to be reviewed"],
    ],
    gallery: [["menu-nextra.jpg", "Nextra sales page"]],
    contribution: "Designed, built and deployed by me with AI-assisted tools.",
    next: ["Review the Firestore security rules of the dashboards", "Merge duplicate menu repositories into one template"],
  },
  {
    slug: "madar-revision",
    name: "Madar: Science Revision Site",
    tagline: "Physics, chemistry and biology revision for Tunisian secondary students, with an AI tutor",
    status: ["s-dev", "Prototype"],
    stack: ["React", "Vite", "Node.js", "Claude API"],
    cover: { text: "مدار · Madar" },
    code: "Repository on my GitHub.",
    problem: "Students preparing for exams need revision material that follows the official programme, in the language they study in, with help when they are stuck.",
    solution:
      "A React site with lessons in French, a button that explains each section in Arabic, interactive diagrams, and an AI assistant. A small Node server relays questions to the Claude API so the API key never reaches the browser.",
    architecture: `React + Vite site ─► /api/chat ─► Node.js relay (holds the API key) ─► Claude API`,
    features: ["Course content per subject and chapter, French with Arabic explanations", "AI assistant through a server-side relay", "Interactive diagrams"],
    evidence: [["Not documented yet", "No automated tests; the GitHub Pages build is not published yet"]],
    gallery: [],
    contribution: "Built by me with AI-assisted tools.",
    next: ["Publish a working build", "Add tests for the content data"],
  },
  {
    slug: "zafaf-invitations",
    name: "zafaf.tn Wedding Invitations",
    tagline: "Animated digital wedding invitations with countdown, programme, map and RSVP",
    status: ["s-live", "Live demo templates"],
    stack: ["HTML", "CSS", "JavaScript"],
    cover: { img: "zafaf-envelope.jpg" },
    code: "Public demo repositories.",
    problem: "Couples in Tunisia want an invitation they can share on WhatsApp and social media, with directions and an easy way for guests to reply.",
    solution:
      "Single-page invitation themes, configured from one CONFIG object per couple: an envelope opening animation, Arabic and English text, countdown, day programme, venue with a map link, add-to-calendar and RSVP.",
    architecture: `index.html (theme) + CONFIG { names, date, story, programme, venue } ─► GitHub Pages`,
    features: ["Envelope opening animation", "Countdown and day programme", "Map link and add-to-calendar", "RSVP buttons"],
    evidence: [["Live", "Demo themes published on GitHub Pages (checked 22 Dec 2026)"]],
    gallery: [["zafaf-envelope.jpg", "Invitation envelope"]],
    contribution: "Designed and built by me with AI-assisted tools.",
    next: ["Guest RSVP storage", "A theme picker for couples"],
  },
];

export const skills = [
  { h: "Mobile", items: ["Flutter", "Dart", "Android"], src: "Loyalty Club, Discover Tunisia, Campus Booking" },
  { h: "Web front end", items: ["React", "TypeScript", "JavaScript", "Vite", "Tailwind CSS", "HTML / CSS", "PWA"], src: "Riwaq, Pipeline AI, ClinicFlow, StockPilot, Loyalty Club, AI Receptionist" },
  { h: "Back end and APIs", items: ["Node.js", "REST APIs", "OpenAPI", "Firebase Cloud Functions", "PHP 8.4 / Slim", "Job queues"], src: "Riwaq, Pipeline AI, ClinicFlow, StockPilot, Loyalty Club, AI Receptionist" },
  { h: "Data and cloud", items: ["PostgreSQL", "SQLite", "Firestore", "MySQL", "Firebase Auth", "FCM push", "Cloudflare Workers", "Docker", "GitHub Actions", "GitHub Pages"], src: "Riwaq, Pipeline AI, ClinicFlow, StockPilot, Loyalty Club, AI Receptionist" },
  { h: "AI integration", items: ["OpenAI API", "Claude API", "Firebase AI Logic", "AI evaluation sets", "AI coding agents"], src: "Pipeline AI, AI Receptionist, Madar, Campus Booking, Loyalty Club" },
  { h: "Quality", items: ["Vitest", "Testing Library", "Playwright", "axe-core accessibility", "PHPUnit", "Flutter tests", "Firestore rules tests", "PHPStan"], src: "Test reports in each repository" },
  { h: "Languages", items: ["Arabic (native)", "French (fluent)", "English (technical)"], src: "Products shipped in Arabic RTL, French and English" },
];
