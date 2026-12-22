// Architecture layers, data model and API summary per product, taken from each repository's own code and docs.
export const tech = {
  riwaq: {
    layers: [
      ["Browser", [["Guest booking", "Three languages, live availability, cancellation code"], ["Hotel app", "Calendar, front desk, housekeeping, rates, reports"], ["Demo host", "The same core on PostgreSQL compiled to WebAssembly"]], "REST with a bearer token"],
      ["Node.js server", [["HTTP layer", "Sign-in, body limits, rate limits, CORS allow-list"], ["Shared core", "Services, permissions, validation, route table"]], "One transaction per request, with the hotel id set in the database session"],
      ["Data", [["PostgreSQL", "Exclusion constraint, row-level security, append-only triggers"]]],
      ["Outside services", [["OpenAI API", "Reply drafts, only when the server has a key"]]],
    ],
    data: [["reservations", "Room and stay dates; an exclusion constraint makes overlapping stays impossible"], ["reservation_nights", "The price agreed for each night, kept when rates change later"], ["folio_lines", "Charges, payments and refunds; append-only, so a mistake is corrected with a new line"], ["invoices", "Gap-free numbers; triggers refuse any change"], ["Tenant rule", "A row-level security policy on each hotel's tables limits every query to one hotel"]],
    api: { text: "The OpenAPI 3.1 document is generated from the route table, and CI fails if the committed copy is out of date.", link: ["OpenAPI document", "https://github.com/medamine004/riwaq/blob/main/docs/openapi.json"] },
  },
  "pipeline-ai": {
    layers: [
      ["Browser", [["React app", "Hash router, own design system, SVG charts"], ["Demo host", "The same core with an in-memory store, for the public demo"]], "REST with a bearer token"],
      ["Node.js server", [["HTTP layer", "Body limits, CORS allow-list, rate limits, CSP"], ["Shared core", "Services, permissions, schemas, route table"], ["Scheduler", "Sequences and follow-up rules, every minute"]], "Every call carries the tenant id"],
      ["Data", [["SQLite", "Records keyed by tenant and id; schema versions"]], "Server only, when configured"],
      ["Outside services", [["OpenAI API", "Budget checked before, usage recorded after"], ["SMTP server", "Without one, e-mails are marked Not sent"]]],
    ],
    data: [["Records", "Companies, contacts, leads, deals, tasks and activities as JSON documents keyed by (tenant, id), with indexes on filtered fields"], ["Versions", "Each record carries a version; a stale edit gets 409 Conflict"], ["Sessions", "Tokens stored only as digests; passwords with salted scrypt"], ["AI usage", "User, feature, model, tokens, cost, latency and outcome of every call"]],
    api: { text: "The OpenAPI 3.1 document is generated from the route table, and CI fails if the committed copy is out of date.", link: ["OpenAPI document", "https://github.com/medamine004/pipeline-ai/blob/main/docs/openapi.json"] },
  },
  clinicflow: {
    layers: [
      ["Browser", [["Public booking", "Service, time, details, cancellation code"], ["Staff app", "Schedule, patients, billing, reports, audit"]], "REST with a bearer token"],
      ["Node.js server", [["Router", "Sign-in, rate limits, error mapping"], ["ClinicService", "Roles, validation, transactions, audit"], ["Domain rules", "Slots, invoice numbers, reminders: pure functions"]], "BEGIN IMMEDIATE transactions"],
      ["Data", [["SQLite", "Versioned migrations; triggers keep the audit table append-only"]]],
    ],
    data: [["appointments", "Times per practitioner; re-read inside the booking transaction"], ["patients and notes", "Notes live in their own table with their own permission"], ["invoices", "Gap-free numbers per year; a unique index allows one live invoice per visit"], ["audit", "UPDATE and DELETE rejected by database triggers"]],
    api: { rows: [["Public", "GET /api/slots · POST /api/appointments · POST /api/appointments/:id/cancel"], ["Schedule", "GET /api/v2/schedule · POST /api/v2/appointments · POST /api/v2/appointments/:id/reschedule"], ["Patients", "GET, POST /api/v2/patients · POST /api/v2/patients/:id/notes"], ["Billing", "GET, POST /api/v2/invoices · POST /api/v2/invoices/:id/pay · POST /api/v2/invoices/:id/void"]], link: ["Full endpoint list", "https://github.com/medamine004/clinicflow#rest-api"] },
  },
  stockpilot: {
    layers: [
      ["Each device", [["React app", "Works from local data"], ["Replica", "Local copy of the data and a queue of changes"], ["Service worker", "Opens the app with no network"]], "Push queued changes, pull what changed since the last sync"],
      ["Node.js server", [["HTTP API", "Sign-in, roles, limits"], ["Sync engine", "One transaction per change; repeats are recognised by id"]], "BEGIN IMMEDIATE transactions"],
      ["Data", [["SQLite", "Movements, versioned records and a numbered change log"]]],
    ],
    data: [["movements", "Append-only lines per product and location; stock is always their sum"], ["records", "Products, suppliers, locations and orders, each with a version"], ["applied_ops", "Ids of changes already applied, so a retry cannot count twice"], ["changes", "Numbered log that devices read from their last position"]],
    api: { rows: [["Sync", "POST /api/v1/push (up to 200 changes) · GET /api/v1/pull?since=n"], ["Session", "POST /api/v1/auth/login · POST /api/v1/auth/logout · GET /api/v1/auth/me"], ["Users", "GET, POST /api/v1/users · PATCH /api/v1/users/:id"]], link: ["API details", "https://github.com/medamine004/stockpilot#api"] },
  },
};
