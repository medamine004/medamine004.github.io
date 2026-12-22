// The four public products with live demos and open source code. Every figure comes from the
// project's README, written from real test runs on 22 December 2026.

const AUTHORSHIP =
  "Product owner and technical lead. I set the requirements, made the product and architecture decisions, and supervised testing and review. The code was written by an AI coding assistant (Claude) under my direction, and the repository says so.";

export const products = [
  {
    slug: "riwaq",
    highlight: "Guests book directly in English, French or Arabic, and the database itself refuses two stays in one room on the same night.",
    proof: "38 unit and integration tests, some on a real PostgreSQL server, and 9 browser tests. Twenty requests at once for three rooms: exactly three succeed.",
    name: "Riwaq",
    tagline: "Hotel management for small hotels: direct booking, room calendar, front desk, housekeeping, invoices and reports",
    status: ["s-live", "Live demo with fictional data · not used by a real hotel"],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "OpenAPI", "Docker", "Playwright"],
    cover: { img: "rw-calendar.png" },
    links: { live: "https://medamine004.github.io/riwaq/", repo: "https://github.com/medamine004/riwaq" },
    code: "Public repository (MIT licence).",
    problem:
      "Small hotels often run rooms from a spreadsheet or a paper planner. Two people sell the same room, reception does not know which rooms are clean, and a guest who wants to book directly has to write and wait.",
    solution:
      "One system for the whole stay. Guests see free rooms and book online. The front desk moves stays on a calendar, takes payments and issues invoices. Housekeeping sees which rooms to clean first, without guest names or prices. PostgreSQL enforces the rules that matter: no overlapping stays, no edits to issued invoices, and no hotel reading another hotel's rows.",
    architecture: "",
    features: [
      "Direct booking page in English, French and Arabic, including right to left",
      "Two-week room calendar: drag a stay to another room, or use the dialog on a phone or keyboard",
      "Arrivals, departures and balances; check-in only into a clean room",
      "Prices per night, minimum stays and closed nights",
      "Guest accounts, refunds and invoices numbered without gaps",
      "Occupancy, average rate, RevPAR and booking sources",
      "Manager, front desk and housekeeping roles, with an audit log",
    ],
    evidence: [
      ["Automated tests", "38 Vitest tests, 4 of them on a real PostgreSQL server; 90% line coverage without those four; 9 Playwright tests on desktop and phone"],
      ["Accessibility", "axe-core WCAG 2.1 AA check of the pages in light and dark"],
      ["CI", "Lint, types, tests, dependency audit, OpenAPI drift check, browser tests and a Docker Compose smoke test on every push"],
      ["Not done", "No link to Booking.com or Expedia; no card payments or e-mail; French and Arabic texts not checked by a translator; no independent security review"],
    ],
    gallery: [["rw-booking-ar.png", "Booking page in Arabic"], ["rw-today.png", "Today: arrivals, departures and rooms"], ["rw-reservation.png", "Reservation and guest account"], ["rw-housekeeping-dark.png", "Housekeeping (dark theme)"], ["rw-reports.png", "Reports"]],
    contribution: AUTHORSHIP,
    next: ["Connect one booking channel", "Card payments through a provider", "A pilot with a small guesthouse"],
  },
  {
    slug: "pipeline-ai",
    highlight: "The quarter is forecast against quota from live deals, lead scores show their reasons, and AI calls stay inside a monthly budget.",
    proof: "105 unit and integration tests, 11 browser tests, WCAG 2.1 AA checks on every screen.",
    name: "Pipeline AI",
    tagline: "Multi-tenant sales CRM with forecasting, automation and AI features that run on the server",
    status: ["s-live", "Live demo with fictional data · not used by a real company"],
    stack: ["React", "TypeScript", "Node.js", "SQLite", "OpenAI API", "Docker", "Playwright"],
    cover: { img: "pai-dashboard.png" },
    links: { live: "https://medamine004.github.io/pipeline-ai/", repo: "https://github.com/medamine004/pipeline-ai" },
    code: "Public repository (MIT licence).",
    problem:
      "Small B2B sales teams keep deals in spreadsheets, so nobody can say what will close this quarter, follow-ups are forgotten, and AI tools get pasted customer data with no record of what was sent or what it cost.",
    solution:
      "A CRM where companies, contacts, leads and deals live in one place, with custom pipelines, explainable lead scores, a quarterly forecast against quota, e-mail sequences and follow-up rules. AI (a deal coach, e-mail drafts and an assistant) is called only from the server, inside a monthly budget, and every call is metered. Each company's data is isolated from every other's.",
    architecture: `React app ─┬─ demo build: the same core running in the browser (local storage)
           └─ server build: REST + bearer token
                       │
Node.js server ─► HTTP layer (limits, CORS, CSP) ─► shared core (src/core)
                                                    ├─ SQLite (per-tenant records)
                                                    ├─ OpenAI API (server only, metered)
                                                    └─ SMTP (when configured)`,
    features: [
      "Pipelines with custom stages, a drag-and-drop board, stage history and lost reasons",
      "Quarter forecast by month in closed, commit, best case and pipeline against each rep's quota",
      "Lead scoring with visible reasons, and lead conversion in one transaction",
      "E-mail templates, multi-step sequences and follow-up rules that stop on reply or opt-out",
      "AI deal coach, AI e-mail drafts and an assistant with read-only tools, inside a monthly budget",
      "Administrator, manager and rep roles; audit log; CSV exports; light and dark themes",
      "REST API documented with OpenAPI 3.1; Docker image",
    ],
    evidence: [
      ["Automated tests", "105 Vitest tests (business rules on two databases, HTTP server, OpenAI and SMTP clients against local fakes, UI), 91% line coverage; 11 Playwright tests on desktop and phone"],
      ["Accessibility", "No axe-core WCAG 2.1 AA violations on 23 screens in light and dark"],
      ["CI", "Lint, types, tests, dependency audit, OpenAPI drift check, browser tests and a Docker smoke test on every push"],
      ["Not done", "No real OpenAI call or real e-mail delivery yet (no key or mail account used); not load-tested; no production deployment"],
    ],
    gallery: [["pai-pipeline.png", "Pipeline board"], ["pai-deal.png", "Deal page: stage path, signals and AI coach"], ["pai-reports.png", "Reports (dark theme)"], ["pai-ai-usage.png", "AI usage and cost"]],
    contribution: AUTHORSHIP,
    next: ["Run it with a real OpenAI key and measure cost per feature", "PostgreSQL store for larger teams", "Inbound e-mail to log replies automatically"],
  },
  {
    slug: "clinicflow",
    highlight: "Patients book online, staff run the day from one schedule, and clinical notes are only ever sent to practitioners.",
    proof: "87 unit and integration tests, 13 browser tests. Eight simultaneous requests for one slot: exactly one succeeds.",
    name: "ClinicFlow",
    tagline: "Clinic management: online booking, staff schedule, private clinical notes, billing and an audit log",
    status: ["s-live", "Live demo with fictional data · not used by a real clinic"],
    stack: ["React", "TypeScript", "Node.js", "SQLite", "zod", "Playwright"],
    cover: { img: "cf-dashboard.png" },
    links: { live: "https://medamine004.github.io/clinicflow/", repo: "https://github.com/medamine004/clinicflow" },
    code: "Public repository (MIT licence).",
    problem:
      "Small practices take bookings by phone, double-book practitioners, lose track of unpaid visits and cannot show who opened a patient's record.",
    solution:
      "Patients book a free time online and can cancel with a code. Staff get a day planner per practitioner, patient records, invoices numbered without gaps, reminders and reports. Clinical notes are only ever returned to practitioners, and every change or record opening is written to an append-only audit log.",
    architecture: `React app ─┬─ demo: the same ClinicService in the browser
           └─ REST API (node:http) ─► ClinicService (roles, validation, audit)
                                       └─ SQLite with versioned migrations`,
    features: [
      "Online booking that respects working hours, notice period and existing bookings",
      "Schedule per practitioner; completed and no-show recorded once a visit has started",
      "Clinical notes visible to practitioners only, enforced by the server",
      "Invoices from completed visits, one per visit, enforced by a unique database index",
      "Reports with table views; administrator, reception and practitioner roles",
    ],
    evidence: [
      ["Automated tests", "87 Vitest tests, including 8 simultaneous requests for one slot where exactly one succeeds; 13 Playwright tests on desktop and phone"],
      ["Accessibility", "axe-core WCAG 2.1 AA check of every staff page in light and dark"],
      ["Not done", "No SMS or e-mail provider (reminders are marked not sent); no online payments; not certified for health-data rules"],
    ],
    gallery: [["cf-schedule.png", "Day schedule per practitioner"], ["cf-patient-record.png", "Patient record"], ["cf-billing.png", "Invoices"]],
    contribution: AUTHORSHIP,
    next: ["Connect an SMS provider for reminders", "Hosting with encryption, backups and a compliance review"],
  },
  {
    slug: "stockpilot",
    highlight: "Tills keep selling without a connection. When they return, the server checks each sale, so the same last units are never sold twice.",
    proof: "67 unit and integration tests, 10 browser tests, including four devices overselling at once.",
    name: "StockPilot",
    tagline: "Offline-first inventory for a warehouse and shops, with sync that cannot oversell",
    status: ["s-live", "Live demo with fictional data · not used by a real business"],
    stack: ["React", "TypeScript", "Node.js", "SQLite", "Service worker", "Playwright"],
    cover: { img: "sp-dashboard.png" },
    links: { live: "https://medamine004.github.io/stockpilot/", repo: "https://github.com/medamine004/stockpilot" },
    code: "Public repository (MIT licence).",
    problem:
      "Shops lose their connection, and two tills selling the same last units offline leave the stock figures wrong once they reconnect.",
    solution:
      "Every device keeps a full copy of the data and queues its changes while offline. When it reconnects, the server re-checks each change: enough stock, no newer edit, correct order status. Refused changes are shown with the reason and every device ends with the server's figures. Reorder suggestions come from a statistical forecast that shows its working.",
    architecture: `Each device: React UI ─► replica (local copy + outbox)
        │ push queued operations / pull changes since cursor
        ▼
Node HTTP API (auth, roles) ─► SyncEngine (one transaction per operation,
                               idempotent, stock never below zero) ─► SQLite`,
    features: [
      "Works offline; changes marked \"Not synced\" until the server accepts them",
      "Stock per warehouse and shop; transfers that are never half-applied",
      "Suppliers and purchase orders, received into stock at the delivery location",
      "Barcode lookup with the camera or a scanner; reorder suggestions per supplier",
      "Forecast by exponential smoothing that leaves out stock-out days (statistics, not AI)",
    ],
    evidence: [
      ["Automated tests", "67 Vitest tests, including four devices against the real server overselling at once, lost answers and replayed requests; 10 Playwright tests"],
      ["Accessibility", "axe-core WCAG 2.1 AA check of every page in light and dark"],
      ["Not done", "No accounting or point-of-sale link; purchase orders received in full only; not tested with very large catalogues"],
    ],
    gallery: [["sp-sync-lab.png", "Sync lab: a sale refused after two devices sold offline"], ["sp-product-forecast.png", "Forecast explained on a product page"], ["sp-reorder.png", "Reorder plan"]],
    contribution: AUTHORSHIP,
    next: ["Partial deliveries and supplier returns", "A point-of-sale integration"],
  },
];
