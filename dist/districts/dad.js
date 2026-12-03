import * as THREE from '../assets/three.module.js';
import { C, island, building, mesh, box, bigLabel, cyl, neon, sphere, palm, shrub, material, glass } from '../world/builders.js';

function batch(parent, geometry, color, transforms) {
  const instances = new THREE.InstancedMesh(geometry, typeof color === 'string' ? material(color) : color, transforms.length);
  const matrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion();
  const position = new THREE.Vector3();
  const scale = new THREE.Vector3(1, 1, 1);
  transforms.forEach(({ p, r = [0, 0, 0], s = [1, 1, 1] }, i) => {
    position.set(...p);
    quaternion.setFromEuler(new THREE.Euler(...r));
    scale.set(...s);
    instances.setMatrixAt(i, matrix.compose(position, quaternion, scale));
  });
  instances.castShadow = instances.receiveShadow = true;
  parent.add(instances);
  return instances;
}

function rod(parent, from, to, radius, color, segments = 8) {
  const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to);
  const m = mesh(new THREE.CylinderGeometry(radius, radius, a.distanceTo(b), segments), color, parent);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize());
  return m;
}

function cable(parent, points, radius = 0.008, color = C.charcoal) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  return mesh(new THREE.TubeGeometry(curve, 20, radius, 5, false), color, parent);
}

export function buildDad(ctx) {
  const { places, roofs, cutaways, sways } = ctx;
  // 5. Dad — WARM COASTAL FAMILY VILLA, GARDEN BENCH & WOODEN PIER
  // =========================================================================
  const dad = island(places[4], 2.48, { tech: false, bulbColor: C.warmGlow, foliage: 9 });

  // Warm Mediterranean Family Home
  building(dad, 0, -0.28, 1.66, 1.38, 1.16, C.stucco, C.terracotta, { winA: C.warmGlow, winB: C.warmGlow, goldTrim: false });
  const houseTrim = new THREE.Group();
  dad.add(houseTrim);
  cutaways.push({ mesh: houseTrim, id: 'family' });
  // Deep window frames, glazing, mullions, shutters and a paneled front door.
  for (const x of [-0.48, 0.48]) {
    box(houseTrim, x, 0.92, 0.433, 0.4, 0.47, 0.055, C.white);
    box(houseTrim, x, 0.92, 0.466, 0.32, 0.39, 0.025, glass('#87c9d5', 0.62));
    box(houseTrim, x, 0.92, 0.485, 0.025, 0.4, 0.025, C.white);
    box(houseTrim, x, 0.92, 0.485, 0.33, 0.025, 0.025, C.white);
    box(houseTrim, x, 0.665, 0.48, 0.46, 0.055, 0.13, C.white);
    for (const side of [-1, 1]) {
      const shutter = box(houseTrim, x + side * 0.265, 0.92, 0.46, 0.12, 0.44, 0.035, '#4d8f86');
      for (let slat = -2; slat <= 2; slat++) box(shutter, 0, slat * 0.065, 0.023, 0.105, 0.018, 0.012, '#39786f');
    }
  }
  box(houseTrim, 0, 0.7, 0.445, 0.31, 0.79, 0.065, C.woodDark);
  for (const y of [0.49, 0.84]) box(houseTrim, 0, y, 0.484, 0.23, 0.25, 0.025, C.wood);
  sphere(houseTrim, 0.1, 0.72, 0.515, 0.025, C.gold, 1, 1, 0.6);
  box(houseTrim, 0, 0.27, 0.58, 0.47, 0.09, 0.28, '#d9c6a5');
  // Side window remains attached to the cutaway wall.
  box(houseTrim, 0.866, 0.94, -0.28, 0.05, 0.46, 0.52, C.white);
  box(houseTrim, 0.897, 0.94, -0.28, 0.025, 0.37, 0.43, glass('#87c9d5', 0.62));
  box(houseTrim, 0.914, 0.94, -0.28, 0.025, 0.38, 0.025, C.white);
  box(houseTrim, 0.914, 0.94, -0.28, 0.025, 0.025, 0.44, C.white);

  // True rectangular hip roof, terracotta tile courses, fascia and gutters.
  const roofGroup = new THREE.Group();
  roofGroup.position.set(0, 0, -0.28);
  dad.add(roofGroup);
  const roofGeo = new THREE.BufferGeometry();
  roofGeo.setAttribute('position', new THREE.Float32BufferAttribute([
    -0.96, 1.43, 0.79, 0.96, 1.43, 0.79, 0.48, 2.09, 0, -0.48, 2.09, 0,
    0.96, 1.43, -0.79, -0.96, 1.43, -0.79
  ], 3));
  roofGeo.setIndex([0, 1, 2, 0, 2, 3, 1, 4, 2, 4, 5, 3, 4, 3, 2, 5, 0, 3]);
  roofGeo.computeVertexNormals();
  mesh(roofGeo, '#b94d37', roofGroup);
  const tileTransforms = [];
  for (const side of [-1, 1]) {
    for (let row = 0; row < 6; row++) {
      const t = (row + 0.5) / 6;
      const halfWidth = 0.96 - t * 0.48;
      const count = Math.floor(halfWidth * 2 / 0.15);
      for (let col = 0; col < count; col++) {
        tileTransforms.push({
          p: [-halfWidth + (col + 0.5) * halfWidth * 2 / count, 2.105 - t * 0.66, side * t * 0.79],
          r: [side * -0.696, 0, 0], s: [halfWidth * 2 / count / 0.15, 1, 1]
        });
      }
    }
  }
  batch(roofGroup, new THREE.BoxGeometry(0.15, 0.025, 0.16), C.terracotta, tileTransforms);
  for (const z of [-0.8, 0.8]) box(roofGroup, 0, 1.415, z, 1.98, 0.09, 0.075, '#a64231');
  for (const x of [-0.97, 0.97]) box(roofGroup, x, 1.415, 0, 0.075, 0.09, 1.62, '#a64231');
  rod(roofGroup, [-0.53, 2.11, 0], [0.53, 2.11, 0], 0.055, '#d36a4e', 12);
  for (const z of [-0.84, 0.84]) rod(roofGroup, [-0.99, 1.39, z], [0.99, 1.39, z], 0.025, C.copper, 10);
  cyl(roofGroup, -0.88, 0.87, 0.82, 0.022, 0.022, 1.03, C.copper, 10);
  // Brick chimney with alternating mortar courses, crown and terracotta pots.
  const chimney = new THREE.Group();
  chimney.position.set(0.46, 1.87, -0.24);
  roofGroup.add(chimney);
  box(chimney, 0, 0.12, 0, 0.29, 0.56, 0.27, '#d6b397');
  const bricks = [];
  for (let row = 0; row < 7; row++) for (let col = 0; col < 2; col++) {
    bricks.push({ p: [-0.073 + col * 0.146, -0.105 + row * 0.071, 0.143] });
    bricks.push({ p: [0.151, -0.105 + row * 0.071, -0.067 + col * 0.134], r: [0, Math.PI / 2, 0] });
  }
  batch(chimney, new THREE.BoxGeometry(0.137, 0.061, 0.025), '#934431', bricks);
  box(chimney, 0, 0.42, 0, 0.36, 0.08, 0.34, '#7f382c');
  for (const x of [-0.075, 0.075]) {
    cyl(chimney, x, 0.53, 0, 0.047, 0.055, 0.17, C.terracotta, 12);
    cyl(chimney, x, 0.62, 0, 0.057, 0.057, 0.035, '#6f3027', 12);
  }
  roofs.push({ mesh: roofGroup, y: roofGroup.position.y, id: 'family' });
  bigLabel(dad, 'DAD', 0, 2.48, 0.14, 1.65, '#fff6eb', '#5e2218');

  // Timber Pergola Patio + Warm String-Light Lanterns (front-left of house)
  const pergX = -1.22, pergZ = 0.25;
  box(dad, pergX, 0.245, pergZ, 0.9, 0.07, 0.86, '#c8aa7d');
  for (const [px, pz] of [[-0.36, -0.34], [0.36, -0.34], [-0.36, 0.34], [0.36, 0.34]]) {
    box(dad, pergX + px, 0.63, pergZ + pz, 0.07, 0.78, 0.07, C.wood);
    box(dad, pergX + px, 0.27, pergZ + pz, 0.12, 0.08, 0.12, C.metalDark);
    box(dad, pergX + px, 0.98, pergZ + pz, 0.13, 0.055, 0.13, C.woodDark);
  }
  for (const x of [-0.39, 0.39]) box(dad, pergX + x, 1.04, pergZ, 0.09, 0.11, 0.9, C.woodDark);
  for (let b = -3; b <= 3; b++) box(dad, pergX, 1.1, pergZ + b * 0.125, 0.94, 0.055, 0.065, C.wood);
  for (const side of [-1, 1]) {
    cable(dad, [[pergX - 0.36, 1.02, pergZ + side * 0.29], [pergX, 0.9, pergZ + side * 0.29], [pergX + 0.36, 1.02, pergZ + side * 0.29]]);
    for (let s = 0; s < 5; s++) {
      const x = pergX - 0.32 + s * 0.16, y = 0.94 - Math.sin(s / 4 * Math.PI) * 0.08;
      cyl(dad, x, y + 0.025, pergZ + side * 0.29, 0.018, 0.018, 0.04, C.charcoal, 8);
      const bulb = sphere(dad, x, y - 0.015, pergZ + side * 0.29, 0.037, neon(C.warmGlow, 0.9, 2.1), 1, 1.2, 1);
      bulb.castShadow = false;
    }
  }

  // Slatted hardwood and cast-metal park bench beneath palm & bougainvillea.
  const benchG = new THREE.Group();
  benchG.position.set(1.22, 0.25, 0.88);
  benchG.rotation.y = -0.55;
  dad.add(benchG);
  for (let s = 0; s < 4; s++) box(benchG, 0, 0.2, -0.09 + s * 0.06, 0.72, 0.035, 0.048, C.wood);
  for (let s = 0; s < 3; s++) {
    const slat = box(benchG, 0, 0.3 + s * 0.065, -0.135 - s * 0.012, 0.72, 0.047, 0.035, C.wood);
    slat.rotation.x = -0.12;
  }
  for (const x of [-0.27, 0.27]) {
    rod(benchG, [x, 0.02, -0.13], [x, 0.43, -0.17], 0.022, C.charcoal);
    rod(benchG, [x, 0.02, 0.14], [x, 0.2, 0.1], 0.022, C.charcoal);
    cable(benchG, [[x, 0.19, 0.14], [x, 0.32, 0.08], [x, 0.33, -0.1]], 0.022, C.charcoal);
    for (const z of [-0.13, 0.14]) sphere(benchG, x, 0.02, z, 0.035, C.charcoal, 1.2, 0.45, 1.2);
  }
  palm(dad, 1.62, 0.52, 0.82, 0.14);
  shrub(dad, 1.52, 1.1, '#2f964e', 0.26, '#ff6d78');
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4;
    sphere(dad, 1.52 + Math.cos(a) * 0.2, 0.47 + (i % 3) * 0.035, 1.1 + Math.sin(a) * 0.18, 0.035, i % 2 ? '#ff6d78' : '#f14f86');
  }

  // Kids' Play Corner: braced A-frame, hanging chains and animated swing seats.
  const playX = -1.35, playZ = -0.88;
  for (const x of [-0.35, 0.35]) {
    for (const z of [-0.2, 0.2]) {
      rod(dad, [playX + x, 0.23, playZ + z], [playX + x, 1.06, playZ], 0.035, C.woodDark, 10);
      box(dad, playX + x, 0.24, playZ + z, 0.13, 0.045, 0.13, C.metalDark);
    }
    rod(dad, [playX + x, 0.55, playZ - 0.12], [playX + x, 0.55, playZ + 0.12], 0.018, C.terracotta);
  }
  rod(dad, [playX - 0.45, 1.06, playZ], [playX + 0.45, 1.06, playZ], 0.04, C.terracotta, 12);
  for (let i = 0; i < 2; i++) {
    const swing = new THREE.Group();
    swing.position.set(playX + (i ? 0.15 : -0.15), 1.02, playZ);
    dad.add(swing);
    for (const x of [-0.065, 0.065]) {
      rod(swing, [x, 0, 0], [x, -0.56, 0], 0.007, C.metalDark, 6);
      mesh(new THREE.TorusGeometry(0.025, 0.006, 5, 10), C.metal, swing, x, -0.015, 0);
    }
    box(swing, 0, -0.58, 0, 0.18, 0.035, 0.13, i ? '#5cd6e8' : '#ffd452');
    sways.push({ obj: swing, base: 0, amp: 0.035, phase: i * 1.4 });
  }
  const ball = sphere(dad, -0.78, 0.32, 1.15, 0.11, C.white);
  for (let i = 0; i < 3; i++) {
    const stripe = mesh(new THREE.TorusGeometry(0.105, 0.018, 6, 24), ['#ff7355', '#ffd452', '#5cd6e8'][i], ball);
    stripe.rotation.set(i === 0 ? Math.PI / 2 : 0, i === 2 ? Math.PI / 2 : 0, 0);
  }

  // Stone firepit with individual blocks, charred logs and layered flames.
  cyl(dad, 0.25, 0.25, 1.05, 0.34, 0.36, 0.07, '#8b8174', 24);
  const fireStones = [];
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2;
    fireStones.push({ p: [0.25 + Math.cos(a) * 0.285, 0.34, 1.05 + Math.sin(a) * 0.285], r: [0, -a, 0] });
  }
  batch(dad, new THREE.BoxGeometry(0.14, 0.15, 0.12), C.rock, fireStones);
  for (const a of [-0.65, 0.65]) {
    const log = cyl(dad, 0.25, 0.34, 1.05, 0.035, 0.04, 0.36, C.woodDark, 10);
    log.rotation.set(Math.PI / 2, 0, a);
  }
  sphere(dad, 0.25, 0.4, 1.05, 0.1, neon('#ff7138', 0.9, 2.2), 0.8, 1.6, 0.8).castShadow = false;
  sphere(dad, 0.25, 0.43, 1.05, 0.065, neon(C.warmGlow, 1, 2.4), 0.75, 1.6, 0.75).castShadow = false;
  const pathStones = [];
  for (let st = 0; st < 4; st++) pathStones.push({ p: [-0.05 + st * 0.04, 0.225, 0.56 + st * 0.38], r: [0, st * 0.37, 0], s: [1, 1, 0.82 + (st % 2) * 0.15] });
  batch(dad, new THREE.CylinderGeometry(0.14, 0.15, 0.035, 10), '#ebe0c8', pathStones);

  // White coastal picket fence with pointed caps, rails, planters and flowers.
  const pickets = [], caps = [];
  for (let i = 0; i < 11; i++) {
    const x = -1.48 + i * 0.145;
    pickets.push({ p: [x, 0.43, 1.32] });
    caps.push({ p: [x, 0.615, 1.32] });
  }
  batch(dad, new THREE.BoxGeometry(0.065, 0.31, 0.045), C.white, pickets);
  batch(dad, new THREE.ConeGeometry(0.046, 0.07, 4), C.white, caps);
  for (const y of [0.35, 0.51]) box(dad, -0.755, y, 1.295, 1.54, 0.045, 0.045, C.white);
  for (const x of [-1.55, -0.75, 0.05]) {
    box(dad, x, 0.43, 1.3, 0.095, 0.42, 0.095, C.white);
    sphere(dad, x, 0.66, 1.3, 0.065, C.white, 1, 0.45, 1);
  }
  for (const [x, z] of [[-0.92, 0.82], [0.94, 0.25]]) {
    cyl(dad, x, 0.34, z, 0.15, 0.11, 0.23, C.terracotta, 16);
    cyl(dad, x, 0.46, z, 0.165, 0.165, 0.055, '#d97959', 16);
    cyl(dad, x, 0.49, z, 0.135, 0.135, 0.02, '#503a29', 16);
    shrub(dad, x, z, '#378c49', 0.16, '#ffd452');
  }

  // Weathered timber pier: separated planks, bolts, piles, braces, rope rail and lantern.
  const planks = [], bolts = [];
  for (let i = 0; i < 13; i++) {
    const x = -0.53 + i * 0.085;
    planks.push({ p: [x, 0.23 + (i % 3) * 0.003, 2.52] });
    for (const z of [2.04, 2.98]) bolts.push({ p: [x, 0.269, z] });
  }
  batch(dad, new THREE.BoxGeometry(0.075, 0.065, 1.25), C.wood, planks);
  batch(dad, new THREE.CylinderGeometry(0.011, 0.011, 0.009, 6), C.metalDark, bolts);
  for (const x of [-0.48, 0.52]) box(dad, x, 0.14, 2.52, 0.09, 0.12, 1.4, C.woodDark);
  for (const [px, pz] of [[-0.48, 2.98], [0.52, 2.98], [-0.48, 2.08], [0.52, 2.08]]) {
    cyl(dad, px, 0.08, pz, 0.05, 0.06, 0.58, C.woodDark, 12);
    cyl(dad, px, 0.39, pz, 0.065, 0.065, 0.045, C.metalDark, 12);
  }
  for (const x of [-0.48, 0.52]) {
    cable(dad, [[x, 0.35, 2.08], [x, 0.29, 2.53], [x, 0.35, 2.98]], 0.016, '#b99a6a');
    rod(dad, [x, -0.12, 2.08], [x, 0.14, 2.45], 0.025, C.woodDark);
  }
  cyl(dad, 0.52, 0.67, 2.98, 0.025, 0.035, 0.62, C.charcoal, 10);
  box(dad, 0.52, 0.98, 2.98, 0.18, 0.035, 0.18, C.charcoal);
  box(dad, 0.52, 0.85, 2.98, 0.14, 0.22, 0.14, glass(C.warmGlow, 0.25));
  for (const x of [-0.065, 0.065]) for (const z of [-0.065, 0.065]) rod(dad, [0.52 + x, 0.74, 2.98 + z], [0.52 + x, 0.97, 2.98 + z], 0.008, C.charcoal, 6);
  sphere(dad, 0.52, 0.86, 2.98, 0.055, neon(C.warmGlow, 0.95, 2.2)).castShadow = false;
  const lanternCap = mesh(new THREE.ConeGeometry(0.14, 0.11, 4), C.charcoal, dad, 0.52, 1.04, 2.98);
  lanternCap.rotation.y = Math.PI / 4;

  // Cutaway Interior: woven rug, upholstered sofa, dining setting and warm lamp.
  box(dad, 0, 0.31, -0.28, 1.44, 0.03, 1.16, '#f2e4cc');
  box(dad, -0.1, 0.335, -0.22, 0.84, 0.025, 0.62, '#d97a58');
  for (let i = 0; i < 7; i++) box(dad, -0.43 + i * 0.11, 0.351, -0.22, 0.022, 0.008, 0.56, '#efb083');
  box(dad, -0.25, 0.43, -0.62, 0.76, 0.17, 0.3, '#f6efe4');
  box(dad, -0.25, 0.58, -0.75, 0.76, 0.28, 0.09, '#e7dccb');
  for (const x of [-0.64, 0.14]) box(dad, x, 0.51, -0.61, 0.09, 0.24, 0.32, '#f6efe4');
  for (const x of [-0.43, -0.09]) box(dad, x, 0.535, -0.59, 0.31, 0.09, 0.23, C.white);
  const pillow = box(dad, -0.46, 0.61, -0.65, 0.15, 0.16, 0.07, '#e36b55');
  pillow.rotation.z = -0.15;
  const pillow2 = box(dad, -0.04, 0.6, -0.66, 0.15, 0.15, 0.07, '#4d8f86');
  pillow2.rotation.z = 0.12;
  box(dad, 0.45, 0.56, -0.24, 0.4, 0.065, 0.56, C.wood);
  for (const x of [0.3, 0.6]) for (const z of [-0.45, -0.03]) cyl(dad, x, 0.42, z, 0.018, 0.025, 0.28, C.woodDark, 8);
  for (const z of [-0.38, -0.12]) {
    cyl(dad, 0.45, 0.602, z, 0.075, 0.075, 0.012, C.white, 16);
    cyl(dad, 0.53, 0.64, z, 0.025, 0.022, 0.07, '#4da3ba', 12);
  }
  cyl(dad, -0.66, 0.35, -0.66, 0.09, 0.11, 0.055, C.gold, 16);
  cyl(dad, -0.66, 0.64, -0.66, 0.018, 0.025, 0.55, C.gold, 12);
  const shade = mesh(new THREE.CylinderGeometry(0.065, 0.13, 0.18, 20, 1, true), neon(C.warmGlow, 0.65, 1.7), dad, -0.66, 0.94, -0.66);
  shade.castShadow = false;
  box(dad, 0.1, 0.85, -0.948, 0.58, 0.4, 0.035, C.woodDark);
  box(dad, 0.1, 0.85, -0.925, 0.51, 0.33, 0.018, '#f7e7c8');
  box(dad, 0.1, 0.83, -0.911, 0.44, 0.2, 0.012, '#4da3ba');
  sphere(dad, 0.22, 0.91, -0.9, 0.045, C.goldLite, 1, 1, 0.25);
  // =========================================================================
}
