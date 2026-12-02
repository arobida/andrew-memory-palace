# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Curious visitors exploring Andrew Robida’s personal creative home on the web — people who land on the site from GitHub, social links, or personal introductions and wander at their own pace on mobile or desktop.

## Product Purpose

An interactive memory-palace portfolio for Andrew Robida that invites unhurried exploration across six corners of his life and work (`@theafr`, `GitHub`, `Career`, `Terminal`, `Dad`, and `Stay sharp`). Success means a visitor feels invited to wander, discovers genuine stories and real work without friction, and leaves with an authentic sense of Andrew as a whole person — with no hard conversion funnel or sales pressure.

## Positioning

A personal interactive island city representing the whole person — solo developer, U.S. Marine Corps veteran, husband, and Dad based in Israel — where family life and personal recharge sit as first-class destinations alongside open-source CLI tools, career history, and technical stack, rather than a conventional linear résumé or agency-style pitch page.

## Operating Context

- Explored interactively on mobile phones (primary priority) and desktop browsers via touch pan/pinch, mouse pan/zoom/orbit, bottom dock navigation, deep links (`#about`, `#projects`, `#career`, `#tools`, `#family`, `#hobbies`), and keyboard navigation (`Escape`, `Tab` focus trapping inside dialogs).
- Deployed statically from `dist/` on Vercel (`vercel.json` with `framework: null`, `buildCommand: null`, `outputDirectory: "dist"`).
- Local preview runs via `npm run dev` (`npx --yes serve dist -l 4173`) and syntax validation via `npm run check`.

## Capabilities and Constraints

- **Confirmed non-negotiable constraints:**
  - **Mobile-first usability:** compact screens must remain effortless to navigate, read, and interact with, with generous touch targets and clean viewport framing.
  - **Highly optimized performance:** fast initial load, lean static assets, smooth interaction, and low runtime overhead across mobile and desktop devices.
- **Existing architecture in repository:**
  - Static HTML/CSS/ES-module bundle in `dist/` with vendored Three.js (`dist/assets/three.module.js`, `dist/assets/three.core.js`, `dist/assets/OrbitControls.js`) and a lightweight software projection fallback (`dist/canvas-renderer.js`) plus non-3D dock fallback when WebGL is unavailable.
  - Six interactive destinations with camera focus, architectural cutaways, day/night toggle, and detail dialogs.
- **Deliberately open / undecided:**
  - Whether future iterations stay pure static HTML/CSS/JS or adopt a build pipeline, provided mobile-first usability and high performance are preserved.

## Brand Commitments

- **Identity:** Andrew Robida (`@theafr`) — "Solo developer · Curious human", based in Israel.
- **Voice:** Grounded, human, concise, and intentional ("Part builder. Part explorer. Always Dad." / "An ongoing work in progress" / "Made with intention, by Andrew").
- **Whole-person balance:** Personal life (`Dad` — Yafit, David, Ethan, Zoe) and recharge (`Stay sharp` — fitness, travel, movies, games) carry equal standing alongside engineering (`@theafr`, `GitHub`, `Career`, `Terminal`).
- **Contact:** Direct email (`afrobida@gmail.com`), GitHub (`https://github.com/arobida`), and résumé PDF (`dist/assets/andrew-robida-resume.pdf`).

## Evidence on Hand

- **Personal artwork & photography in `dist/assets/`:**
  - `andrew.jpg` — stylized portrait of Andrew Robida
  - `story.jpg` — "From Glitch to Glory" illustrated lifestyle story
  - `family.jpg` — illustrated moment between father and baby
  - `kids.jpg` — two boys sitting together on a park bench
  - `adventure.jpg` — "JUST ANDREW" desk lifestyle illustration
  - `cinema.jpg` — child with popcorn at a movie theater
- **Documents & links:**
  - `dist/assets/andrew-robida-resume.pdf` — Andrew’s résumé PDF
  - Featured open-source repositories: `arobida/smcli` (Rust · SQLite · on-device AI), `arobida/swift-pass` (Swift · Apple Keychain), `arobida/dibs` (TypeScript · CLI + MCP), `arobida/llmate` (Deno · JSR)
  - Confirmed career timeline: ADZZ (2023–2024, 30+ domains, 200,000+ subscribers), Freelance (2019–present, Lighthouse performance 55 → 84), Lendit (2017–2018), KES Recruiting (2016–2019, ATS costs below $20,000), U.S. Marine Corps (2004–2016, 12 years, 2 combat tours)
- **Absences not to fabricate:** No third-party testimonials, client logos, press quotes, download counts, or unverified metrics exist; future work must never invent them.

## Product Principles

1. **Exploration over conversion:** Reward curiosity at the visitor’s own pace; every corner should feel worth opening without pushing a hard CTA funnel.
2. **Whole-person parity:** Treat family, fitness, and curiosity as core pillars of the experience alongside software, open-source tools, and career history.
3. **Mobile-first ergonomics:** Design interactions, touch targets, framing, and reading sheets for phones first, then let desktop expand naturally.
4. **Performance is part of the craft:** Keep assets, 3D geometry, rendering, and page weight tightly optimized so the experience feels immediate and smooth on everyday devices.
5. **Grounded authenticity:** Anchor every section in Andrew’s real stories, real projects, and personal media rather than generic portfolio filler.

## Accessibility & Inclusion

- Maintain keyboard navigation (`Tab` focus trapping inside dialogs, `Escape` to close, visible focus states), readable contrast, generous mobile touch targets, accessible fallbacks when WebGL is unavailable, and full respect for `prefers-reduced-motion`.
