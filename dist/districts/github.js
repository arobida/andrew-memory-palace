import * as THREE from '../assets/three.module.js';
import { C, island, building, sign, bigLabel, box, neon, sphere, mesh, cyl, screenTexture, material, glass } from '../world/builders.js';

function boxBatch(parent, parts, color, extra = {}) {
  const batch = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    typeof color === 'string' ? material(color, extra) : color,
    parts.length
  );
  const matrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion();
  const position = new THREE.Vector3();
  const scale = new THREE.Vector3();
  parts.forEach(([x, y, z, w, h, d, ry = 0], i) => {
    quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry);
    matrix.compose(position.set(x, y, z), quaternion, scale.set(w, h, d));
    batch.setMatrixAt(i, matrix);
  });
  batch.castShadow = batch.receiveShadow = true;
  parent.add(batch);
  return batch;
}

function beam(parent, from, to, radius, color, segments = 12) {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const direction = b.clone().sub(a);
  const part = cyl(parent, 0, 0, 0, radius, radius, direction.length(), color, segments);
  part.position.copy(a.add(b).multiplyScalar(0.5));
  part.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  return part;
}

function pipe(parent, points, radius, color) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  return mesh(new THREE.TubeGeometry(curve, 32, radius, 8, false), color, parent);
}

function horizontalRing(parent, x, y, z, radius, tube, color) {
  const ring = mesh(new THREE.TorusGeometry(radius, tube, 8, 32), color, parent, x, y, z);
  ring.rotation.x = Math.PI / 2;
  return ring;
}

export function buildGithub(ctx) {
  const { places, roofs, cutaways, spinners } = ctx;
  // 2. GitHub — OPEN-SOURCE FORGE & CONTRIBUTION PLAZA
  // =========================================================================
  const gh = island(places[1], 2.58, { bulbColor: C.neonLime });
  const steel = material(C.metalDark, { metalness: 0.78, roughness: 0.28 });
  const darkSteel = material(C.charcoal, { metalness: 0.68, roughness: 0.32 });
  const cutaway = m => { cutaways.push({ mesh: m, id: 'projects' }); return m; };
  const rooftop = m => { roofs.push({ mesh: m, y: m.position.y, id: 'projects' }); return m; };

  // Main GitHub Forge HQ
  building(gh, 0, -0.22, 2.15, 1.48, 1.72, C.charcoal, C.glass, { winA: C.neonLime, winB: C.neon, acUnit: true });
  sign(gh, 'GITHUB', 0, 1.82, 0.58, 1.78, '#0c1622', C.neonLime, '#b9ff4a88');
  bigLabel(gh, 'GITHUB', 0, 2.6, 0.15, 2.3, C.white, '#0c1420');

  const hqCorners = [];
  for (const x of [-1.09, 1.09]) {
    for (const z of [-0.98, 0.54]) hqCorners.push([x, 1.12, z, 0.065, 1.68, 0.065]);
  }
  boxBatch(gh, hqCorners, C.metalDark, { metalness: 0.72, roughness: 0.3 });
  for (const y of [0.42, 1.12, 1.82]) {
    box(gh, -1.105, y, -0.22, 0.035, 0.035, 1.48, C.copper, { metalness: 0.7, roughness: 0.3 });
    cutaway(box(gh, 0, y, 0.555, 2.15, 0.035, 0.035, C.copper, { metalness: 0.7, roughness: 0.3 }));
  }
  const mullions = [];
  for (const y of [0.52, 0.96, 1.4]) {
    for (const x of [-0.39, 0, 0.39]) mullions.push([x, y, 0.585, 0.025, 0.14, 0.035]);
    for (const z of [-0.49, -0.1, 0.29]) mullions.push([1.105, y, z, 0.035, 0.14, 0.025]);
  }
  cutaway(boxBatch(gh, mullions, C.metal, { metalness: 0.8, roughness: 0.25 }));
  cutaway(box(gh, 0, 0.53, 0.61, 0.42, 0.49, 0.055, darkSteel));
  cutaway(box(gh, 0, 0.55, 0.645, 0.32, 0.35, 0.025, glass(C.neon, 0.38)));
  cutaway(box(gh, 0.12, 0.49, 0.67, 0.025, 0.09, 0.025, C.goldLite));
  cutaway(box(gh, 0, 0.81, 0.68, 0.58, 0.055, 0.28, C.slateLite));
  box(gh, 0, 0.27, 0.85, 0.68, 0.055, 0.48, C.slateLite);
  box(gh, 0, 0.3, 0.91, 0.54, 0.018, 0.32, C.metalDark);

  rooftop(box(gh, 0, 2.08, -0.22, 2.18, 0.055, 1.5, C.slateLite));
  rooftop(box(gh, 0, 2.17, -0.94, 2.16, 0.16, 0.055, darkSteel));
  rooftop(box(gh, -1.05, 2.17, -0.22, 0.055, 0.16, 1.44, darkSteel));
  rooftop(box(gh, 1.05, 2.17, -0.22, 0.055, 0.16, 1.44, darkSteel));
  const ventFins = [];
  for (let i = 0; i < 8; i++) ventFins.push([-0.54 + i * 0.035, 2.27, -0.49, 0.018, 0.08, 0.16]);
  rooftop(boxBatch(gh, ventFins, C.charcoal));
  pipe(gh, [[-0.47, 2.21, -0.48], [-0.72, 2.21, -0.48], [-0.76, 2.21, -0.72]], 0.025, C.copper);

  // Sculptural Rooftop Git Branch Monument (main rail + diverging feature branch + glowing commit nodes)
  const branchGroup = new THREE.Group();
  branchGroup.position.set(0, 2.15, -0.38);
  gh.add(branchGroup);
  box(branchGroup, 0, 0.015, 0.06, 1.6, 0.06, 0.58, C.charcoal, { metalness: 0.65, roughness: 0.28 });
  box(branchGroup, 0, 0.052, 0.06, 1.48, 0.018, 0.46, C.metalDark, { metalness: 0.8, roughness: 0.24 });
  pipe(branchGroup, [[-0.7, 0.16, 0], [0, 0.16, 0], [0.7, 0.16, 0]], 0.032, neon(C.neon, 0.75, 1.7));
  pipe(branchGroup, [[-0.42, 0.16, 0], [-0.22, 0.3, 0.15], [0.12, 0.35, 0.22], [0.58, 0.35, 0.16]], 0.026, neon(C.neonPink, 0.75, 1.7));
  for (const [cx, cy, cz, col] of [
    [-0.58, 0.16, 0, C.neonLime], [0, 0.16, 0, C.neon], [0.58, 0.16, 0, C.neonLime],
    [-0.18, 0.31, 0.17, C.neonPink], [0.32, 0.35, 0.2, C.neonPink]
  ]) {
    cyl(branchGroup, cx, 0.09, cz, 0.055, 0.07, 0.1, C.metalDark, 16);
    sphere(branchGroup, cx, cy, cz, 0.085, neon(col, 0.85, 1.9));
    horizontalRing(branchGroup, cx, cy, cz, 0.102, 0.012, C.metal);
  }
  const monumentBolts = [];
  for (const x of [-0.69, -0.35, 0.35, 0.69]) for (const z of [-0.13, 0.25]) monumentBolts.push([x, 0.073, z, 0.025, 0.018, 0.025]);
  boxBatch(branchGroup, monumentBolts, C.goldLite, { metalness: 0.8, roughness: 0.22 });
  roofs.push({ mesh: branchGroup, y: branchGroup.position.y, id: 'projects' });

  // 3D Isometric GitHub Contribution Matrix Courtyard (front plaza!)
  const contribPalette = ['#0f4d3b', '#177a58', '#22b377', '#5bf69e', '#b9ff4a'];
  box(gh, 0, 0.225, 1.24, 2.02, 0.06, 1.08, C.charcoal, { metalness: 0.45, roughness: 0.42 });
  box(gh, 0, 0.26, 1.24, 1.92, 0.018, 0.98, C.pcbDark);
  const tileLevels = contribPalette.map(() => []);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 7; col++) {
      const lvl = (row * 3 + col * 5 + (row === col ? 2 : 0)) % 5;
      const h = 0.06 + lvl * 0.045;
      tileLevels[lvl].push([-0.78 + col * 0.26, 0.28 + h / 2, 0.88 + row * 0.24, 0.2, h, 0.18]);
    }
  }
  tileLevels.forEach((parts, lvl) => boxBatch(gh, parts, lvl >= 3 ? neon(contribPalette[lvl], 0.55, 1.45) : contribPalette[lvl]));
  const courtRails = [
    [-0.99, 0.36, 1.24, 0.035, 0.22, 1.12], [0.99, 0.36, 1.24, 0.035, 0.22, 1.12],
    [0, 0.46, 1.78, 2.02, 0.035, 0.035]
  ];
  boxBatch(gh, courtRails, C.metalDark, { metalness: 0.7, roughness: 0.28 });
  const courtPosts = [];
  for (let i = 0; i < 8; i++) courtPosts.push([-0.98 + i * 0.28, 0.36, 1.78, 0.025, 0.22, 0.025]);
  boxBatch(gh, courtPosts, C.metalDark, { metalness: 0.7, roughness: 0.28 });

  // Distinct Mini-Project Landmarks (4 real repos + NOMAD shipping workshop)
  // smcli — terminal vault + stacked SQLite rings + glowing semantic search crystal
  building(gh, -1.55, 0.72, 0.72, 0.7, 1.0, C.slate, C.charcoal, { winA: C.neon, winB: C.neonLime, goldTrim: false });
  cutaway(box(gh, -1.55, 0.61, 1.095, 0.48, 0.52, 0.045, darkSteel));
  cutaway(box(gh, -1.55, 0.61, 1.124, 0.38, 0.4, 0.02, C.slateLite));
  const vaultWheel = mesh(new THREE.TorusGeometry(0.09, 0.018, 8, 24), C.metal, gh, -1.55, 0.62, 1.15);
  cutaway(vaultWheel);
  for (let i = 0; i < 3; i++) {
    const a = i * Math.PI * 2 / 3;
    cutaway(beam(gh, [-1.55, 0.62, 1.15], [-1.55 + Math.cos(a) * 0.08, 0.62 + Math.sin(a) * 0.08, 1.15], 0.009, C.metal, 8));
  }
  for (const y of [1.43, 1.55, 1.67]) {
    cyl(gh, -1.55, y, 0.72, 0.25, 0.25, 0.075, C.metal, 32);
    horizontalRing(gh, -1.55, y + 0.035, 0.72, 0.225, 0.014, C.neon);
    cyl(gh, -1.55, y + 0.043, 0.72, 0.14, 0.14, 0.012, C.charcoal, 24);
  }
  const smCrystal = mesh(new THREE.OctahedronGeometry(0.16, 1), neon(C.neon, 0.85, 1.9), gh, -1.55, 1.91, 0.72);
  spinners.push({ obj: smCrystal, axis: 'y', speed: 1.2 });
  for (const x of [-1.76, -1.34]) for (const z of [0.51, 0.93]) beam(gh, [x, 1.69, z], [-1.55 + (x + 1.55) * 0.65, 2.08, 0.72 + (z - 0.72) * 0.65], 0.012, C.gold, 8);
  horizontalRing(gh, -1.55, 2.08, 0.72, 0.14, 0.014, C.goldLite);
  sign(gh, 'smcli', -1.55, 0.96, 1.11, 0.72, '#0d1822', C.neon);

  // swift-pass — brushed aluminum Apple-style vault crowned with golden Keychain padlock
  building(gh, 1.45, -1.08, 0.76, 0.72, 1.08, '#cfd6e2', '#9aa6b8', { winA: C.neonOrange, winB: C.goldLite, goldTrim: false });
  cutaway(box(gh, 1.45, 0.66, -0.695, 0.57, 0.67, 0.04, C.metal, { metalness: 0.85, roughness: 0.22 }));
  cutaway(box(gh, 1.45, 0.66, -0.667, 0.47, 0.57, 0.018, C.metalDark, { metalness: 0.8, roughness: 0.3 }));
  for (const y of [0.47, 0.82]) cutaway(box(gh, 1.19, y, -0.64, 0.055, 0.12, 0.055, C.gold, { metalness: 0.72, roughness: 0.25 }));
  const dial = cyl(gh, 1.45, 0.69, -0.635, 0.085, 0.085, 0.035, C.metal, 24);
  dial.rotation.x = Math.PI / 2;
  cutaway(dial);
  cutaway(box(gh, 1.45, 0.69, -0.61, 0.015, 0.12, 0.018, C.goldLite));
  box(gh, 1.45, 1.62, -1.08, 0.36, 0.27, 0.22, C.gold, { metalness: 0.72, roughness: 0.22 });
  box(gh, 1.45, 1.63, -0.962, 0.28, 0.17, 0.018, C.goldLite, { metalness: 0.76, roughness: 0.2 });
  const shackle = mesh(new THREE.TorusGeometry(0.11, 0.032, 12, 32, Math.PI), C.metal, gh, 1.45, 1.75, -1.08);
  shackle.castShadow = true;
  sphere(gh, 1.45, 1.64, -0.945, 0.025, C.charcoal, 0.75, 1, 0.3);
  box(gh, 1.45, 1.6, -0.94, 0.018, 0.065, 0.015, C.charcoal);
  sign(gh, 'swift-pass', 1.45, 1.05, -0.68, 0.82, '#1c2432', C.goldLite, '#f0d06088');

  // dibs — twin coordinated agent relay towers linked by glowing skybridge
  building(gh, 1.54, 0.72, 0.42, 0.56, 1.14, C.slate, C.charcoal, { winA: C.neon, winB: C.neon, goldTrim: false });
  building(gh, 1.12, 0.72, 0.28, 0.42, 0.82, '#1c2a3e', C.charcoal, { winA: C.neonPink, winB: C.neon, goldTrim: false });
  box(gh, 1.33, 1.02, 0.72, 0.38, 0.075, 0.2, C.metalDark, { metalness: 0.72, roughness: 0.25 });
  box(gh, 1.33, 1.09, 0.72, 0.34, 0.09, 0.15, glass(C.neon, 0.4));
  box(gh, 1.33, 1.15, 0.72, 0.4, 0.035, 0.2, C.slateLite);
  box(gh, 1.33, 1.075, 0.83, 0.4, 0.025, 0.025, neon(C.neon, 0.75, 1.7));
  for (const [x, y] of [[1.54, 1.65], [1.12, 1.32]]) {
    cyl(gh, x, y, 0.72, 0.018, 0.026, 0.34, C.metal, 12);
    horizontalRing(gh, x, y + 0.1, 0.72, 0.09, 0.012, C.neon);
    sphere(gh, x, y + 0.19, 0.72, 0.035, neon(C.neonPink, 0.85, 1.8));
  }
  const relayFins = [];
  for (const x of [1.12, 1.54]) for (let i = 0; i < 5; i++) relayFins.push([x - 0.12 + i * 0.06, x > 1.3 ? 1.48 : 1.14, 0.72, 0.018, 0.1, 0.32]);
  boxBatch(gh, relayFins, C.metal, { metalness: 0.76, roughness: 0.3 });
  pipe(gh, [[1.12, 1.28, 0.72], [1.25, 1.32, 0.66], [1.42, 1.48, 0.66], [1.54, 1.56, 0.72]], 0.012, C.neonPink);
  sign(gh, 'dibs', 1.42, 0.96, 1.06, 0.72, '#0e1928', C.neon);

  // llmate — token-pipeline pavilion with glowing lime crystal core
  building(gh, -1.38, -1.12, 0.74, 0.72, 1.02, '#192a38', C.charcoal, { winA: C.neonLime, winB: C.neon, goldTrim: false });
  for (const x of [-1.69, -1.07]) for (const z of [-1.41, -0.83]) {
    cyl(gh, x, 1.43, z, 0.025, 0.035, 0.34, C.copper, 12);
    sphere(gh, x, 1.61, z, 0.035, C.goldLite);
  }
  box(gh, -1.38, 1.61, -1.12, 0.76, 0.045, 0.74, C.metalDark, { metalness: 0.72, roughness: 0.28 });
  const llCrystal = mesh(new THREE.OctahedronGeometry(0.22, 1), neon(C.neonLime, 0.75, 1.8), gh, -1.38, 1.88, -1.12);
  llCrystal.scale.y = 1.35;
  spinners.push({ obj: llCrystal, axis: 'y', speed: -0.65 });
  horizontalRing(gh, -1.38, 1.69, -1.12, 0.28, 0.025, C.gold);
  horizontalRing(gh, -1.38, 1.88, -1.12, 0.24, 0.014, C.neonLime);
  for (const x of [-1.58, -1.18]) pipe(gh, [[x, 1.62, -1.12], [x, 1.78, -1.12], [-1.38, 2.12, -1.12]], 0.016, C.copper);
  pipe(gh, [[-1.72, 0.46, -1.24], [-1.86, 0.46, -1.24], [-1.86, 0.46, -0.92], [-1.7, 0.46, -0.92]], 0.035, C.neon);
  const tokenChips = [];
  for (let i = 0; i < 9; i++) tokenChips.push([-1.68 + (i % 3) * 0.3, 0.42 + Math.floor(i / 3) * 0.21, -0.735, 0.18, 0.075, 0.025]);
  cutaway(boxBatch(gh, tokenChips, C.goldLite, { metalness: 0.6, roughness: 0.3 }));
  sign(gh, 'llmate', -1.38, 0.98, -0.72, 0.74, '#0c1c18', C.neonLime);

  // NOMAD shipping-crate outpost with mini yellow crane boom
  box(gh, 1.92, 0.6, -0.18, 0.52, 0.72, 0.62, C.neonOrange);
  const crateRibs = [];
  for (let rib = -2; rib <= 2; rib++) {
    crateRibs.push([1.92 + rib * 0.1, 0.6, 0.14, 0.028, 0.66, 0.035]);
    crateRibs.push([1.92 + rib * 0.1, 0.97, -0.18, 0.028, 0.025, 0.62]);
  }
  boxBatch(gh, crateRibs, '#c85020', { metalness: 0.48, roughness: 0.42 });
  const crateCorners = [];
  for (const x of [1.67, 2.17]) for (const z of [-0.48, 0.12]) for (const y of [0.28, 0.92]) crateCorners.push([x, y, z, 0.075, 0.075, 0.075]);
  boxBatch(gh, crateCorners, C.metalDark, { metalness: 0.72, roughness: 0.32 });
  for (const x of [1.79, 2.05]) {
    box(gh, x, 0.58, 0.165, 0.025, 0.58, 0.035, C.metal, { metalness: 0.8, roughness: 0.25 });
    box(gh, x + 0.035, 0.57, 0.19, 0.09, 0.025, 0.035, C.goldLite);
  }
  box(gh, 1.92, 0.24, -0.18, 0.7, 0.08, 0.78, C.woodDark);
  cyl(gh, 2.08, 1.24, -0.35, 0.035, 0.055, 0.65, C.gold, 16);
  const boom = box(gh, 1.88, 1.54, -0.25, 0.62, 0.065, 0.08, C.gold);
  boom.rotation.z = 0.22;
  beam(gh, [2.08, 1.05, -0.35], [1.65, 1.51, -0.25], 0.022, C.goldLite, 10);
  beam(gh, [2.08, 1.47, -0.35], [1.63, 1.58, -0.25], 0.012, C.charcoal, 8);
  beam(gh, [1.59, 1.58, -0.25], [1.59, 1.17, -0.25], 0.009, C.charcoal, 8);
  const hook = mesh(new THREE.TorusGeometry(0.045, 0.012, 8, 20, Math.PI * 1.5), C.metalDark, gh, 1.59, 1.14, -0.25);
  hook.rotation.z = -0.4;
  cyl(gh, 2.08, 1.4, -0.35, 0.07, 0.07, 0.09, C.metalDark, 20).rotation.z = Math.PI / 2;
  sign(gh, 'NOMAD', 1.92, 1.02, 0.15, 0.62, '#3a1808', '#ffe7c8', '#ff9f6088');

  // Cutaway interior inside GitHub HQ
  const prBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(1.45, 0.85),
    screenTexture(['PR #42 MERGED', 'smcli  v1.4 OK', 'dibs   MCP  OK', 'llmate JSR  OK'], '#0a1924', '#b9ff4a')
  );
  prBoard.position.set(0, 1.05, -0.88);
  gh.add(prBoard);
  box(gh, 0, 1.05, -0.915, 1.56, 0.96, 0.045, C.metalDark, { metalness: 0.65, roughness: 0.3 });
  for (const x of [-0.5, 0.45]) {
    box(gh, x, 0.52, -0.2, 0.68, 0.06, 0.34, C.slateLite);
    boxBatch(gh, [[x - 0.27, 0.39, -0.31, 0.035, 0.26, 0.035], [x + 0.27, 0.39, -0.31, 0.035, 0.26, 0.035], [x - 0.27, 0.39, -0.09, 0.035, 0.26, 0.035], [x + 0.27, 0.39, -0.09, 0.035, 0.26, 0.035]], C.metalDark);
    box(gh, x, 0.68, -0.28, 0.34, 0.22, 0.03, neon(x < 0 ? C.neon : C.neonLime, 0.65, 1.6));
    box(gh, x, 0.555, -0.09, 0.29, 0.018, 0.1, C.charcoal);
    box(gh, x, 0.43, 0.16, 0.28, 0.055, 0.26, C.slate);
    box(gh, x, 0.58, 0.27, 0.28, 0.3, 0.045, C.slate);
    cyl(gh, x, 0.34, 0.16, 0.025, 0.025, 0.16, C.metalDark, 12);
  }
  box(gh, 0.82, 0.69, -0.66, 0.25, 0.8, 0.28, C.charcoal);
  const serverLights = [];
  for (let i = 0; i < 8; i++) serverLights.push([0.82, 0.39 + i * 0.085, -0.51, 0.17, 0.018, 0.018]);
  boxBatch(gh, serverLights, neon(C.neonLime, 0.55, 1.5));
  pipe(gh, [[-0.98, 0.35, -0.82], [-0.98, 1.55, -0.82], [0.92, 1.55, -0.82], [0.92, 1.12, -0.66]], 0.022, C.copper);

  // =========================================================================
}
