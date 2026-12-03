# Phase 0: split dist/app.js into modules (move code only)

Repo: plain static site in `dist/`, native ES modules, no bundler. Serve with `bun run dev` (port 4173).

Task: move code out of `dist/app.js` without changing behaviour or visuals.

1. Create `dist/world/builders.js` and move the shared scene builders into it (currently around lines 749–1289): `rnd`, `material`, `neon`, `glass`, `mesh`, `box`, `cyl`, `sphere`, `cone`, `palm`, `shrub`, `rock`, `lamp`, `pcbPlate`, `island`, `building`, `sign`, `screenTexture`, `bigLabel`, `circuitBridge`, `boat`, `buoy`, `createOceanMaterial`, and the CRT texture helpers. Also move the palette constant `C` and any other constants they need. Export them.
2. Split the body of `makeCity()` into one file per section, each exporting a single function:
   - `dist/districts/theafr.js` → `buildTheafr(ctx)` (section 1, CPU hub)
   - `dist/districts/github.js` → `buildGithub(ctx)` (section 2)
   - `dist/districts/career.js` → `buildCareer(ctx)` (section 3)
   - `dist/districts/terminal.js` → `buildTerminal(ctx)` (section 4)
   - `dist/districts/dad.js` → `buildDad(ctx)` (section 5)
   - `dist/districts/sharp.js` → `buildSharp(ctx)` (section 6)
   - `dist/districts/shore.js` → `buildShore(ctx)` (bridges, boats, buoys, ripples, outer islets)
3. `ctx` is one plain object that `makeCity()` builds, holding whatever shared mutable state the sections use (for example `scene`/the root group, `roofs`, `cutaways`, and the arrays used for animation, hover and picking). Districts push into these arrays exactly as they do today. Do not rename place ids (`about`, `projects`, `career`, `tools`, `family`, `hobbies`).
4. `makeCity()` in `app.js` creates `ctx`, calls the seven builders in the original order, and returns or assigns exactly what it does today.

Rules:
- Move code only. Keep every number, colour and call order the same, so the render is identical.
- Do not touch `index.html`, `style.css`, `sound.js` or `canvas-renderer.js`.
- Keep every import path relative (`../assets/three.module.js`).

Done when:
- `bunx playwright screenshot --wait-for-timeout 5000 --viewport-size 1440,900 http://localhost:4173 docs/plans/baseline/after-split-desktop.png` looks the same as `docs/plans/baseline/overview-desktop.png`.
- The browser console shows no errors. Check with `lightpanda fetch --dump http://localhost:4173` or with Playwright.
- Do not commit. Print a short summary of the files you created and what is left in `app.js`.
