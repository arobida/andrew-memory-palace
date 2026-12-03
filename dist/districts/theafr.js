import * as THREE from '../assets/three.module.js';
import { C, island, building, box, cone, sign, cyl, neon, mesh, bigLabel, screenTexture, sphere, material, glass } from '../world/builders.js';

function instances(parent, geometry, mat, transforms) {
  const batch = new THREE.InstancedMesh(geometry, typeof mat === 'string' ? material(mat) : mat, transforms.length);
  const dummy = new THREE.Object3D();
  transforms.forEach(({ p, r = [0, 0, 0], s = [1, 1, 1] }, i) => {
    dummy.position.set(...p);
    dummy.rotation.set(...r);
    dummy.scale.set(...s);
    dummy.updateMatrix();
    batch.setMatrixAt(i, dummy.matrix);
  });
  batch.castShadow = batch.receiveShadow = true;
  batch.instanceMatrix.needsUpdate = true;
  parent.add(batch);
  return batch;
}

function pipe(parent, points, radius, color) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  return mesh(new THREE.TubeGeometry(curve, 24, radius, 8, false), color, parent);
}

export function buildTheafr(ctx) {
  const { places, roofs, spinners, cutaways } = ctx;
  // 1. @theafr — CENTRAL PROCESSOR HUB & ARCHITECT'S STUDIO
  // =========================================================================
  const hub = island(places[0], 2.45, { bulbColor: C.neon });
  const goldMetal = material(C.gold, { metalness: 0.72, roughness: 0.25 });
  const brushedMetal = material(C.metal, { metalness: 0.75, roughness: 0.24 });
  const darkMetal = material(C.charcoal, { metalness: 0.55, roughness: 0.34 });
  const roof = (mesh) => roofs.push({ mesh, y: mesh.position.y, id: 'about' });

  // Main CPU die housing (with cutaway front/side so interior studio opens cleanly!)
  building(hub, 0, 0, 1.75, 1.65, 1.12, C.charcoal, C.metal, { winA: C.neon, winB: C.goldLite, goldTrim: true });
  for (const x of [-0.81, 0.81]) {
    box(hub, x, 0.85, 0.87, 0.07, 1.02, 0.07, goldMetal);
    box(hub, x, 0.85, -0.87, 0.07, 1.02, 0.07, goldMetal);
  }
  for (let i = 0; i < 5; i++) {
    cutaways.push({ mesh: box(hub, 0.9, 0.53 + i * 0.11, -0.2, 0.025, 0.035, 0.48, C.metalDark), id: 'about' });
  }

  // Stepped silver IHS heat spreader lid, gasket, machined grooves and alignment marks
  const ihs = box(hub, 0, 1.56, 0, 1.48, 0.16, 1.4, brushedMetal);
  const ihsGasket = box(hub, 0, 1.635, 0, 1.26, 0.035, 1.18, C.slateLite, { metalness: 0.45, roughness: 0.4 });
  const ihsCore = box(hub, 0, 1.69, 0, 0.92, 0.075, 0.86, darkMetal);
  const die = box(hub, 0, 1.735, 0, 0.64, 0.018, 0.58, C.slateLite, { metalness: 0.82, roughness: 0.2 });
  const cornerTri = cone(hub, -0.58, 1.665, 0.54, 0.11, 0.04, C.goldLite, 3);
  [ihs, ihsGasket, ihsCore, die, cornerTri].forEach(roof);
  for (const z of [-0.36, 0.36]) roof(box(hub, 0, 1.655, z, 0.84, 0.018, 0.018, C.metalDark));
  const lidBolts = [];
  for (const x of [-0.65, 0.65]) for (const z of [-0.59, 0.59]) lidBolts.push({ p: [x, 1.655, z] });
  roof(instances(hub, new THREE.CylinderGeometry(0.035, 0.035, 0.022, 12), goldMetal, lidBolts));
  sign(hub, '@theafr', 0, 1.15, 0.88, 1.55, '#0c1824', C.neon);

  // Dense peripheral gold CPU contact pins & SMD capacitors around all 4 edges
  const pins = [], smdBodies = [], smdCaps = [];
  for (let i = -3; i <= 3; i++) {
    pins.push({ p: [i * 0.25, 0.32, 1.04] }, { p: [i * 0.25, 0.32, -1.04] });
    pins.push({ p: [1.08, 0.32, i * 0.24], r: [0, Math.PI / 2, 0] }, { p: [-1.08, 0.32, i * 0.24], r: [0, Math.PI / 2, 0] });
  }
  instances(hub, new THREE.BoxGeometry(0.075, 0.075, 0.19), goldMetal, pins);
  for (const side of [-1, 1]) for (let i = 0; i < 5; i++) {
    const x = -0.5 + i * 0.25, z = side * 0.92;
    smdBodies.push({ p: [x, 0.39, z] });
    smdCaps.push({ p: [x - 0.045, 0.39, z] }, { p: [x + 0.045, 0.39, z] });
  }
  instances(hub, new THREE.BoxGeometry(0.12, 0.08, 0.09), darkMetal, smdBodies);
  instances(hub, new THREE.BoxGeometry(0.028, 0.085, 0.095), brushedMetal, smdCaps);

  // Twin curved copper heat-pipes, finned towers, mounting plates and coolant spine
  for (const side of [-1, 1]) {
    const hx = side * 1.32;
    box(hub, hx, 0.3, -0.1, 0.52, 0.09, 0.78, darkMetal);
    box(hub, hx, 1.4, -0.1, 0.48, 0.08, 0.74, brushedMetal);
    for (const z of [-0.22, 0.22]) {
      pipe(hub, [[side * 0.72, 0.52, z], [side * 0.98, 0.55, z], [side * 1.12, 0.72, z], [side * 1.12, 1.3, z], [side * 1.32, 1.4, z]], 0.045, C.copper);
      cyl(hub, side * 0.72, 0.52, z, 0.068, 0.068, 0.09, goldMetal, 16);
    }
    const fins = [];
    for (let f = 0; f < 9; f++) fins.push({ p: [hx, 0.45 + f * 0.105, -0.1] });
    instances(hub, new THREE.BoxGeometry(0.44, 0.025, 0.7), material(C.metalDark, { metalness: 0.68, roughness: 0.3 }), fins);
    box(hub, hx, 0.88, -0.455, 0.045, 1.0, 0.04, C.slateLite);
    box(hub, hx, 0.88, 0.255, 0.045, 1.0, 0.04, C.slateLite);
    box(hub, hx + side * 0.245, 0.85, -0.1, 0.045, 0.88, 0.12, glass(C.neon, 0.72));
    box(hub, hx + side * 0.272, 0.85, -0.1, 0.018, 0.72, 0.045, neon(C.neon, 0.75, 1.8));
    for (const y of [0.43, 1.28]) cyl(hub, hx + side * 0.245, y, -0.1, 0.07, 0.07, 0.08, C.copper, 16);
  }

  // Segmented holographic data ring, orbiting packets and central beacon spire
  const haloRing = mesh(new THREE.TorusGeometry(0.68, 0.025, 10, 64), neon(C.neon, 0.85, 1.9), hub, 0, 2.02, 0);
  haloRing.rotation.x = Math.PI / 2 - 0.18;
  haloRing.castShadow = false;
  spinners.push({ obj: haloRing, axis: 'z', speed: 0.9 });
  const haloTicks = new THREE.Group();
  haloTicks.position.y = 2.02;
  haloTicks.rotation.x = -0.18;
  hub.add(haloTicks);
  const packets = [];
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    packets.push({ p: [Math.cos(a) * 0.68, 0, Math.sin(a) * 0.68], r: [0, -a, 0] });
  }
  instances(haloTicks, new THREE.BoxGeometry(0.09, 0.045, 0.025), neon(C.goldLite, 0.7, 1.6), packets);
  spinners.push({ obj: haloTicks, axis: 'y', speed: -0.35 });
  cyl(hub, 0, 1.91, 0, 0.035, 0.09, 0.48, brushedMetal, 16);
  cyl(hub, 0, 2.15, 0, 0.07, 0.045, 0.09, C.gold, 16);
  sphere(hub, 0, 2.23, 0, 0.075, neon(C.neon, 0.9, 2));
  bigLabel(hub, '@theafr', 0, 2.55, 0, 2.25, C.white, '#0b1622');

  // Flanking corner architect studios with framed glazing and rooftop services
  building(hub, -1.28, 1.02, 0.6, 0.58, 0.98, C.slate, C.charcoal, { winA: C.neon, winB: C.neonLime, acUnit: true });
  building(hub, 1.28, 1.02, 0.6, 0.58, 1.12, C.slate, C.charcoal, { winA: C.neonOrange, winB: C.neon });
  for (const side of [-1, 1]) {
    const x = side * 1.28, h = side < 0 ? 0.98 : 1.12;
    for (const dx of [-0.2, 0, 0.2]) {
      cutaways.push({ mesh: box(hub, x + dx, 0.74, 1.355, 0.025, 0.62, 0.025, C.metal), id: 'about' });
    }
    roof(box(hub, x, 0.39 + h, 1.02, 0.48, 0.045, 0.42, C.slateLite));
    roof(box(hub, x + side * 0.14, 0.48 + h, 0.94, 0.16, 0.14, 0.2, C.metalDark));
    const vents = [];
    for (let i = 0; i < 4; i++) vents.push({ p: [x + side * 0.14, 0.555 + h, 0.88 + i * 0.04] });
    roof(instances(hub, new THREE.BoxGeometry(0.12, 0.012, 0.015), C.charcoal, vents));
    pipe(hub, [[x, 0.42 + h, 0.98], [x - side * 0.18, 0.43 + h, 0.98], [x - side * 0.18, 0.34, 0.72]], 0.018, C.copper);
  }

  // Cutaway interior: Andrew's architect studio inside the CPU core
  box(hub, -0.1, 0.3, 0, 1.38, 0.03, 1.24, '#133140');
  for (const z of [-0.54, 0.54]) box(hub, -0.1, 0.32, z, 1.3, 0.008, 0.012, C.neon);
  box(hub, -0.22, 0.52, -0.32, 0.95, 0.06, 0.42, C.wood);
  box(hub, -0.22, 0.485, -0.115, 0.9, 0.025, 0.018, C.woodDark);
  for (const x of [-0.62, 0.18]) {
    box(hub, x, 0.38, -0.32, 0.06, 0.28, 0.36, C.charcoal);
    box(hub, x, 0.32, -0.32, 0.1, 0.035, 0.4, C.metalDark);
  }
  // Dual curved code monitors with canvas screen, bezels and separate stands
  const codeMat = screenTexture(['> smcli --dev', 'fn main() {', '  ship(idea);', '}'], '#081822', '#2ef0d8');
  for (const [x, angle, arc] of [[-0.38, 0.18, 0.44], [0.0, -0.18, 0.38]]) {
    const monitor = new THREE.Group();
    monitor.position.set(x, 0.72, -0.42);
    monitor.rotation.y = angle;
    hub.add(monitor);
    const screen = mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.25, 24, 1, true, -arc / 2, arc), [codeMat, darkMetal, darkMetal], monitor, 0, 0, -0.67);
    screen.material = codeMat;
    box(monitor, 0, -0.145, 0, 0.32, 0.025, 0.025, C.charcoal);
    cyl(monitor, 0, -0.2, -0.015, 0.018, 0.022, 0.12, C.metalDark, 12);
    box(monitor, 0, -0.26, 0, 0.18, 0.018, 0.11, C.metalDark);
  }
  // Mechanical keyboard, warm desk lamp, mug, chair & mini server rack
  box(hub, -0.2, 0.56, -0.2, 0.38, 0.025, 0.14, C.metalDark);
  const keys = [];
  for (let row = 0; row < 4; row++) for (let col = 0; col < 10; col++) keys.push({ p: [-0.355 + col * 0.034, 0.579, -0.245 + row * 0.03] });
  instances(hub, new THREE.BoxGeometry(0.027, 0.012, 0.022), C.metal, keys);
  box(hub, 0.025, 0.565, -0.18, 0.055, 0.025, 0.075, C.charcoal);
  pipe(hub, [[0.025, 0.565, -0.22], [0.04, 0.56, -0.3], [-0.08, 0.555, -0.4]], 0.006, C.charcoal);
  cyl(hub, 0.15, 0.59, -0.2, 0.04, 0.035, 0.08, '#e86b4a', 12);
  cyl(hub, 0.15, 0.633, -0.2, 0.031, 0.031, 0.005, C.woodDark, 16);
  const mugHandle = mesh(new THREE.TorusGeometry(0.028, 0.008, 6, 16, Math.PI * 1.65), '#e86b4a', hub, 0.19, 0.595, -0.2);
  mugHandle.rotation.y = Math.PI / 2;
  cyl(hub, -0.58, 0.555, -0.42, 0.07, 0.085, 0.025, C.charcoal, 16);
  cyl(hub, -0.58, 0.66, -0.42, 0.015, 0.02, 0.22, C.gold, 12);
  const lampArm = cyl(hub, -0.56, 0.75, -0.4, 0.012, 0.012, 0.16, C.gold, 12);
  lampArm.rotation.z = -0.55;
  cone(hub, -0.515, 0.81, -0.38, 0.065, 0.07, C.gold, 16).rotation.z = -0.55;
  sphere(hub, -0.51, 0.785, -0.38, 0.035, neon(C.warmGlow, 0.9, 2.0));
  cyl(hub, -0.2, 0.39, 0.15, 0.025, 0.025, 0.17, C.metalDark, 12);
  box(hub, -0.2, 0.46, 0.15, 0.24, 0.06, 0.24, '#e06e4d');
  const chairBack = box(hub, -0.2, 0.62, 0.25, 0.24, 0.28, 0.05, '#e06e4d');
  chairBack.rotation.x = -0.12;
  const chairFeet = [];
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2;
    chairFeet.push({ p: [-0.2 + Math.cos(a) * 0.075, 0.315, 0.15 + Math.sin(a) * 0.075], r: [0, -a, Math.PI / 2] });
  }
  instances(hub, new THREE.CylinderGeometry(0.012, 0.012, 0.15, 8), C.metalDark, chairFeet);
  box(hub, 0.52, 0.64, -0.42, 0.28, 0.72, 0.28, '#0f1622');
  box(hub, 0.52, 0.64, -0.272, 0.25, 0.67, 0.015, C.metalDark);
  for (let l = 0; l < 5; l++) {
    box(hub, 0.52, 0.39 + l * 0.12, -0.257, 0.22, 0.085, 0.018, C.charcoal);
    box(hub, 0.455, 0.39 + l * 0.12, -0.244, 0.075, 0.012, 0.012, neon(l % 2 ? C.neonLime : C.neon, 0.9, 1.9));
    cyl(hub, 0.605, 0.39 + l * 0.12, -0.241, 0.012, 0.012, 0.012, l % 2 ? C.neonOrange : C.neonLime, 8).rotation.x = Math.PI / 2;
  }
  pipe(hub, [[0.52, 0.32, -0.43], [0.63, 0.31, -0.22], [0.35, 0.315, -0.05], [0.18, 0.36, -0.3]], 0.012, C.charcoal);

  // =========================================================================
}
