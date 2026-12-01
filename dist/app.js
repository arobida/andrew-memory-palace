import * as THREE from './assets/three.module.js';
import { CanvasRenderer } from './canvas-renderer.js';
import { OrbitControls } from './assets/OrbitControls.js';
import { SoundEngine } from './sound.js';

const $ = (s) => document.querySelector(s);
const mobile = () => innerWidth < 600;
const sound = new SoundEngine();

const places = [
  {
    id: 'about',
    title: '@theafr',
    aliases: ['about', 'theafr', 'andrew', 'hub', 'me', 'home'],
    icon: '✳',
    x: 0,
    z: 0,
    y: 4.15,
    lx: 0.95,
    lz: 1.05,
    r: 2.35,
    color: '#2ef0d8',
    eyebrow: 'THE PERSON BEHIND THE PROJECTS',
    heading: 'A builder, at heart.',
    lead: 'Good ideas deserve to exist in the real world.',
    body: `<img class="portrait" src="assets/andrew.jpg" alt="Stylized 3D portrait of Andrew Robida"><p>I’m Andrew — a solo developer, Marine veteran, and Dad. I turn tangled problems into tools people can actually use.</p><p>My work moves between the web, the cloud, and Apple’s platforms. I like small, thoughtful systems, fast interfaces, and software that earns its place in your day.</p><p>From the first sketch to the last deployment, I’m comfortable wearing a few different hats. Curiosity connects them all.</p><div class="tag-row"><span class="tag">Product engineering</span><span class="tag">Design</span><span class="tag">Automation</span></div><img src="assets/story.jpg" alt="From Glitch to Glory — Andrew’s illustrated lifestyle story"><p><a href="mailto:afrobida@gmail.com">Say hello by email</a> · <a href="assets/andrew-robida-resume.pdf" target="_blank" rel="noopener">Read my résumé</a></p>`,
  },
  {
    id: 'projects',
    title: 'GitHub',
    aliases: ['projects', 'github', 'repos', 'code', 'work'],
    icon: '⌘',
    x: -5.6,
    z: -4.6,
    y: 4.2,
    lx: -0.4,
    lz: -0.6,
    r: 2.5,
    color: '#e58e74',
    eyebrow: 'THINGS I’VE PUT INTO THE WORLD',
    heading: 'Ideas, made useful.',
    lead: 'Small tools. Real problems. A bias toward shipping.',
    body: `<article><span class="period">RUST · SQLITE · ON-DEVICE AI</span><h3>smcli</h3><p>Your terminal remembers commands. This remembers the context: directory, duration, exit code, and session. Keyword search meets private, on-device semantic ranking.</p><a href="https://github.com/arobida/smcli" target="_blank" rel="noopener">Explore smcli on GitHub</a></article><article><span class="period">SWIFT · APPLE KEYCHAIN</span><h3>swift-pass</h3><p>A native macOS command-line home for secrets. Organized scopes, an interactive interface, and diagnostics built around Apple’s Keychain.</p><a href="https://github.com/arobida/swift-pass" target="_blank" rel="noopener">Explore swift-pass on GitHub</a></article><article><span class="period">TYPESCRIPT · CLI + MCP</span><h3>dibs</h3><p>A shared task store for coding agents. Claim work, track blockers, and keep multiple agents coordinated through a project-local store.</p><a href="https://github.com/arobida/dibs" target="_blank" rel="noopener">Explore dibs on GitHub</a></article><article><span class="period">DENO · DEVELOPER TOOLING</span><h3>llmate</h3><p>Preparing code for an LLM shouldn’t become its own project. A CLI for turning code into useful model context, published on JSR.</p><a href="https://github.com/arobida" target="_blank" rel="noopener">Visit my GitHub</a></article>`,
  },
  {
    id: 'career',
    title: 'Career',
    aliases: ['career', 'resume', 'experience', 'marines', 'drive'],
    icon: '▥',
    x: 4.5,
    z: -5.1,
    y: 4.4,
    lx: 0.4,
    lz: -0.4,
    r: 2.4,
    color: '#8ba8b3',
    eyebrow: 'EXPERIENCE THAT SHAPED MY THINKING',
    heading: 'A winding road.<br>A steady purpose.',
    lead: 'Different environments. The same instinct to make things work better.',
    body: `<article><span class="period">2023–2024 · ADZZ</span><h3>Connecting the moving parts</h3><p>Built event-driven systems across Cloudflare and AWS, joining subscriber capture, validation, geolocation, and real-time updates. Infrastructure serving more than 30 domains and 200,000 subscribers.</p></article><article><span class="period">2019–PRESENT · FREELANCE</span><h3>From friction to flow</h3><p>Performance, automation, and thoughtful front ends. Work ranges from repairing thousands of broken URLs to taking a client site’s Lighthouse performance score from 55 to 84.</p></article><article><span class="period">2017–2018 · LENDIT</span><h3>Building for the person using it</h3><p>Developed a responsive interface for a peer-to-peer rental platform and worked with the engineering team to connect the front end to its APIs.</p></article><article><span class="period">2016–2019 · KES RECRUITING</span><h3>People, systems, and better processes</h3><p>Recruited technical talent for defense and engineering roles, modernized applicant tracking, and helped bring annual recruiting-system costs below $20,000.</p></article><article><span class="period">2004–2016 · U.S. MARINE CORPS</span><h3>The foundation</h3><p>Twelve years in logistics, management, and recruiting, including two combat tours. A foundation in ownership, adaptability, and following through.</p></article><p><a href="assets/andrew-robida-resume.pdf" target="_blank" rel="noopener">Download the full résumé</a></p>`,
  },
  {
    id: 'tools',
    title: 'Terminal',
    aliases: ['tools', 'terminal', 'cli', 'stack', 'shell', 'term'],
    icon: '›_',
    x: 6.2,
    z: 2.0,
    y: 5.0,
    lx: 0.7,
    lz: 0.3,
    r: 2.4,
    color: '#78a88b',
    eyebrow: 'THE TOOLS BEHIND THE THINKING',
    heading: 'Less friction.<br>More building.',
    lead: 'The best stack is the one that helps solve the problem.',
    body: `<div class="inline-term"><p><strong>Live prompt active.</strong> Cast a command straight into the island city — switch moods, pulse the circuit bridges, or jump between districts.</p><div class="inline-term-actions"><button type="button" data-inline-cmd="open">Open terminal (/)</button><button type="button" data-inline-cmd="pulse">Run pulse</button><button type="button" data-inline-cmd="prism">Try prism</button></div></div><article><h3>At the edge &amp; in the cloud</h3><p>Cloudflare Workers, Hono, AWS Lambda, and SST. Event-driven services, sensible caching, and automation that removes repetitive work.</p><div class="tag-row"><span class="tag">TypeScript</span><span class="tag">Redis</span><span class="tag">REST APIs</span></div></article><article><h3>On Apple’s platforms</h3><p>Swift and SwiftUI for experiences that feel at home on iOS and macOS. Native capabilities and on-device intelligence are especially interesting to me.</p><div class="tag-row"><span class="tag">Swift</span><span class="tag">SwiftUI</span><span class="tag">Core ML</span></div></article><article><h3>In the browser</h3><p>React, Next.js, and Astro, with performance treated as part of the experience. A fast page is a design decision as much as an engineering one.</p></article><article><h3>At the command line</h3><p>Bun, Deno, Bash, and tools I build myself. If something interrupts the flow often enough, there’s probably a useful little tool waiting to happen.</p></article>`,
  },
  {
    id: 'family',
    title: 'Dad',
    aliases: ['family', 'dad', 'kids', 'home-life'],
    icon: '♡',
    x: -5.7,
    z: 2.3,
    y: 3.5,
    lx: -0.6,
    lz: 0.1,
    r: 2.35,
    color: '#e5ad81',
    eyebrow: 'THE REASON BEHIND THE REST',
    heading: 'My favorite<br>place to be.',
    lead: 'Husband. Dad. Here for the little moments.',
    body: `<img src="assets/family.jpg" alt="Illustrated moment between a father and baby"><p>Life with Yafit and our three kids — David, Ethan, and Zoe — is the center everything else circles around.</p><img src="assets/kids.jpg" alt="Two boys sitting together on a park bench"><p>Family time, new places, and the ordinary moments in between keep me grounded. Building a good life matters just as much as building good software.</p><div class="tag-row"><span class="tag">Family first</span><span class="tag">Israel</span><span class="tag">Everyday adventures</span></div>`,
  },
  {
    id: 'hobbies',
    title: 'Stay sharp',
    aliases: ['hobbies', 'sharp', 'stay-sharp', 'gym', 'movies', 'games', 'fun'],
    icon: '☀',
    x: 0.3,
    z: 7.0,
    y: 3.35,
    lx: -0.6,
    lz: 1.45,
    r: 2.65,
    color: '#ba98b7',
    eyebrow: 'SPACE TO RESET & STAY CURIOUS',
    heading: 'There’s a world<br>outside the editor.',
    lead: 'Move a little. Explore a little. Come back with better ideas.',
    body: `<img src="assets/adventure.jpg" alt="JUST ANDREW desk lifestyle illustration"><article><h3>Stay sharp</h3><p>Fitness is a chance to reset, build discipline, and get out of my own head. Progress has a way of carrying over into the rest of life.</p></article><article><h3>Take the scenic route</h3><p>Travel, time around the water, and a family adventure are always welcome. New surroundings tend to come with new perspectives.</p></article><img src="assets/cinema.jpg" alt="Child with popcorn enjoying a movie theater"><article><h3>Follow the curiosity</h3><p>Movies, games, good food, and a good idea to tinker with. Not every interest needs a deliverable.</p></article>`,
  },
];

const outerIslets = [
  [-12, -7, 1.0],
  [-8.5, -12, 0.7],
  [11.5, -9, 0.95],
  [13.5, 5.5, 0.65],
  [-8.5, 10.5, 0.8],
  [9, 11, 0.55],
];

const C = {
  water: '#1ec8d4',
  waterNight: '#0a3a48',
  waterPrism: '#351854',
  sky: '#7ec8e8',
  skyNight: '#0c2230',
  skyPrism: '#241138',
  pcb: '#0d4a38',
  pcbDark: '#083528',
  gold: '#e0b12a',
  goldLite: '#f0d060',
  sand: '#e6d4a0',
  grass: '#2f9b55',
  charcoal: '#1a2030',
  slate: '#2a3144',
  glass: '#3d4a62',
  neon: '#2ef0d8',
  neonPink: '#ff4fd8',
  neonLime: '#c6ff4a',
  neonOrange: '#ff7a3c',
  metal: '#c9d0dc',
  white: '#f4f7fb',
  ink: '#0c1b29',
};

let active = null;
let lastFocus = null;
let hoveredId = null;
let scene, camera, renderer, controls, hemi, sun, water;
let mood = 'day'; // 'day' | 'night' | 'prism'
let moodBlend = { night: 0, prism: 0 };
let goal = null;
let goalZoom = 1;
let paused = false;
let time = 0;
let toastTimer = null;
let completedNotified = false;

const visited = new Set();
const labels = [];
const roofs = [];
const cutaways = [];
const boats = [];
const clouds = [];
const packets = [];
const neonMats = [];
const blinkLeds = [];
const marqueeBulbs = [];
const islandState = new Map();

let platterMesh = null;
let armMesh = null;
let hubHalo = null;
let hubCore = null;
let runnerDot = null;
let crtCanvas = null;
let crtCtx = null;
let crtTex = null;
let crtStatusLine = 'ready.';
let waterUniforms = null;
let rippleIdx = 0;

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMotionPaused = () => reduced || paused;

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
    badge.innerHTML = done
      ? `<i>✳</i> ${visited.size} / ${places.length} · all corners found`
      : `<i>✳</i> ${visited.size} / ${places.length} explored`;
  }
  if (visited.size === places.length && prevSize < places.length && !completedNotified) {
    completedNotified = true;
    sound.playComplete();
    triggerPulse(true);
    showToast('✳ All 6 corners explored — welcome inside Andrew’s mind.', 4000);
  }
}

// Place drawer open/close
function openPlace(id) {
  const idx = places.findIndex((p) => p.id === id);
  const p = places[idx];
  if (!p) return;
  active = id;
  lastFocus = document.activeElement;
  sound.playPlace(idx);
  markVisited(id);

  const st = islandState.get(id);
  if (st) st.hopVel = Math.max(st.hopVel, 0.14);
  spawnRipple(p.x, p.z, 0.9);

  $('#detail-content').innerHTML =
    `<div class="eyebrow"><span class="tiny-star">${p.icon}</span>${p.eyebrow}</div>` +
    `<h2 id="detail-title">${p.heading}</h2>` +
    `<div class="lead">${p.lead}</div>${p.body}`;

  $('#detail-content').querySelectorAll('[data-inline-cmd]').forEach((btn) => {
    btn.onclick = () => {
      const action = btn.dataset.inlineCmd;
      if (action === 'open') {
        closePlace();
        openTerminal();
      } else {
        executeCommand(action, { silentOpen: true });
      }
    };
  });

  $('#detail').hidden = false;
  $('#detail').scrollTop = 0;
  $('#shade').hidden = false;
  document.body.classList.add('scene-focused');
  document.querySelectorAll('[data-place]').forEach((b) => b.classList.toggle('active', b.dataset.place === id));
  labels.forEach((l) => l.el.classList.toggle('current', l.p.id === id));

  if (camera) {
    goal = new THREE.Vector3(p.x + (mobile() ? 0 : 5.8), 0, p.z - (mobile() ? 0 : 5.8));
    goalZoom = mobile() ? 1.85 : 1.58;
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
  document.querySelectorAll('[data-place]').forEach((b) => b.classList.remove('active'));
  labels.forEach((l) => l.el.classList.remove('current'));
  if (camera) {
    goal = new THREE.Vector3(0, 0, 0);
    goalZoom = 1;
  }
  history.replaceState(null, '', location.pathname);
  if (camera) resize();
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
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
    dayBtn.textContent = mood === 'night' ? '☀' : '☾';
    dayBtn.setAttribute('aria-label', mood === 'night' ? 'Switch to day' : 'Switch to night');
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
      day: '☀ Tropical Day — sunlit lagoon',
      night: '☾ Neon Night — bioluminescent tide',
      prism: '△ Prism Flow — From Glitch to Glory',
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
  packets.forEach((pkt) => {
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
      appendLog(places.map((p) => `${p.icon} ${p.id.padEnd(9)} (${p.title})`).join('\n'));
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
  showToast(on ? '♪ Ambient ocean & synth chimes ON' : '♪ Sound muted');
};
$('#sigil-motion').onclick = () => {
  setMotionPaused(!paused);
  showToast(paused ? '⏸ Ambient motion paused' : '▶ Ambient motion resumed');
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

// Deterministic PRNG for scene layout
let seed = 204;
function rnd() {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
}

// Materials & mesh helpers
const matCache = new Map();
const inkLineMat = new THREE.LineBasicMaterial({
  color: C.ink,
  transparent: true,
  opacity: 0.44,
});

function material(color, extra = {}) {
  const key = color + JSON.stringify(extra);
  if (!matCache.has(key)) {
    matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.76, ...extra }));
  }
  return matCache.get(key);
}

function neon(color) {
  const m = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.6,
    roughness: 0.3,
    metalness: 0.2,
  });
  neonMats.push(m);
  return m;
}

function addInkOutline(targetMesh, threshold = 32) {
  if (renderer?.isSoftware) return;
  const edges = new THREE.EdgesGeometry(targetMesh.geometry, threshold);
  const line = new THREE.LineSegments(edges, inkLineMat);
  targetMesh.add(line);
}

function mesh(geo, color, parent, x = 0, y = 0, z = 0, extra = {}) {
  const { outline = false, ...matExtra } = extra;
  const m = new THREE.Mesh(geo, typeof color === 'string' ? material(color, matExtra) : color);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  if (outline) addInkOutline(m);
  parent.add(m);
  return m;
}

function box(parent, x, y, z, w, h, d, color, extra = {}) {
  return mesh(new THREE.BoxGeometry(w, h, d), color, parent, x, y, z, extra);
}

function cyl(parent, x, y, z, rt, rb, h, color, segments = 24, extra = {}) {
  return mesh(new THREE.CylinderGeometry(rt, rb, h, segments), color, parent, x, y, z, extra);
}

function sphere(parent, x, y, z, r, color, sx = 1, sy = 1, sz = 1) {
  const m = mesh(new THREE.SphereGeometry(r, 12, 8), color, parent, x, y, z);
  m.scale.set(sx, sy, sz);
  return m;
}

// Custom GLSL Liquid Ocean Shader (poster-banded tropical currents + island foam rings + interactive ripples + Prism marbling)
function createOceanMaterial() {
  const islandVecs = [
    ...places.map((p) => new THREE.Vector3(p.x, p.z, p.r * 1.12)),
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

// Scene props
function palm(g, x, z, s = 1) {
  const t = new THREE.Group();
  t.position.set(x, 0.28, z);
  t.scale.setScalar(s);
  g.add(t);
  const trunk = cyl(t, 0, 0.7, 0, 0.05, 0.1, 1.4, '#c4a06a', 7);
  trunk.rotation.z = -0.1;
  sphere(t, -0.05, 1.4, 0, 0.14, '#2f8f45');
  for (let j = 0; j < 7; j++) {
    const a = (j * Math.PI * 2) / 7;
    const leaf = sphere(t, Math.sin(a) * 0.4, 1.48, Math.cos(a) * 0.4, 0.52, j % 2 ? '#1f7a3a' : '#3aab55', 0.28, 0.16, 1);
    leaf.rotation.y = a;
    leaf.rotation.x = 0.28;
  }
}

function shrub(g, x, z, color = '#2f9b55', s = 0.28) {
  sphere(g, x, 0.4, z, s, color, 1, 0.7, 1);
}

function lamp(g, x, z, glowColor = C.neonLime) {
  cyl(g, x, 0.55, z, 0.03, 0.03, 0.7, C.charcoal, 6);
  const bulb = mesh(new THREE.SphereGeometry(0.09, 10, 8), neon(glowColor), g, x, 1, z);
  bulb.castShadow = false;
  return bulb;
}

function pcbPlate(g, r) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const rad = r * (1 + 0.04 * Math.sin(a * 5) + 0.03 * Math.cos(a * 7));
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
    steps: 1,
  });
  geo.rotateX(-Math.PI / 2);
  mesh(geo, C.pcb, g, 0, -0.22, 0, { roughness: 0.55, metalness: 0.15 });
  cyl(g, 0, 0.14, 0, r * 0.92, r * 0.94, 0.12, C.pcbDark, 48);
  cyl(g, 0, 0.05, 0, r * 1.08, r * 1.12, 0.05, C.sand, 48);

  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const rr = r * (0.35 + rnd() * 0.45);
    cyl(g, Math.cos(a) * rr, 0.22, Math.sin(a) * rr, 0.08, 0.08, 0.04, C.gold, 10);
  }
  for (let i = 0; i < 8; i++) {
    const a = rnd() * Math.PI * 2;
    const len = 0.4 + rnd() * 0.9;
    const m = box(g, Math.cos(a) * r * 0.4, 0.21, Math.sin(a) * r * 0.4, 0.07, 0.025, len, C.goldLite);
    m.rotation.y = a;
  }
}

function island(p, r, { tech = true } = {}) {
  const g = new THREE.Group();
  g.position.set(p.x, 0, p.z);
  g.userData.place = p.id;
  scene.add(g);
  p.group = g;
  islandState.set(p.id, { group: g, baseY: 0, hopY: 0, hopVel: 0, hoverLift: 0 });

  pcbPlate(g, r);
  if (!tech) cyl(g, 0, 0.18, 0, r * 0.85, r * 0.88, 0.1, C.grass, 40);
  for (let i = 0; i < 12; i++) {
    const a = rnd() * Math.PI * 2;
    const rr = r * (0.72 + rnd() * 0.18);
    if (i % 3 === 0) palm(g, Math.cos(a) * rr, Math.sin(a) * rr, 0.65 + rnd() * 0.2);
    else shrub(g, Math.cos(a) * rr, Math.sin(a) * rr);
  }
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5;
    lamp(g, Math.cos(a) * r * 0.68, Math.sin(a) * r * 0.68, tech ? C.neonLime : '#ffd87a');
  }
  return g;
}

function building(g, x, z, w, d, h, color = C.charcoal, roofColor = C.slate) {
  box(g, x, 0.28 + h / 2, z - d / 2, w, h, 0.1, color, { outline: true });
  box(g, x - w / 2, 0.28 + h / 2, z, 0.1, h, d, color, { outline: true });
  const front = box(g, x, 0.28 + h / 2, z + d / 2, w, h, 0.1, color, { outline: true });
  const side = box(g, x + w / 2, 0.28 + h / 2, z, 0.1, h, d, color, { outline: true });
  cutaways.push({ mesh: front, id: g.userData.place }, { mesh: side, id: g.userData.place });
  box(g, x, 0.25, z, w + 0.18, 0.12, d + 0.18, C.pcbDark);
  const roof = box(g, x, 0.32 + h, z, w + 0.14, 0.12, d + 0.14, roofColor, { outline: true });
  roofs.push({ mesh: roof, y: roof.position.y, id: g.userData.place });

  for (let j = 0; j < Math.floor(h / 0.45); j++) {
    const wy = 0.55 + j * 0.45;
    cutaways.push({ mesh: box(g, x, wy, z + d / 2 + 0.04, w * 0.7, 0.12, 0.03, neon(C.neon)), id: g.userData.place });
    box(g, x + w / 2 + 0.04, wy, z, 0.03, 0.12, d * 0.7, neon(j % 2 ? C.neonPink : C.neon));
  }
  box(g, x, 0.32 + h + 0.05, z, w + 0.2, 0.03, d + 0.2, C.gold);
  return roof;
}

function sign(g, text, x, y, z, w, bg = '#101820', fg = '#f4f7fb') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 160;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 160);
  ctx.strokeStyle = '#2ef0d888';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 492, 140);
  ctx.fillStyle = fg;
  ctx.font = 'bold 64px Arial,sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 88, 460);
  const tx = new THREE.CanvasTexture(c);
  tx.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, (w * 160) / 512),
    new THREE.MeshStandardMaterial({ map: tx, roughness: 0.5, metalness: 0.1, emissive: '#0a2030', emissiveIntensity: 0.28 })
  );
  m.position.set(x, y, z);
  g.add(m);
  return m;
}

function bigLabel(g, text, x, y, z, w = 2.2, color = '#f4f7fb', bg = '#111820') {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 1024, 256);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 40, 1024, 176);
  ctx.fillStyle = color;
  ctx.font = '900 140px Arial Black,Arial,sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 512, 128, 980);
  const tx = new THREE.CanvasTexture(c);
  tx.colorSpace = THREE.SRGBColorSpace;
  const depth = 0.18;
  const body = box(g, x, y, z, w, w * 0.25, depth, C.metal, { outline: true });
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(w, w * 0.25),
    new THREE.MeshStandardMaterial({ map: tx, roughness: 0.4, metalness: 0.2, emissive: '#102030', emissiveIntensity: 0.35 })
  );
  face.position.set(x, y, z + depth / 2 + 0.01);
  g.add(face);
  return body;
}

function circuitBridge(a, b) {
  const from = new THREE.Vector3(a.x, 0, a.z);
  const to = new THREE.Vector3(b.x, 0, b.z);
  const dir = new THREE.Vector3().subVectors(to, from).normalize();
  from.addScaledVector(dir, 2.05);
  to.addScaledVector(dir, -2.05);
  const g = new THREE.Group();
  scene.add(g);
  const len = from.distanceTo(to);
  const mid = from.clone().add(to).multiplyScalar(0.5);
  g.position.set(mid.x, 0.1, mid.z);
  g.rotation.y = Math.atan2(to.x - from.x, to.z - from.z);

  for (const x of [-0.22, 0, 0.22]) {
    box(g, x, 0, 0, 0.1, 0.06, len, C.gold);
    for (let z = -len / 2; z <= len / 2; z += 0.55) {
      cyl(g, x, 0.05, z, 0.09, 0.09, 0.05, C.goldLite, 8);
    }
  }
  box(g, 0, -0.04, 0, 0.72, 0.04, len, C.pcbDark);

  // Glowing data packets cruising along each PCB bridge
  for (let i = 0; i < 3; i++) {
    const lane = [-0.22, 0, 0.22][i];
    const col = i === 1 ? C.neon : i === 0 ? C.neonLime : C.goldLite;
    const pkt = mesh(new THREE.BoxGeometry(0.11, 0.09, 0.34), neon(col), g, lane, 0.11, 0);
    pkt.castShadow = false;
    packets.push({
      mesh: pkt,
      len,
      t: i / 3 + rnd() * 0.2,
      speed: 0.24 + i * 0.04,
      dir: i % 2 === 0 ? 1 : -1,
      boost: 0,
    });
  }
}

function boat(x, z, scale = 1) {
  const g = new THREE.Group();
  g.position.set(x, -0.02, z);
  g.scale.setScalar(scale);
  scene.add(g);
  sphere(g, 0, 0.05, 0, 0.42, C.white, 0.55, 0.28, 1);
  box(g, 0, 0.16, 0.05, 0.28, 0.12, 0.42, '#2a3144', { outline: true });
  cyl(g, 0, 0.65, 0, 0.016, 0.016, 1, C.metal, 6);
  const sail = new THREE.Shape();
  sail.moveTo(0.03, 0.2);
  sail.lineTo(0.03, 1.15);
  sail.lineTo(0.5, 0.2);
  sail.closePath();
  const s = mesh(new THREE.ShapeGeometry(sail), '#fff8ec', g, 0, 0, 0, { side: THREE.DoubleSide });
  s.rotation.y = -0.7;
  boats.push({ g, x, z, phase: rnd() * 6 });
  return g;
}

function cloud(x, y, z, scale = 1) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  scene.add(g);
  const mat = new THREE.MeshStandardMaterial({
    color: '#fdf9f0',
    roughness: 0.9,
    transparent: true,
    opacity: 0.78,
  });
  for (const [cx, cy, cz, r] of [
    [-0.65, 0, 0, 0.52],
    [0, 0.22, -0.05, 0.72],
    [0.68, 0.02, 0.08, 0.5],
    [0.15, -0.06, 0.36, 0.44],
  ]) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), mat);
    puff.position.set(cx, cy, cz);
    puff.scale.set(1.15, 0.68, 0.95);
    g.add(puff);
  }
  clouds.push({ g, speed: 0.18 + rnd() * 0.16, baseY: y, phase: rnd() * 6, mat });
}

function makeCity() {
  // —— @theafr hub (about) ——
  const hub = island(places[0], places[0].r);
  box(hub, 0, 0.55, 0, 1.9, 1.0, 1.9, C.metal, { outline: true });
  box(hub, 0, 1.1, 0, 1.55, 0.18, 1.55, C.charcoal, { outline: true });
  hubCore = box(hub, 0, 1.24, 0, 0.72, 0.12, 0.72, neon(C.neon));
  sign(hub, '@theafr', 0, 1.22, 0.82, 1.7, '#151b28', C.neon);
  for (let i = -2; i <= 2; i++) {
    for (let j = -2; j <= 2; j++) {
      if (Math.abs(i) + Math.abs(j) < 1) continue;
      box(hub, i * 0.28, 0.42, j * 0.28, 0.12, 0.12, 0.12, C.gold);
    }
  }
  for (const x of [-0.95, 0.95]) cyl(hub, x, 1.35, 0, 0.08, 0.08, 1.1, '#c8793a', 10);
  bigLabel(hub, '@theafr', 0, 2.55, 0, 2.4, C.white, '#0d1520');
  building(hub, -1.35, 0.9, 0.55, 0.55, 1.1);
  building(hub, 1.35, 0.9, 0.55, 0.55, 1.25);

  // Orbiting cyber halo around the CPU hub
  hubHalo = new THREE.Group();
  hubHalo.position.set(0, 3.25, 0);
  hub.add(hubHalo);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.028, 8, 42), neon(C.goldLite));
  ring.rotation.x = Math.PI / 2.25;
  hubHalo.add(ring);
  const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.14), neon(C.neon));
  orb.position.set(0.95, 0, 0);
  hubHalo.add(orb);

  // —— GitHub / projects ——
  const gh = island(places[1], places[1].r);
  building(gh, 0, -0.2, 2.2, 1.5, 1.8, C.charcoal, C.glass);
  bigLabel(gh, 'GITHUB', 0, 2.5, 0.2, 2.4);
  sign(gh, 'GITHUB', 0, 1.9, 0.65, 1.8, '#0e1420', C.neonLime);
  const repos = [
    ['smcli', -1.5, 0.7],
    ['dibs', 1.5, 0.7],
    ['llmate', -1.35, -1.1],
    ['swift-pass', 1.35, -1.1],
    ['pi-do', 0, -1.35],
  ];
  repos.forEach(([name, x, z], i) => {
    building(gh, x, z, 0.7, 0.7, 1.05 + i * 0.08, C.slate, C.charcoal);
    sign(gh, name, x, 0.95 + i * 0.08, z + 0.38, 0.7, '#121820', C.neon);
    const led = mesh(new THREE.SphereGeometry(0.06, 8, 6), neon(i % 2 ? C.neonLime : C.neon), gh, x + 0.22, 1.48 + i * 0.08, z + 0.22);
    led.castShadow = false;
    blinkLeds.push({ mesh: led, phase: i * 1.1 });
  });
  box(gh, 1.9, 0.55, -0.2, 0.45, 0.7, 0.55, C.neonOrange, { outline: true });
  sign(gh, 'NOMAD', 1.9, 0.95, -0.2, 0.55, '#3a1808', '#ffe7c8');

  // —— Career / hard drive ——
  const car = island(places[2], places[2].r);
  building(car, 0, -0.2, 2.1, 1.7, 1.5, C.slate, '#3a4258');
  platterMesh = new THREE.Group();
  platterMesh.position.set(0, 1.86, -0.1);
  car.add(platterMesh);
  cyl(platterMesh, 0, 0, 0, 1.05, 1.05, 0.08, C.metal, 48);
  cyl(platterMesh, 0, 0.05, 0, 0.22, 0.22, 0.09, C.charcoal, 16);
  // Subtle gold marker stripe so the platter rotation is visibly alive
  box(platterMesh, 0.56, 0.05, 0, 0.65, 0.02, 0.08, C.goldLite);

  armMesh = new THREE.Group();
  armMesh.position.set(0.95, 1.96, 0.45);
  car.add(armMesh);
  const armBar = box(armMesh, -0.45, 0, -0.22, 0.92, 0.05, 0.12, C.gold, { outline: true });
  armBar.rotation.y = -0.35;

  bigLabel(car, 'CAREER', 0, 2.58, 0.1, 2.2);
  sign(car, 'HARD DRIVE', 0, 1.2, 0.75, 1.9, '#101820', C.neon);
  sign(car, 'US MARINES', -1.15, 0.7, 0.95, 1.1, '#6b1212', '#ffe0e0');
  sign(car, 'DEV', 1.15, 0.7, 0.95, 0.7, '#101820', C.neonLime);
  building(car, -1.35, 0.85, 0.55, 0.7, 1.0);
  building(car, 1.35, 0.85, 0.55, 0.7, 1.15);

  // —— Terminal ——
  const term = island(places[3], places[3].r, { tech: true });
  building(term, 0, -0.25, 1.55, 1.4, 2.9, C.charcoal, '#121820');
  bigLabel(term, 'TERMINAL', 0, 3.58, 0.15, 2.35, C.neonLime, '#07140f');

  // Live CRT display mounted on front of Terminal tower
  const crtMat = new THREE.MeshStandardMaterial({
    map: createCrtTexture(),
    emissive: '#0c2c24',
    emissiveIntensity: 0.55,
    roughness: 0.3,
  });
  const crtFace = new THREE.Mesh(new THREE.PlaneGeometry(1.32, 0.66), crtMat);
  crtFace.position.set(0, 2.15, 0.52);
  term.add(crtFace);

  const tools = [
    ['zsh', -1.2, 0.55],
    ['mise', 1.2, 0.55],
    ['lazygit', -1.15, -0.9],
    ['zoxide', 1.15, -0.9],
    ['smcli', 0, -1.15],
  ];
  tools.forEach(([name, x, z], i) => {
    building(term, x, z, 0.55, 0.55, 0.95 + i * 0.05, C.slate);
    sign(term, name, x, 0.85 + i * 0.05, z + 0.3, 0.55, '#0b1210', C.neon);
  });
  for (let i = 0; i < 4; i++) {
    const keycap = box(term, -0.45 + i * 0.3, 0.45, 1.05, 0.14, 0.1, 0.35, neon(C.neonLime));
    blinkLeds.push({ mesh: keycap, phase: i * 0.8 + 0.3 });
  }

  // —— Dad / family ——
  const dad = island(places[4], places[4].r, { tech: false });
  building(dad, 0, -0.25, 1.6, 1.35, 1.15, '#d9b889', '#c45a45');
  const roofGeo = new THREE.CylinderGeometry(0, 1.25, 0.75, 4);
  roofGeo.rotateY(Math.PI / 4);
  const roof = mesh(roofGeo, '#b84535', dad, 0, 1.7, -0.25, { outline: true });
  roof.scale.z = 0.9;
  roofs.push({ mesh: roof, y: 1.7, id: 'family' });
  bigLabel(dad, 'DAD', 0, 2.38, 0.15, 1.6, '#fff4e8', '#5a2018');
  cyl(dad, 1.35, 0.35, 0.9, 0.35, 0.4, 0.12, C.gold, 20);
  cyl(dad, 1.35, 0.7, 0.9, 0.08, 0.1, 0.55, C.gold, 8);
  sphere(dad, 1.35, 1.05, 0.9, 0.12, C.gold);
  sign(dad, 'DAD', 1.35, 0.55, 1.2, 0.55, '#5a2018', '#ffe8c8');
  palm(dad, -1.4, -0.7, 0.9);
  palm(dad, 1.5, -0.85, 0.75);
  for (let i = 0; i < 8; i++) box(dad, -1.4 + i * 0.28, 0.42, 1.35, 0.08, 0.35, 0.08, C.white);

  // —— Stay sharp / movies / hobbies ——
  const fun = island(places[5], places[5].r);
  building(fun, -1.0, -0.55, 1.35, 1.1, 1.45, '#3a2748', '#6b3d7a');
  sign(fun, 'MOVIES', -1.0, 1.55, 0.1, 1.35, '#2a1038', C.neonPink);
  for (let i = 0; i < 5; i++) {
    const bulb = sphere(fun, -1.45 + i * 0.22, 1.35, 0.15, 0.05, neon(C.neonLime));
    marqueeBulbs.push({ mesh: bulb, idx: i });
  }
  building(fun, -1.05, 0.85, 0.9, 0.8, 1.05, '#2b2150', '#5a3d9a');
  sign(fun, 'GAMES', -1.05, 1.35, 1.2, 0.9, '#1a1030', C.neon);

  // Gym & track
  box(fun, 1.05, 0.28, 0.2, 1.5, 0.08, 2.0, '#2a3144', { outline: true });
  const track = mesh(new THREE.TorusGeometry(0.7, 0.12, 8, 48), '#e4572e', fun, 1.05, 0.35, 0.2);
  track.rotation.x = -Math.PI / 2;
  track.scale.x = 0.7;
  for (let i = 0; i < 3; i++) {
    const laneRing = mesh(new THREE.TorusGeometry(0.7 - i * 0.05, 0.012, 6, 40), C.goldLite, fun, 1.05, 0.48, 0.2);
    laneRing.rotation.x = -Math.PI / 2;
    laneRing.scale.x = 0.7;
  }
  runnerDot = mesh(new THREE.SphereGeometry(0.085, 10, 8), neon(C.neonLime), fun, 1.05, 0.56, 0.2);
  runnerDot.castShadow = false;

  building(fun, 1.15, -0.85, 0.9, 0.7, 1.2, C.charcoal);
  bigLabel(fun, 'STAY SHARP', 0.2, 2.38, -1.15, 2.5, C.neonOrange, '#1a1008');
  sign(fun, 'GYM', 1.15, 1.25, -0.85, 0.8, '#101820', C.neonOrange);
  box(fun, 1.55, 0.7, 0.55, 0.05, 0.9, 0.05, C.charcoal);
  box(fun, 0.55, 0.7, 0.55, 0.05, 0.9, 0.05, C.charcoal);
  box(fun, 1.05, 1.15, 0.55, 1.05, 0.05, 0.05, C.metal);

  // Cutaway interior accents
  box(hub, 0, 0.55, 0.2, 0.7, 0.08, 0.35, '#3a4258');
  box(gh, -0.4, 0.55, 0, 0.55, 0.08, 0.3, '#3a4258');

  for (const p of places.slice(1)) circuitBridge(places[0], p);

  // Dock near Dad + sailboats
  for (let i = 0; i < 10; i++) box(dad, -0.45 + i * 0.1, 0.2, 2.45, 0.07, 0.07, 1.1, C.gold);
  boat(-8, 3.5, 0.9);
  boat(3.2, 8.6, 0.85);
  boat(7, -8, 0.7);
  boat(-5.2, -8.2, 0.7);
  boat(9.2, 1.2, 0.8);
  boat(-10, -2, 0.6);

  // Outer decorative palm islets
  for (const [x, z, r] of outerIslets) {
    const g = new THREE.Group();
    g.position.set(x, -0.12, z);
    scene.add(g);
    cyl(g, 0, 0, 0, r, r * 1.15, 0.22, C.sand, 24);
    cyl(g, 0, 0.14, 0, r * 0.78, r * 0.9, 0.08, C.grass, 24);
    palm(g, 0, 0, 0.7);
  }

  // Drifting clouds framing the outer archipelago perimeter
  if (!renderer?.isSoftware) {
    cloud(-14, 7.6, -10, 1.05);
    cloud(12, 8.6, -13, 0.95);
    cloud(-15, 7.2, 5, 0.85);
    cloud(15, 8.2, 8, 0.95);
    cloud(1, 9.4, -15, 0.85);
  }
}

function setup() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(C.sky);
  scene.fog = new THREE.Fog(C.sky, 48, 110);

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

  hemi = new THREE.HemisphereLight('#fff6df', '#1a8a9a', 2.4);
  scene.add(hemi);
  sun = new THREE.DirectionalLight('#fff2d0', 3.4);
  sun.position.set(-14, 26, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 0.5, far: 85 });
  sun.shadow.normalBias = 0.035;
  sun.shadow.bias = -0.0005;
  scene.add(sun);
  scene.add(new THREE.AmbientLight('#d9fbff', 0.45));

  const oceanMat = renderer.isSoftware
    ? material(C.water, { roughness: 0.35, metalness: 0.12 })
    : createOceanMaterial();
  water = new THREE.Mesh(new THREE.PlaneGeometry(250, 250), oceanMat);
  water.position.set(0, -0.18, 0);
  water.rotation.x = -Math.PI / 2;
  water.receiveShadow = true;
  scene.add(water);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enableRotate = true;
  controls.minPolarAngle = 0.55;
  controls.maxPolarAngle = 1.12;
  controls.minZoom = 0.6;
  controls.maxZoom = 3.6;
  controls.maxDistance = 90;
  controls.target.set(0, 0, 0);
  controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE };
  controls.touches = { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_ROTATE };
  controls.addEventListener('start', () => {
    goal = null;
    goalZoom = camera.zoom;
  });
  controls.addEventListener('end', () => {
    goalZoom = camera.zoom;
  });

  makeCity();

  places.forEach((p) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'map-label';
    el.innerHTML = `<i>${p.icon}</i>${p.title}<span class="enter">+</span>`;
    el.setAttribute('aria-label', 'Explore ' + p.title);
    el.onclick = () => openPlace(p.id);
    el.addEventListener('pointerenter', () => setHovered(p.id));
    el.addEventListener('pointerleave', () => setHovered(null));
    $('#labels').appendChild(el);
    labels.push({ p, el });
  });

  resize();
  addEventListener('resize', resize);

  // Interactive pointer raycasting (hover + island click + water click ripples)
  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const waterPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.18);
  const hitPoint = new THREE.Vector3();
  let down = null;
  let lastHoverCheck = 0;

  function setHovered(id) {
    if (hoveredId === id) return;
    hoveredId = id;
    document.body.classList.toggle('hovering-place', Boolean(id));
    labels.forEach((l) => l.el.classList.toggle('hovered', l.p.id === id));
    if (id) sound.playHover();
  }

  renderer.domElement.addEventListener('pointermove', (e) => {
    if (renderer.isSoftware) return;
    const now = performance.now();
    if (now - lastHoverCheck < 45) return;
    lastHoverCheck = now;
    pointer.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    ray.setFromCamera(pointer, camera);
    const hits = ray.intersectObjects(places.map((p) => p.group), true);
    if (hits.length) {
      let o = hits[0].object;
      while (o && !o.userData.place) o = o.parent;
      setHovered(o?.userData.place || null);
    } else {
      setHovered(null);
    }
  });

  renderer.domElement.addEventListener('pointerleave', () => setHovered(null));

  renderer.domElement.addEventListener('pointerdown', (e) => {
    down = { x: e.clientX, y: e.clientY, t: performance.now() };
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 7 || performance.now() - down.t > 500) return;
    pointer.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    ray.setFromCamera(pointer, camera);
    const hits = ray.intersectObjects(places.map((p) => p.group), true);
    if (hits.length) {
      let o = hits[0].object;
      while (o && !o.userData.place) o = o.parent;
      if (o) {
        openPlace(o.userData.place);
        return;
      }
    }
    // Clicked open ocean: spawn an interactive liquid ripple!
    if (ray.ray.intersectPlane(waterPlane, hitPoint)) {
      spawnRipple(hitPoint.x, hitPoint.z, 1.0);
      sound.playRipple();
    }
  });

  $('#zoom-in').onclick = () => {
    goalZoom = Math.min(3.6, camera.zoom * 1.25);
  };
  $('#zoom-out').onclick = () => {
    goalZoom = Math.max(0.6, camera.zoom / 1.25);
  };
  $('#reset').onclick = () => {
    closePlace();
    resetCamera();
  };
  $('#daynight').onclick = () => {
    setMood(mood === 'night' ? 'day' : 'night');
  };

  animate();
}

function resize() {
  renderer.setSize(innerWidth, innerHeight);
  const aspect = innerWidth / innerHeight;
  const size = mobile() ? 21 / aspect : 25;
  const shift = mobile() ? 0 : 0.12;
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
const skyDayColor = new THREE.Color(C.sky);
const skyNightColor = new THREE.Color(C.skyNight);
const skyPrismColor = new THREE.Color(C.skyPrism);
const sunDayColor = new THREE.Color('#fff2d0');
const sunNightColor = new THREE.Color('#8ec8e8');
const sunPrismColor = new THREE.Color('#ffcf9e');
const tmpSky = new THREE.Color();
const tmpSun = new THREE.Color();
let lastCrtBlink = false;
let lastFrameAt = performance.now();

function animate() {
  requestAnimationFrame(animate);
  const now = performance.now();
  const dt = Math.min(0.1, Math.max(0.001, (now - lastFrameAt) / 1000));
  lastFrameAt = now;

  const still = isMotionPaused();
  if (!still) time += dt * 0.9;

  // Time-based atmospheric interpolation (Day / Night / Prism)
  const targetNight = mood === 'night' ? 1 : 0;
  const targetPrism = mood === 'prism' ? 1 : 0;
  const lerpRate = still ? 1 : 1 - Math.exp(-dt * 5.2);
  moodBlend.night = THREE.MathUtils.lerp(moodBlend.night, targetNight, lerpRate);
  moodBlend.prism = THREE.MathUtils.lerp(moodBlend.prism, targetPrism, lerpRate);

  tmpSky.copy(skyDayColor).lerp(skyNightColor, moodBlend.night).lerp(skyPrismColor, moodBlend.prism);
  scene.background.copy(tmpSky);
  scene.fog.color.copy(tmpSky);

  hemi.intensity = THREE.MathUtils.lerp(2.4, 0.95, moodBlend.night) * (1 - moodBlend.prism * 0.28);
  sun.intensity = THREE.MathUtils.lerp(3.4, 1.25, moodBlend.night) * (1 - moodBlend.prism * 0.12);
  tmpSun.copy(sunDayColor).lerp(sunNightColor, moodBlend.night).lerp(sunPrismColor, moodBlend.prism);
  sun.color.copy(tmpSun);

  const glowStrength = 0.58 + moodBlend.night * 1.05 + moodBlend.prism * 1.15;
  for (const m of neonMats) m.emissiveIntensity = glowStrength;

  if (waterUniforms) {
    waterUniforms.uTime.value = time;
    waterUniforms.uNight.value = moodBlend.night;
    waterUniforms.uPrism.value = moodBlend.prism;
    waterUniforms.uFogColor.value.copy(tmpSky);
  }

  // Camera follow & zoom
  if (goal) {
    const delta = goal.clone().sub(controls.target).multiplyScalar(still ? 1 : 0.06);
    controls.target.add(delta);
    camera.position.add(delta);
    if (delta.length() < 0.001) goal = null;
  }
  if (Math.abs(camera.zoom - goalZoom) > 0.001) {
    camera.zoom = THREE.MathUtils.lerp(camera.zoom, goalZoom, still ? 1 : 0.09);
    camera.updateProjectionMatrix();
  }
  controls.update();

  // Live compass rotation synced to orbit azimuth
  const compassSvg = $('#compass-btn svg');
  if (compassSvg) {
    const azimuth = Math.atan2(camera.position.x - controls.target.x, camera.position.z - controls.target.z);
    const deg = THREE.MathUtils.radToDeg(azimuth - 0.66) + 25;
    compassSvg.style.transform = `rotate(${deg.toFixed(1)}deg)`;
  }

  // Cutaways & roof lift
  for (const c of cutaways) c.mesh.visible = active !== c.id;
  for (const r of roofs) {
    r.mesh.visible = active !== r.id;
    const wanted = r.y + (active === r.id ? 1.2 : 0);
    r.mesh.position.y = THREE.MathUtils.lerp(r.mesh.position.y, wanted, still ? 1 : 0.06);
  }

  // Island spring-hop & hover lift
  for (const [id, st] of islandState.entries()) {
    const wantedHover = hoveredId === id && active !== id ? 0.16 : 0;
    st.hoverLift = THREE.MathUtils.lerp(st.hoverLift, wantedHover, still ? 1 : 0.14);
    if (!still) {
      st.hopVel -= st.hopY * 0.18;
      st.hopVel *= 0.8;
      st.hopY += st.hopVel;
      if (Math.abs(st.hopY) < 0.0005 && Math.abs(st.hopVel) < 0.0005) {
        st.hopY = 0;
        st.hopVel = 0;
      }
    } else {
      st.hopY = 0;
      st.hopVel = 0;
    }
    st.group.position.y = st.baseY + st.hoverLift + st.hopY;
  }

  // Living world animations
  if (!still && !renderer.isSoftware) {
    boats.forEach(({ g, x, z, phase }) => {
      g.position.y = -0.02 + Math.sin(time + phase) * 0.035;
      g.position.x = x + Math.sin(time * 0.12 + phase) * 0.55;
      g.position.z = z + Math.cos(time * 0.12 + phase) * 0.3;
      g.rotation.y = Math.sin(time * 0.15 + phase) * 0.25;
    });

    clouds.forEach((cl) => {
      cl.g.position.x += cl.speed * 0.025;
      if (cl.g.position.x > 18) cl.g.position.x = -18;
      cl.g.position.y = cl.baseY + Math.sin(time * 0.5 + cl.phase) * 0.15;
      cl.mat.opacity = 0.76 - moodBlend.night * 0.38;
    });

    packets.forEach((pkt) => {
      pkt.boost = THREE.MathUtils.lerp(pkt.boost, 0, 0.04);
      pkt.t = (pkt.t + (pkt.speed + pkt.boost) * 0.015 * pkt.dir + 1) % 1;
      pkt.mesh.position.z = (pkt.t - 0.5) * pkt.len;
    });

    if (platterMesh) platterMesh.rotation.y += 0.045;
    if (armMesh) armMesh.rotation.y = Math.sin(time * 1.4) * 0.22;
    if (hubHalo) hubHalo.rotation.y = time * 0.85;
    if (hubCore) {
      const s = 1 + Math.sin(time * 2.4) * 0.08;
      hubCore.scale.set(s, 1, s);
    }
    if (runnerDot) {
      const a = time * 1.65;
      runnerDot.position.set(1.05 + Math.cos(a) * 0.49, 0.56, 0.2 + Math.sin(a) * 0.7);
    }

    blinkLeds.forEach(({ mesh: m, phase }) => {
      const pulse = 0.55 + 0.45 * Math.sin(time * 2.6 + phase);
      m.scale.setScalar(0.85 + pulse * 0.3);
    });

    marqueeBulbs.forEach(({ mesh: m, idx }) => {
      const activeIdx = Math.floor(time * 3.2) % marqueeBulbs.length;
      m.scale.setScalar(idx === activeIdx ? 1.45 : 0.9);
    });

    const blinkNow = Math.floor(time * 1.6) % 2 === 0;
    if (blinkNow !== lastCrtBlink) {
      lastCrtBlink = blinkNow;
      drawCrtFrame(blinkNow);
    }
  }

  // Project 3D district labels cleanly
  for (const l of labels) {
    const st = islandState.get(l.p.id);
    const lift = st ? st.group.position.y : 0;
    projected.set(l.p.x + (l.p.lx || 0), l.p.y + lift, l.p.z + (l.p.lz || 0)).project(camera);
    const x = (projected.x * 0.5 + 0.5) * innerWidth;
    const y = (-projected.y * 0.5 + 0.5) * innerHeight;
    l.el.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`;
    const hidden = projected.z > 1 || x < 16 || x > innerWidth - 16 || y < 86 || y > innerHeight - 115;
    l.el.style.opacity = hidden ? '0' : '1';
    l.el.style.pointerEvents = hidden ? 'none' : 'auto';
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
  setTimeout(() => $('#loading')?.remove(), 600);
  const initial = location.hash.slice(1);
  if (places.some((p) => p.id === initial)) openPlace(initial);
}
