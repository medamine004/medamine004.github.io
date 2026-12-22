# medamine004.github.io

Source of the portfolio of **Med Amine Labaoui**, full-stack developer based in Tunisia: <https://medamine004.github.io/>

Plain HTML, CSS and JavaScript with no framework and no build step for visitors. The pages are generated from one data file:

- `tools/projects.mjs`: every project, its status, evidence and my role
- `tools/build.mjs`: writes `index.html`, `404.html` and `projects/*.html`
- `tools/serve.mjs`: tiny local preview server

```bash
node tools/build.mjs   # regenerates the pages
node tools/serve.mjs . 5500
```

Screenshots come from each project's own test runs and contain demo data only.
