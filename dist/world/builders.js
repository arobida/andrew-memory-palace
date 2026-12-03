import * as THREE from '../assets/three.module.js';
import { RoundedBoxGeometry } from '../assets/RoundedBoxGeometry.js';

export const C = {
  water: '#1ec8d4', waterNight: '#093444',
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

let world;
let crtCanvas = null, crtCtx = null, crtTex = null, crtStatusLine = 'ready.';

export function setWorldContext(ctx) {
  world = ctx;
}

let seed = 204;
export function rnd() {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
}

const textureCache = new Map();
function surfaceTexture(kind) {
  if (textureCache.has(kind)) return textureCache.get(kind);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#e8e8e8';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 720; i++) {
    const x = (Math.sin(i * 127.1 + 31.7) * 43758.5453) % 1;
    const y = (Math.sin(i * 269.5 + 83.1) * 19642.349) % 1;
    const px = Math.abs(x) * 128, py = Math.abs(y) * 128;
    const shade = 175 + (i * 37 % 75);
    ctx.fillStyle = `rgba(${shade},${shade},${shade},0.24)`;
    if (kind === 'wood') {
      ctx.fillRect(0, py, 128, 0.5 + (i % 3) * 0.35);
      ctx.strokeStyle = 'rgba(80,80,80,0.1)';
      ctx.beginPath();
      ctx.ellipse(px, py, 3 + i % 12, 1 + i % 3, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (kind === 'metal') {
      ctx.fillRect(0, py, 128, 0.35);
    } else if (kind === 'terracotta') {
      ctx.beginPath();
      ctx.arc(px, py, 0.4 + i % 3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(px, py, 2 + i % 5, 1 + i % 3);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(kind === 'metal' ? 1 : 2, kind === 'wood' ? 3 : 2);
  texture.anisotropy = 4;
  textureCache.set(kind, texture);
  return texture;
}

const surfaceColors = new Map([
  [C.wood, 'wood'], [C.woodDark, 'wood'],
  [C.metal, 'metal'], [C.metalDark, 'metal'],
  [C.terracotta, 'terracotta'], [C.copper, 'metal'],
  [C.rock, 'stone'], [C.stucco, 'stone'], [C.sand, 'stone']
]);
const matCache = new Map();
export function material(color, extra = {}) {
  const key = (color.isColor ? color.getHexString() : color) + JSON.stringify(extra);
  if (!matCache.has(key)) {
    const surface = surfaceColors.get(color);
    const physical = 'clearcoat' in extra || 'transmission' in extra || 'thickness' in extra;
    const Material = physical ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
    matCache.set(key, new Material({
      color,
      roughness: surface === 'metal' ? 0.32 : 0.74,
      metalness: surface === 'metal' ? 0.58 : 0.03,
      ...(surface ? { map: surfaceTexture(surface) } : {}),
      ...extra
    }));
  }
  return matCache.get(key);
}

export function neon(color, dayIntensity = 0.6, nightIntensity = 1.65) {
  const m = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: dayIntensity,
    roughness: 0.3,
    metalness: 0.18
  });
  m.userData = { dayIntensity, nightIntensity };
  world.neonMats.push(m);
  return m;
}

export function glass(color = C.glass, opacity = 0.55) {
  return material(color, {
    roughness: 0.14, metalness: 0.12, transparent: true, opacity,
    transmission: 0.12, thickness: 0.08, clearcoat: 1, clearcoatRoughness: 0.12
  });
}

export function mesh(geo, color, parent, x = 0, y = 0, z = 0, extra = {}) {
  const m = new THREE.Mesh(geo, typeof color === 'string' ? material(color, extra) : color);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

const boxGeometries = new Map();
export function box(parent, x, y, z, w, h, d, color, extra = {}) {
  const key = `${w}:${h}:${d}`;
  if (!boxGeometries.has(key)) {
    const radius = Math.min(w, h, d) * 0.12;
    boxGeometries.set(key, new RoundedBoxGeometry(w, h, d, innerWidth <= 820 ? 1 : 2, radius));
  }
  return mesh(boxGeometries.get(key), color, parent, x, y, z, extra);
}

export function cyl(parent, x, y, z, rt, rb, h, color, segments = 24, extra = {}) {
  const detail = Math.max(segments, innerWidth <= 820 ? 12 : 24);
  return mesh(new THREE.CylinderGeometry(rt, rb, h, detail), color, parent, x, y, z, extra);
}

export function sphere(parent, x, y, z, r, color, sx = 1, sy = 1, sz = 1, extra = {}) {
  const m = mesh(new THREE.SphereGeometry(r, innerWidth <= 820 ? 14 : 20, innerWidth <= 820 ? 10 : 14), color, parent, x, y, z, extra);
  m.scale.set(sx, sy, sz);
  return m;
}

export function cone(parent, x, y, z, r, h, color, segments = 16, extra = {}) {
  return mesh(new THREE.ConeGeometry(r, h, Math.max(segments, innerWidth <= 820 ? 10 : 16)), color, parent, x, y, z, extra);
}

function pinBatch(parent, positions, r, h, color, extra = {}) {
  const pins = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(r, r, h, innerWidth <= 820 ? 8 : 12),
    material(color, extra),
    positions.length
  );
  const matrix = new THREE.Matrix4();
  positions.forEach(([x, y, z], i) => pins.setMatrixAt(i, matrix.makeTranslation(x, y, z)));
  pins.castShadow = pins.receiveShadow = true;
  pins.instanceMatrix.needsUpdate = true;
  parent.add(pins);
  return pins;
}

export function palm(g, x, z, s = 1, lean = -0.11) {
  const t = new THREE.Group();
  t.position.set(x, 0.24, z);
  t.scale.setScalar(s);
  t.rotation.y = rnd() * Math.PI * 2;
  g.add(t);
  const trunk = cyl(t, 0, 0.68, 0, 0.048, 0.1, 1.38, C.wood, 10);
  trunk.rotation.z = lean;
  for (let ring = 0; ring < 5; ring++) {
    const band = cyl(t, 0, 0.25 + ring * 0.22, 0, 0.09 - ring * 0.007, 0.092 - ring * 0.007, 0.018, C.woodDark, 10);
    band.rotation.z = lean;
  }
  const topX = -Math.sin(lean) * 0.65;
  sphere(t, topX, 1.38, 0, 0.14, '#2d8b46');
  // coconuts cluster
  for (let c = 0; c < 3; c++) {
    const ca = c * 2.1;
    sphere(t, topX + Math.cos(ca) * 0.08, 1.29, Math.sin(ca) * 0.08, 0.05, '#6b4528');
  }
  const fronds = 9;
  for (let j = 0; j < fronds; j++) {
    const a = j * Math.PI * 2 / fronds + rnd() * 0.08;
    const reach = 0.4 + rnd() * 0.07;
    const leaf = sphere(t, topX + Math.sin(a) * reach, 1.43 + rnd() * 0.07, Math.cos(a) * reach, 0.52, j % 2 ? '#1e7b3c' : '#3cb359', 0.23, 0.12, 0.96 + rnd() * 0.18);
    leaf.rotation.y = a;
    leaf.rotation.x = 0.24 + rnd() * 0.16;
    const rib = box(t, topX + Math.sin(a) * reach, 1.49, Math.cos(a) * reach, 0.018, 0.014, 0.82, C.grassWarm);
    rib.rotation.y = a;
  }
}

export function shrub(g, x, z, color = '#2f9b55', s = 0.25, blossom = null) {
  sphere(g, x, 0.34, z, s, color, 1.05, 0.72, 1);
  for (let i = 0; i < 3; i++) {
    const a = i * Math.PI * 2 / 3 + x;
    sphere(g, x + Math.cos(a) * s * 0.48, 0.33 + rnd() * 0.06, z + Math.sin(a) * s * 0.48, s * (0.58 + rnd() * 0.12), color, 1, 0.78, 1);
  }
  if (blossom) {
    for (let i = 0; i < 4; i++) {
      const a = i * 1.7 + x;
      sphere(g, x + Math.cos(a) * s * 0.65, 0.44, z + Math.sin(a) * s * 0.65, 0.04 + rnd() * 0.012, blossom);
    }
  }
}

export function rock(g, x, z, s = 0.14) {
  const tint = new THREE.Color(C.rock).offsetHSL(0, 0, (rnd() - 0.5) * 0.12);
  const m = mesh(new THREE.DodecahedronGeometry(s, 1), material(tint, { roughness: 0.92, map: surfaceTexture('stone') }), g, x, 0.11, z);
  m.scale.set(1.05 + rnd() * 0.3, 0.55 + rnd() * 0.2, 0.85 + rnd() * 0.2);
  m.rotation.set(rnd() * 0.18, rnd() * 3, rnd() * 0.12);
}

export function lamp(g, x, z, bulbColor = C.neonLime) {
  cyl(g, x, 0.26, z, 0.06, 0.075, 0.08, C.slate, 8);
  cyl(g, x, 0.58, z, 0.026, 0.032, 0.64, C.charcoal, 6);
  const bulb = mesh(new THREE.SphereGeometry(0.082, 10, 8), neon(bulbColor, 0.75, 1.8), g, x, 0.95, z);
  bulb.castShadow = false;
}

export function pcbPlate(g, r, { tech = true } = {}) {
  // Shallow turquoise shoal ring hugging the coast
  const shoalMat = new THREE.MeshStandardMaterial({
    color: C.shoal,
    roughness: 0.35,
    metalness: 0.05,
    transparent: true,
    opacity: 0.48
  });
  world.shoalMats.push(shoalMat);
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
    const outerPins = [], innerPins = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const rr = r * (0.42 + (i % 3) * 0.16);
      const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
      outerPins.push([x, 0.225, z]);
      innerPins.push([x, 0.238, z]);
    }
    pinBatch(g, outerPins, 0.075, 0.035, C.gold, { metalness: 0.55, roughness: 0.35 });
    pinBatch(g, innerPins, 0.032, 0.02, C.pcbDark);
    for (let i = 0; i < 10; i++) {
      const a = Math.floor(rnd() * 8) * (Math.PI / 4);
      const len = 0.55 + rnd() * 0.95;
      const dist = r * (0.3 + rnd() * 0.42);
      const tr = box(g, Math.cos(a) * dist, 0.215, Math.sin(a) * dist, 0.06, 0.022, len, C.goldLite, { metalness: 0.48, roughness: 0.35 });
      tr.rotation.y = a;
    }
  }
}

export function island(p, r, { tech = true, bulbColor = C.neonLime, foliage = 11 } = {}) {
  const g = new THREE.Group();
  g.position.set(p.x, 0, p.z);
  g.userData.place = p.id;
  world.scene.add(g);
  p.group = g;
  world.islandState.set(p.id, { group: g, baseY: 0, hopY: 0, hopVel: 0, hoverLift: 0 });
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

export function building(g, x, z, w, d, h, color = C.charcoal, roofColor = C.slate, { winA = C.neon, winB = C.neonPink, goldTrim = true, acUnit = false } = {}) {
  const id = g.userData.place;
  // Back & left structural walls (stay visible during cutaway)
  box(g, x, 0.26 + h / 2, z - d / 2, w, h, 0.09, color);
  box(g, x - w / 2, 0.26 + h / 2, z, 0.09, h, d, color);
  // Front & right cutaway walls
  const front = box(g, x, 0.26 + h / 2, z + d / 2, w, h, 0.09, color);
  const side = box(g, x + w / 2, 0.26 + h / 2, z, 0.09, h, d, color);
  world.cutaways.push({ mesh: front, id }, { mesh: side, id });
  // Foundation plinth & floor slab
  box(g, x, 0.24, z, w + 0.16, 0.1, d + 0.16, C.pcbDark);
  // Roof
  const roof = box(g, x, 0.3 + h, z, w + 0.14, 0.12, d + 0.14, roofColor);
  world.roofs.push({ mesh: roof, y: roof.position.y, id });
  if (goldTrim) {
    const trim = box(g, x, 0.37 + h, z, w + 0.2, 0.03, d + 0.2, C.gold, { metalness: 0.5, roughness: 0.35 });
    world.roofs.push({ mesh: trim, y: trim.position.y, id });
  }
  if (acUnit) {
    const ac = box(g, x - w * 0.22, 0.44 + h, z - d * 0.18, 0.22, 0.14, 0.2, C.metalDark);
    world.roofs.push({ mesh: ac, y: ac.position.y, id });
  }
  // Neon window bands
  const floors = Math.max(1, Math.floor(h / 0.44));
  for (let j = 0; j < floors; j++) {
    const wy = 0.52 + j * 0.44;
    world.cutaways.push({ mesh: box(g, x, wy, z + d / 2 + 0.04, w * 0.72, 0.11, 0.03, neon(winA, 0.55, 1.5)), id });
    world.cutaways.push({ mesh: box(g, x + w / 2 + 0.04, wy, z, 0.03, 0.11, d * 0.72, neon(j % 2 ? winB : winA, 0.55, 1.5)), id });
  }
  return roof;
}

export function sign(g, text, x, y, z, w, bg = '#101820', fg = '#f4f7fb', border = '#2ef0d888') {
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

export function screenTexture(lines, bg = '#081720', accent = '#2ef0d8') {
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

export function bigLabel(g, text, x, y, z, w = 2.2, color = '#f4f7fb', bg = '#0f1822') {
  // Bright white card with dark text so it reads like UI; 2x canvas keeps text sharp
  const c = document.createElement('canvas');
  c.width = 2048; c.height = 512;
  const ctx = c.getContext('2d');
  const draw = () => {
    ctx.clearRect(0, 0, 2048, 512);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.roundRect(8, 40, 2032, 432, 72); ctx.fill();
    ctx.strokeStyle = '#e0b12a';
    ctx.lineWidth = 20;
    ctx.stroke();
    ctx.fillStyle = '#10243a';
    ctx.font = '700 250px "DM Sans",Arial,sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = '#10243a'; ctx.lineWidth = 12; ctx.lineJoin = 'round'; ctx.letterSpacing = '18px';
    ctx.strokeText(text, 924, 266, 1600); // thicken: thin strokes vanish at map zoom
    ctx.fillText(text, 924, 266, 1600);
    // "+" badge marks this as the island's one clickable sign
    ctx.fillStyle = '#e0b12a';
    ctx.beginPath(); ctx.arc(1848, 256, 116, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(1788, 240, 120, 32); ctx.fillRect(1832, 196, 32, 120);
  };
  draw();
  const tx = new THREE.CanvasTexture(c);
  tx.colorSpace = THREE.SRGBColorSpace;
  tx.anisotropy = 8;
  document.fonts?.load('700 250px "DM Sans"').then(() => { draw(); tx.needsUpdate = true; }); // redraw once the web font is in
  w = 2.3; // same size on every island
  const depth = 0.18;
  const holder = new THREE.Group(); // app.js turns this to face the camera
  holder.position.set(x, y, z);
  g.add(holder);
  const body = box(holder, 0, 0, 0, w, w * 0.24, depth, C.metal, { metalness: 0.45, roughness: 0.38 });
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(w, w * 0.24),
    new THREE.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false, fog: false })
  );
  face.name = 'ui-sign';
  face.position.set(0, 0, depth / 2 + 0.012);
  holder.add(face);
  return body;
}

export function circuitBridge(a, b, idx) {
  const from = new THREE.Vector3(a.x, 0, a.z);
  const to = new THREE.Vector3(b.x, 0, b.z);
  const dir = new THREE.Vector3().subVectors(to, from).normalize();
  from.addScaledVector(dir, 2.08);
  to.addScaledVector(dir, -2.08);

  const g = new THREE.Group();
  world.scene.add(g);
  const len = from.distanceTo(to);
  const mid = from.clone().add(to).multiplyScalar(0.5);
  g.position.set(mid.x, 0.1, mid.z);
  g.rotation.y = Math.atan2(to.x - from.x, to.z - from.z);

  // Dark PCB walkway deck + side glowing rails
  box(g, 0, -0.04, 0, 0.78, 0.06, len, C.pcbDark);
  box(g, -0.37, 0.02, 0, 0.04, 0.04, len, neon(C.neon, 0.45, 1.4));
  box(g, 0.37, 0.02, 0, 0.04, 0.04, len, neon(C.neon, 0.45, 1.4));

  // Triple gold copper traces + solder vias
  const pins = [];
  for (const x of [-0.22, 0, 0.22]) {
    box(g, x, 0.01, 0, 0.095, 0.045, len, C.gold, { metalness: 0.55, roughness: 0.32 });
    for (let z = -len / 2 + 0.2; z <= len / 2 - 0.2; z += 0.52) pins.push([x, 0.045, z]);
  }
  pinBatch(g, pins, 0.075, 0.04, C.goldLite, { metalness: 0.55, roughness: 0.3 });

  // Animated glowing data pulse orb traveling along the bridge
  const orb = mesh(new THREE.SphereGeometry(0.085, 10, 8), neon(idx % 2 ? C.neon : C.goldLite, 0.9, 2.0), g, 0, 0.1, 0);
  orb.castShadow = false;
  world.pulses.push({ orb, len: len - 0.25, phase: idx * 1.35, speed: 0.52 + (idx % 3) * 0.1 });
}

export function boat(x, z, scale = 1, hullColor = C.white, stripe = C.accent || '#d96b43') {
  const g = new THREE.Group();
  g.position.set(x, -0.02, z);
  g.scale.setScalar(scale);
  world.scene.add(g);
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
  world.boats.push({ g, x, z, phase: rnd() * 6 });
  return g;
}

export function buoy(x, z) {
  const g = new THREE.Group();
  g.position.set(x, -0.04, z);
  world.scene.add(g);
  cyl(g, 0, 0.08, 0, 0.14, 0.18, 0.18, '#d96b43', 10);
  cyl(g, 0, 0.22, 0, 0.09, 0.11, 0.12, C.white, 10);
  const top = mesh(new THREE.SphereGeometry(0.055, 8, 6), neon(C.neonLime, 0.85, 2.0), g, 0, 0.34, 0);
  top.castShadow = false;
  world.twinkling.push({ mat: top.material, phase: rnd() * 6 });
}
// Custom GLSL Liquid Ocean Shader (poster-banded tropical currents + island foam rings + interactive ripples)
export function createOceanMaterial(places) {
  const islandVecs = [
    ...places.map((p) => new THREE.Vector3(p.x, p.z, islandRadii[p.id] * 1.12)),
    ...outerIslets.map(([x, z, r]) => new THREE.Vector3(x, z, r * 1.05)),
  ];

  const waterUniforms = {
    uTime: { value: 0 },
    uNight: { value: 0 },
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

        vec3 col = mix(colDay, colNight, uNight);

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
          col = mix(col, shallowCol, shoreGlow * 0.45);

          float ringWave = sin(minDist * 5.2 - t * 2.2 + f * 1.4);
          float foam = smoothstep(0.72, 0.92, ringWave) * smoothstep(1.55, 0.05, minDist);
          float innerFoam = smoothstep(0.28, 0.02, minDist);
          vec3 foamCol = mix(vec3(0.94, 0.99, 0.98), vec3(0.32, 0.92, 0.86), uNight * 0.7);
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
export function createCrtTexture() {
  crtCanvas = document.createElement('canvas');
  crtCanvas.width = 512;
  crtCanvas.height = 256;
  crtCtx = crtCanvas.getContext('2d');
  crtTex = new THREE.CanvasTexture(crtCanvas);
  crtTex.colorSpace = THREE.SRGBColorSpace;
  drawCrtFrame(true);
  return crtTex;
}

export function updateCrtScreen(line) {
  crtStatusLine = line;
  drawCrtFrame(true);
}

export function drawCrtFrame(cursorOn) {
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
