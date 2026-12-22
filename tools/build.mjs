// Generates the static portfolio into the repository root. Run: node tools/build.mjs
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
import { person, projects as earlier, skills } from "./projects.mjs";
import { products } from "./products.mjs";
import { tech } from "./tech.mjs";
import { services, steps, notFit, zones, faq } from "./services.mjs";

const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, "..");
const sizes = JSON.parse(fs.readFileSync(path.join(here, "image-sizes.json"), "utf8"));
const seconds = JSON.parse(fs.readFileSync(path.join(here, "video-lengths.json"), "utf8"));
const projects = [...products, ...earlier], bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const SITE = person.site, CV = "assets/Med-Amine-Labaoui-CV.pdf", contact = `mailto:${person.email}`;
const webp = (f) => f.replace(/\.(png|jpe?g)$/, ".webp");
const img = (f, alt, d, attrs = 'loading="lazy"') => { const w = webp(f), s = sizes[w]; return `<img src="${d}assets/img/${w}" alt="${esc(alt)}" ${s ? `width="${s[0]}" height="${s[1]}"` : ""} ${attrs}>`; };
const hasVideo = (p) => fs.existsSync(path.join(out, "assets/video", p.slug + ".mp4"));
const v = Date.now().toString(36);

// Stud pattern: nested horseshoe arches, as nailed onto Tunisian doors.
const studs = () => {
  const pts = [], cx = 210, cy = 215;
  for (let r = 0; r < 6; r++) {
    const R = 190 - r * 30, n = Math.round((Math.PI * 1.16 * R) / 17);
    for (let i = 0; i <= n; i++) { const a = Math.PI * -.08 + (Math.PI * 1.16 * i) / n; pts.push([cx + R * Math.cos(a), cy - R * Math.sin(a), r]); }
    const x = R * Math.cos(Math.PI * -.08), y0 = cy - R * Math.sin(Math.PI * -.08);
    for (let y = y0 + 17; y < 520; y += 17) pts.push([cx + x, y, r], [cx - x, y, r]);
  }
  return `<svg class="studs" viewBox="0 0 420 520" aria-hidden="true" focusable="false">${pts.map(([x, y, r]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r % 2 ? 3 : 4.6}" class="r${r}"/>`).join("")}</svg>`;
};

const head = (title, desc, d, page = {}) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(person.name)}">
${page.path !== undefined ? `<link rel="canonical" href="${SITE}${page.path}">\n<meta property="og:url" content="${SITE}${page.path}">` : ""}
${page.image ? `<meta property="og:image" content="${SITE}assets/img/${page.image}">\n<meta name="twitter:card" content="summary_large_image">` : ""}
${page.noindex ? '<meta name="robots" content="noindex">' : ""}
<meta name="theme-color" content="#0b45b8">
<link rel="icon" href="${d}assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${d}assets/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${d}assets/style.css?${v}">
<script>try{var t=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t}catch(e){}</script>
${page.ld ? `<script type="application/ld+json">${JSON.stringify(page.ld)}</script>` : ""}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>`;

const door = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 32V15a12 12 0 0 1 24 0v17z"/><g>${[[16, 9], [10.4, 12], [21.6, 12], [9, 18.5], [23, 18.5], [9, 25], [23, 25]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8"/>`).join("")}</g></svg>`;
const nav = [["work", "index.html#work", "Work"], ["services", "services.html", "Services"], ["method", "index.html#method", "Method"], ["hire", "hire.html", "Hire me"]];
const header = (d, on = "") => `
<header class="top"><div class="wrap">
  <a class="brand" href="${d}index.html">${door}${esc(person.name)}</a>
  <button class="icon-btn menu-btn" aria-label="Menu" aria-expanded="false" aria-controls="nav"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14"/></svg></button>
  <nav class="main" id="nav" aria-label="Main">${nav.map(([k, h, t]) => `<a href="${d}${h}"${k === on ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
  <button class="icon-btn theme-btn" aria-label="Switch light or dark theme"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path class="half" d="M10 3.5a6.5 6.5 0 0 1 0 13z"/></svg></button>
</div></header>`;
const footer = (d) => `
<footer><div class="wrap">
  <p><b>${esc(person.name)}</b><br>Full-stack developer, Tunisia</p>
  <p><a href="${contact}">${person.email}</a><br><a href="${person.github}">github.com/medamine004</a></p>
  <p><a href="${d}services.html">Services</a><br><a href="${d}hire.html">Hire me</a><br><a href="${d}${CV}" download>CV (PDF)</a></p>
  <p class="small">This site was built with an AI coding assistant under my direction. Demo data in every product is fictional.</p>
</div></footer>
<script src="${d}assets/main.js?${v}" defer></script>
</body></html>`;

const tags = (a) => `<ul class="tags" aria-label="Technologies">${a.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
const status = (s) => `<p class="status ${s[0]}">${esc(s[1])}</p>`;
const video = (p, d) => `<div class="video"><video controls muted playsinline preload="none" poster="${d}assets/img/${webp(p.cover.img)}" aria-label="${esc(p.name)} walkthrough, ${seconds[p.slug]} seconds, captions on screen, no sound"><source src="${d}assets/video/${p.slug}.mp4" type="video/mp4"></video></div>`;
const band = (d, h = "Have a problem software should fix?") => `<section class="band"><div class="wrap"><div><h2>${h}</h2><p>Write a few lines about it. I reply with questions first.</p></div><p class="row"><a class="btn sun" href="${d}hire.html#brief">Write a project brief</a><a class="btn line" href="${contact}">Email me</a></p></div></section>`;

const feature = (p) => `
<article class="feature">
  <div class="media">${hasVideo(p) ? video(p, "") : img(p.cover.img, p.name + " screenshot", "")}</div>
  <div class="text">
    <h3><a href="projects/${p.slug}.html">${esc(p.name)}</a></h3>
    <p class="big">${esc(p.tagline)}.</p>
    <p>${esc(p.highlight)}</p>
    <p class="proof">${esc(p.proof)}</p>
    ${tags(p.stack)}
    <p class="row"><a class="btn" href="${p.links.live}" aria-label="Open the demo of ${esc(p.name)}">Open the demo</a><a class="btn line" href="projects/${p.slug}.html" aria-label="Case study: ${esc(p.name)}">Case study</a><a class="txt" href="${p.links.repo}" aria-label="Code of ${esc(p.name)} on GitHub">Code</a></p>
  </div>
</article>`;
const other = (p) => `
<li><a class="thumb${p.cover.phone ? " phone" : ""}" href="projects/${p.slug}.html" tabindex="-1" aria-hidden="true">${p.cover.text ? `<span lang="ar">${esc(p.cover.text.split(" · ")[0])}</span>` : img(p.cover.img || p.cover.phone[0], "", "")}</a>
  <div><h3><a href="projects/${p.slug}.html">${esc(p.name)}</a></h3><p>${esc(p.tagline)}.</p>${status(p.status)}</div></li>`;

// ---------- home ----------
const ld = { "@context": "https://schema.org", "@type": "Person", name: person.name, jobTitle: "Full-Stack Developer", url: SITE, sameAs: [person.github], address: { "@type": "PostalAddress", addressCountry: "TN" }, knowsLanguage: ["ar", "fr", "en"] };
const li = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join("")}</ul>`;
fs.writeFileSync(path.join(out, "index.html"), `${head(`${person.name} · Full-Stack Developer in Tunisia`, "Full-stack developer in Tunisia. SaaS, back-end systems, mobile apps and AI features, with live demos, public code and published test results.", "", { path: "", image: "rw-calendar.png", ld })}
${header("")}
<main id="main">
<section class="hero"><div class="wrap">
  <div class="say">
    <h1>Business software you can test before you hire me.</h1>
    <p class="lead">I'm ${esc(person.name)}, a full-stack developer in Tunisia. I build SaaS products, back-end systems and mobile apps with AI coding agents, and I publish what was tested and what was not.</p>
    <p class="row"><a class="btn sun" href="#work">Try the live demos</a><a class="btn line" href="hire.html">Hire me</a></p>
  </div>
  <div class="door">${studs()}</div>
</div></section>
<section id="work"><div class="wrap">
  <h2>${["", "One", "Two", "Three", "Four", "Five"][products.length]} products, open to try</h2>
  <p class="sub">Each runs in your browser with fictional data. The code is public, and the videos show the real product.</p>
  ${products.map(feature).join("")}
  <h2 class="gap">Other projects</h2>
  <p class="sub">Client-side, university and private work. Each page gives the real status and my part in it.</p>
  <ul class="others">${earlier.map(other).join("")}</ul>
</div></section>
<section id="method" class="wash"><div class="wrap">
  <h2>How I work with AI agents</h2>
  <p class="sub">AI agents write most of the code. Here is who does what, so you know what you are buying.</p>
  <div class="split">
    <div><h3>I do</h3>${li(["Define the problem, the users and the requirements", "Make the product and architecture decisions", "Set the acceptance checks for each phase", "Supervise testing and review, and decide what ships", "Answer for the result and for what is still missing"])}</div>
    <div><h3>AI agents do</h3>${li(["Write most of the application code", "Write and run the automated tests", "Draft documentation, diagrams and migrations", "Run accessibility, security and dependency checks", "Get named as co-author in the public repositories"])}</div>
  </div>
  <p class="aside">You do not have to take my word for the tests. They run on GitHub for every change to the public products, and the results are open to read.</p>
</div></section>
<section id="skills"><div class="wrap">
  <h2>What I build with</h2>
  <p class="sub">Only technologies used in the projects on this site.</p>
  <dl class="skills">${skills.map((s) => `<div><dt>${esc(s.h)}</dt><dd>${esc(s.items.join(", "))}<span>${esc(s.src)}</span></dd></div>`).join("")}</dl>
</div></section>
<section id="about" class="wash"><div class="wrap narrow">
  <h2>About me</h2>
  <p>I'm studying for a Licence in Business Information Systems at ISAE Gafsa (expected 2027). I have completed three internships at Tunisie Telecom in telecommunications and network infrastructure, and I lead the regional office of a Tunisian non-profit association.</p>
  <p>I work in Arabic, French and English, and I'm available for remote projects with companies in Europe, the Gulf, North America and Africa.</p>
  <p class="row"><a class="btn" href="${CV}" download>Download CV (PDF)</a><a class="txt" href="${person.github}">GitHub profile</a></p>
</div></section>
${band("")}
</main>${footer("")}`);

// ---------- services ----------
fs.writeFileSync(path.join(out, "services.html"), `${head(`Services · ${person.name}`, "Business systems, booking, mobile apps, AI features, APIs and work packages for software teams, each linked to a project you can inspect.", "", { path: "services.html", image: "sp-dashboard.png" })}
${header("", "services")}
<main id="main">
<section class="phead"><div class="wrap"><h1>Services</h1><p class="lead">Six kinds of work I take on. Each one links to something I have already built, so you can judge the quality before we talk.</p></div></section>
<section><div class="wrap">
  ${services.map((s) => `<article class="service" id="${s.id}"><div><h2>${s.h}</h2><p class="who">${s.who}</p></div><div><p>${s.p}</p><h3>What you receive</h3>${li(s.get)}<h3>See it in</h3><p class="refs">${s.proof.map((k) => bySlug[k]).filter(Boolean).map((p) => `<a href="projects/${p.slug}.html">${esc(p.name)}</a>`).join("")}</p></div></article>`).join("")}
</div></section>
<section class="wash"><div class="wrap">
  <h2>How a project runs</h2>
  <ol class="steps">${steps.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join("")}</ol>
</div></section>
<section><div class="wrap narrow"><h2>What I turn down</h2><p>I would rather say no early than disappoint you later.</p>${li(notFit)}</div></section>
${band("")}
</main>${footer("")}`);

// ---------- hire ----------
const kinds = ["A new product", "An improvement to an existing system", "A work package for my team", "A remote role"];
fs.writeFileSync(path.join(out, "hire.html"), `${head(`Hire me · ${person.name}`, "Hire a full-stack developer in Tunisia for a project, a work package or remote work. Prepare a brief in two minutes.", "", { path: "hire.html", image: "pai-dashboard.png" })}
${header("", "hire")}
<main id="main">
<section class="phead"><div class="wrap"><h1>Hire me</h1><p class="lead">For a whole project, one work package inside your team, or a remote role. I'm based in Tunisia (UTC+1) and work in English, French and Arabic.</p></div></section>
<section id="brief"><div class="wrap cols">
  <div>
    <h2>Write a project brief</h2>
    <p class="sub">This page sends and stores nothing. It turns your answers into a clear message that you can copy into an e-mail.</p>
    <form id="brief-form" novalidate>
      <fieldset><legend>What do you need?</legend><div class="opts">${kinds.map((o, i) => `<label><input type="radio" name="kind" value="${o}"${i ? "" : " checked"}><span>${o}</span></label>`).join("")}</div></fieldset>
      <label for="problem">What is going wrong today?</label><textarea id="problem" name="problem" rows="5" required aria-describedby="problem-hint problem-err"></textarea>
      <p class="hint" id="problem-hint">For example: three shops share stock in one spreadsheet and it is wrong every evening.</p><p class="err" id="problem-err" role="alert"></p>
      <label for="users">Who will use it?</label><input id="users" name="users" type="text" autocomplete="off">
      <label for="when">When do you need it?</label><select id="when" name="when"><option>Not decided yet</option><option>Within a month</option><option>In one to three months</option><option>Later than three months</option></select>
      <label for="who">Your name and company</label><input id="who" name="who" type="text" autocomplete="name">
      <p class="row"><button class="btn" type="submit">Prepare my message</button></p>
    </form>
    <div id="brief-result" hidden>
      <label for="brief-text">Your message</label><textarea id="brief-text" rows="10"></textarea>
      <p class="row"><button class="btn" type="button" id="copy-brief">Copy the message</button><a class="btn line" href="${contact}">Start an e-mail to me</a></p>
      <p id="brief-status" role="status"></p>
    </div>
    <noscript><p>The form needs JavaScript. You can write to <a href="${contact}">${person.email}</a>.</p></noscript>
  </div>
  <aside aria-label="Contact details"><h2>Or write directly</h2><p><a href="${contact}">${person.email}</a></p>
    <h2>For recruiters</h2><p><a href="${CV}" download>CV in English (PDF)</a><br><a href="${person.github}">Code on GitHub</a></p>
    <h2>Time difference</h2><table><tbody>${zones.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join("")}</tbody></table></aside>
</div></section>
<section class="wash"><div class="wrap narrow"><h2>Questions companies ask</h2>${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></section>
</main>${footer("")}`);

// ---------- case studies ----------
fs.mkdirSync(path.join(out, "projects"), { recursive: true });
const layers = (L) => `<div class="layers">${L.map(([name, nodes, link]) => `<div class="layer"><h3>${esc(name)}</h3><div class="nodes">${nodes.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("")}</div></div>${link ? `<p class="link">${esc(link)}</p>` : ""}`).join("")}</div>`;
const table = (rows, cls = "") => `<table class="t ${cls}"><tbody>${rows.map(([k, x, c]) => `<tr${c ? ` class="${c}"` : ""}><th scope="row">${esc(k)}</th><td>${x}</td></tr>`).join("")}</tbody></table>`;
projects.forEach((p, i) => {
  const t = tech[p.slug], next = projects[(i + 1) % projects.length];
  const og = p.cover.img || (p.cover.phone && p.cover.phone[0].replace(/^(dt-.*)\.webp$/, "$1.png")) || "";
  fs.writeFileSync(path.join(out, "projects", p.slug + ".html"), `${head(`${p.name} · Case study · ${person.name}`, p.tagline, "../", { path: `projects/${p.slug}.html`, image: og })}
${header("../", "work")}
<main id="main" class="cs">
<section class="phead"><div class="wrap"><h1>${esc(p.name)}</h1><p class="lead">${esc(p.tagline)}.</p>${status(p.status)}
${p.links ? `<p class="row"><a class="btn sun" href="${p.links.live}">Open the live demo</a><a class="btn line" href="${p.links.repo}">Code on GitHub</a></p>` : ""}</div></section>
<div class="wrap">
  ${hasVideo(p) ? `<div class="lift">${video(p, "../")}<p class="cap">${seconds[p.slug]}-second walkthrough recorded in the live demo. Captions are on screen; there is no sound.</p></div>` : p.cover.img ? `<div class="lift">${img(p.cover.img, p.name + " screenshot", "../", "")}</div>` : ""}
  <div class="pair"><section><h2>The problem</h2><p>${esc(p.problem)}</p></section><section><h2>The solution</h2><p>${esc(p.solution)}</p></section></div>
  <section><h2>Main features</h2><ul class="ticks">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></section>
  ${p.gallery.length ? `<section><h2>Screenshots</h2><div class="gallery${p.phones ? " phones" : ""}">${p.gallery.map(([f, c]) => `<figure>${img(f, c, "../")}<figcaption>${esc(c)}</figcaption></figure>`).join("")}</div><p class="cap">From the running product, with demo data.</p></section>` : ""}
  <section><h2>Architecture</h2>${t ? layers(t.layers) : `<pre class="arch" tabindex="0" role="region" aria-label="Architecture diagram, scrolls sideways on small screens">${esc(p.architecture)}</pre>`}</section>
  ${t ? `<section><h2>Data model</h2>${table(t.data.map(([k, x]) => [k, esc(x)]))}</section>
  <section><h2>API</h2>${t.api.text ? `<p>${esc(t.api.text)}</p>` : ""}${t.api.rows ? table(t.api.rows.map(([k, x]) => [k, x.split(" · ").map((e) => `<code>${esc(e)}</code>`).join("")])) : ""}<p><a href="${t.api.link[1]}">${t.api.link[0]}</a></p></section>` : ""}
  <section><h2>Evidence and status</h2>${table([...p.evidence.map(([k, x]) => [k, esc(x), /^Not/.test(k) ? "not" : ""]), ["Code", `${p.links ? `<a href="${p.links.repo}">${esc(p.links.repo.replace("https://", ""))}</a>. ` : ""}${esc(p.code)}`]])}</section>
  <div class="pair"><section><h2>My part</h2>${p.team ? `<p><b>${esc(p.team)}.</b></p>` : ""}<p>${esc(p.contribution)}</p>${tags(p.stack)}</section><section><h2>What comes next</h2>${li(p.next.map(esc))}</section></div>
  <p class="nextp">Next project: <a href="${next.slug}.html">${esc(next.name)}</a></p>
</div>
${band("../", "Need something like this?")}
</main>${footer("../")}`);
});

fs.writeFileSync(path.join(out, "404.html"), `${head("Page not found · " + person.name, "Page not found", "/", { noindex: true })}${header("/")}<main id="main"><section class="phead"><div class="wrap"><h1>Page not found</h1><p class="lead">The address may have changed. The projects are all on the home page.</p><p class="row"><a class="btn sun" href="/">Go to the home page</a></p></div></section></main>${footer("/")}`);
fs.writeFileSync(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
fs.writeFileSync(path.join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", "services.html", "hire.html", ...projects.map((p) => `projects/${p.slug}.html`)].map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log("built", projects.length, "case studies, services, hire, home");
