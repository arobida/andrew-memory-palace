# Andrew Memory Palace

Interactive, mobile-first isometric island city — a memory-palace portfolio for **Andrew Robida**.

Explore six destinations in a small 3D world: the heart, workshop, archive, terminal, home, and off-the-clock corners. Mint/teal island palette with a coral accent, day/night lighting, and a software canvas fallback when WebGL isn’t available.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:4173](http://localhost:4173). Production files live in `dist/` — deploy that folder to any static host (Cloudflare Pages, Vercel, Netlify, GitHub Pages).

```bash
npm run check   # syntax-check the scene modules
```

## What’s inside

| Path | Role |
|------|------|
| `dist/index.html` | Shell + UI chrome |
| `dist/app.js` | Three.js scene, places, camera, cutaways |
| `dist/style.css` | Brand, dock, detail sheet, mobile layout |
| `dist/canvas-renderer.js` | Software projection fallback |
| `dist/assets/` | Vendored Three.js + OrbitControls + images |

## Content notes

- Copy is rewritten from résumé context (not pasted verbatim).
- Photo/illustration assets here are **placeholders** until the original ChatGPT-site uploads are restored (`andrew.jpg`, `story.jpg`, `family.jpg`, `adventure.jpg`).
- The original résumé PDF is not included; detail panels link to email for a résumé request.

## Controls

- Drag to pan · scroll/pinch to zoom · tap a building or dock item to open its story
- Day/night toggle, reset, and zoom live in the map controls
- Escape closes the detail sheet

## Credits

Inspired by [isometricsf.com](https://isometricsf.com/). Built with [Three.js](https://threejs.org/).
