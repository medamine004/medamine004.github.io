// Generates the static portfolio into ../site. Run: node build.mjs
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { person, projects, skills } from "./projects.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "..");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const head = (title, desc, depth) => `<!DOCTYPE html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0b0d12">
<link rel="icon" href="${depth}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${depth}assets/style.css">
<script>document.documentElement.classList.remove('no-js');try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t;else if(matchMedia('(prefers-color-scheme: light)').matches)document.documentElement.dataset.theme='light'}catch(e){}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>`;

const header = (depth) => `
<header class="top"><div class="wrap">
  <a class="brand" href="${depth}index.html" aria-label="Home"><span class="mark" aria-hidden="true">MA</span>Med Amine Labaoui</a>
  <button class="icon-btn menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="nav">☰</button>
  <nav class="main" id="nav" aria-label="Main">
    <a href="${depth}index.html#work">Work</a>
    <a href="${depth}index.html#skills">Skills</a>
    <a href="${depth}index.html#about">About</a>
    <a href="${depth}index.html#contact">Contact</a>
  </nav>
  <button class="icon-btn theme-btn" aria-label="Switch light or dark theme">◐</button>
</div></header>`;

const footer = (depth) => `
<footer><div class="wrap">
  <span>© 2026 ${esc(person.name)} · ${esc(person.location)}</span>
  <span><a href="${person.github}">GitHub</a> · <a href="mailto:${person.email}">${person.email}</a></span>
</div></footer>
<script src="${depth}assets/main.js" defer></script>
</body></html>`;

const tags = (arr) => `<div class="tags">${arr.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`;
const status = (s) => `<span class="status ${s[0]}">${esc(s[1])}</span>`;

const cover = (p, depth) => {
  if (p.cover.phone) return `<div class="shot phone">${p.cover.phone.map((f) => `<img src="${depth}assets/img/${f}" alt="${esc(p.name)} screenshot" loading="lazy">`).join("")}</div>`;
  if (p.cover.img) return `<div class="shot"><img src="${depth}assets/img/${p.cover.img}" alt="${esc(p.name)} screenshot" loading="lazy"></div>`;
  return `<div class="shot" style="display:grid;place-items:center;font-size:34px;font-weight:700;background:linear-gradient(135deg,color-mix(in srgb,var(--accent) 25%,var(--card-2)),var(--card-2))">${esc(p.cover.text)}</div>`;
};

const card = (p) => `
<article class="card reveal">
  ${cover(p, "")}
  <div class="body">
    ${status(p.status)}
    <h3>${esc(p.name)}</h3>
    ${p.team ? `<span class="badge-team">${esc(p.team)}</span>` : ""}
    <p>${esc(p.tagline)}</p>
    ${tags(p.stack.slice(0, 6))}
    <a class="more" href="projects/${p.slug}.html">Read the case study →</a>
  </div>
</article>`;

// ---------- index ----------
const index = `${head(`${person.name} · Full-Stack Developer`, "Full-stack developer in Tunisia building web, mobile and AI-assisted business software. Available for remote projects.", "")}
${header("")}
<main id="main">
<section class="hero" style="border-top:0"><div class="wrap">
  <span class="eyebrow"><span class="dot" aria-hidden="true"></span>Available for remote projects</span>
  <h1>I build <span class="grad">web, mobile and AI</span> software for real businesses.</h1>
  <p class="lead">I'm ${esc(person.name)}, a full-stack developer based in Tunisia. I design and ship multi-tenant platforms, Flutter apps, Firebase and PHP back ends, and AI features, working with AI coding agents and documenting exactly what is tested and what is not.</p>
  <div class="cta">
    <a class="btn primary" href="#work">See my work</a>
    <a class="btn" href="mailto:${person.email}">Email me</a>
    <a class="btn" href="${person.github}">GitHub</a>
  </div>
  <div class="facts">
    <span><b>Based in</b> Tunisia (UTC+1)</span>
    <span><b>Works in</b> Arabic, French, English</span>
    <span><b>Focus</b> SaaS, mobile, automation, AI integration</span>
  </div>
</div></section>

<section id="work"><div class="wrap">
  <div class="sec-head"><div><div class="kicker">Selected work</div><h2>Projects</h2>
  <p class="sub">Each case study states the project's real status, what was tested, and what my role was.</p></div></div>
  <div class="grid">${projects.map(card).join("")}</div>
</div></section>

<section id="skills"><div class="wrap">
  <div class="sec-head"><div><div class="kicker">Toolbox</div><h2>Skills, backed by projects</h2>
  <p class="sub">Only technologies used in the projects on this page.</p></div></div>
  <div class="skills">${skills.map((s) => `<div class="skill reveal"><h3>${esc(s.h)}</h3><ul>${s.items.map((i) => `<li class="tag">${esc(i)}</li>`).join("")}</ul><div class="src">Used in: ${esc(s.src)}</div></div>`).join("")}</div>
</div></section>

<section id="about"><div class="wrap two">
  <div>
    <div class="kicker">About</div><h2>How I work</h2>
    <p class="sub">I start from the business problem, write a clear specification, and build in small, verified phases. I use AI coding agents (such as Claude Code) to write much of the code. My job is to define what gets built, make the architecture and product decisions, review the output, and test it before anything ships. Every project keeps an honest status file: what works, what was tested, what is still missing.</p>
    <p class="sub">I'm also studying Management of Information Systems at ISAEG and lead the regional office of a Tunisian non-profit association.</p>
  </div>
  <div class="panel reveal">
    <h3>What I can help with</h3>
    <ul class="list">
      <li>Web platforms and dashboards for small and mid-size businesses</li>
      <li>Flutter mobile apps with Firebase</li>
      <li>Integrations between existing systems and APIs</li>
      <li>AI features with guard-rails: assistants that only use your data</li>
      <li>Arabic right-to-left, French and English interfaces</li>
    </ul>
  </div>
</div></section>

<section id="contact"><div class="wrap">
  <div class="kicker">Contact</div><h2>Let's talk about your project</h2>
  <p class="sub">I work remotely with clients in Europe, North America, the Gulf and Africa. Tell me about the problem you want to solve; I'll reply with questions, not a sales pitch.</p>
  <div class="contact-row">
    <a class="btn primary" href="mailto:${person.email}">${person.email}</a>
    <a class="btn" href="${person.github}">github.com/medamine004</a>
  </div>
</div></section>
</main>
${footer("")}`;

fs.writeFileSync(path.join(out, "index.html"), index);

// ---------- case studies ----------
fs.mkdirSync(path.join(out, "projects"), { recursive: true });
for (const p of projects) {
  const gal = p.gallery.length
    ? `<h2>Screenshots</h2><div class="gallery${p.phones ? " phones" : ""}">${p.gallery.map(([f, c]) => `<figure><img src="../assets/img/${f}" alt="${esc(c)}" loading="lazy"><figcaption>${esc(c)}</figcaption></figure>`).join("")}</div>
       <p class="note">Screenshots from the project's own test runs, with demo data.</p>`
    : "";
  const html = `${head(`${p.name} · Case study · ${person.name}`, p.tagline, "../")}
${header("../")}
<main id="main" class="cs"><div class="wrap">
  <div class="cs-hero">
    <a class="back" href="../index.html#work">← All projects</a>
    ${status(p.status)}
    <h1>${esc(p.name)}</h1>
    <p class="lead">${esc(p.tagline)}</p>
    ${tags(p.stack)}
  </div>
  <dl class="meta">
    <div><dt>Status</dt><dd>${esc(p.status[1])}</dd></div>
    <div><dt>Role</dt><dd>${esc(p.team || "Solo · built with AI coding agents")}</dd></div>
    <div><dt>Code</dt><dd>${esc(p.code)}</dd></div>
  </dl>
  <h2>The problem</h2><p>${esc(p.problem)}</p>
  <h2>The solution</h2><p>${esc(p.solution)}</p>
  <h2>Architecture</h2><pre class="arch">${esc(p.architecture)}</pre>
  <h2>Main features</h2><ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
  <h2>Evidence and current status</h2>
  <table class="t"><tbody>${p.evidence.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>
  ${gal}
  <h2>My contribution</h2><div class="callout">${esc(p.contribution)}</div>
  <h2>What comes next</h2><ul>${p.next.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
  <p style="margin:48px 0 72px"><a class="btn primary" href="mailto:${person.email}?subject=${encodeURIComponent("About " + p.name)}">Ask me about this project</a></p>
</div></main>
${footer("../")}`;
  fs.writeFileSync(path.join(out, "projects", p.slug + ".html"), html);
}

// 404 page
fs.writeFileSync(path.join(out, "404.html"), `${head("Page not found · " + person.name, "Page not found", "/")}
${header("/")}
<main id="main"><section class="hero" style="border-top:0"><div class="wrap"><h1>Page not found</h1><p class="lead">This page doesn't exist.</p><a class="btn primary" href="/">Back to the portfolio</a></div></section></main>
${footer("/")}`);
console.log("built", projects.length, "case studies");
