import * as THREE from './assets/three.module.js';
import { C, material, mesh, createOceanMaterial, updateCrtScreen, drawCrtFrame, setWorldContext } from './world/builders.js';
import { buildTheafr } from './districts/theafr.js';
import { buildGithub } from './districts/github.js';
import { buildCareer } from './districts/career.js';
import { buildTerminal } from './districts/terminal.js';
import { buildDad } from './districts/dad.js';
import { buildSharp } from './districts/sharp.js';
import { buildShore } from './districts/shore.js';
import { CanvasRenderer } from './canvas-renderer.js';
import { OrbitControls } from './assets/OrbitControls.js';
import { RoomEnvironment } from './assets/RoomEnvironment.js';
import { EffectComposer } from './assets/EffectComposer.js';
import { RenderPass } from './assets/RenderPass.js';
import { UnrealBloomPass } from './assets/UnrealBloomPass.js';
import { OutputPass } from './assets/OutputPass.js';
import { SoundEngine } from './sound.js';

const $ = (s) => document.querySelector(s);
const mobile = () => innerWidth <= 820;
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

const places = [
  {
    id: 'about',
    title: '@theafr',
    x: 0, z: 0,
    lx: 0.7, ly: 3.35, lz: 0.6,
    color: '#0f9ba8',
    heading: 'Solo developer in Israel',
    lead: 'I build web apps, cloud services and native Apple software.',
    body: `
      <div class="profile-header">
        <img class="portrait" src="assets/andrew-264.jpg" width="264" height="264" alt="Stylized 3D portrait of Andrew Robida">
        <div class="profile-meta">
          <div class="profile-name">Andrew Robida</div>
          <div class="profile-sub">@theafr</div>
        </div>
      </div>
      <p>I’m Andrew, a solo developer, Marine veteran and dad. I turn tangled problems into tools people can actually use.</p>
      <p>I like small systems, fast interfaces and software that earns its place in your day. I handle the work from first sketch to deployment.</p>
      <figure class="story-figure ratio-portrait">
        <img src="assets/story-944.jpg" width="944" height="1258" loading="lazy" alt="Illustrated story page titled From Glitch to Glory">
      </figure>
      <div class="action-row">
        <a class="action-btn solid" href="mailto:afrobida@gmail.com">${ICONS.mail}<span>Email me</span></a>
        <a class="action-btn ghost" href="assets/andrew-robida-resume.pdf" target="_blank" rel="noopener">${ICONS.file}<span>Read my résumé</span></a>
      </div>
    `
  },
  {
    id: 'projects',
    title: 'GitHub',
    x: -5.6, z: -4.6,
    lx: -5.6, ly: 3.5, lz: -4.75,
    color: '#d96b43',
    heading: 'Four command-line tools',
    lead: 'All open source on GitHub.',
    body: `
      <div class="repo-list">
        <article class="repo-item">
          <div class="repo-head">
            <h3 class="repo-title"><span class="lang-dot" style="background:#de7446"></span>smcli</h3>
            <span class="repo-stack">Rust, SQLite, on-device AI</span>
          </div>
          <div class="repo-cmd"><em>$</em>smcli search "cloudflare deploy" --semantic</div>
          <p>Searches your shell history with the context native history misses: directory, duration, exit code and session. Keyword and semantic ranking both run on your Mac.</p>
          <a class="repo-link" href="https://github.com/arobida/smcli" target="_blank" rel="noopener">View smcli on GitHub ${ICONS.arrowUpRight}</a>
        </article>
        <article class="repo-item">
          <div class="repo-head">
            <h3 class="repo-title"><span class="lang-dot" style="background:#f06a4b"></span>swift-pass</h3>
            <span class="repo-stack">Swift, Apple Keychain</span>
          </div>
          <div class="repo-cmd"><em>$</em>swift-pass list --scope prod</div>
          <p>Stores and retrieves secrets from the Apple Keychain, sorted into scopes. Includes an interactive interface and a doctor command for diagnostics.</p>
          <a class="repo-link" href="https://github.com/arobida/swift-pass" target="_blank" rel="noopener">View swift-pass on GitHub ${ICONS.arrowUpRight}</a>
        </article>
        <article class="repo-item">
          <div class="repo-head">
            <h3 class="repo-title"><span class="lang-dot" style="background:#3892d6"></span>dibs</h3>
            <span class="repo-stack">TypeScript, CLI and MCP</span>
          </div>
          <div class="repo-cmd"><em>$</em>dibs claim task-14 --agent worker</div>
          <p>A shared task store for coding agents. Agents claim work and track blockers through a store that lives in the project.</p>
          <a class="repo-link" href="https://github.com/arobida/dibs" target="_blank" rel="noopener">View dibs on GitHub ${ICONS.arrowUpRight}</a>
        </article>
        <article class="repo-item">
          <div class="repo-head">
            <h3 class="repo-title"><span class="lang-dot" style="background:#39b879"></span>llmate</h3>
            <span class="repo-stack">Deno, published on JSR</span>
          </div>
          <div class="repo-cmd"><em>$</em>llmate . --copy</div>
          <p>Turns a codebase into context you can paste into an LLM.</p>
          <a class="repo-link" href="https://github.com/arobida/llmate" target="_blank" rel="noopener">View llmate on GitHub ${ICONS.arrowUpRight}</a>
        </article>
      </div>
    `
  },
  {
    id: 'career',
    title: 'Career',
    x: 4.5, z: -5.1,
    lx: 4.55, ly: 3.65, lz: -5.2,
    color: '#3d6d8c',
    heading: 'Marine, recruiter, developer',
    lead: 'Twelve years in the Marine Corps, then recruiting, then software.',
    body: `
      <div class="timeline">
        <article class="timeline-item">
          <span class="period">2023–2024</span>
          <h3>Product engineer, ADZZ</h3>
          <p>Built event-driven systems across Cloudflare and AWS, joining subscriber capture, validation, geolocation, and real-time updates.</p>
          <div class="fact-pill">30+ domains, 200,000+ subscribers</div>
        </article>
        <article class="timeline-item">
          <span class="period">2019–present</span>
          <h3>Freelance web developer</h3>
          <p>Performance, automation and front-end work. I repaired more than 2,000 broken URLs on one site and raised another’s Lighthouse performance score from 55 to 84.</p>
          <div class="lh-meter" aria-label="Lighthouse performance score improved from 55 to 84">
            <div class="lh-meter-row">
              <span>Lighthouse performance</span>
              <strong>55 → 84</strong>
            </div>
            <div class="lh-track">
              <div class="lh-after"></div>
              <div class="lh-before"></div>
            </div>
          </div>
        </article>
        <article class="timeline-item">
          <span class="period">2017–2018</span>
          <h3>Front-end developer, Lendit</h3>
          <p>Built the responsive front end for a peer-to-peer rental platform and worked with senior engineers to connect it to the API.</p>
        </article>
        <article class="timeline-item">
          <span class="period">2016–2019</span>
          <h3>Technical recruiter, KES Recruiting</h3>
          <p>Recruited for defense and engineering roles and brought in a new applicant tracking system.</p>
          <div class="fact-pill">Yearly system cost cut from $30,000 to under $20,000</div>
        </article>
        <article class="timeline-item is-marine">
          <span class="period">2004–2016</span>
          <h3>U.S. Marine Corps</h3>
          <p>Logistics, management and recruiting, with combat tours in Afghanistan and Iraq.</p>
          <div class="fact-pill">12 years, 2 combat tours</div>
        </article>
      </div>
      <div class="action-row">
        <a class="action-btn solid" href="assets/andrew-robida-resume.pdf" target="_blank" rel="noopener">${ICONS.file}<span>Download résumé (PDF)</span></a>
      </div>
    `
  },
  {
    id: 'tools',
    title: 'Terminal',
    x: 6.2, z: 2,
    lx: 6.4, ly: 4.7, lz: 1.9,
    color: '#27804f',
    heading: 'What I build with',
    lead: 'Mostly TypeScript and Swift, on Cloudflare, AWS and Apple platforms.',
    body: `
      <div class="terminal-card">
        <div class="terminal-bar">
          <span class="terminal-title">andrew@palace</span>
        </div>
        <div class="terminal-body">
          <div><span class="t-prompt">›</span> <span class="t-val">stack --summary</span></div>
          <div><span class="t-key">edge</span>    <span class="t-val">Cloudflare Workers, Hono, AWS Lambda, SST, Redis</span></div>
          <div><span class="t-key">apple</span>   <span class="t-val">Swift, SwiftUI, Core ML</span></div>
          <div><span class="t-key">web</span>     <span class="t-val">React, Next.js, Astro, TypeScript</span></div>
          <div><span class="t-key">shell</span>   <span class="t-val">Bun, Deno, Bash, custom CLIs</span></div>
        </div>
        <div class="terminal-actions">
          <button type="button" data-inline-cmd="open">open terminal</button>
          <button type="button" data-inline-cmd="pulse">pulse</button>
        </div>
      </div>
      <div class="stack-list">
        <article class="stack-group">
          <div class="stack-head">
            <span class="stack-icon" aria-hidden="true">${ICONS.cloud}</span>
            <h3>Cloud services</h3>
          </div>
          <p>Event-driven services, caching, and automation that removes repetitive work.</p>
        </article>
        <article class="stack-group">
          <div class="stack-head">
            <span class="stack-icon" aria-hidden="true">${ICONS.apple}</span>
            <h3>Apple platforms</h3>
          </div>
          <p>Native iOS and macOS apps. On-device intelligence is the part that interests me most.</p>
        </article>
        <article class="stack-group">
          <div class="stack-head">
            <span class="stack-icon" aria-hidden="true">${ICONS.browser}</span>
            <h3>Web front ends</h3>
          </div>
          <p>I treat page speed as a design decision as much as an engineering one.</p>
        </article>
        <article class="stack-group">
          <div class="stack-head">
            <span class="stack-icon" aria-hidden="true">${ICONS.cli}</span>
            <h3>Command line</h3>
          </div>
          <p>If something interrupts me often enough, I build a small tool for it.</p>
        </article>
      </div>
    `
  },
  {
    id: 'family',
    title: 'Dad',
    x: -5.7, z: 2.3,
    lx: -5.8, ly: 3.15, lz: 2.3,
    color: '#c95c4e',
    heading: 'Dad to David, Ethan and Zoe',
    lead: 'Husband to Yafit.',
    body: `
      <figure class="story-figure ratio-square">
        <img src="assets/family-944.jpg" width="944" height="944" loading="lazy" alt="Illustrated moment between a father and baby">
      </figure>
      <p>Family is the center everything else circles around.</p>
      <figure class="story-figure ratio-landscape">
        <img src="assets/kids-944.jpg" width="944" height="708" loading="lazy" alt="Two boys sitting together on a park bench">
      </figure>
      <p>Family time, new places and the ordinary moments in between keep me grounded. Building a good life matters as much as building good software.</p>
    `
  },
  {
    id: 'hobbies',
    title: 'Stay sharp',
    x: 0.3, z: 7,
    lx: -0.05, ly: 3.65, lz: 6.95,
    color: '#b87616',
    heading: 'Outside the editor',
    lead: 'Fitness, travel, movies and games.',
    body: `
      <figure class="story-figure ratio-square">
        <img src="assets/adventure-944.jpg" width="944" height="944" loading="lazy" alt="Illustration of Andrew at his desk">
      </figure>
      <article class="hobby-block">
        <div class="hobby-head">
          <span class="hobby-icon" aria-hidden="true">${ICONS.activity}</span>
          <h3>Fitness</h3>
        </div>
        <p>Training resets my head and builds discipline that carries into everything else.</p>
      </article>
      <article class="hobby-block">
        <div class="hobby-head">
          <span class="hobby-icon" aria-hidden="true">${ICONS.compass}</span>
          <h3>Travel</h3>
        </div>
        <p>Time around the water and family trips are always welcome. New places change how I see things.</p>
      </article>
      <figure class="story-figure ratio-portrait">
        <img src="assets/cinema-944.jpg" width="944" height="1258" loading="lazy" alt="Child with popcorn enjoying a movie theater">
      </figure>
      <article class="hobby-block">
        <div class="hobby-head">
          <span class="hobby-icon" aria-hidden="true">${ICONS.film}</span>
          <h3>Movies and games</h3>
        </div>
        <p>Movies, games, good food and an idea to tinker with. Not every interest needs a deliverable.</p>
      </article>
    `
  }
];

let active = null, lastFocus = null, hoveredId = null, scene, camera, renderer, composer, controls, goal = null, goalZoom = 1;
const darkQuery = matchMedia('(prefers-color-scheme: dark)');
let mood = darkQuery.matches ? 'night' : 'day';
const moodBlend = { night: 0 };
let paused = true, toastTimer = null, completedNotified = false;
const labels = [], roofs = [], cutaways = [], boats = [], ripples = [], neonMats = [], shoalMats = [];
const spinners = [], pulses = [], sways = [], twinkling = [], beaconBeams = [];
const visited = new Set();
const islandState = new Map();
let actuatorArm = null;
let time = 0, hemi, sun, water;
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
  if (!active) lastFocus = document.activeElement;
  active = id;
  const next = places[(idx + 1) % places.length];
  sound.playPlace(idx);
  markVisited(id);
  const st = islandState.get(id);
  if (st) st.hopVel = Math.max(st.hopVel, 0.14);
  spawnRipple(p.x, p.z, 0.9);

  $('#detail').dataset.place = id;
  $('#detail-badge').innerHTML = `<span class="detail-badge-icon" aria-hidden="true">${ICONS[id]}</span><span>${p.title}</span>`;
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
    badge.querySelector('span').textContent = `${visited.size} of ${places.length} visited`;
  }
  if (visited.size === places.length && prevSize < places.length && !completedNotified) {
    completedNotified = true;
    sound.playComplete();
    triggerPulse(true);
    showToast('You have visited all six islands.', 4000);
  }
}
// Mood system: day | night
function setMood(nextMood, { announce = true } = {}) {
  mood = nextMood;
  document.body.classList.toggle('night', mood === 'night');

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', mood === 'night' ? C.skyNight : C.sky);
  }
  // Browser chrome and safe-area edges match the page sky.
  document.documentElement.style.setProperty('--html-bg', metaTheme?.content || C.sky);

  const dayBtn = $('#daynight');
  if (dayBtn) {
    const label = mood === 'night' ? 'Switch to day mode' : 'Switch to night mode';
    dayBtn.setAttribute('aria-label', label);
    dayBtn.title = label;
  }

  if (renderer?.isSoftware && water) {
    const col = mood === 'night' ? C.waterNight : C.water;
    water.material = material(col, { roughness: 0.35, metalness: 0.12 });
    renderer.last = '';
  }

  sound.playModeShift(mood);
  spawnRipple(0, 0, 1.25);

  if (announce) {
    const labelsMap = {
      day: 'Day',
      night: 'Night',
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
    executeCommand('cat contact.txt');
    appendLog('Type "help" for more commands.', 'out');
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
  return places.find((p) => p.id === q || p.title.toLowerCase() === q || p.title.toLowerCase().replace(/^@/, '') === q);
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
      appendLog('Commands: cat contact.txt · ls · goto <place> · whoami · stack · repos · resume');
      appendLog('World:    day · night · pulse · sound on|off · pause · play · reset · clear');
      break;
    case 'ls':
    case 'places':
    case 'islands':
      appendLog(places.map((p) => `${p.id.padEnd(9)} ${p.title}`).join('\n'));
      break;
    case 'cat':
      if (!/^contact(\.txt)?$/.test(arg)) { ok = false; appendLog(`cat: ${arg || '?'}: No such file. Try "cat contact.txt".`, 'warn'); break; }
      appendLog('Andrew Robida, solo developer in Israel');
      appendLog('email   afrobida@gmail.com');
      appendLog('github  github.com/arobida');
      appendLog('handle  @theafr');
      break;
    case 'whoami':
      appendLog('Andrew Robida (@theafr). Solo developer, Marine veteran, dad. Based in Israel.');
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
        appendLog(`No island called "${arg || ''}". Try: ${places.map((p) => p.id).join(', ')}`, 'warn');
      }
      break;
    }
    case 'day':
      setMood('day');
      appendLog('Day mode on.');
      break;
    case 'night':
      setMood('night');
      appendLog('Night mode on.');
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
      $('#menu-sound')?.setAttribute('aria-pressed', String(nowOn));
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
  const btn = $('#menu-motion');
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
$('#menu-toggle').onclick = () => {
  const open = $('#menu-toggle').getAttribute('aria-expanded') !== 'true';
  $('#menu-toggle').setAttribute('aria-expanded', String(open));
  $('#menu-panel').hidden = !open;
};
const closeMenu = () => { $('#menu-toggle').setAttribute('aria-expanded', 'false'); $('#menu-panel').hidden = true; };
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
document.addEventListener('pointerdown', (e) => { if (!e.target.closest('#map-menu')) closeMenu(); });
$('#menu-sound').onclick = () => $('#menu-sound').setAttribute('aria-pressed', String(sound.setEnabled(!sound.enabled)));
$('#menu-motion').onclick = () => setMotionPaused(!paused);
$('#menu-zoom-in').onclick = () => { if (camera) goalZoom = Math.min(3.8, camera.zoom * 1.25); };
$('#menu-zoom-out').onclick = () => { if (camera) goalZoom = Math.max(0.65, camera.zoom / 1.25); };
$('#menu-reset').onclick = () => { closePlace(); resetCamera(); };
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

$('#start-world').onclick = (e) => {
  e.currentTarget.remove();
  document.body.classList.add('world-on');
  setMotionPaused(false);
  $('#menu-sound').setAttribute('aria-pressed', String(sound.setEnabled(true)));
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
function makeCity() {
  const ctx = {
    scene, places, roofs, cutaways, boats, ripples, neonMats, shoalMats,
    spinners, pulses, sways, twinkling, beaconBeams, islandState,
    actuatorArm: null
  };
  setWorldContext(ctx);
  buildTheafr(ctx);
  buildGithub(ctx);
  buildCareer(ctx);
  buildTerminal(ctx);
  buildDad(ctx);
  buildSharp(ctx);
  buildShore(ctx);
  actuatorArm = ctx.actuatorArm;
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
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile() ? 1.25 : 1.8));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  $('#world').appendChild(renderer.domElement);

  if (!renderer.isSoftware) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    scene.environment = pmrem.fromScene(room, 0.04).texture;
    scene.environmentIntensity = 0.55;
    room.dispose();
    pmrem.dispose();
    if (!mobile()) {
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.2, 0.3, 1.8));
      composer.addPass(new OutputPass());
    }
  }

  hemi = new THREE.HemisphereLight('#fff8e6', '#18889a', 2.45);
  scene.add(hemi);
  sun = new THREE.DirectionalLight('#fff2d2', 3.45);
  sun.position.set(-14, 27, 12);
  sun.castShadow = true;
  const shadowSize = mobile() ? 1024 : 2048;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 0.5, far: 88 });
  sun.shadow.normalBias = 0.035;
  sun.shadow.bias = -0.0005;
  scene.add(sun);
  scene.add(new THREE.AmbientLight('#dcfbff', 0.42));

  if (renderer.isSoftware) {
    water = mesh(new THREE.PlaneGeometry(250, 250), C.water, scene, 0, -0.18, 0, { roughness: 0.34, metalness: 0.12 });
  } else {
    water = new THREE.Mesh(new THREE.PlaneGeometry(250, 250, 1, 1), createOceanMaterial(places));
    waterUniforms = water.material.uniforms;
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
  controls.addEventListener('start', () => { document.body.classList.add('has-moved'); goal = null; goalZoom = camera.zoom; });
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

  animate();
}

function resize() {
  renderer.setSize(innerWidth, innerHeight);
  composer?.setSize(innerWidth, innerHeight);
  const aspect = innerWidth / innerHeight;
  const size = mobile() ? 24.5 / aspect : Math.max(25.5, 40.8 / aspect);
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
const WORLD_RADIUS = 11;
const skyDay = new THREE.Color(C.sky), skyNight = new THREE.Color(C.skyNight);
const sunDay = new THREE.Color('#fff2d2'), sunNight = new THREE.Color('#8fc4e8');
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
  const nb = moodBlend.night, dark = nb;

  tmpColor.copy(skyDay).lerp(skyNight, nb);
  scene.background.copy(tmpColor);
  scene.fog.color.copy(tmpColor);
  hemi.intensity = 2.45 - 1.53 * dark;
  sun.intensity = 3.45 - 2.27 * dark;
  sun.color.copy(sunDay).lerp(sunNight, nb);
  neonMats.forEach(m => {
    const d = m.userData?.dayIntensity ?? 0.6, n = m.userData?.nightIntensity ?? 1.65;
    m.emissiveIntensity = d + (n - d) * dark;
  });
  shoalMats.forEach(m => {
    m.color.copy(shoalDay).lerp(shoalNight, dark);
    m.opacity = 0.48 - 0.12 * dark;
  });
  if (waterUniforms) {
    waterUniforms.uTime.value = time;
    waterUniforms.uNight.value = nb;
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
  // World boundary: keep the pan target over the archipelago.
  const t = controls.target, r = Math.hypot(t.x, t.z);
  if (r > WORLD_RADIUS) {
    const k = WORLD_RADIUS / r, dx = t.x * k - t.x, dz = t.z * k - t.z;
    t.x += dx; t.z += dz; camera.position.x += dx; camera.position.z += dz;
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
    // the HTML button is an invisible hit/focus target laid over the in-scene sign
    const sign = l.sign ||= l.p.group.getObjectByName('ui-sign');
    const holder = sign.parent; // full billboard: undo the island's world rotation, then match the camera
    holder.quaternion.copy(holder.parent.getWorldQuaternion(holder.quaternion).invert().multiply(camera.quaternion));
    holder.scale.setScalar(mobile() ? 2.4 : 1.6);
    holder.updateMatrixWorld();
    const { width: sw, height: sh } = sign.geometry.parameters;
    const a = sign.localToWorld(projected.set(-sw / 2, sh / 2, 0)).project(camera);
    const ax = (a.x * 0.5 + 0.5) * innerWidth, ay = (-a.y * 0.5 + 0.5) * innerHeight;
    const b = sign.localToWorld(projected.set(sw / 2, -sh / 2, 0)).project(camera);
    const bx = (b.x * 0.5 + 0.5) * innerWidth, by = (-b.y * 0.5 + 0.5) * innerHeight;
    const x = (ax + bx) / 2, y = (ay + by) / 2;
    l.el.style.width = Math.abs(bx - ax) + 'px';
    l.el.style.height = Math.abs(by - ay) + 'px';
    l.el.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
    const lit = hoveredId === l.p.id || l.el.matches(':hover,:focus-visible') || l.el.classList.contains('current');
    const k = lit ? 1.12 : 1; // hover: slight grow
    sign.scale.x += (k - sign.scale.x) * Math.min(1, dt * 8); sign.scale.y = sign.scale.x;
    l.el.style.opacity = projected.z > 1 || x < 14 || x > innerWidth - 14 || y < 86 || y > innerHeight - (mobile() ? 160 : 108) ? '0' : '1';
    l.el.style.pointerEvents = l.el.style.opacity === '0' ? 'none' : 'auto';
  }

  if (renderer.isSoftware && renderer.active !== active) {
    renderer.last = '';
    renderer.active = active;
  }
  if (composer) composer.render();
  else renderer.render(scene, camera);
}

try {
  setup();
} catch (e) {
  console.error(e);
  $('#fallback').hidden = false;
} finally {
  $('#loading').style.opacity = '0';
  setTimeout(() => $('#loading').remove(), 550);
  setMood(mood, { announce: false });
  darkQuery.addEventListener('change', (e) => setMood(e.matches ? 'night' : 'day', { announce: false }));
  const initial = location.hash.slice(1);
  if (places.some(p => p.id === initial)) openPlace(initial);
}
