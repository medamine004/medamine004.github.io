// Services and hiring content. No prices, clients or results are stated because none are verified.
export const services = [
  { id: "systems", h: "Business systems", who: "For teams running sales, stock or operations in spreadsheets.",
    p: "A web application built around how your team works: roles and permissions, dashboards, exports, and a history of who changed what.",
    get: ["Web app and REST API", "Database with migrations and a backup guide", "Automated tests and a deployment you control"],
    proof: ["pipeline-ai", "stockpilot"] },
  { id: "booking", h: "Booking and scheduling", who: "For hotels, clinics, salons and venues.",
    p: "Online booking that cannot double-book, connected to the schedule, the invoices and the reports your staff use.",
    get: ["Public booking pages", "Staff schedule and roles", "Invoices and reports from the same records"],
    proof: ["riwaq", "clinicflow", "campus-booking"] },
  { id: "mobile", h: "Mobile apps", who: "For businesses whose customers or staff work from a phone.",
    p: "Flutter apps with Firebase or your own API behind them, including offline use, QR codes, push notifications and Arabic right-to-left screens.",
    get: ["Flutter app for Android, with iOS from the same code", "Back end and security rules", "Release builds and store preparation"],
    proof: ["loyalty-club", "discover-tunisia"] },
  { id: "ai", h: "AI features with limits", who: "For products that need AI to be useful and predictable.",
    p: "Assistants, drafting and extraction that run on your server, answer only from your data, keep to a budget and leave a record of every call.",
    get: ["Server-side integration with OpenAI or Claude", "Structured output checked before use", "Usage, cost limits and an evaluation set"],
    proof: ["ai-receptionist-platform", "pipeline-ai"] },
  { id: "api", h: "APIs and integrations", who: "For companies whose systems do not talk to each other.",
    p: "A documented API or a sync between existing tools, designed for lost connections, repeated messages and two people editing at once.",
    get: ["REST API with an OpenAPI document", "Sync with retry and conflict handling", "Webhooks, imports and exports"],
    proof: ["stockpilot", "pipeline-ai"] },
  { id: "capacity", h: "Work packages for software teams", who: "For agencies and product teams short of hands.",
    p: "One defined piece of your roadmap, delivered in your repository, to your conventions, with tests and a pull request your team can review.",
    get: ["Agreed scope and acceptance checks", "Pull requests in your workflow", "Clear disclosure of AI-assisted code"],
    proof: ["clinicflow", "pipeline-ai"] },
];
export const steps = [
  ["Describe the problem", "You send a few lines about what is going wrong today. I reply with questions."],
  ["Agree the scope", "A short written specification: what gets built, what does not, how we will know it works, and a quote for that scope."],
  ["Build in visible pieces", "Each piece is deployed to a private preview, so you click through working software instead of reading status reports."],
  ["Test and hand over", "You receive the code, the test results, the setup guide and an honest list of what is not done."],
];
export const notFit = ["Certified medical, banking or safety-critical systems", "Round-the-clock support with guaranteed response times", "Projects that need a registered company or a large team as the supplier", "Copying another company's product or brand"];
export const zones = [["London", "same time or 1 hour behind me"], ["Paris, Berlin", "same time in winter, 1 hour ahead in summer"], ["Riyadh, Doha, Kuwait", "2 hours ahead of me"], ["Dubai", "3 hours ahead of me"], ["New York, Toronto", "5 or 6 hours behind me"]];
export const faq = [
  ["Do you use AI to write code?", "Yes, and I say so. AI coding agents write most of the code. I define the requirements, make the product and architecture decisions, and supervise testing and review. If your company restricts AI tools, tell me before we agree a scope."],
  ["Are you a company?", "No. I work as an independent developer. If your purchasing rules need a registered supplier, tell me early so we do not waste your time."],
  ["Are these projects used by real customers?", "The digital menu sites are published for venues. The larger products are my own work with fictional demo data, and each case study says so."],
  ["How much time do you have?", "I am finishing my Licence (expected 2027). We agree weekly hours and dates before the work starts."],
  ["Who owns the code?", "Ownership is settled in the written agreement before work starts. Third-party libraries keep their own licences."],
];
