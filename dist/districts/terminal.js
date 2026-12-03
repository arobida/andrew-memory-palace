import * as THREE from '../assets/three.module.js';
import { C, island, building, createCrtTexture, cyl, neon, sphere, bigLabel, cone, sign, box, screenTexture, glass, material } from '../world/builders.js';

function instanceBoxes(parent, parts, color) {
  const batch = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), typeof color === 'string' ? material(color) : color, parts.length);
  const dummy = new THREE.Object3D();
  parts.forEach(([x, y, z, w, h, d, ry = 0], i) => {
    dummy.position.set(x, y, z);
    dummy.scale.set(w, h, d);
    dummy.rotation.set(0, ry, 0);
    dummy.updateMatrix();
    batch.setMatrixAt(i, dummy.matrix);
  });
  batch.castShadow = batch.receiveShadow = true;
  batch.instanceMatrix.needsUpdate = true;
  parent.add(batch);
  return batch;
}

function cable(parent, points, color = C.charcoal, radius = 0.018) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 20, radius, 6, false), material(color, { roughness: 0.65 }));
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

function boltBatch(parent, positions) {
  const bolts = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.018, 0.018, 0.014, 8), material(C.metal, { metalness: 0.8, roughness: 0.25 }), positions.length);
  const dummy = new THREE.Object3D();
  positions.forEach((p, i) => {
    dummy.position.set(...p);
    dummy.rotation.x = Math.PI / 2;
    dummy.updateMatrix();
    bolts.setMatrixAt(i, dummy.matrix);
  });
  bolts.instanceMatrix.needsUpdate = true;
  parent.add(bolts);
  return bolts;
}

function keycap(parent, x, z) {
  const shape = new THREE.Shape();
  const w = 0.155, d = 0.155, r = 0.045;
  shape.moveTo(-w + r, -d);
  shape.lineTo(w - r, -d);
  shape.quadraticCurveTo(w, -d, w, -d + r);
  shape.lineTo(w, d - r);
  shape.quadraticCurveTo(w, d, w - r, d);
  shape.lineTo(-w + r, d);
  shape.quadraticCurveTo(-w, d, -w, d - r);
  shape.lineTo(-w, -d + r);
  shape.quadraticCurveTo(-w, -d, -w + r, -d);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.12, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.025, bevelThickness: 0.025, curveSegments: 3 });
  geo.rotateX(-Math.PI / 2);
  const cap = new THREE.Mesh(geo, material('#263449', { roughness: 0.4, metalness: 0.12, clearcoat: 0.35 }));
  cap.position.set(x, 0.35, z);
  cap.castShadow = cap.receiveShadow = true;
  parent.add(cap);
  return cap;
}

export function buildTerminal(ctx) {
  const { places, cutaways, twinkling, roofs } = ctx;
  // 4. Terminal — MAINFRAME COMMAND MONOLITH & MECHANICAL KEYCAP PLAZA
  // =========================================================================
  const term = island(places[3], 2.52, { tech: true, bulbColor: C.neonLime });

  // Towering Terminal Mainframe Monolith
  building(term, 0, -0.24, 1.56, 1.46, 2.86, '#121a26', '#0c141d', { winA: C.neonLime, winB: C.neon });
  const monolithFace = new THREE.Group();
  term.add(monolithFace);
  cutaways.push({ mesh: monolithFace, id: 'tools' });
  instanceBoxes(monolithFace, [
    [-0.71, 1.75, 0.515, 0.055, 2.58, 0.055], [0.71, 1.75, 0.515, 0.055, 2.58, 0.055],
    [0, 3.01, 0.515, 1.47, 0.055, 0.055], [0, 0.5, 0.515, 1.47, 0.055, 0.055]
  ], C.metalDark);
  instanceBoxes(monolithFace, Array.from({ length: 7 }, (_, i) => [0, 0.65 + i * 0.105, 0.536, 0.94, 0.025, 0.025]), C.slateLite);
  boltBatch(monolithFace, [[-0.71, 0.53, 0.55], [0.71, 0.53, 0.55], [-0.71, 2.98, 0.55], [0.71, 2.98, 0.55]]);

  // Large procedural live-styled Terminal Screen Facade on the monolith
  const crt = new THREE.Group();
  term.add(crt);
  cutaways.push({ mesh: crt, id: 'tools' });
  box(crt, 0, 2.1, 0.545, 1.43, 1.12, 0.12, C.metalDark, { metalness: 0.72, roughness: 0.28 });
  box(crt, 0, 2.1, 0.615, 1.34, 1.035, 0.045, '#050b10', { roughness: 0.2 });
  const termScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.26, 0.96),
    new THREE.MeshBasicMaterial({ map: createCrtTexture(), toneMapped: false })
  );
  termScreen.position.set(0, 2.1, 0.642);
  crt.add(termScreen);
  const crtGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 0.96), glass('#8bd6ce', 0.1));
  crtGlass.position.set(0, 2.1, 0.647);
  crt.add(crtGlass);
  boltBatch(crt, [[-0.675, 1.59, 0.635], [0.675, 1.59, 0.635], [-0.675, 2.61, 0.635], [0.675, 2.61, 0.635]]);
  instanceBoxes(crt, Array.from({ length: 8 }, (_, i) => [0.53 + i * 0.018, 1.56, 0.613, 0.008, 0.07, 0.02]), C.charcoal);
  sphere(crt, -0.58, 1.56, 0.625, 0.025, neon(C.neonLime, 0.8, 1.8));

  // Rooftop Telemetry Antenna Array + pulsing lime beacon
  const antGroup = new THREE.Group();
  antGroup.position.set(0, 3.24, -0.24);
  term.add(antGroup);
  box(antGroup, 0, 0.02, 0, 1.42, 0.08, 1.22, C.slate, { metalness: 0.45 });
  instanceBoxes(antGroup, [
    [-0.66, 0.14, -0.52, 0.035, 0.25, 0.035], [0.66, 0.14, -0.52, 0.035, 0.25, 0.035],
    [-0.66, 0.14, 0.52, 0.035, 0.25, 0.035], [0.66, 0.14, 0.52, 0.035, 0.25, 0.035],
    [0, 0.25, -0.52, 1.34, 0.025, 0.025], [0, 0.25, 0.52, 1.34, 0.025, 0.025],
    [-0.66, 0.25, 0, 0.025, 0.025, 1.06], [0.66, 0.25, 0, 0.025, 0.025, 1.06]
  ], C.metal);
  cyl(antGroup, -0.42, 0.43, -0.25, 0.022, 0.04, 0.84, C.metal, 12);
  cyl(antGroup, 0.42, 0.35, -0.25, 0.022, 0.035, 0.64, C.metal, 12);
  for (let i = 0; i < 3; i++) {
    box(antGroup, -0.42, 0.56 + i * 0.1, -0.25, 0.46 - i * 0.08, 0.018, 0.018, C.metal);
    box(antGroup, 0.42, 0.43 + i * 0.08, -0.25, 0.3 - i * 0.05, 0.016, 0.016, C.metal);
  }
  const dish = new THREE.Mesh(new THREE.SphereGeometry(0.19, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.32), material(C.metal, { side: THREE.DoubleSide, metalness: 0.65 }));
  dish.position.set(0.12, 0.38, 0.12);
  dish.rotation.x = -0.8;
  antGroup.add(dish);
  cyl(antGroup, 0.12, 0.22, 0.12, 0.025, 0.035, 0.35, C.metalDark, 10);
  cable(antGroup, [[-0.42, 0.18, -0.25], [-0.35, 0.1, -0.1], [0.05, 0.09, 0.15], [0.4, 0.09, 0.28]], C.charcoal, 0.012);
  const topBeacon = sphere(antGroup, -0.42, 0.88, -0.25, 0.075, neon(C.neonLime, 0.95, 2.2));
  cyl(antGroup, -0.42, 0.8, -0.25, 0.085, 0.085, 0.035, C.metalDark, 12);
  twinkling.push({ mat: topBeacon.material, phase: 1.2 });
  roofs.push({ mesh: antGroup, y: antGroup.position.y, id: 'tools' });

  bigLabel(term, 'TERMINAL', 0, 3.72, 0.14, 2.35, C.neonLime, '#071612');

  // Distinct Stack Pavilions
  // Apple / SwiftUI pavilion — sleek silver cube with glowing coral Swift crystal wing
  building(term, 1.32, 0.56, 0.66, 0.62, 1.0, '#dce4ee', '#adb9c9', { winA: C.neonOrange, winB: C.neon, goldTrim: false, acUnit: true });
  const swiftDetails = new THREE.Group();
  term.add(swiftDetails);
  cutaways.push({ mesh: swiftDetails, id: 'tools' });
  box(swiftDetails, 1.32, 0.79, 0.92, 0.52, 0.76, 0.025, glass('#b8dcdf', 0.32));
  instanceBoxes(swiftDetails, [
    [1.08, 0.79, 0.94, 0.025, 0.8, 0.025], [1.56, 0.79, 0.94, 0.025, 0.8, 0.025],
    [1.32, 0.4, 0.94, 0.5, 0.025, 0.025], [1.32, 1.18, 0.94, 0.5, 0.025, 0.025],
    [1.32, 0.79, 0.94, 0.018, 0.76, 0.025]
  ], C.metal);
  const swiftWing = cone(term, 1.32, 1.62, 0.56, 0.26, 0.38, neon(C.neonOrange, 0.7, 1.65), 4);
  swiftWing.rotation.z = -0.35;
  sign(term, 'swift', 1.32, 0.9, 0.958, 0.5, '#1b1d26', C.neonOrange, '#ff7a3c88');
  cyl(term, 1.32, 1.36, 0.56, 0.23, 0.23, 0.035, C.metal, 20);

  // Edge / Cloudflare & mise pod
  building(term, -1.28, 0.56, 0.62, 0.62, 1.02, C.slate, C.charcoal, { winA: C.neon, winB: C.neonOrange, goldTrim: false, acUnit: true });
  const edgeDetails = new THREE.Group();
  term.add(edgeDetails);
  cutaways.push({ mesh: edgeDetails, id: 'tools' });
  const edgeSlot = (i) => [-1.52 + i * 0.095, 0.54, 0.925, 0.055, 0.22, 0.025];
  instanceBoxes(edgeDetails, [0, 1, 2].map(edgeSlot), C.neonOrange);
  instanceBoxes(edgeDetails, [3, 4, 5].map(edgeSlot), C.metalDark);
  box(edgeDetails, -1.28, 0.41, 0.94, 0.48, 0.035, 0.03, C.metalDark);
  sign(term, 'zsh', -1.28, 0.9, 0.958, 0.5, '#0b1414', C.neon);
  for (let i = 0; i < 3; i++) box(term, -1.5 + i * 0.22, 1.39 + i * 0.025, 0.56, 0.18, 0.05, 0.5, i === 1 ? C.neonOrange : C.metalDark);

  // Back tool towers (lazygit, zoxide, mise)
  const backTools = [['lazygit', -1.18, -1.0], ['zoxide', 1.18, -1.0], ['mise', 0, -1.28]];
  backTools.forEach(([name, tx, tz], i) => {
    const h = 0.96 + i * 0.08;
    building(term, tx, tz, 0.58, 0.56, h, C.slate, C.charcoal, { winA: C.neonLime, winB: C.neon, goldTrim: false, acUnit: true });
    const details = new THREE.Group();
    term.add(details);
    cutaways.push({ mesh: details, id: 'tools' });
    box(details, tx, 0.63, tz + 0.326, 0.46, 0.55, 0.025, '#101923');
    instanceBoxes(details, Array.from({ length: 5 }, (_, v) => [tx, 0.43 + v * 0.085, tz + 0.345, 0.36, 0.018, 0.018]), C.metalDark);
    sphere(details, tx + 0.18, 0.87, tz + 0.35, 0.018, neon(i === 1 ? C.neonLime : C.neon, 0.8, 1.8));
    sign(term, name, tx, 0.88 + i * 0.08, tz + 0.37, 0.5, '#0b1512', C.neon);
    box(term, tx, 1.34 + i * 0.08, tz, 0.42, 0.045, 0.4, i === 2 ? C.neonOrange : C.metalDark);
    cable(term, [[tx - 0.2, 0.32, tz], [tx - 0.28, 0.25, tz + 0.15], [tx - 0.18, 0.23, tz + 0.42]], C.charcoal, 0.012);
  });

  // 3D Sculpted Mechanical Keycap Courtyard (4 glowing keycaps on front plaza!)
  const keyLabels = ['⌘', '›_', '⇥', '↵'];
  keyLabels.forEach((lbl, i) => {
    const kx = -0.66 + i * 0.44;
    const kz = 1.18;
    box(term, kx, 0.235, kz, 0.38, 0.055, 0.38, C.charcoal, { metalness: 0.4 });
    box(term, kx, 0.27, kz, 0.34, 0.06, 0.34, neon(i % 2 ? C.neonLime : C.neon, 0.8, 1.85));
    box(term, kx, 0.32, kz, 0.19, 0.08, 0.19, '#d8e2dc', { roughness: 0.35 });
    keycap(term, kx, kz);
    sign(term, lbl, kx, 0.505, kz, 0.22, '#14202e', C.neonLime, '#b9ff4a66').rotation.x = -Math.PI / 2;
  });

  // Cutaway interior inside Terminal Monolith: illuminated command wall, triple-screen console + twin server racks
  box(term, 0, 0.3, -0.24, 1.32, 0.03, 1.2, '#10352f');
  instanceBoxes(term, Array.from({ length: 6 }, (_, i) => [-0.55 + i * 0.22, 0.322, -0.24, 0.012, 0.008, 1.1]), C.pcbEdge);
  box(term, 0, 0.32, 0.14, 1.1, 0.02, 0.05, neon(C.neonLime, 0.7, 1.6));
  box(term, 0, 1.55, -0.925, 1.3, 1.17, 0.06, C.metalDark);
  const innerTermWall = new THREE.Mesh(
    new THREE.PlaneGeometry(1.18, 1.05),
    screenTexture(['$ bun run build', 'edge: 12ms OK', 'swift: signed', 'cli:  4 ready'], '#0a201d', '#b9ff4a')
  );
  innerTermWall.position.set(0, 1.55, -0.888);
  term.add(innerTermWall);
  boltBatch(term, [[-0.59, 1.04, -0.875], [0.59, 1.04, -0.875], [-0.59, 2.06, -0.875], [0.59, 2.06, -0.875]]);
  box(term, 0, 0.56, -0.52, 1.02, 0.06, 0.38, C.metal);
  box(term, 0, 0.43, -0.55, 0.9, 0.22, 0.25, C.slate);
  for (const [mx, ry] of [[-0.32, 0.22], [0, 0], [0.32, -0.22]]) {
    const bezel = box(term, mx, 0.78, -0.58, 0.32, 0.28, 0.045, C.charcoal);
    bezel.rotation.y = ry;
    const sc = box(term, mx, 0.78, -0.55, 0.28, 0.24, 0.03, neon(C.neonLime, 0.9, 1.9));
    sc.rotation.y = ry;
    box(term, mx, 0.635, -0.58, 0.035, 0.08, 0.035, C.metalDark);
  }
  const keys = [];
  for (let row = 0; row < 3; row++) for (let col = 0; col < 10; col++) keys.push([-0.27 + col * 0.06, 0.602, -0.43 + row * 0.045, 0.045, 0.018, 0.032]);
  instanceBoxes(term, keys, C.charcoal);
  box(term, -0.56, 1.05, -0.24, 0.24, 1.4, 0.42, '#172634');
  box(term, 0.56, 1.05, -0.24, 0.24, 1.4, 0.42, '#172634');
  instanceBoxes(term, [
    [-0.665, 1.05, -0.015, 0.025, 1.32, 0.025], [-0.455, 1.05, -0.015, 0.025, 1.32, 0.025],
    [0.455, 1.05, -0.015, 0.025, 1.32, 0.025], [0.665, 1.05, -0.015, 0.025, 1.32, 0.025]
  ], C.metal);
  for (let l = 0; l < 5; l++) {
    box(term, -0.43, 0.55 + l * 0.22, -0.24, 0.025, 0.055, 0.26, neon(l % 2 ? C.neonLime : C.neon, 0.95, 2.0));
    box(term, 0.43, 0.55 + l * 0.22, -0.24, 0.025, 0.055, 0.26, neon(l % 2 ? C.neon : C.neonLime, 0.95, 2.0));
    box(term, -0.56, 0.55 + l * 0.22, -0.015, 0.1, 0.018, 0.025, C.metalDark);
    box(term, 0.56, 0.55 + l * 0.22, -0.015, 0.1, 0.018, 0.025, C.metalDark);
  }
  cable(term, [[-0.42, 1.72, -0.45], [-0.3, 1.86, -0.36], [0.28, 1.84, -0.36], [0.43, 1.64, -0.45]], C.neon, 0.012);

  // =========================================================================
}

