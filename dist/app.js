import * as THREE from './assets/three.module.js';
import { CanvasRenderer } from './canvas-renderer.js';
import { OrbitControls } from './assets/OrbitControls.js';
import { SoundEngine } from './sound.js';

const $ = (s) => document.querySelector(s);
const mobile = () => innerWidth < 600;
const sound = new SoundEngine();

const ICONS = {
  about: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9.5 4v3M14.5 4v3M9.5 17v3M14.5 17v3M4 9.5h3M4 14.5h3M17 9.5h3M17 14.5h3"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/></svg>`,
  projects: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="6" r="2.2"/><circle cx="7" cy="18" r="2.2"/><circle cx="17" cy="10" r="2.2"/><path d="M7 8.2v7.6M17 12.2c0 3.2-2.5 5.8-7.8 5.8"/></svg>`,
  career: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.2"/><path d="M12 12l5.2 4.4"/></svg>`,
  tools: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M7.5 10l3 2.5-3 2.5M12.5 15h4"/></svg>`,
  family: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.2 12 4.5l8 6.7"/><path d="M6.5 10.5V19h11v-8.5"/><path d="M12 16.3s-2.6-1.6-2.6-3.3a1.5 1.5 0 0 1 2.6-1 1.5 1.5 0 0 1 2.6 1c0 1.7-2.6 3.3-2.6 3.3Z"/></svg>`,
  hobbies: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 3v2.4M12 18.6V21M3 12h2.4M18.6 12H21M5.6 5.6l1.7 1.7M16.7 16.7l1.7 1.7M18.4 5.6l-1.7 1.7M7.3 16.7l-1.7 1.7"/></svg>`,
  arrowUpRight: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"/></svg>`,
  mail: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="10" rx="2"/><path d="m4 6 6 5 6-5"/></svg>`,
  file: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h5.5L15 6.5V17H6a1.5 1.5 0 0 1-1.5-1.5v-11A1.5 1.5 0 0 1 6 3Z"/><path d="M11 3v4h4M7.5 11h5M7.5 14h3.5"/></svg>`,
  plus: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8 3.5v9M3.5 8h9"/></svg>`,
  cloud: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6.2 15.5h8.2a3.3 3.3 0 0 0 .4-6.6 4.6 4.6 0 0 0-8.9-1.2A3 3 0 0 0 6.2 15.5Z"/></svg>`,
  apple: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2.8" width="10" height="14.4" rx="2.2"/><path d="M9 14.5h2"/></svg>`,
  browser: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2.8" y="4" width="14.4" height="12" rx="2"/><path d="M2.8 7.8h14.4M5.8 5.9h.01M8.2 5.9h.01"/></svg>`,
  cli: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m5 7 3.5 3L5 13M10.5 13H15"/></svg>`,
  activity: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 10.5h3.2l2.1-5.2 3.3 9.4 2.1-4.2h4.3"/></svg>`,
  compass: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="7.2"/><path d="m12.8 7.2-1.6 4.2-4 1.4 1.6-4.2 4-1.4Z"/></svg>`,
  film: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="14" height="11" rx="2"/><path d="M7 4.5v11M13 4.5v11M3 8h4M13 8h4M3 12h4M13 12h4"/></svg>`
};

function makeContribSvg() {
  const palette = ['#132d3b', '#134d55', '#157d84', '#1ec8d4', '#5bf6e2'];
  const levels = [
    1,2,3,2,4,1,2,3,4,3,2,4,3,2,3,4,2,3,
    2,3,1,4,3,2,4,2,3,4,3,2,4,3,4,2,3,4,
    0,2,4,3,2,3,1,4,2,3,4,3,2,4,3,3,4,2,
    2,1,3,4,3,2,3,4,3,1,2,4,3,2,4,3,2,4
  ];
  let rects = '';
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 18; c++) {
      const lvl = levels[r * 18 + c];
      rects += `<rect x="${c * 22}" y="${r * 22}" width="17" height="17" rx="3.5" fill="${palette[lvl]}"/>`;
    }
  }
  return `<svg class="contrib-grid" viewBox="0 0 391 83" role="img" aria-label="Stylized commit activity grid">${rects}</svg>`;
}

const places = [
  {
    id: 'about',
    title: '@theafr',
    coord: 'CORE · 00',
    x: 0, z: 0,
    lx: 0.7, ly: 3.35, lz: 0.6,
    color: '#0f9ba8',
    heading: 'A builder, at heart.',
    lead: 'Good ideas deserve to exist in the real world.',
    body: `
      <div class="profile-header">
        <img class="portrait" src="assets/andrew.jpg" width="84" height="84" alt="Stylized 3D portrait of Andrew Robida">
        <div class="profile-meta">
          <div class="profile-name">Andrew Robida</div>
          <div class="profile-sub">Solo developer · Based in Israel</div>
          <div class="role-strip">
            <span class="role-chip">Builder</span>
            <span class="role-chip">Marine Veteran</span>
            <span class="role-chip">Dad</span>
          </div>
        </div>
      </div>
      <p>I’m Andrew — a solo developer, Marine veteran, and Dad. I turn tangled problems into tools people can actually use.</p>
      <p>My work moves between the web, the cloud, and Apple’s platforms. I like small, thoughtful systems, fast interfaces, and software that earns its place in your day.</p>
      <p>From the first sketch to the last deployment, I’m comfortable wearing a few different hats. Curiosity connects them all.</p>
      <div class="tag-row">
        <span class="tag">Product engineering</span>
        <span class="tag">Design</span>
        <span class="tag">Automation</span>
      </div>
      <figure class="story-figure ratio-portrait">
        <img src="assets/story.jpg" width="1086" height="1448" loading="lazy" alt="From Glitch to Glory — Andrew’s illustrated lifestyle story">
        <figcaption>From Glitch to Glory <span>ILLUSTRATED STORY</span></figcaption>
      </figure>
      <div class="action-row">
        <a class="action-btn solid" href="mailto:afrobida@gmail.com">${ICONS.mail}<span>Say hello by email</span></a>
        <a class="action-btn ghost" href="assets/andrew-robida-resume.pdf" target="_blank" rel="noopener">${ICONS.file}<span>Read my résumé</span></a>
      </div>
    `
  },
  {
    id: 'projects',
    title: 'GitHub',
    coord: 'FORGE · NW',
    x: -5.6, z: -4.6,
    lx: -5.6, ly: 3.5, lz: -4.75,
    color: '#d96b43',
    heading: 'Ideas, made useful.',
    lead: 'Small tools. Real problems. A bias toward shipping.',
    body: `
      <div class="contrib-banner">
        <div class="contrib-top">
          <span>github.com/<strong>arobida</strong></span>
          <span>4 FEATURED CLI TOOLS</span>
        </div>
        ${makeContribSvg()}
      </div>
      <div class="repo-list">
        <article class="repo-item">
          <div class="repo-head">
            <h3 class="repo-title"><span class="lang-dot" style="background:#de7446"></span>smcli</h3>
            <span class="repo-stack">RUST · SQLITE · ON-DEVICE AI</span>
          </div>
          <div class="repo-cmd"><em>$</em>smcli search "cloudflare deploy" --semantic</div>
          <p>Your terminal remembers commands. This remembers the context: directory, duration, exit code, and session. Keyword search meets private, on-device semantic ranking.</p>
          <a class="repo-link" href="https://github.com/arobida/smcli" target="_blank" rel="noopener">Explore smcli on GitHub ${ICONS.arrowUpRight}</a>
        </article>
        <article class="repo-item">
          <div class="repo-head">
            <h3 class="repo-title"><span class="lang-dot" style="background:#f06a4b"></span>swift-pass</h3>
            <span class="repo-stack">SWIFT · APPLE KEYCHAIN</span>
          </div>
          <div class="repo-cmd"><em>$</em>swift-pass list --scope prod</div>
          <p>A native macOS command-line home for secrets. Organized scopes, an interactive interface, and diagnostics built around Apple’s Keychain.</p>
          <a class="repo-link" href="https://github.com/arobida/swift-pass" target="_blank" rel="noopener">Explore swift-pass on GitHub ${ICONS.arrowUpRight}</a>
        </article>
        <article class="repo-item">
          <div class="repo-head">
            <h3 class="repo-title"><span class="lang-dot" style="background:#3892d6"></span>dibs</h3>
            <span class="repo-stack">TYPESCRIPT · CLI + MCP</span>
          </div>
          <div class="repo-cmd"><em>$</em>dibs claim task-14 --agent worker</div>
          <p>A shared task store for coding agents. Claim work, track blockers, and keep multiple agents coordinated through a project-local store.</p>
          <a class="repo-link" href="https://github.com/arobida/dibs" target="_blank" rel="noopener">Explore dibs on GitHub ${ICONS.arrowUpRight}</a>
        </article>
        <article class="repo-item">
          <div class="repo-head">
            <h3 class="repo-title"><span class="lang-dot" style="background:#39b879"></span>llmate</h3>
            <span class="repo-stack">DENO · DEVELOPER TOOLING</span>
          </div>
          <div class="repo-cmd"><em>$</em>llmate . --copy</div>
          <p>Preparing code for an LLM shouldn’t become its own project. A CLI for turning code into useful model context, published on JSR.</p>
          <a class="repo-link" href="https://github.com/arobida" target="_blank" rel="noopener">Visit my GitHub ${ICONS.arrowUpRight}</a>
        </article>
      </div>
    `
  },
  {
    id: 'career',
    title: 'Career',
    coord: 'ARCHIVE · NE',
    x: 4.5, z: -5.1,
    lx: 4.55, ly: 3.65, lz: -5.2,
    color: '#3d6d8c',
    heading: 'A winding road.<br>A steady purpose.',
    lead: 'Different environments. The same instinct to make things work better.',
    body: `
      <div class="timeline">
        <article class="timeline-item">
          <span class="period">2023–2024 · ADZZ</span>
          <h3>Connecting the moving parts</h3>
          <p>Built event-driven systems across Cloudflare and AWS, joining subscriber capture, validation, geolocation, and real-time updates.</p>
          <div class="fact-pill">30+ domains · 200,000+ subscribers</div>
        </article>
        <article class="timeline-item">
          <span class="period">2019–PRESENT · FREELANCE</span>
          <h3>From friction to flow</h3>
          <p>Performance, automation, and thoughtful front ends — from repairing thousands of broken URLs to elevating production web speed.</p>
          <div class="lh-meter" aria-label="Lighthouse performance score improved from 55 to 84">
            <div class="lh-meter-row">
              <span>LIGHTHOUSE PERFORMANCE</span>
              <strong>55 → 84</strong>
            </div>
            <div class="lh-track">
              <div class="lh-after"></div>
              <div class="lh-before"></div>
            </div>
          </div>
        </article>
        <article class="timeline-item">
          <span class="period">2017–2018 · LENDIT</span>
          <h3>Building for the person using it</h3>
          <p>Developed a responsive interface for a peer-to-peer rental platform and worked with the engineering team to connect the front end to its APIs.</p>
        </article>
        <article class="timeline-item">
          <span class="period">2016–2019 · KES RECRUITING</span>
          <h3>People, systems, and better processes</h3>
          <p>Recruited technical talent for defense and engineering roles, modernized applicant tracking, and trimmed tooling overhead.</p>
          <div class="fact-pill">Annual ATS cost brought below $20,000</div>
        </article>
        <article class="timeline-item is-marine">
          <span class="period">2004–2016 · U.S. MARINE CORPS</span>
          <h3>The foundation</h3>
          <p>Twelve years in logistics, management, and recruiting, including two combat tours. A foundation in ownership, adaptability, and following through.</p>
          <div class="fact-pill">12 years · 2 combat tours</div>
        </article>
      </div>
      <div class="action-row">
        <a class="action-btn solid" href="assets/andrew-robida-resume.pdf" target="_blank" rel="noopener">${ICONS.file}<span>Download the full résumé (PDF)</span></a>
      </div>
    `
  },
  {
    id: 'tools',
    title: 'Terminal',
    coord: 'STACK · SE',
    x: 6.2, z: 2,
    lx: 6.4, ly: 4.7, lz: 1.9,
    color: '#27804f',
    heading: 'Less friction.<br>More building.',
    lead: 'The best stack is the one that helps solve the problem.',
    body: `
      <div class="terminal-card">
        <div class="terminal-bar">
          <span class="terminal-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="terminal-title">andrew@palace — zsh</span>
        </div>
        <div class="terminal-body">
          <div><span class="t-prompt">›</span> <span class="t-val">stack --summary</span></div>
          <div><span class="t-key">edge</span>    <span class="t-val">Cloudflare Workers · Hono · AWS Lambda · SST</span></div>
          <div><span class="t-key">apple</span>   <span class="t-val">Swift · SwiftUI · Core ML</span></div>
          <div><span class="t-key">web</span>     <span class="t-val">React · Next.js · Astro · TypeScript</span></div>
          <div><span class="t-key">shell</span>   <span class="t-val">Bun · Deno · Bash · custom CLIs</span></div>
        </div>
        <div class="terminal-actions">
          <button type="button" data-inline-cmd="open">open live prompt /</button>
          <button type="button" data-inline-cmd="pulse">pulse</button>
          <button type="button" data-inline-cmd="prism">prism</button>
        </div>
      </div>
      <div class="stack-list">
        <article class="stack-group">
          <div class="stack-head">
            <span class="stack-icon" aria-hidden="true">${ICONS.cloud}</span>
            <h3>At the edge &amp; in the cloud</h3>
          </div>
          <p>Cloudflare Workers, Hono, AWS Lambda, and SST. Event-driven services, sensible caching, and automation that removes repetitive work.</p>
          <div class="tag-row"><span class="tag">Cloudflare Workers</span><span class="tag">Hono</span><span class="tag">TypeScript</span><span class="tag">Redis</span><span class="tag">REST APIs</span></div>
        </article>
        <article class="stack-group">
          <div class="stack-head">
            <span class="stack-icon" aria-hidden="true">${ICONS.apple}</span>
            <h3>On Apple’s platforms</h3>
          </div>
          <p>Swift and SwiftUI for experiences that feel at home on iOS and macOS. Native capabilities and on-device intelligence are especially interesting to me.</p>
          <div class="tag-row"><span class="tag">Swift</span><span class="tag">SwiftUI</span><span class="tag">Core ML</span><span class="tag">macOS / iOS</span></div>
        </article>
        <article class="stack-group">
          <div class="stack-head">
            <span class="stack-icon" aria-hidden="true">${ICONS.browser}</span>
            <h3>In the browser</h3>
          </div>
          <p>React, Next.js, and Astro, with performance treated as part of the experience. A fast page is a design decision as much as an engineering one.</p>
          <div class="tag-row"><span class="tag">React</span><span class="tag">Next.js</span><span class="tag">Astro</span></div>
        </article>
        <article class="stack-group">
          <div class="stack-head">
            <span class="stack-icon" aria-hidden="true">${ICONS.cli}</span>
            <h3>At the command line</h3>
          </div>
          <p>Bun, Deno, Bash, and tools I build myself. If something interrupts the flow often enough, there’s probably a useful little tool waiting to happen.</p>
          <div class="tag-row"><span class="tag">Bun</span><span class="tag">Deno</span><span class="tag">Bash</span><span class="tag">zsh</span></div>
        </article>
      </div>
    `
  },
  {
    id: 'family',
    title: 'Dad',
    coord: 'HOME · W',
    x: -5.7, z: 2.3,
    lx: -5.8, ly: 3.15, lz: 2.3,
    color: '#c95c4e',
    heading: 'My favorite<br>place to be.',
    lead: 'Husband. Dad. Here for the little moments.',
    body: `
      <div class="family-roster" aria-label="Family members">
        <span>Yafit</span><i></i><span>David</span><i></i><span>Ethan</span><i></i><span>Zoe</span>
      </div>
      <figure class="story-figure ratio-square">
        <img src="assets/family.jpg" width="1600" height="1600" loading="lazy" alt="Illustrated moment between a father and baby">
        <figcaption>The center everything else circles around <span>HOME</span></figcaption>
      </figure>
      <p>Life with Yafit and our three kids — David, Ethan, and Zoe — is the center everything else circles around.</p>
      <figure class="story-figure ratio-landscape">
        <img src="assets/kids.jpg" width="1792" height="1344" loading="lazy" alt="Two boys sitting together on a park bench">
        <figcaption>Ordinary moments &amp; neighborhood benches <span>ISRAEL</span></figcaption>
      </figure>
      <p>Family time, new places, and the ordinary moments in between keep me grounded. Building a good life matters just as much as building good software.</p>
      <div class="tag-row">
        <span class="tag">Family first</span>
        <span class="tag">Israel</span>
        <span class="tag">Everyday adventures</span>
      </div>
    `
  },
  {
    id: 'hobbies',
    title: 'Stay sharp',
    coord: 'RECHARGE · S',
    x: 0.3, z: 7,
    lx: -0.05, ly: 3.65, lz: 6.95,
    color: '#b87616',
    heading: 'There’s a world<br>outside the editor.',
    lead: 'Move a little. Explore a little. Come back with better ideas.',
    body: `
      <figure class="story-figure ratio-square">
        <img src="assets/adventure.jpg" width="1254" height="1254" loading="lazy" alt="JUST ANDREW desk lifestyle illustration">
        <figcaption>Keep moving, stay curious <span>DAILY RESET</span></figcaption>
      </figure>
      <article class="hobby-block">
        <div class="hobby-head">
          <span class="hobby-icon" aria-hidden="true">${ICONS.activity}</span>
          <h3>Stay sharp</h3>
        </div>
        <p>Fitness is a chance to reset, build discipline, and get out of my own head. Progress has a way of carrying over into the rest of life.</p>
      </article>
      <article class="hobby-block">
        <div class="hobby-head">
          <span class="hobby-icon" aria-hidden="true">${ICONS.compass}</span>
          <h3>Take the scenic route</h3>
        </div>
        <p>Travel, time around the water, and a family adventure are always welcome. New surroundings tend to come with new perspectives.</p>
      </article>
      <figure class="story-figure ratio-portrait">
        <img src="assets/cinema.jpg" width="1344" height="1792" loading="lazy" alt="Child with popcorn enjoying a movie theater">
        <figcaption>Cinema nights &amp; good stories <span>NOW SHOWING</span></figcaption>
      </figure>
      <article class="hobby-block">
        <div class="hobby-head">
          <span class="hobby-icon" aria-hidden="true">${ICONS.film}</span>
          <h3>Follow the curiosity</h3>
        </div>
        <p>Movies, games, good food, and a good idea to tinker with. Not every interest needs a deliverable.</p>
      </article>
    `
  }
];

const C = {
  water: '#1ec8d4', waterNight: '#093444', waterPrism: '#351854', skyPrism: '#241138',
  shoal: '#5ee8e8', shoalNight: '#125a6c',
  sky: '#7ec8e8', skyNight: '#0d2430',
  pcb: '#0c4b39', pcbDark: '#073125', pcbEdge: '#156a52',
  gold: '#e0b12a', goldLite: '#f4d66e', copper: '#c97a3a',
  sand: '#ead8a6', rock: '#97a6ad', grass: '#2f9b55', grassWarm: '#44ad5b',
  charcoal: '#171f2e', slate: '#263044', slateLite: '#3a4660', glass: '#4c6d8a',
  neon: '#2ef0d8', neonPink: '#ff4fd8', neonLime: '#b9ff4a', neonOrange: '#ff7a3c', warmGlow: '#ffd470',
  metal: '#cfd7e3', metalDark: '#7b8799', white: '#f4f8fc',
  terracotta: '#c95a42', stucco: '#e8d0ad', wood: '#9b6b43', woodDark: '#6b472b',
  crimson: '#8c1d24', plum: '#3b244c', indigo: '#262152'
};


const islandRadii = { about: 2.45, projects: 2.58, career: 2.52, tools: 2.52, family: 2.48, hobbies: 2.75 };
const outerIslets = [[-12.2, -7.2, 1.05], [-8.6, -12, 0.72], [11.6, -9.2, 0.95], [13.5, 5.4, 0.68], [-8.5, 10.4, 0.82], [9.2, 11, 0.58]];

let active = null, lastFocus = null, hoveredId = null, scene, camera, renderer, controls, goal = null, goalZoom = 1;
let mood = 'day';
const moodBlend = { night: 0, prism: 0 };
let paused = false, toastTimer = null, completedNotified = false;
const labels = [], roofs = [], cutaways = [], boats = [], ripples = [], neonMats = [], shoalMats = [];
const spinners = [], pulses = [], sways = [], twinkling = [], beaconBeams = [];
const visited = new Set();
const islandState = new Map();
let actuatorArm = null;
let time = 0, hemi, sun, water;
let crtCanvas = null, crtCtx = null, crtTex = null, crtStatusLine = 'ready.';
let waterUniforms = null, rippleIdx = 0;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMotionPaused = () => reduced || paused;

function renderDetailDots() {
  const wrap = $('#detail-dots');
  if (!wrap) return;
  wrap.innerHTML = places.map(p =>
    `<button type="button" class="detail-dot${p.id === active ? ' active' : ''}" data-jump="${p.id}" aria-label="Jump to ${p.title}" title="${p.title}"></button>`
  ).join('');
  wrap.querySelectorAll('[data-jump]').forEach(btn => {
    btn.onclick = () => openPlace(btn.dataset.jump);
  });
}

function openPlace(id) {
  const idx = places.findIndex(p => p.id === id);
  const p = places[idx];
  if (!p) return;
  active = id;
  lastFocus = document.activeElement;
  const next = places[(idx + 1) % places.length];
  sound.playPlace(idx);
  markVisited(id);
  const st = islandState.get(id);
  if (st) st.hopVel = Math.max(st.hopVel, 0.14);
  spawnRipple(p.x, p.z, 0.9);

  $('#detail').dataset.place = id;
  $('#detail-badge').innerHTML = `<span class="detail-badge-icon" aria-hidden="true">${ICONS[id]}</span><span>${p.title}</span><span class="detail-badge-coord">${p.coord}</span>`;
  $('#detail-content').innerHTML = `<h2 id="detail-title">${p.heading}</h2><div class="lead">${p.lead}</div>${p.body}`;
  $('#next-place-label').textContent = `Next: ${next.title}`;
  renderDetailDots();
  $('#detail-content').querySelectorAll('[data-inline-cmd]').forEach((btn) => {
    btn.onclick = () => {
      if (btn.dataset.inlineCmd === 'open') {
        closePlace();
        openTerminal();
      } else {
        executeCommand(btn.dataset.inlineCmd, { silentOpen: true });
      }
    };
  });

  $('#detail').hidden = false;
  $('#detail-content').scrollTop = 0;
  $('#shade').hidden = false;
  document.body.classList.add('scene-focused');
  document.querySelectorAll('[data-place]').forEach(b => b.classList.toggle('active', b.dataset.place === id));
  labels.forEach(l => l.el.classList.toggle('current', l.p.id === id));

  if (camera) {
    goal = new THREE.Vector3(p.x + (mobile() ? 0 : 5.4), 0, p.z - (mobile() ? 0 : 5.4));
    goalZoom = mobile() ? 2.0 : 1.78;
  }
  history.replaceState(null, '', '#' + id);
  if (camera) resize();
  $('#close').focus();
}

function closePlace() {
  if (active) sound.playClose();
  active = null;
  $('#detail').hidden = true;
  $('#shade').hidden = true;
  document.body.classList.remove('scene-focused');
  document.querySelectorAll('[data-place]').forEach(b => b.classList.remove('active'));
  labels.forEach(l => l.el.classList.remove('current'));
  if (camera) {
    goal = new THREE.Vector3(0, 0, 0);
    goalZoom = 1;
  }
  history.replaceState(null, '', location.pathname);
  if (camera) resize();
  lastFocus?.focus();
}

// Toast notifications
function showToast(msg, duration = 2600) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, duration);
}

// Discovery progress
function markVisited(id) {
  const prevSize = visited.size;
  visited.add(id);
  document.querySelectorAll(`[data-place="${id}"]`).forEach((b) => b.classList.add('visited'));
  const badge = $('#discovery-count');
  if (badge) {
    const done = visited.size === places.length;
    badge.classList.toggle('complete', done);
    badge.querySelector('span').textContent = done
      ? `${visited.size} / ${places.length} · all corners found`
      : `${visited.size} / ${places.length} explored`;
  }
  if (visited.size === places.length && prevSize < places.length && !completedNotified) {
    completedNotified = true;
    sound.playComplete();
    triggerPulse(true);
    showToast('All 6 corners explored — welcome inside Andrew’s mind.', 4000);
  }
}
// Mood system: day | night | prism
function setMood(nextMood, { announce = true } = {}) {
  mood = nextMood;
  document.body.classList.toggle('night', mood === 'night');
  document.body.classList.toggle('prism', mood === 'prism');

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', mood === 'prism' ? '#241138' : mood === 'night' ? '#0c2230' : '#1ec8d4');
  }

  const dayBtn = $('#daynight');
  if (dayBtn) {
    const label = mood === 'night' ? 'Switch to day mode' : 'Switch to night mode';
    dayBtn.setAttribute('aria-label', label);
    dayBtn.title = label;
  }

  const prismBtn = $('#sigil-prism');
  if (prismBtn) {
    prismBtn.setAttribute('aria-pressed', String(mood === 'prism'));
  }

  if (renderer?.isSoftware && water) {
    const col = mood === 'prism' ? C.waterPrism : mood === 'night' ? C.waterNight : C.water;
    water.material = material(col, { roughness: 0.35, metalness: 0.12 });
    renderer.last = '';
  }

  sound.playModeShift(mood);
  spawnRipple(0, 0, 1.25);

  if (announce) {
    const labelsMap = {
      day: 'Tropical Day — sunlit lagoon',
      night: 'Neon Night — bioluminescent tide',
      prism: 'Prism Flow — From Glitch to Glory',
    };
    showToast(labelsMap[mood]);
  }
  updateCrtScreen(`mood:${mood}`);
}

// Circuit surge pulse
function triggerPulse(quiet = false) {
  if (!quiet) sound.playPulse();
  spawnRipple(0, 0, 1.55);
  places.forEach((p) => {
    const st = islandState.get(p.id);
    if (!st) return;
    const dist = Math.hypot(p.x, p.z);
    setTimeout(() => {
      st.hopVel = 0.22;
      spawnRipple(p.x, p.z, 0.75);
    }, Math.round(dist * 28));
  });
  pulses.forEach((pkt) => {
    pkt.boost = 2.8;
  });
  updateCrtScreen('pulse >> ok');
}

function spawnRipple(x, z, strength = 1.0) {
  if (!waterUniforms) return;
  waterUniforms.uRipples.value[rippleIdx].set(x, z, time, strength);
  rippleIdx = (rippleIdx + 1) % 4;
}

// Live Interactive Terminal
const cmdHistory = [];
let cmdHistoryPos = -1;

function appendLog(text, kind = 'out') {
  const log = $('#cmd-log');
  if (!log) return;
  const line = document.createElement('div');
  line.className = `cmd-line ${kind}`;
  line.textContent = text;
  log.appendChild(line);
  log.scrollTop = log.scrollHeight;
}

function openTerminal() {
  const bar = $('#cmd-bar');
  if (!bar) return;
  if (!$('#cmd-log').childElementCount) {
    appendLog('ANDREW.OS v2.6 · cyber-tropical memory palace', 'out');
    appendLog('Type "help" for commands, or click a chip above.', 'out');
  }
  bar.hidden = false;
  $('#cmd-input')?.focus();
}

function closeTerminal() {
  const bar = $('#cmd-bar');
  if (bar) bar.hidden = true;
}

function resolvePlace(query) {
  const q = query.toLowerCase().trim().replace(/^[@#/]+/, '');
  return places.find((p) => p.id === q || p.title.toLowerCase() === q || p.aliases.includes(q));
}

function executeCommand(raw, { silentOpen = false } = {}) {
  const trimmed = raw.trim();
  if (!trimmed) return;
  if (!silentOpen) {
    appendLog(`$ ${trimmed}`, 'in');
    cmdHistory.unshift(trimmed);
    if (cmdHistory.length > 30) cmdHistory.pop();
    cmdHistoryPos = -1;
  }

  const [cmdRaw, ...rest] = trimmed.split(/\s+/);
  const cmd = cmdRaw.toLowerCase();
  const arg = rest.join(' ');
  let ok = true;

  switch (cmd) {
    case 'help':
    case '?':
      appendLog('Commands: ls · goto <place> · whoami · stack · repos · resume');
      appendLog('World:    day · night · prism · pulse · sound on|off · pause · play · reset · clear');
      break;
    case 'ls':
    case 'places':
    case 'islands':
      appendLog(places.map((p) => `${p.id.padEnd(9)} ${p.title}`).join('\n'));
      break;
    case 'whoami':
      appendLog('Andrew Robida (@theafr) — Solo developer, Marine veteran, Dad. Based in Israel.');
      break;
    case 'stack':
      appendLog('Edge/Cloud: Cloudflare Workers, Hono, AWS Lambda, SST, TypeScript');
      appendLog('Apple:      Swift, SwiftUI, Core ML');
      appendLog('Web & CLI:  React, Next.js, Astro, Rust, Bun, Deno');
      break;
    case 'repos':
    case 'github':
      appendLog('smcli (Rust) · swift-pass (Swift) · dibs (TS/MCP) · llmate (Deno)');
      appendLog('Tip: run "goto github" to inspect each project.');
      break;
    case 'resume':
      window.open('assets/andrew-robida-resume.pdf', '_blank', 'noopener');
      appendLog('Opening andrew-robida-resume.pdf in a new tab.');
      break;
    case 'goto':
    case 'cd':
    case 'open': {
      const target = resolvePlace(arg);
      if (target) {
        appendLog(`Flying to ${target.title}…`);
        closeTerminal();
        openPlace(target.id);
      } else {
        ok = false;
        appendLog(`Unknown corner "${arg || ''}". Try: ${places.map((p) => p.id).join(', ')}`, 'warn');
      }
      break;
    }
    case 'day':
      setMood('day');
      appendLog('Atmosphere set to Tropical Day.');
      break;
    case 'night':
      setMood('night');
      appendLog('Atmosphere set to Neon Night.');
      break;
    case 'prism':
    case 'glitch':
    case 'vibe':
    case 'psycho':
      setMood(mood === 'prism' && cmd === 'prism' ? 'day' : 'prism');
      appendLog(mood === 'prism' ? 'Prism flow engaged — From Glitch to Glory.' : 'Returned to Tropical Day.');
      break;
    case 'pulse':
    case 'jump':
    case 'ping':
    case 'roar':
      triggerPulse();
      appendLog('Circuit surge sent across all 5 gold bridges.');
      break;
    case 'sound': {
      const want = arg.toLowerCase() === 'off' ? false : arg.toLowerCase() === 'on' ? true : !sound.enabled;
      const nowOn = sound.setEnabled(want);
      $('#sigil-sound')?.setAttribute('aria-pressed', String(nowOn));
      appendLog(`Ambient synth & chimes: ${nowOn ? 'ON' : 'OFF'}.`);
      break;
    }
    case 'pause':
      setMotionPaused(true);
      appendLog('Ambient motion paused.');
      break;
    case 'play':
    case 'resume-motion':
      setMotionPaused(false);
      appendLog('Ambient motion resumed.');
      break;
    case 'reset':
      closePlace();
      resetCamera();
      appendLog('Camera centered over the archipelago.');
      break;
    case 'clear':
    case 'cls':
      if ($('#cmd-log')) $('#cmd-log').innerHTML = '';
      break;
    case 'sudo':
      appendLog('Nice try. Only David, Ethan, and Zoe have root here.', 'warn');
      break;
    default: {
      const maybePlace = resolvePlace(trimmed);
      if (maybePlace) {
        appendLog(`Flying to ${maybePlace.title}…`);
        closeTerminal();
        openPlace(maybePlace.id);
      } else {
        ok = false;
        appendLog(`command not found: ${cmd}. Type "help" to see what runs here.`, 'warn');
      }
    }
  }

  sound.playCommand(ok);
  updateCrtScreen(`$ ${trimmed.slice(0, 14)}`);
}

function setMotionPaused(nextPaused) {
  paused = Boolean(nextPaused);
  document.body.classList.toggle('motion-paused', paused);
  const btn = $('#sigil-motion');
  if (btn) {
    btn.dataset.paused = String(paused);
    btn.setAttribute('aria-label', paused ? 'Resume ambient motion' : 'Pause ambient motion');
    btn.title = paused ? 'Resume motion' : 'Pause motion';
  }
}

// Wire DOM events
document.querySelectorAll('[data-place]').forEach((b) => {
  b.onclick = () => openPlace(b.dataset.place);
});
$('#close').onclick = closePlace;
$('#back-map').onclick = closePlace;
$('#shade').onclick = closePlace;
$('.brand').onclick = (e) => {
  e.preventDefault();
  closePlace();
  resetCamera();
};
$('#next-place').onclick = () => {
  const next = places[(places.findIndex((p) => p.id === active) + 1) % places.length];
  openPlace(next.id);
};
$('#start').onclick = () => openPlace('about');
$('#pulse-btn').onclick = () => triggerPulse();
$('#open-cmd').onclick = () => {
  const bar = $('#cmd-bar');
  if (bar.hidden) openTerminal();
  else closeTerminal();
};
$('#cmd-close').onclick = closeTerminal;
$('#cmd-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('#cmd-input');
  executeCommand(input.value);
  input.value = '';
});
$('#cmd-input').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp' && cmdHistory.length) {
    e.preventDefault();
    cmdHistoryPos = Math.min(cmdHistory.length - 1, cmdHistoryPos + 1);
    e.target.value = cmdHistory[cmdHistoryPos];
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    cmdHistoryPos = Math.max(-1, cmdHistoryPos - 1);
    e.target.value = cmdHistoryPos >= 0 ? cmdHistory[cmdHistoryPos] : '';
  } else if (e.key.length === 1) {
    sound.playKey();
  }
});
document.querySelectorAll('[data-cmd]').forEach((btn) => {
  btn.onclick = () => executeCommand(btn.dataset.cmd);
});

$('#sigil-sound').onclick = () => {
  const on = sound.toggle();
  $('#sigil-sound').setAttribute('aria-pressed', String(on));
  showToast(on ? 'Ambient ocean & synth chimes on' : 'Sound muted');
};
$('#sigil-motion').onclick = () => {
  setMotionPaused(!paused);
  showToast(paused ? 'Ambient motion paused' : 'Ambient motion resumed');
};
$('#sigil-prism').onclick = () => {
  setMood(mood === 'prism' ? 'day' : 'prism');
};
$('#compass-btn').onclick = () => {
  resetCamera();
  sound.playHover();
  showToast('N · Aligned north');
};

document.addEventListener('keydown', (e) => {
  const inInput = document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA';

  if (e.key === 'Escape') {
    if (!$('#cmd-bar').hidden) {
      closeTerminal();
      return;
    }
    if (!$('#detail').hidden) closePlace();
    return;
  }

  if (e.key === 'Tab' && !$('#detail').hidden) {
    const f = [...$('#detail').querySelectorAll('button,a')];
    const first = f[0];
    const last = f.at(-1);
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
    return;
  }

  if (inInput) return;

  if (e.key === '/') {
    e.preventDefault();
    openTerminal();
  } else if (e.code === 'Space' && document.activeElement?.tagName !== 'BUTTON') {
    e.preventDefault();
    triggerPulse();
  }
});
let seed = 204;
function rnd() {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
}

const matCache = new Map();
function material(color, extra = {}) {
  const key = color + JSON.stringify(extra);
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.74, ...extra }));
  return matCache.get(key);
}

function neon(color, dayIntensity = 0.6, nightIntensity = 1.65) {
  const m = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: dayIntensity,
    roughness: 0.3,
    metalness: 0.18
  });
  m.userData = { dayIntensity, nightIntensity };
  neonMats.push(m);
  return m;
}

function glass(color = C.glass, opacity = 0.55) {
  return material(color, { roughness: 0.18, metalness: 0.35, transparent: true, opacity });
}

function mesh(geo, color, parent, x = 0, y = 0, z = 0, extra = {}) {
  const m = new THREE.Mesh(geo, typeof color === 'string' ? material(color, extra) : color);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function box(parent, x, y, z, w, h, d, color, extra = {}) {
  return mesh(new THREE.BoxGeometry(w, h, d), color, parent, x, y, z, extra);
}

function cyl(parent, x, y, z, rt, rb, h, color, segments = 20, extra = {}) {
  return mesh(new THREE.CylinderGeometry(rt, rb, h, segments), color, parent, x, y, z, extra);
}

function sphere(parent, x, y, z, r, color, sx = 1, sy = 1, sz = 1, extra = {}) {
  const m = mesh(new THREE.SphereGeometry(r, 12, 8), color, parent, x, y, z, extra);
  m.scale.set(sx, sy, sz);
  return m;
}

function cone(parent, x, y, z, r, h, color, segments = 8, extra = {}) {
  return mesh(new THREE.ConeGeometry(r, h, segments), color, parent, x, y, z, extra);
}

function palm(g, x, z, s = 1, lean = -0.11) {
  const t = new THREE.Group();
  t.position.set(x, 0.24, z);
  t.scale.setScalar(s);
  t.rotation.y = rnd() * Math.PI * 2;
  g.add(t);
  const trunk = cyl(t, 0, 0.68, 0, 0.048, 0.1, 1.38, '#c4a06a', 7);
  trunk.rotation.z = lean;
  const topX = -Math.sin(lean) * 0.65;
  sphere(t, topX, 1.38, 0, 0.14, '#2d8b46');
  // coconuts cluster
  for (let c = 0; c < 3; c++) {
    const ca = c * 2.1;
    sphere(t, topX + Math.cos(ca) * 0.08, 1.29, Math.sin(ca) * 0.08, 0.05, '#6b4528');
  }
  for (let j = 0; j < 7; j++) {
    const a = j * Math.PI * 2 / 7;
    const leaf = sphere(t, topX + Math.sin(a) * 0.42, 1.46, Math.cos(a) * 0.42, 0.52, j % 2 ? '#1e7b3c' : '#3cb359', 0.27, 0.14, 1.04);
    leaf.rotation.y = a;
    leaf.rotation.x = 0.3;
  }
}

function shrub(g, x, z, color = '#2f9b55', s = 0.25, blossom = null) {
  sphere(g, x, 0.34, z, s, color, 1.05, 0.72, 1);
  if (blossom) {
    for (let i = 0; i < 3; i++) {
      const a = i * 2.1 + x;
      sphere(g, x + Math.cos(a) * s * 0.65, 0.44, z + Math.sin(a) * s * 0.65, 0.045, blossom);
    }
  }
}

function rock(g, x, z, s = 0.14) {
  const m = mesh(new THREE.DodecahedronGeometry(s, 0), C.rock, g, x, 0.11, z, { roughness: 0.92 });
  m.scale.set(1.2, 0.65, 0.95);
  m.rotation.y = rnd() * 3;
}

function lamp(g, x, z, bulbColor = C.neonLime) {
  cyl(g, x, 0.26, z, 0.06, 0.075, 0.08, C.slate, 8);
  cyl(g, x, 0.58, z, 0.026, 0.032, 0.64, C.charcoal, 6);
  const bulb = mesh(new THREE.SphereGeometry(0.082, 10, 8), neon(bulbColor, 0.75, 1.8), g, x, 0.95, z);
  bulb.castShadow = false;
}

function pcbPlate(g, r, { tech = true } = {}) {
  // Shallow turquoise shoal ring hugging the coast
  const shoalMat = new THREE.MeshStandardMaterial({
    color: C.shoal,
    roughness: 0.35,
    metalness: 0.05,
    transparent: true,
    opacity: 0.48
  });
  shoalMats.push(shoalMat);
  const shoal = mesh(new THREE.CylinderGeometry(r * 1.24, r * 1.29, 0.03, 44), shoalMat, g, 0, -0.14, 0);
  shoal.castShadow = false;

  // Main beveled island base
  const shape = new THREE.Shape();
  for (let i = 0; i < 40; i++) {
    const a = i / 40 * Math.PI * 2;
    const rad = r * (1 + 0.038 * Math.sin(a * 5) + 0.025 * Math.cos(a * 7));
    if (i === 0) shape.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
    else shape.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.42,
    bevelEnabled: true,
    bevelSize: 0.14,
    bevelThickness: 0.12,
    bevelSegments: 2,
    steps: 1
  });
  geo.rotateX(-Math.PI / 2);
  mesh(geo, tech ? C.pcb : '#37824b', g, 0, -0.22, 0, { roughness: tech ? 0.52 : 0.78, metalness: tech ? 0.18 : 0.04 });

  // Sand shoreline apron
  cyl(g, 0, 0.02, 0, r * 1.09, r * 1.14, 0.08, C.sand, 44);

  // Inner deck surface
  cyl(g, 0, 0.15, 0, r * 0.91, r * 0.94, 0.12, tech ? C.pcbDark : C.grassWarm, 44);

  // Shoreline rocks
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + rnd() * 0.5;
    rock(g, Math.cos(a) * r * 1.03, Math.sin(a) * r * 1.03, 0.08 + rnd() * 0.08);
  }

  if (tech) {
    // Orthogonal & 45-deg gold PCB traces + solder vias
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const rr = r * (0.42 + (i % 3) * 0.16);
      cyl(g, Math.cos(a) * rr, 0.225, Math.sin(a) * rr, 0.075, 0.075, 0.035, C.gold, 10, { metalness: 0.55, roughness: 0.35 });
      cyl(g, Math.cos(a) * rr, 0.238, Math.sin(a) * rr, 0.032, 0.032, 0.02, C.pcbDark, 8);
    }
    for (let i = 0; i < 10; i++) {
      const a = Math.floor(rnd() * 8) * (Math.PI / 4);
      const len = 0.55 + rnd() * 0.95;
      const dist = r * (0.3 + rnd() * 0.42);
      const tr = box(g, Math.cos(a) * dist, 0.215, Math.sin(a) * dist, 0.06, 0.022, len, C.goldLite, { metalness: 0.48, roughness: 0.35 });
      tr.rotation.y = a;
    }
  }
}

function island(p, r, { tech = true, bulbColor = C.neonLime, foliage = 11 } = {}) {
  const g = new THREE.Group();
  g.position.set(p.x, 0, p.z);
  g.userData.place = p.id;
  scene.add(g);
  p.group = g;
  islandState.set(p.id, { group: g, baseY: 0, hopY: 0, hopVel: 0, hoverLift: 0 });
  pcbPlate(g, r, { tech });

  for (let i = 0; i < foliage; i++) {
    const a = (i / foliage) * Math.PI * 2 + rnd() * 0.35;
    const rr = r * (0.76 + rnd() * 0.15);
    if (i % 3 === 0) palm(g, Math.cos(a) * rr, Math.sin(a) * rr, 0.62 + rnd() * 0.22, -0.08 - rnd() * 0.12);
    else shrub(g, Math.cos(a) * rr, Math.sin(a) * rr, tech ? C.grass : '#339d52', 0.2 + rnd() * 0.1, !tech && i % 2 ? '#ff7c6e' : null);
  }
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 2 / 5 + 0.3;
    lamp(g, Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72, bulbColor);
  }
  return g;
}

function building(g, x, z, w, d, h, color = C.charcoal, roofColor = C.slate, { winA = C.neon, winB = C.neonPink, goldTrim = true, acUnit = false } = {}) {
  const id = g.userData.place;
  // Back & left structural walls (stay visible during cutaway)
  box(g, x, 0.26 + h / 2, z - d / 2, w, h, 0.09, color);
  box(g, x - w / 2, 0.26 + h / 2, z, 0.09, h, d, color);
  // Front & right cutaway walls
  const front = box(g, x, 0.26 + h / 2, z + d / 2, w, h, 0.09, color);
  const side = box(g, x + w / 2, 0.26 + h / 2, z, 0.09, h, d, color);
  cutaways.push({ mesh: front, id }, { mesh: side, id });
  // Foundation plinth & floor slab
  box(g, x, 0.24, z, w + 0.16, 0.1, d + 0.16, C.pcbDark);
  // Roof
  const roof = box(g, x, 0.3 + h, z, w + 0.14, 0.12, d + 0.14, roofColor);
  roofs.push({ mesh: roof, y: roof.position.y, id });
  if (goldTrim) {
    const trim = box(g, x, 0.37 + h, z, w + 0.2, 0.03, d + 0.2, C.gold, { metalness: 0.5, roughness: 0.35 });
    roofs.push({ mesh: trim, y: trim.position.y, id });
  }
  if (acUnit) {
    const ac = box(g, x - w * 0.22, 0.44 + h, z - d * 0.18, 0.22, 0.14, 0.2, C.metalDark);
    roofs.push({ mesh: ac, y: ac.position.y, id });
  }
  // Neon window bands
  const floors = Math.max(1, Math.floor(h / 0.44));
  for (let j = 0; j < floors; j++) {
    const wy = 0.52 + j * 0.44;
    cutaways.push({ mesh: box(g, x, wy, z + d / 2 + 0.04, w * 0.72, 0.11, 0.03, neon(winA, 0.55, 1.5)), id });
    cutaways.push({ mesh: box(g, x + w / 2 + 0.04, wy, z, 0.03, 0.11, d * 0.72, neon(j % 2 ? winB : winA, 0.55, 1.5)), id });
  }
  return roof;
}

function sign(g, text, x, y, z, w, bg = '#101820', fg = '#f4f7fb', border = '#2ef0d888') {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 160;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 160);
  ctx.strokeStyle = border;
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 492, 140);
  ctx.fillStyle = fg;
  ctx.font = '800 62px Manrope,Arial,sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 86, 460);
  const tx = new THREE.CanvasTexture(c);
  tx.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, w * 160 / 512),
    new THREE.MeshStandardMaterial({ map: tx, roughness: 0.48, metalness: 0.12, emissive: '#0c2432', emissiveIntensity: 0.3 })
  );
  m.position.set(x, y, z);
  g.add(m);
  return m;
}

function screenTexture(lines, bg = '#081720', accent = '#2ef0d8') {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 384;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 384);
  // Top window bar
  ctx.fillStyle = '#112938';
  ctx.fillRect(0, 0, 512, 42);
  ['#e86b58', '#e5b73b', '#3ec47d'].forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(24 + i * 22, 21, 7, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.strokeStyle = accent;
  ctx.lineWidth = 5;
  ctx.strokeRect(3, 3, 506, 378);
  ctx.font = '600 28px monospace';
  lines.forEach((line, idx) => {
    ctx.fillStyle = idx % 2 === 0 ? accent : '#d9f6f0';
    ctx.fillText(line, 24, 92 + idx * 46, 464);
  });
  // Blinking block cursor
  ctx.fillStyle = '#b9ff4a';
  ctx.fillRect(24, 92 + lines.length * 46 - 24, 18, 28);
  const tx = new THREE.CanvasTexture(c);
  tx.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({ map: tx, roughness: 0.35, metalness: 0.1, emissive: '#143844', emissiveIntensity: 0.45 });
}

function bigLabel(g, text, x, y, z, w = 2.2, color = '#f4f7fb', bg = '#0f1822') {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 1024, 256);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 34, 1024, 188);
  ctx.strokeStyle = '#e0b12a';
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 44, 1004, 168);
  ctx.fillStyle = color;
  ctx.font = '800 132px Manrope,Arial,sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 512, 130, 960);
  const tx = new THREE.CanvasTexture(c);
  tx.colorSpace = THREE.SRGBColorSpace;
  const depth = 0.18;
  const body = box(g, x, y, z, w, w * 0.24, depth, C.metal, { metalness: 0.45, roughness: 0.38 });
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(w, w * 0.24),
    new THREE.MeshStandardMaterial({ map: tx, roughness: 0.38, metalness: 0.2, emissive: '#102230', emissiveIntensity: 0.35 })
  );
  face.position.set(x, y, z + depth / 2 + 0.012);
  g.add(face);
  return body;
}

function circuitBridge(a, b, idx) {
  const from = new THREE.Vector3(a.x, 0, a.z);
  const to = new THREE.Vector3(b.x, 0, b.z);
  const dir = new THREE.Vector3().subVectors(to, from).normalize();
  from.addScaledVector(dir, 2.08);
  to.addScaledVector(dir, -2.08);

  const g = new THREE.Group();
  scene.add(g);
  const len = from.distanceTo(to);
  const mid = from.clone().add(to).multiplyScalar(0.5);
  g.position.set(mid.x, 0.1, mid.z);
  g.rotation.y = Math.atan2(to.x - from.x, to.z - from.z);

  // Dark PCB walkway deck + side glowing rails
  box(g, 0, -0.04, 0, 0.78, 0.06, len, C.pcbDark);
  box(g, -0.37, 0.02, 0, 0.04, 0.04, len, neon(C.neon, 0.45, 1.4));
  box(g, 0.37, 0.02, 0, 0.04, 0.04, len, neon(C.neon, 0.45, 1.4));

  // Triple gold copper traces + solder vias
  for (const x of [-0.22, 0, 0.22]) {
    box(g, x, 0.01, 0, 0.095, 0.045, len, C.gold, { metalness: 0.55, roughness: 0.32 });
    for (let z = -len / 2 + 0.2; z <= len / 2 - 0.2; z += 0.52) {
      cyl(g, x, 0.045, z, 0.075, 0.075, 0.04, C.goldLite, 8, { metalness: 0.55, roughness: 0.3 });
    }
  }

  // Animated glowing data pulse orb traveling along the bridge
  const orb = mesh(new THREE.SphereGeometry(0.085, 10, 8), neon(idx % 2 ? C.neon : C.goldLite, 0.9, 2.0), g, 0, 0.1, 0);
  orb.castShadow = false;
  pulses.push({ orb, len: len - 0.25, phase: idx * 1.35, speed: 0.52 + (idx % 3) * 0.1 });
}

function boat(x, z, scale = 1, hullColor = C.white, stripe = C.accent || '#d96b43') {
  const g = new THREE.Group();
  g.position.set(x, -0.02, z);
  g.scale.setScalar(scale);
  scene.add(g);
  sphere(g, 0, 0.05, 0, 0.44, hullColor, 0.55, 0.28, 1.08);
  box(g, 0, 0.07, 0, 0.45, 0.04, 0.72, stripe);
  box(g, 0, 0.17, 0.06, 0.26, 0.12, 0.42, C.slate);
  cyl(g, 0, 0.68, 0, 0.016, 0.018, 1.06, C.metal, 6);
  // Main sail
  const sail = new THREE.Shape();
  sail.moveTo(0.03, 0.22);
  sail.lineTo(0.03, 1.18);
  sail.lineTo(0.54, 0.22);
  sail.closePath();
  const s = mesh(new THREE.ShapeGeometry(sail), '#f2fcff', g, 0, 0, 0, { side: THREE.DoubleSide });
  s.rotation.y = -0.65;
  // Jib sail
  const jib = new THREE.Shape();
  jib.moveTo(-0.03, 0.24);
  jib.lineTo(-0.03, 0.92);
  jib.lineTo(-0.34, 0.24);
  jib.closePath();
  const j = mesh(new THREE.ShapeGeometry(jib), '#dff7fb', g, 0, 0, 0, { side: THREE.DoubleSide });
  j.rotation.y = -0.65;
  boats.push({ g, x, z, phase: rnd() * 6 });
  return g;
}

function buoy(x, z) {
  const g = new THREE.Group();
  g.position.set(x, -0.04, z);
  scene.add(g);
  cyl(g, 0, 0.08, 0, 0.14, 0.18, 0.18, '#d96b43', 10);
  cyl(g, 0, 0.22, 0, 0.09, 0.11, 0.12, C.white, 10);
  const top = mesh(new THREE.SphereGeometry(0.055, 8, 6), neon(C.neonLime, 0.85, 2.0), g, 0, 0.34, 0);
  top.castShadow = false;
  twinkling.push({ mat: top.material, phase: rnd() * 6 });
}
// Custom GLSL Liquid Ocean Shader (poster-banded tropical currents + island foam rings + interactive ripples + Prism marbling)
function createOceanMaterial() {
  const islandVecs = [
    ...places.map((p) => new THREE.Vector3(p.x, p.z, islandRadii[p.id] * 1.12)),
    ...outerIslets.map(([x, z, r]) => new THREE.Vector3(x, z, r * 1.05)),
  ];

  waterUniforms = {
    uTime: { value: 0 },
    uNight: { value: 0 },
    uPrism: { value: 0 },
    uFogColor: { value: new THREE.Color(C.sky) },
    uIslands: { value: islandVecs },
    uRipples: {
      value: [
        new THREE.Vector4(0, 0, -99, 0),
        new THREE.Vector4(0, 0, -99, 0),
        new THREE.Vector4(0, 0, -99, 0),
        new THREE.Vector4(0, 0, -99, 0),
      ],
    },
  };

  return new THREE.ShaderMaterial({
    uniforms: waterUniforms,
    vertexShader: `
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uNight;
      uniform float uPrism;
      uniform vec3 uFogColor;
      uniform vec3 uIslands[12];
      uniform vec4 uRipples[4];
      varying vec3 vWorld;

      // Smooth organic wave folding for marbled liquid bands
      float liquidField(vec2 p, float t) {
        vec2 q = p * 0.14;
        float w1 = sin(q.x * 1.3 + t * 0.55 + cos(q.y * 1.1 - t * 0.35));
        float w2 = cos(q.y * 1.5 - t * 0.42 + sin(q.x * 1.2 + q.y * 0.6 + t * 0.25));
        float w3 = sin((q.x - q.y) * 1.9 + t * 0.48 + w1 * 1.35);
        return (w1 + w2 + w3) * 0.3333;
      }

      vec3 prismPalette(float phase) {
        vec3 c0 = vec3(0.96, 0.43, 0.28); // sunset coral
        vec3 c1 = vec3(0.97, 0.76, 0.24); // warm gold
        vec3 c2 = vec3(0.90, 0.28, 0.58); // electric magenta
        vec3 c3 = vec3(0.14, 0.82, 0.80); // cyber aqua
        vec3 c4 = vec3(0.32, 0.16, 0.54); // cosmic violet
        float s = fract(phase) * 5.0;
        float idx = floor(s);
        float f = smoothstep(0.12, 0.88, fract(s));
        if (idx < 0.5) return mix(c0, c1, f);
        if (idx < 1.5) return mix(c1, c2, f);
        if (idx < 2.5) return mix(c2, c3, f);
        if (idx < 3.5) return mix(c3, c4, f);
        return mix(c4, c0, f);
      }

      void main() {
        vec2 p = vWorld.xz;
        float t = uTime;
        float f = liquidField(p, t);

        // Subtle posterized contour steps
        float band = floor((f * 0.5 + 0.5) * 6.0) / 6.0;
        float smoothBand = mix(f * 0.5 + 0.5, band, 0.42);

        // Day tropical sea
        vec3 dayDeep = vec3(0.10, 0.68, 0.77);
        vec3 dayMid  = vec3(0.16, 0.81, 0.85);
        vec3 dayHi   = vec3(0.45, 0.90, 0.92);
        vec3 colDay  = mix(dayDeep, dayMid, smoothstep(0.15, 0.68, smoothBand));
        colDay = mix(colDay, dayHi, smoothstep(0.72, 0.95, smoothBand) * 0.55);

        // Night neon lagoon
        vec3 nightDeep = vec3(0.035, 0.14, 0.21);
        vec3 nightMid  = vec3(0.055, 0.23, 0.32);
        vec3 nightGlow = vec3(0.16, 0.78, 0.76);
        vec3 colNight  = mix(nightDeep, nightMid, smoothBand);
        float bioThread = smoothstep(0.76, 0.9, abs(sin(f * 6.283 + t * 0.4)));
        colNight += nightGlow * bioThread * 0.16;

        // Prism ("From Glitch to Glory") poster-marbled liquid
        float radial = length(p) * 0.045;
        float prismPhase = radial - t * 0.09 + f * 0.72;
        vec3 colPrism = prismPalette(prismPhase);
        // Fine ink contour line along poster band seams in prism mode
        float seam = abs(fract(prismPhase * 5.0) - 0.5);
        float inkLine = 1.0 - smoothstep(0.43, 0.485, seam);
        colPrism = mix(vec3(0.08, 0.05, 0.12), colPrism, mix(1.0, inkLine, 0.55));

        vec3 col = mix(colDay, colNight, uNight);
        col = mix(col, colPrism, uPrism);

        // Concentric animated foam rings around every island & islet
        float minDist = 99.0;
        for (int i = 0; i < 12; i++) {
          vec3 isl = uIslands[i];
          float d = length(p - isl.xy) - isl.z;
          minDist = min(minDist, d);
        }

        if (minDist < 2.2) {
          float shoreGlow = smoothstep(1.8, 0.0, minDist);
          vec3 shallowCol = mix(vec3(0.48, 0.93, 0.90), vec3(0.15, 0.65, 0.68), uNight);
          shallowCol = mix(shallowCol, vec3(0.98, 0.84, 0.42), uPrism * 0.7);
          col = mix(col, shallowCol, shoreGlow * 0.45);

          float ringWave = sin(minDist * 5.2 - t * 2.2 + f * 1.4);
          float foam = smoothstep(0.72, 0.92, ringWave) * smoothstep(1.55, 0.05, minDist);
          float innerFoam = smoothstep(0.28, 0.02, minDist);
          vec3 foamCol = mix(vec3(0.94, 0.99, 0.98), vec3(0.32, 0.92, 0.86), uNight * 0.7);
          foamCol = mix(foamCol, vec3(1.0, 0.94, 0.75), uPrism);
          col = mix(col, foamCol, clamp(foam * 0.58 + innerFoam * 0.72, 0.0, 0.85));
        }

        // Interactive click & Space-pulse expanding ripples
        for (int i = 0; i < 4; i++) {
          vec4 rip = uRipples[i];
          float age = t - rip.z;
          if (age > 0.0 && age < 3.6 && rip.w > 0.0) {
            float rad = age * 6.8;
            float dist = abs(length(p - rip.xy) - rad);
            float ring = smoothstep(0.42, 0.04, dist) * (1.0 - age / 3.6) * rip.w;
            vec3 ripCol = mix(vec3(0.96, 1.0, 0.98), vec3(0.18, 0.94, 0.85), uNight);
            ripCol = mix(ripCol, vec3(0.98, 0.92, 0.42), uPrism);
            col = mix(col, ripCol, clamp(ring * 0.78, 0.0, 0.9));
          }
        }

        // Soft distance horizon blend into sky
        float distFromCenter = length(p);
        float fog = smoothstep(26.0, 74.0, distFromCenter);
        col = mix(col, uFogColor, fog);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

// Live CRT Screen Texture on the Terminal Tower
function createCrtTexture() {
  crtCanvas = document.createElement('canvas');
  crtCanvas.width = 512;
  crtCanvas.height = 256;
  crtCtx = crtCanvas.getContext('2d');
  crtTex = new THREE.CanvasTexture(crtCanvas);
  crtTex.colorSpace = THREE.SRGBColorSpace;
  drawCrtFrame(true);
  return crtTex;
}

function updateCrtScreen(line) {
  crtStatusLine = line;
  drawCrtFrame(true);
}

function drawCrtFrame(cursorOn) {
  if (!crtCtx || !crtTex) return;
  const ctx = crtCtx;
  ctx.fillStyle = '#061510';
  ctx.fillRect(0, 0, 512, 256);

  // Subtle scanlines
  ctx.fillStyle = 'rgba(46, 240, 216, 0.06)';
  for (let y = 0; y < 256; y += 6) ctx.fillRect(0, y, 512, 2);

  ctx.strokeStyle = '#2ef0d8';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 492, 236);

  ctx.fillStyle = '#c6ff4a';
  ctx.font = 'bold 46px monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('>_ ANDREW.OS', 34, 78);

  ctx.fillStyle = '#2ef0d8';
  ctx.font = '600 36px monospace';
  const line = crtStatusLine.slice(0, 17);
  ctx.fillText(line + (cursorOn ? ' █' : ''), 34, 158);

  ctx.fillStyle = '#5eb8a8';
  ctx.font = '500 22px monospace';
  ctx.fillText('press / to cast', 34, 214);
  crtTex.needsUpdate = true;
}
function makeCity() {
  // =========================================================================
  // 1. @theafr — CENTRAL PROCESSOR HUB & ARCHITECT'S STUDIO
  // =========================================================================
  const hub = island(places[0], 2.45, { bulbColor: C.neon });

  // Main CPU die housing (with cutaway front/side so interior studio opens cleanly!)
  building(hub, 0, 0, 1.75, 1.65, 1.12, C.charcoal, C.metal, { winA: C.neon, winB: C.goldLite, goldTrim: true });
  // Stepped silver IHS heat spreader lid + gold corner alignment triangle
  const ihs = box(hub, 0, 1.56, 0, 1.48, 0.16, 1.4, C.metal, { metalness: 0.65, roughness: 0.25 });
  const ihsCore = box(hub, 0, 1.66, 0, 0.92, 0.06, 0.86, C.charcoal);
  const cornerTri = cone(hub, -0.58, 1.67, 0.54, 0.11, 0.04, C.goldLite, 3);
  roofs.push(
    { mesh: ihs, y: ihs.position.y, id: 'about' },
    { mesh: ihsCore, y: ihsCore.position.y, id: 'about' },
    { mesh: cornerTri, y: cornerTri.position.y, id: 'about' }
  );
  sign(hub, '@theafr', 0, 1.15, 0.88, 1.55, '#0c1824', C.neon);

  // Dense peripheral gold CPU contact pins & SMD capacitors around all 4 edges
  for (let i = -3; i <= 3; i++) {
    box(hub, i * 0.25, 0.32, 1.04, 0.08, 0.08, 0.18, C.gold, { metalness: 0.6, roughness: 0.3 });
    box(hub, i * 0.25, 0.32, -1.04, 0.08, 0.08, 0.18, C.gold, { metalness: 0.6, roughness: 0.3 });
    box(hub, 1.08, 0.32, i * 0.24, 0.18, 0.08, 0.08, C.gold, { metalness: 0.6, roughness: 0.3 });
    box(hub, -1.08, 0.32, i * 0.24, 0.18, 0.08, 0.08, C.gold, { metalness: 0.6, roughness: 0.3 });
  }

  // Twin copper heat-pipes + finned anodized heatsink towers flanking the CPU
  for (const side of [-1, 1]) {
    const hx = side * 1.32;
    // Copper pipes arching out
    cyl(hub, side * 1.04, 1.05, -0.22, 0.055, 0.055, 1.25, C.copper, 10, { metalness: 0.65, roughness: 0.3 });
    cyl(hub, side * 1.04, 1.05, 0.22, 0.055, 0.055, 1.25, C.copper, 10, { metalness: 0.65, roughness: 0.3 });
    // Stacked heatsink cooling fins
    for (let f = 0; f < 6; f++) {
      box(hub, hx, 0.45 + f * 0.16, -0.1, 0.42, 0.04, 0.68, f % 2 ? C.metal : C.slateLite, { metalness: 0.5, roughness: 0.35 });
    }
    // Glowing cyan coolant spine
    box(hub, hx + side * 0.22, 0.85, -0.1, 0.035, 0.88, 0.1, neon(C.neon, 0.75, 1.8));
  }

  // Orbiting holographic data ring + central beacon spire above CPU
  const haloRing = mesh(new THREE.TorusGeometry(0.68, 0.035, 8, 32), neon(C.neon, 0.85, 1.9), hub, 0, 2.02, 0);
  haloRing.rotation.x = Math.PI / 2 - 0.18;
  haloRing.castShadow = false;
  spinners.push({ obj: haloRing, axis: 'z', speed: 0.9 });
  cyl(hub, 0, 1.95, 0, 0.04, 0.08, 0.58, C.metal, 10);
  bigLabel(hub, '@theafr', 0, 2.55, 0, 2.25, C.white, '#0b1622');

  // Flanking corner architect studios
  building(hub, -1.28, 1.02, 0.6, 0.58, 0.98, C.slate, C.charcoal, { winA: C.neon, winB: C.neonLime, acUnit: true });
  building(hub, 1.28, 1.02, 0.6, 0.58, 1.12, C.slate, C.charcoal, { winA: C.neonOrange, winB: C.neon });

  // Cutaway interior: Andrew's architect studio inside the CPU core
  box(hub, -0.1, 0.3, 0, 1.38, 0.03, 1.24, '#133140'); // studio rug
  box(hub, -0.22, 0.52, -0.32, 0.95, 0.06, 0.42, C.wood); // walnut desk
  box(hub, -0.62, 0.38, -0.32, 0.06, 0.28, 0.36, C.charcoal);
  box(hub, 0.18, 0.38, -0.32, 0.06, 0.28, 0.36, C.charcoal);
  // Dual curved code monitors with canvas screen
  const codeMat = screenTexture(['> smcli --dev', 'fn main() {', '  ship(idea);', '}'], '#081822', '#2ef0d8');
  const monL = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, 0.03), codeMat);
  monL.position.set(-0.36, 0.7, -0.4); monL.rotation.y = 0.18; hub.add(monL);
  const monR = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.24, 0.03), codeMat);
  monR.position.set(0.02, 0.7, -0.4); monR.rotation.y = -0.18; hub.add(monR);
  // Mechanical keyboard, warm desk lamp, mug, chair & mini server rack
  box(hub, -0.2, 0.56, -0.2, 0.34, 0.025, 0.12, C.metal);
  cyl(hub, 0.15, 0.59, -0.2, 0.04, 0.035, 0.08, '#e86b4a', 8); // coffee mug
  cyl(hub, -0.58, 0.66, -0.42, 0.015, 0.02, 0.26, C.gold, 6);
  sphere(hub, -0.54, 0.79, -0.38, 0.06, neon(C.warmGlow, 0.9, 2.0));
  box(hub, -0.2, 0.46, 0.15, 0.24, 0.06, 0.24, '#e06e4d'); // swivel chair seat
  box(hub, -0.2, 0.62, 0.25, 0.24, 0.28, 0.05, '#e06e4d'); // chair back
  box(hub, 0.52, 0.64, -0.42, 0.28, 0.72, 0.28, '#0f1622'); // server rack
  for (let l = 0; l < 4; l++) box(hub, 0.52, 0.42 + l * 0.14, -0.27, 0.18, 0.03, 0.02, neon(l % 2 ? C.neonLime : C.neon, 0.9, 1.9));

  // =========================================================================
  // 2. GitHub — OPEN-SOURCE FORGE & CONTRIBUTION PLAZA
  // =========================================================================
  const gh = island(places[1], 2.58, { bulbColor: C.neonLime });

  // Main GitHub Forge HQ
  building(gh, 0, -0.22, 2.15, 1.48, 1.72, C.charcoal, C.glass, { winA: C.neonLime, winB: C.neon, acUnit: true });
  sign(gh, 'GITHUB', 0, 1.82, 0.58, 1.78, '#0c1622', C.neonLime, '#b9ff4a88');
  bigLabel(gh, 'GITHUB', 0, 2.6, 0.15, 2.3, C.white, '#0c1420');

  // Sculptural Rooftop Git Branch Monument (main rail + diverging feature branch + glowing commit nodes)
  const branchGroup = new THREE.Group();
  branchGroup.position.set(0, 2.15, -0.38);
  gh.add(branchGroup);
  box(branchGroup, 0, 0.08, 0, 1.45, 0.06, 0.06, neon(C.neon, 0.75, 1.7));
  const featRail = box(branchGroup, 0.12, 0.22, 0.2, 0.85, 0.05, 0.05, neon(C.neonPink, 0.75, 1.7));
  featRail.rotation.y = 0.22;
  for (const [cx, cy, cz, col] of [
    [-0.58, 0.08, 0, C.neonLime], [0, 0.08, 0, C.neon], [0.58, 0.08, 0, C.neonLime],
    [-0.18, 0.22, 0.22, C.neonPink], [0.32, 0.22, 0.16, C.neonPink]
  ]) {
    sphere(branchGroup, cx, cy, cz, 0.095, neon(col, 0.85, 1.9));
  }
  roofs.push({ mesh: branchGroup, y: branchGroup.position.y, id: 'projects' });

  // 3D Isometric GitHub Contribution Matrix Courtyard (front plaza!)
  const contribPalette = ['#0f4d3b', '#177a58', '#22b377', '#5bf69e', '#b9ff4a'];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 7; col++) {
      const lvl = (row * 3 + col * 5 + (row === col ? 2 : 0)) % 5;
      const h = 0.06 + lvl * 0.045;
      box(gh, -0.78 + col * 0.26, 0.22 + h / 2, 0.88 + row * 0.24, 0.2, h, 0.18, lvl >= 3 ? neon(contribPalette[lvl], 0.55, 1.45) : contribPalette[lvl]);
    }
  }

  // Distinct Mini-Project Landmarks (4 real repos + NOMAD shipping workshop)
  // smcli — terminal vault + stacked SQLite rings + glowing semantic search crystal
  building(gh, -1.55, 0.72, 0.72, 0.7, 1.0, C.slate, C.charcoal, { winA: C.neon, winB: C.neonLime, goldTrim: false });
  cyl(gh, -1.55, 1.48, 0.72, 0.24, 0.24, 0.08, C.metal, 16);
  cyl(gh, -1.55, 1.6, 0.72, 0.24, 0.24, 0.08, C.metal, 16);
  const smCrystal = mesh(new THREE.OctahedronGeometry(0.16, 0), neon(C.neon, 0.85, 1.9), gh, -1.55, 1.84, 0.72);
  spinners.push({ obj: smCrystal, axis: 'y', speed: 1.2 });
  sign(gh, 'smcli', -1.55, 0.96, 1.11, 0.72, '#0d1822', C.neon);

  // swift-pass — brushed aluminum Apple-style vault crowned with golden Keychain padlock
  building(gh, 1.45, -1.08, 0.76, 0.72, 1.08, '#cfd6e2', '#9aa6b8', { winA: C.neonOrange, winB: C.goldLite, goldTrim: false });
  box(gh, 1.45, 1.62, -1.08, 0.34, 0.26, 0.2, C.gold, { metalness: 0.65, roughness: 0.25 }); // padlock body
  const shackle = mesh(new THREE.TorusGeometry(0.11, 0.032, 8, 16, Math.PI), C.metal, gh, 1.45, 1.75, -1.08);
  shackle.castShadow = true;
  sign(gh, 'swift-pass', 1.45, 1.05, -0.68, 0.82, '#1c2432', C.goldLite, '#f0d06088');

  // dibs — twin coordinated agent relay towers linked by glowing skybridge
  building(gh, 1.54, 0.72, 0.42, 0.56, 1.14, C.slate, C.charcoal, { winA: C.neon, winB: C.neon, goldTrim: false });
  box(gh, 1.12, 0.72, 0.72, 0.28, 0.82, 0.42, '#1c2a3e');
  box(gh, 1.33, 1.02, 0.72, 0.32, 0.09, 0.16, neon(C.neon, 0.75, 1.7)); // skybridge
  sign(gh, 'dibs', 1.42, 0.96, 1.06, 0.72, '#0e1928', C.neon);

  // llmate — token-pipeline pavilion with glowing lime crystal core
  building(gh, -1.38, -1.12, 0.74, 0.72, 1.02, '#192a38', C.charcoal, { winA: C.neonLime, winB: C.neon, goldTrim: false });
  cyl(gh, -1.38, 1.58, -1.12, 0.22, 0.08, 0.34, neon(C.neonLime, 0.7, 1.6), 6); // token funnel prism
  sign(gh, 'llmate', -1.38, 0.98, -0.72, 0.74, '#0c1c18', C.neonLime);

  // NOMAD shipping-crate outpost with mini yellow crane boom
  box(gh, 1.92, 0.6, -0.18, 0.52, 0.72, 0.62, C.neonOrange);
  for (let rib = -2; rib <= 2; rib++) box(gh, 1.92 + rib * 0.1, 0.6, 0.14, 0.03, 0.68, 0.03, '#c85020');
  cyl(gh, 2.08, 1.24, -0.35, 0.03, 0.04, 0.65, C.gold, 8);
  const boom = box(gh, 1.88, 1.54, -0.25, 0.56, 0.05, 0.06, C.gold);
  boom.rotation.z = 0.22;
  sign(gh, 'NOMAD', 1.92, 1.02, 0.15, 0.62, '#3a1808', '#ffe7c8', '#ff9f6088');

  // Cutaway interior inside GitHub HQ
  const prBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(1.45, 0.85),
    screenTexture(['PR #42 MERGED', 'smcli  v1.4 OK', 'dibs   MCP  OK', 'llmate JSR  OK'], '#0a1924', '#b9ff4a')
  );
  prBoard.position.set(0, 1.05, -0.88);
  gh.add(prBoard);
  box(gh, -0.5, 0.52, -0.2, 0.68, 0.06, 0.34, C.slateLite);
  box(gh, 0.45, 0.52, -0.2, 0.68, 0.06, 0.34, C.slateLite);
  box(gh, -0.5, 0.68, -0.28, 0.34, 0.22, 0.03, neon(C.neon, 0.65, 1.6));
  box(gh, 0.45, 0.68, -0.28, 0.34, 0.22, 0.03, neon(C.neonLime, 0.65, 1.6));

  // =========================================================================
  // 3. Career — HARD DRIVE ARCHIVE, MARINES PLINTH & LIGHTHOUSE SPIRE
  // =========================================================================
  const car = island(places[2], 2.52, { bulbColor: C.goldLite });

  // Main Hard Drive Chassis
  building(car, 0, -0.22, 2.15, 1.72, 1.46, C.slate, '#3b455c', { winA: C.neon, winB: C.goldLite });

  // Brushed aluminum Hard Drive Platter Assembly on roof
  const hddGroup = new THREE.Group();
  hddGroup.position.set(0, 1.84, -0.18);
  car.add(hddGroup);
  // Corner Torx mounting screws
  for (const [sx, sz] of [[-0.95, -0.72], [0.95, -0.72], [-0.95, 0.72], [0.95, 0.72]]) {
    cyl(hddGroup, sx, 0.04, sz, 0.06, 0.06, 0.06, C.metal, 6);
  }
  // Spinning mirror platter with concentric etched magnetic data tracks
  const platterSpin = new THREE.Group();
  hddGroup.add(platterSpin);
  cyl(platterSpin, 0, 0.05, 0, 0.98, 0.98, 0.07, C.metal, 40, { metalness: 0.78, roughness: 0.2 });
  for (const [rad, col] of [[0.84, C.gold], [0.64, C.neon], [0.44, C.goldLite]]) {
    const tr = mesh(new THREE.TorusGeometry(rad, 0.015, 6, 36), neon(col, 0.5, 1.35), platterSpin, 0, 0.095, 0);
    tr.rotation.x = Math.PI / 2;
  }
  cyl(platterSpin, 0, 0.12, 0, 0.22, 0.24, 0.12, C.charcoal, 16);
  box(platterSpin, 0, 0.19, 0, 0.26, 0.025, 0.05, C.gold); // visible spin key
  spinners.push({ obj: platterSpin, axis: 'y', speed: 0.85 });

  // Sweeping Actuator Read/Write Arm + voice coil housing + glowing laser read head
  const armPivot = new THREE.Group();
  armPivot.position.set(0.84, 0.14, 0.56);
  hddGroup.add(armPivot);
  cyl(armPivot, 0, 0, 0, 0.18, 0.2, 0.12, C.charcoal, 16);
  box(armPivot, -0.44, 0.02, -0.26, 0.96, 0.045, 0.12, C.gold, { metalness: 0.65, roughness: 0.28 }).rotation.y = -0.52;
  const laserTip = sphere(armPivot, -0.82, 0.01, -0.48, 0.055, neon(C.neon, 0.95, 2.1));
  laserTip.castShadow = false;
  actuatorArm = armPivot;
  roofs.push({ mesh: hddGroup, y: hddGroup.position.y, id: 'career' });

  bigLabel(car, 'CAREER', 0, 2.7, 0.1, 2.2, C.white, '#0f1a26');
  sign(car, 'HARD DRIVE', 0, 1.18, 0.72, 1.85, '#101a24', C.neon);

  // US MARINES Garrison Plinth (front-left) — crimson & dress-gold monument + flagpole
  box(car, -1.28, 0.36, 0.95, 0.92, 0.22, 0.78, '#5a1419');
  box(car, -1.28, 0.72, 0.95, 0.72, 0.52, 0.58, C.crimson);
  // Gold chevron stripes
  box(car, -1.28, 0.92, 1.25, 0.52, 0.05, 0.03, C.goldLite);
  box(car, -1.28, 0.82, 1.25, 0.52, 0.05, 0.03, C.goldLite);
  // Flagpole + fluttering crimson/gold pennant
  cyl(car, -1.62, 1.15, 0.75, 0.02, 0.025, 1.55, C.metal, 8);
  sphere(car, -1.62, 1.95, 0.75, 0.05, C.goldLite);
  const pennant = box(car, -1.42, 1.76, 0.75, 0.42, 0.24, 0.03, C.crimson);
  box(pennant, 0, 0, 0.02, 0.16, 0.08, 0.01, C.goldLite);
  sways.push({ obj: pennant, base: 0, amp: 0.14, phase: 0.5 });
  sign(car, 'US MARINES', -1.24, 0.62, 1.32, 1.05, '#6b1212', '#ffe6d0', '#e0b12a88');

  // Cloudflare / AWS Edge Tower (ADZZ, back-left)
  building(car, -1.45, -0.78, 0.64, 0.64, 1.25, C.charcoal, C.slate, { winA: C.neonOrange, winB: C.neon, goldTrim: false });
  cyl(car, -1.45, 1.85, -0.78, 0.025, 0.04, 0.62, C.metal, 8);
  const edgeRing = mesh(new THREE.TorusGeometry(0.24, 0.025, 6, 20), neon(C.neonOrange, 0.8, 1.9), car, -1.45, 1.82, -0.78);
  edgeRing.rotation.x = Math.PI / 2;

  // Coastal Lighthouse Spire (Freelance · 55 -> 84 Lighthouse!) on outer east shore
  const lh = new THREE.Group();
  lh.position.set(1.75, 0.22, -0.65);
  car.add(lh);
  cyl(lh, 0, 0.35, 0, 0.22, 0.3, 0.7, C.white, 14);
  cyl(lh, 0, 0.62, 0, 0.23, 0.25, 0.18, '#d95840', 14);
  cyl(lh, 0, 0.95, 0, 0.17, 0.22, 0.5, C.white, 14);
  cyl(lh, 0, 1.28, 0, 0.19, 0.19, 0.22, neon(C.warmGlow, 0.9, 2.2), 12); // lantern room
  cone(lh, 0, 1.5, 0, 0.23, 0.24, '#c44632', 12); // lighthouse dome cap
  // Rotating light beam cone
  const beamGroup = new THREE.Group();
  beamGroup.position.set(0, 1.28, 0);
  lh.add(beamGroup);
  const beamMat = new THREE.MeshStandardMaterial({ color: C.warmGlow, emissive: C.warmGlow, emissiveIntensity: 0.7, transparent: true, opacity: 0.28, roughness: 0.2 });
  const beam = new THREE.Mesh(new THREE.ConeGeometry(0.26, 1.2, 10, 1, true), beamMat);
  beam.rotation.z = Math.PI / 2;
  beam.position.x = 0.65;
  beamGroup.add(beam);
  beaconBeams.push(beamGroup);

  // DEV Archive Annex (front-right)
  building(car, 1.32, 0.88, 0.66, 0.72, 1.1, C.charcoal, C.slate, { winA: C.neonLime, winB: C.neon });
  sign(car, 'DEV', 1.32, 0.78, 1.28, 0.68, '#0c1820', C.neonLime);

  // Cutaway interior inside Hard Drive HQ: illuminated timeline wall + racks
  const tlWall = new THREE.Mesh(
    new THREE.PlaneGeometry(1.55, 0.78),
    screenTexture(['2024 ADZZ 200k+', '2019 LH 55->84', '2017 LENDIT API', '2004 USMC 12YR'], '#0c1824', '#f4d66e')
  );
  tlWall.position.set(0, 0.95, -0.96);
  car.add(tlWall);
  box(car, -0.62, 0.62, -0.25, 0.34, 0.66, 0.44, '#111926');
  box(car, 0.58, 0.52, -0.2, 0.58, 0.06, 0.34, C.wood);

  // =========================================================================
  // 4. Terminal — MAINFRAME COMMAND MONOLITH & MECHANICAL KEYCAP PLAZA
  // =========================================================================
  const term = island(places[3], 2.52, { tech: true, bulbColor: C.neonLime });

  // Towering Terminal Mainframe Monolith
  building(term, 0, -0.24, 1.56, 1.46, 2.86, '#121a26', '#0c141d', { winA: C.neonLime, winB: C.neon });

  // Large procedural live-styled Terminal Screen Facade on the monolith
  const termScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.26, 0.96),
    new THREE.MeshBasicMaterial({ map: createCrtTexture(), toneMapped: false })
  );
  termScreen.position.set(0, 2.1, 0.52);
  term.add(termScreen);
  cutaways.push({ mesh: termScreen, id: 'tools' });

  // Rooftop Telemetry Antenna Array + pulsing lime beacon
  const antGroup = new THREE.Group();
  antGroup.position.set(0, 3.24, -0.24);
  term.add(antGroup);
  cyl(antGroup, -0.42, 0.35, -0.25, 0.022, 0.035, 0.72, C.metal, 8);
  cyl(antGroup, 0.42, 0.25, -0.25, 0.022, 0.032, 0.52, C.metal, 8);
  const topBeacon = sphere(antGroup, -0.42, 0.74, -0.25, 0.07, neon(C.neonLime, 0.95, 2.2));
  twinkling.push({ mat: topBeacon.material, phase: 1.2 });
  roofs.push({ mesh: antGroup, y: antGroup.position.y, id: 'tools' });

  bigLabel(term, 'TERMINAL', 0, 3.72, 0.14, 2.35, C.neonLime, '#071612');

  // Distinct Stack Pavilions
  // Apple / SwiftUI pavilion — sleek silver cube with glowing coral Swift prism wing
  building(term, 1.32, 0.56, 0.66, 0.62, 1.0, '#dce4ee', '#adb9c9', { winA: C.neonOrange, winB: C.neon, goldTrim: false });
  const swiftWing = cone(term, 1.32, 1.62, 0.56, 0.26, 0.38, neon(C.neonOrange, 0.7, 1.65), 4);
  swiftWing.rotation.z = -0.35;
  sign(term, 'swift', 1.32, 0.9, 0.91, 0.64, '#1b1d26', C.neonOrange, '#ff7a3c88');

  // Edge / Cloudflare & mise pod
  building(term, -1.28, 0.56, 0.62, 0.62, 1.02, C.slate, C.charcoal, { winA: C.neon, winB: C.neonOrange, goldTrim: false });
  sign(term, 'zsh', -1.28, 0.9, 0.91, 0.58, '#0b1414', C.neon);

  // Back tool towers (lazygit, zoxide, mise)
  const backTools = [['lazygit', -1.18, -1.0], ['zoxide', 1.18, -1.0], ['mise', 0, -1.28]];
  backTools.forEach(([name, tx, tz], i) => {
    building(term, tx, tz, 0.58, 0.56, 0.96 + i * 0.08, C.slate, C.charcoal, { winA: C.neonLime, winB: C.neon, goldTrim: false });
    sign(term, name, tx, 0.88 + i * 0.08, tz + 0.32, 0.58, '#0b1512', C.neon);
  });

  // 3D Sculpted Mechanical Keycap Courtyard (4 glowing keycaps on front plaza!)
  const keyLabels = ['⌘', '›_', '⇥', '↵'];
  keyLabels.forEach((lbl, i) => {
    const kx = -0.66 + i * 0.44;
    const kz = 1.18;
    // Neon switch underglow base
    box(term, kx, 0.25, kz, 0.34, 0.06, 0.34, neon(i % 2 ? C.neonLime : C.neon, 0.8, 1.85));
    // Sculpted beveled keycap top
    cyl(term, kx, 0.37, kz, 0.14, 0.19, 0.18, '#192432', 4).rotation.y = Math.PI / 4;
    sign(term, lbl, kx, 0.47, kz, 0.26, '#14202e', C.neonLime, '#b9ff4a66').rotation.x = -Math.PI / 2;
  });

  // Cutaway interior inside Terminal Monolith: illuminated command wall, triple-screen console + twin server racks
  box(term, 0, 0.3, -0.24, 1.32, 0.03, 1.2, '#10352f');
  box(term, 0, 0.32, 0.14, 1.1, 0.02, 0.05, neon(C.neonLime, 0.7, 1.6));
  const innerTermWall = new THREE.Mesh(
    new THREE.PlaneGeometry(1.18, 1.05),
    screenTexture(['$ bun run build', 'edge: 12ms OK', 'swift: signed', 'cli:  4 ready'], '#0a201d', '#b9ff4a')
  );
  innerTermWall.position.set(0, 1.55, -0.89);
  term.add(innerTermWall);
  box(term, 0, 0.56, -0.52, 1.02, 0.06, 0.38, C.metal);
  for (const [mx, ry] of [[-0.32, 0.22], [0, 0], [0.32, -0.22]]) {
    const sc = box(term, mx, 0.78, -0.58, 0.28, 0.24, 0.03, neon(C.neonLime, 0.9, 1.9));
    sc.rotation.y = ry;
  }
  box(term, -0.56, 1.05, -0.24, 0.24, 1.4, 0.42, '#172634');
  box(term, 0.56, 1.05, -0.24, 0.24, 1.4, 0.42, '#172634');
  for (let l = 0; l < 5; l++) {
    box(term, -0.43, 0.55 + l * 0.22, -0.24, 0.025, 0.055, 0.26, neon(l % 2 ? C.neonLime : C.neon, 0.95, 2.0));
    box(term, 0.43, 0.55 + l * 0.22, -0.24, 0.025, 0.055, 0.26, neon(l % 2 ? C.neon : C.neonLime, 0.95, 2.0));
  }

  // =========================================================================
  // 5. Dad — WARM COASTAL FAMILY VILLA, GARDEN BENCH & WOODEN PIER
  // =========================================================================
  const dad = island(places[4], 2.48, { tech: false, bulbColor: C.warmGlow, foliage: 9 });

  // Warm Mediterranean Family Home
  building(dad, 0, -0.28, 1.66, 1.38, 1.16, C.stucco, C.terracotta, { winA: C.warmGlow, winB: C.warmGlow, goldTrim: false });
  // Pitched terracotta hip roof + cozy brick chimney
  const roofGeo = new THREE.CylinderGeometry(0, 1.32, 0.8, 4);
  roofGeo.rotateY(Math.PI / 4);
  const villaRoof = mesh(roofGeo, '#bc4b36', dad, 0, 1.76, -0.28);
  villaRoof.scale.set(1.04, 1, 0.9);
  const chimney = box(dad, 0.46, 1.95, -0.52, 0.24, 0.46, 0.24, '#8f392a');
  roofs.push({ mesh: villaRoof, y: villaRoof.position.y, id: 'family' }, { mesh: chimney, y: chimney.position.y, id: 'family' });
  bigLabel(dad, 'DAD', 0, 2.48, 0.14, 1.65, '#fff6eb', '#5e2218');

  // Timber Pergola Patio + Warm String-Light Lanterns (front-left of house)
  const pergX = -1.22, pergZ = 0.25;
  for (const [px, pz] of [[-0.36, -0.34], [0.36, -0.34], [-0.36, 0.34], [0.36, 0.34]]) {
    cyl(dad, pergX + px, 0.62, pergZ + pz, 0.032, 0.038, 0.78, C.wood, 6);
  }
  for (let b = -2; b <= 2; b++) {
    box(dad, pergX, 1.02, pergZ + b * 0.16, 0.82, 0.04, 0.05, C.wood);
  }
  // Glowing amber string lights draped across pergola
  for (let s = 0; s < 5; s++) {
    const bulb = sphere(dad, pergX - 0.32 + s * 0.16, 0.94 - Math.sin(s / 4 * Math.PI) * 0.08, pergZ + 0.34, 0.042, neon(C.warmGlow, 0.9, 2.1));
    bulb.castShadow = false;
  }

  // Park Bench nestled under Palm & Coral Bougainvillea (nodding to kids.jpg!)
  const benchG = new THREE.Group();
  benchG.position.set(1.22, 0.25, 0.88);
  benchG.rotation.y = -0.55;
  dad.add(benchG);
  box(benchG, 0, 0.18, 0, 0.68, 0.05, 0.24, C.wood);
  box(benchG, 0, 0.34, -0.1, 0.68, 0.18, 0.04, C.wood);
  box(benchG, -0.26, 0.09, 0, 0.05, 0.18, 0.22, C.charcoal);
  box(benchG, 0.26, 0.09, 0, 0.05, 0.18, 0.22, C.charcoal);
  palm(dad, 1.62, 0.52, 0.82, 0.14);
  shrub(dad, 1.52, 1.1, '#2f964e', 0.26, '#ff6d78');

  // Kids' Play Corner (A-frame swing set + bright beach ball) on back-left lawn
  const playX = -1.35, playZ = -0.88;
  cyl(dad, playX - 0.34, 0.62, playZ - 0.14, 0.025, 0.03, 0.82, C.woodDark, 6).rotation.x = 0.22;
  cyl(dad, playX - 0.34, 0.62, playZ + 0.14, 0.025, 0.03, 0.82, C.woodDark, 6).rotation.x = -0.22;
  cyl(dad, playX + 0.34, 0.62, playZ - 0.14, 0.025, 0.03, 0.82, C.woodDark, 6).rotation.x = 0.22;
  cyl(dad, playX + 0.34, 0.62, playZ + 0.14, 0.025, 0.03, 0.82, C.woodDark, 6).rotation.x = -0.22;
  box(dad, playX, 0.98, playZ, 0.78, 0.05, 0.05, C.terracotta);
  box(dad, playX - 0.14, 0.44, playZ, 0.16, 0.03, 0.1, '#ffd452'); // swing 1
  box(dad, playX + 0.14, 0.44, playZ, 0.16, 0.03, 0.1, '#5cd6e8'); // swing 2
  sphere(dad, -0.78, 0.32, 1.15, 0.1, '#ff7355'); // colorful beach ball

  // Warm Stone Firepit & Stepping-Stone Path to the Wooden Pier
  cyl(dad, 0.25, 0.26, 1.05, 0.28, 0.32, 0.1, C.rock, 12);
  sphere(dad, 0.25, 0.33, 1.05, 0.11, neon('#ff9438', 0.9, 2.2));
  for (let st = 0; st < 4; st++) {
    cyl(dad, -0.05 + st * 0.04, 0.22, 0.56 + st * 0.38, 0.14, 0.15, 0.035, '#ebe0c8', 8);
  }
  // White coastal picket fence + terracotta planters
  for (let i = 0; i < 7; i++) box(dad, -1.48 + i * 0.24, 0.4, 1.32, 0.06, 0.32, 0.05, C.white);
  box(dad, -0.76, 0.44, 1.32, 1.5, 0.04, 0.04, C.white);

  // Full Weathered Timber Boat Pier extending into turquoise water + pier lantern
  for (let i = 0; i < 11; i++) box(dad, -0.48 + i * 0.1, 0.21, 2.52, 0.075, 0.065, 1.24, C.wood);
  for (const [px, pz] of [[-0.48, 2.98], [0.52, 2.98], [-0.48, 2.08], [0.52, 2.08]]) {
    cyl(dad, px, 0.05, pz, 0.045, 0.05, 0.48, C.woodDark, 8);
  }
  cyl(dad, 0.52, 0.58, 2.98, 0.025, 0.03, 0.65, C.charcoal, 6);
  sphere(dad, 0.52, 0.94, 2.98, 0.075, neon(C.warmGlow, 0.95, 2.2));

  // Cutaway Interior inside Family Villa: cozy sunlit living room
  box(dad, 0, 0.31, -0.28, 1.44, 0.03, 1.16, '#f2e4cc');
  box(dad, -0.1, 0.33, -0.22, 0.84, 0.02, 0.62, '#d97a58'); // warm woven rug
  box(dad, -0.25, 0.48, -0.62, 0.72, 0.22, 0.28, '#f6efe4'); // cream sofa
  box(dad, -0.45, 0.56, -0.56, 0.12, 0.12, 0.08, '#e36b55'); // coral throw pillow
  box(dad, 0.45, 0.52, -0.24, 0.38, 0.05, 0.56, C.wood); // family dining table
  cyl(dad, -0.66, 0.62, -0.66, 0.02, 0.03, 0.55, C.gold, 6);
  sphere(dad, -0.66, 0.92, -0.66, 0.09, neon(C.warmGlow, 0.9, 2.0));
  box(dad, 0.1, 0.82, -0.92, 0.52, 0.34, 0.03, '#4da3ba'); // framed wall art

  // =========================================================================
  // 6. Stay sharp — CINEMA HOUSE, ARCADE LOUNGE, STADIUM TRACK & GYM
  // =========================================================================
  const fun = island(places[5], 2.75, { bulbColor: C.neonOrange });

  // Retro-Neon Art-Deco Cinema House (MOVIES)
  building(fun, -1.04, -0.56, 1.42, 1.15, 1.5, C.plum, '#6d3c7e', { winA: C.neonPink, winB: C.warmGlow });
  // Art-Deco stepped roof crown
  const decoCrown = box(fun, -1.04, 1.98, -0.56, 0.86, 0.24, 0.72, '#572d68');
  roofs.push({ mesh: decoCrown, y: decoCrown.position.y, id: 'hobbies' });
  // Glowing marquee canopy + twinkling chase bulbs
  box(fun, -1.04, 1.18, 0.14, 1.38, 0.16, 0.34, '#240f30');
  sign(fun, 'MOVIES', -1.04, 1.54, 0.12, 1.4, '#240c32', C.neonPink, '#ff4fd899');
  for (let i = 0; i < 7; i++) {
    const mb = sphere(fun, -1.62 + i * 0.19, 1.18, 0.32, 0.042, neon(i % 2 ? C.warmGlow : C.neonPink, 0.95, 2.2));
    mb.castShadow = false;
    twinkling.push({ mat: mb.material, phase: i * 0.7 });
  }
  // Red carpet entrance + gold stanchions
  box(fun, -1.04, 0.24, 0.24, 0.44, 0.025, 0.48, '#b82534');
  for (const sx of [-1.28, -0.8]) cyl(fun, sx, 0.38, 0.36, 0.02, 0.025, 0.28, C.gold, 8);
  // Cinema cutaway interior: tiered crimson seats + glowing widescreen projection frame
  box(fun, -1.04, 0.96, -1.08, 1.06, 0.56, 0.04, neon('#a6f0ff', 0.75, 1.65));
  for (let row = 0; row < 3; row++) {
    box(fun, -1.04, 0.36 + row * 0.12, -0.68 + row * 0.24, 0.92, 0.14, 0.14, '#a8263d');
  }

  // Neon Arcade Lounge (GAMES)
  building(fun, -1.08, 0.94, 0.96, 0.84, 1.08, C.indigo, '#543c96', { winA: C.neon, winB: C.neonPink, goldTrim: false });
  sign(fun, 'GAMES', -1.08, 1.36, 1.4, 0.92, '#140e30', C.neon, '#2ef0d888');
  // Sculpted Rooftop D-Pad & Arcade Buttons Monument
  const dpad = new THREE.Group();
  dpad.position.set(-1.08, 1.54, 0.94);
  fun.add(dpad);
  box(dpad, -0.14, 0.06, 0, 0.32, 0.08, 0.11, C.charcoal);
  box(dpad, -0.14, 0.06, 0, 0.11, 0.08, 0.32, C.charcoal);
  cyl(dpad, 0.2, 0.06, -0.08, 0.065, 0.065, 0.08, neon(C.neonPink, 0.85, 1.9), 10);
  cyl(dpad, 0.28, 0.06, 0.08, 0.065, 0.065, 0.08, neon(C.neonLime, 0.85, 1.9), 10);
  roofs.push({ mesh: dpad, y: dpad.position.y, id: 'hobbies' });
  // Cutaway interior: 3 glowing arcade cabinets
  for (let a = 0; a < 3; a++) {
    const ax = -1.36 + a * 0.28;
    box(fun, ax, 0.56, 0.72, 0.2, 0.56, 0.22, '#141a2e');
    box(fun, ax, 0.68, 0.84, 0.15, 0.16, 0.03, neon(a === 1 ? C.neonPink : C.neon, 0.85, 1.9));
  }

  // Outdoor Stadium Running Track + Glass Gym Pavilion + Calisthenics Park
  box(fun, 1.08, 0.27, 0.28, 1.62, 0.08, 2.08, '#232c3e');
  const track = mesh(new THREE.TorusGeometry(0.72, 0.14, 8, 44), '#e05830', fun, 1.08, 0.35, 0.28);
  track.rotation.x = -Math.PI / 2;
  track.scale.x = 0.72;
  // Crisp white painted lane dividers
  for (const rOff of [-0.07, 0, 0.07]) {
    const lane = mesh(new THREE.TorusGeometry(0.72 + rOff, 0.01, 6, 40), C.white, fun, 1.08, 0.48, 0.28);
    lane.rotation.x = -Math.PI / 2;
    lane.scale.x = 0.72;
  }
  // Gym Pavilion (back-right) + interior treadmill & dumbbell rack on cutaway
  building(fun, 1.14, -0.94, 0.96, 0.74, 1.24, C.charcoal, C.slate, { winA: C.neonOrange, winB: C.warmGlow });
  sign(fun, 'GYM', 1.14, 1.24, -0.54, 0.82, '#101820', C.neonOrange, '#ff7a3c88');
  box(fun, 0.96, 0.42, -0.98, 0.24, 0.12, 0.46, C.slateLite); // treadmill deck
  box(fun, 0.96, 0.64, -1.16, 0.24, 0.34, 0.05, C.neonOrange); // console
  box(fun, 1.36, 0.46, -0.98, 0.26, 0.34, 0.16, C.metalDark); // dumbbell rack

  // Outdoor Calisthenics Rig: Pull-up bar, dip bars, Olympic barbell with colored bumper plates & plyo box
  box(fun, 1.54, 0.72, 0.44, 0.055, 0.92, 0.055, C.charcoal);
  box(fun, 0.62, 0.72, 0.44, 0.055, 0.92, 0.055, C.charcoal);
  box(fun, 1.08, 1.16, 0.44, 0.98, 0.05, 0.05, C.metal);
  // Weighted Olympic barbell resting on turf inside track
  cyl(fun, 1.08, 0.4, 0.12, 0.018, 0.018, 0.62, C.metal, 8).rotation.z = Math.PI / 2;
  cyl(fun, 0.84, 0.4, 0.12, 0.11, 0.11, 0.04, '#e04e39', 12).rotation.z = Math.PI / 2;
  cyl(fun, 1.32, 0.4, 0.12, 0.11, 0.11, 0.04, '#e04e39', 12).rotation.z = Math.PI / 2;
  box(fun, 1.08, 0.42, -0.18, 0.26, 0.22, 0.24, C.wood); // plyo box

  // Coastal Travel Lookout Deck + Brass Sightseeing Telescope (front-right shore)
  box(fun, 0.12, 0.25, 1.78, 0.72, 0.06, 0.52, C.wood);
  cyl(fun, 0.12, 0.56, 1.88, 0.025, 0.035, 0.56, C.charcoal, 8);
  const scope = cyl(fun, 0.14, 0.86, 1.92, 0.042, 0.052, 0.32, C.gold, 10, { metalness: 0.7, roughness: 0.25 });
  scope.rotation.x = Math.PI / 2 - 0.18;

  bigLabel(fun, 'STAY SHARP', 0.16, 2.48, -1.24, 2.55, C.neonOrange, '#1a1008');

  // =========================================================================
  // CIRCUIT BRIDGES, BOATS, BUOYS, RIPPLES & OUTER ISLETS
  // =========================================================================
  places.slice(1).forEach((p, idx) => circuitBridge(places[0], p, idx));

  // Sailboats around the archipelago + moored sailboat by Dad's pier
  boat(-6.2, 5.75, 0.78, '#fff7ec', '#d96b43');
  boat(-8.6, 3.2, 0.9, C.white, '#1ec8d4');
  boat(3.5, 8.7, 0.85, C.white, '#e0b12a');
  boat(7.4, -8.1, 0.74, C.white, '#ff7a3c');
  boat(-5.4, -8.4, 0.72, C.white, '#2ef0d8');
  boat(9.5, 1.3, 0.82, C.white, '#d96b43');
  boat(-10.2, -2.1, 0.65, C.white, '#1ec8d4');

  buoy(-3.4, 4.9);
  buoy(3.6, 5.2);
  buoy(8.4, -2.5);

  // Subtle ocean shimmer ripples
  for (let i = 0; i < 60; i++) {
    const x = (rnd() - 0.5) * 34, z = (rnd() - 0.5) * 30;
    if (places.some(p => Math.hypot(x - p.x, z - p.z) < 3.45)) continue;
    const wave = box(scene, x, -0.07, z, 0.22 + rnd() * 0.42, 0.01, 0.032, '#c8f8f5');
    wave.rotation.y = -0.45;
    wave.castShadow = false;
    ripples.push(wave);
  }

  // Scenic satellite tropical islets with shoal rings
  for (const [x, z, r] of [[-12.2, -7.2, 1.05], [-8.6, -12, 0.72], [11.6, -9.2, 0.95], [13.5, 5.4, 0.68], [-8.5, 10.4, 0.82], [9.2, 11, 0.58]]) {
    const g = new THREE.Group();
    g.position.set(x, -0.1, z);
    scene.add(g);
    const shoalMat = new THREE.MeshStandardMaterial({ color: C.shoal, roughness: 0.35, transparent: true, opacity: 0.42 });
    shoalMats.push(shoalMat);
    cyl(g, 0, -0.06, 0, r * 1.34, r * 1.4, 0.03, shoalMat, 24).castShadow = false;
    cyl(g, 0, 0, 0, r, r * 1.15, 0.22, C.sand, 24);
    cyl(g, 0, 0.14, 0, r * 0.78, r * 0.9, 0.08, C.grass, 24);
    palm(g, 0, 0, 0.72);
    rock(g, r * 0.75, 0.2, 0.11);
  }
}
function setup() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(C.sky);
  scene.fog = new THREE.Fog(C.sky, 50, 115);

  camera = new THREE.OrthographicCamera(-20, 20, 15, -15, 0.1, 180);
  camera.position.set(30, 34, 38);

  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
  } catch {
    renderer = new CanvasRenderer();
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  $('#world').appendChild(renderer.domElement);

  hemi = new THREE.HemisphereLight('#fff8e6', '#18889a', 2.45);
  scene.add(hemi);
  sun = new THREE.DirectionalLight('#fff2d2', 3.45);
  sun.position.set(-14, 27, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 0.5, far: 88 });
  sun.shadow.normalBias = 0.035;
  sun.shadow.bias = -0.0005;
  scene.add(sun);
  scene.add(new THREE.AmbientLight('#dcfbff', 0.42));

  if (renderer.isSoftware) {
    water = mesh(new THREE.PlaneGeometry(250, 250), C.water, scene, 0, -0.18, 0, { roughness: 0.34, metalness: 0.12 });
  } else {
    water = new THREE.Mesh(new THREE.PlaneGeometry(250, 250, 1, 1), createOceanMaterial());
    water.position.y = -0.18;
    water.receiveShadow = false;
    scene.add(water);
  }
  water.rotation.x = -Math.PI / 2;
  water.castShadow = false;

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enableRotate = true;
  controls.minPolarAngle = 0.55;
  controls.maxPolarAngle = 1.12;
  controls.minZoom = 0.65;
  controls.maxZoom = 3.8;
  controls.maxDistance = 90;
  controls.target.set(0, 0, 0);
  controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE };
  controls.touches = { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_ROTATE };
  controls.addEventListener('start', () => { goal = null; goalZoom = camera.zoom; });
  controls.addEventListener('end', () => { goalZoom = camera.zoom; });

  makeCity();

  places.forEach(p => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'map-label';
    el.style.setProperty('--label-accent', p.color);
    el.innerHTML = `<span class="label-icon" aria-hidden="true">${ICONS[p.id]}</span><span>${p.title}</span><span class="enter" aria-hidden="true">${ICONS.plus}</span>`;
    el.setAttribute('aria-label', 'Explore ' + p.title);
    el.onclick = () => openPlace(p.id);
    $('#labels').appendChild(el);
    labels.push({ p, el });
  });

  resize();
  addEventListener('resize', resize);

  const ray = new THREE.Raycaster(), pointer = new THREE.Vector2();
  let down;
  const hitPlace = (e) => {
    pointer.set(e.clientX / innerWidth * 2 - 1, -e.clientY / innerHeight * 2 + 1);
    ray.setFromCamera(pointer, camera);
    const hits = ray.intersectObjects(places.map(p => p.group), true);
    if (!hits.length) return null;
    let o = hits[0].object;
    while (o && !o.userData.place) o = o.parent;
    return o ? o.userData.place : null;
  };

  renderer.domElement.addEventListener('pointerdown', e => {
    down = { x: e.clientX, y: e.clientY, t: performance.now() };
  });
  const waterPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.18);
  const waterHit = new THREE.Vector3();
  const setHovered = (id) => {
    if (id === hoveredId) return;
    hoveredId = id;
    labels.forEach(l => l.el.classList.toggle('hovered', l.p.id === id));
    if (id) sound.playHover();
  };
  renderer.domElement.addEventListener('pointermove', e => {
    if (renderer.isSoftware || e.pointerType === 'touch') return;
    const found = hitPlace(e);
    setHovered(found);
    renderer.domElement.style.cursor = found ? 'pointer' : 'grab';
  });
  renderer.domElement.addEventListener('pointerleave', () => setHovered(null));
  renderer.domElement.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 7 || performance.now() - down.t > 500) return;
    const found = hitPlace(e);
    if (found) {
      openPlace(found);
    } else if (ray.ray.intersectPlane(waterPlane, waterHit)) {
      spawnRipple(waterHit.x, waterHit.z, 0.8);
      sound.playRipple();
    }
  });

  $('#zoom-in').onclick = () => { goalZoom = Math.min(3.8, camera.zoom * 1.25); };
  $('#zoom-out').onclick = () => { goalZoom = Math.max(0.65, camera.zoom / 1.25); };
  $('#reset').onclick = () => { closePlace(); resetCamera(); };
  $('#daynight').onclick = () => setMood(mood === 'night' ? 'day' : 'night');

  animate();
}

function resize() {
  renderer.setSize(innerWidth, innerHeight);
  const aspect = innerWidth / innerHeight;
  const size = mobile() ? 24.5 / aspect : 25.5;
  const shift = mobile() ? -0.04 : 0.12;
  camera.left = -size * aspect * (0.5 + shift);
  camera.right = size * aspect * (0.5 - shift);
  camera.top = size * (mobile() ? (active ? 0.38 : 0.67) : 0.54);
  camera.bottom = -size * (mobile() ? (active ? 0.62 : 0.33) : 0.46);
  camera.updateProjectionMatrix();
}

function resetCamera() {
  if (!camera) return;
  camera.position.copy(controls.target).add(new THREE.Vector3(30, 34, 38));
  goal = new THREE.Vector3(0, 0, 0);
  goalZoom = 1;
}
const projected = new THREE.Vector3();
const skyDay = new THREE.Color(C.sky), skyNight = new THREE.Color(C.skyNight), skyPrism = new THREE.Color(C.skyPrism);
const sunDay = new THREE.Color('#fff2d2'), sunNight = new THREE.Color('#8fc4e8'), sunPrism = new THREE.Color('#ff9ee8');
const shoalDay = new THREE.Color(C.shoal), shoalNight = new THREE.Color(C.shoalNight);
const tmpColor = new THREE.Color();
let lastFrame = performance.now(), crtBlinkAt = 0;
function animate() {
  requestAnimationFrame(animate);
  const now = performance.now();
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  const motion = !isMotionPaused();
  if (motion) time += dt * 0.84;

  const k = reduced ? 1 : Math.min(1, dt * 3.2);
  moodBlend.night += ((mood === 'night' ? 1 : 0) - moodBlend.night) * k;
  moodBlend.prism += ((mood === 'prism' ? 1 : 0) - moodBlend.prism) * k;
  const nb = moodBlend.night, pb = moodBlend.prism, dark = Math.min(1, nb + pb);

  tmpColor.copy(skyDay).lerp(skyNight, nb).lerp(skyPrism, pb);
  scene.background.copy(tmpColor);
  scene.fog.color.copy(tmpColor);
  hemi.intensity = 2.45 - 1.53 * dark;
  sun.intensity = 3.45 - 2.27 * dark;
  sun.color.copy(sunDay).lerp(sunNight, nb).lerp(sunPrism, pb);
  neonMats.forEach(m => {
    const d = m.userData?.dayIntensity ?? 0.6, n = m.userData?.nightIntensity ?? 1.65;
    m.emissiveIntensity = d + (n - d) * dark + pb * 0.35;
  });
  shoalMats.forEach(m => {
    m.color.copy(shoalDay).lerp(shoalNight, dark);
    m.opacity = 0.48 - 0.12 * dark;
  });
  if (waterUniforms) {
    waterUniforms.uTime.value = time;
    waterUniforms.uNight.value = nb;
    waterUniforms.uPrism.value = pb;
    waterUniforms.uFogColor.value.copy(tmpColor);
  }

  const compass = $('#compass-btn svg');
  if (compass) {
    const az = Math.atan2(camera.position.x - controls.target.x, camera.position.z - controls.target.z);
    compass.style.transform = `rotate(${(az * 180) / Math.PI}deg)`;
  }

  islandState.forEach((st, id) => {
    st.hopVel -= dt * 0.9;
    st.hopY = Math.max(0, st.hopY + st.hopVel * dt * 12);
    if (st.hopY === 0) st.hopVel = Math.max(0, st.hopVel);
    st.hoverLift += ((hoveredId === id ? 0.12 : 0) - st.hoverLift) * Math.min(1, dt * 8);
    st.group.position.y = st.baseY + (reduced ? 0 : st.hopY + st.hoverLift);
  });

  if (now > crtBlinkAt) {
    crtBlinkAt = now + 530;
    drawCrtFrame(Math.floor(now / 530) % 2 === 0);
  }

  if (goal) {
    const delta = goal.clone().sub(controls.target).multiplyScalar(reduced ? 1 : 0.06);
    controls.target.add(delta);
    camera.position.add(delta);
    if (delta.length() < 0.001) goal = null;
  }
  if (Math.abs(camera.zoom - goalZoom) > 0.001) {
    camera.zoom = THREE.MathUtils.lerp(camera.zoom, goalZoom, reduced ? 1 : 0.09);
    camera.updateProjectionMatrix();
  }
  controls.update();

  for (const c of cutaways) c.mesh.visible = active !== c.id;
  for (const r of roofs) {
    r.mesh.visible = active !== r.id;
    const wanted = r.y + (active === r.id ? 1.2 : 0);
    r.mesh.position.y = THREE.MathUtils.lerp(r.mesh.position.y, wanted, reduced ? 1 : 0.07);
  }

  if (motion && !renderer.isSoftware) {
    boats.forEach(({ g, x, z, phase }) => {
      g.position.y = -0.02 + Math.sin(time + phase) * 0.032;
      g.position.x = x + Math.sin(time * 0.12 + phase) * 0.48;
      g.position.z = z + Math.cos(time * 0.12 + phase) * 0.26;
      g.rotation.y = Math.sin(time * 0.15 + phase) * 0.24;
    });
    ripples.forEach((r, i) => {
      r.scale.x = 1 + Math.sin(time + i) * 0.15;
    });
    spinners.forEach(({ obj, axis, speed }) => {
      obj.rotation[axis] += 0.014 * speed;
    });
    if (actuatorArm) {
      actuatorArm.rotation.y = Math.sin(time * 1.1) * 0.22;
    }
    pulses.forEach((pkt) => {
      const { orb, len, speed } = pkt;
      pkt.boost = Math.max(1, (pkt.boost || 1) - dt * 1.6);
      pkt.phase += dt * speed * (pkt.boost - 1) * 1.4;
      const t = ((time * speed + pkt.phase) % 2);
      const frac = t <= 1 ? t : 2 - t;
      orb.position.z = (frac - 0.5) * len;
      orb.scale.setScalar(1 + (pkt.boost - 1) * 0.35);
    });
    sways.forEach(({ obj, base, amp, phase }) => {
      obj.rotation.y = base + Math.sin(time * 2.1 + phase) * amp;
    });
    beaconBeams.forEach(b => {
      b.rotation.y += 0.016;
    });
    twinkling.forEach(({ mat, phase }) => {
      const base = 0.85 + 1.05 * dark;
      mat.emissiveIntensity = base * (0.72 + 0.35 * Math.sin(time * 2.8 + phase));
    });
  }

  for (const l of labels) {
    const lift = islandState.get(l.p.id)?.group.position.y || 0;
    projected.set(l.p.lx, l.p.ly + lift, l.p.lz).project(camera);
    const x = (projected.x * 0.5 + 0.5) * innerWidth;
    const y = (-projected.y * 0.5 + 0.5) * innerHeight;
    l.el.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`;
    l.el.style.opacity = projected.z > 1 || x < 14 || x > innerWidth - 14 || y < 86 || y > innerHeight - 108 ? '0' : '1';
    l.el.style.pointerEvents = l.el.style.opacity === '0' ? 'none' : 'auto';
  }

  if (renderer.isSoftware && renderer.active !== active) {
    renderer.last = '';
    renderer.active = active;
  }
  renderer.render(scene, camera);
}

try {
  setup();
} catch (e) {
  console.error(e);
  $('#fallback').hidden = false;
} finally {
  $('#loading').style.opacity = '0';
  setTimeout(() => $('#loading').remove(), 550);
  const initial = location.hash.slice(1);
  if (places.some(p => p.id === initial)) openPlace(initial);
}
