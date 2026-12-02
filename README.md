# Andrew Memory Palace

Interactive, mobile-first **cyber-tropical** isometric island city — a living memory-palace portfolio for **Andrew Robida**.

Explore six destinations — `@theafr`, GitHub, Career, Terminal, Dad, Stay sharp — on PCB islands connected by gold circuit bridges with live data packets, custom GLSL liquid ocean shaders, procedural Web Audio soundscapes, a live interactive command prompt, and three atmospheric moods (**Tropical Day**, **Neon Night**, and **Prism Flow**).

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:4173](http://localhost:4173). Production files live in `dist/` — deploy that folder to any static host (Cloudflare Pages, Vercel, Netlify, GitHub Pages).

```bash
npm run check   # syntax-check all scene and audio modules
```

## What’s inside

| Path | Role |
|------|------|
| `dist/index.html` | Shell, HUD chrome, atmosphere sigils, interactive terminal bar |
| `dist/app.js` | Three.js archipelago, GLSL ocean shader, circuit pulses, camera, terminal commands |
| `dist/sound.js` | Pure Web Audio API procedural soundscapes, chimes, and tactile feedback |
| `dist/style.css` | Risograph print-poster texture, custom SVG cursors, Day/Night/Prism themes, responsive layout |
| `dist/canvas-renderer.js` | Software projection fallback when WebGL isn’t available |
| `dist/assets/` | Vendored Three.js + OrbitControls + illustrations + résumé PDF |

## Interactive features & controls

- **Navigate:** Drag to pan · scroll/pinch to zoom · right-drag to orbit · tap any island, label, or dock item to open its story
- **Pulse bridges (`Space`):** Send a radial circuit surge and ripple across the archipelago
- **Live Terminal (`/` or `›_`):** Run commands (`help`, `ls`, `goto <place>`, `whoami`, `stack`, `repos`, `day`, `night`, `prism`, `pulse`, `sound on|off`, `reset`) — also echoed live onto the 3D Terminal tower’s CRT screen
- **Atmosphere sigils:** Bottom-left controls for procedural ambient sound, pausing/resuming ambient motion (WCAG 2.2.2), and toggling **Prism Flow** ("From Glitch to Glory")
- **Discovery progress:** Tracks explored corners (`0 / 6`) with a celebratory surge when all six are discovered
- **Keyboard:** `Escape` closes the terminal or detail sheet; `Tab` stays trapped inside open drawers

## Content notes

- Copy is rewritten from résumé context (not pasted verbatim).
- Illustration assets live in `dist/assets/` (`andrew.jpg`, `story.jpg`, `family.jpg`, `kids.jpg`, `adventure.jpg`, `cinema.jpg`).
- Résumé PDF: `dist/assets/andrew-robida-resume.pdf`.

## Credits

Built with [Three.js](https://threejs.org/) and the Web Audio API.
