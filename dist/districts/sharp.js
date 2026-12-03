import * as THREE from '../assets/three.module.js';
import { C, island, building, box, sign, bigLabel, sphere, neon, cyl, mesh, material, glass } from '../world/builders.js';

function batch(parent, geometry, color, transforms, extra = {}) {
  const instances = new THREE.InstancedMesh(geometry, typeof color === 'string' ? material(color, extra) : color, transforms.length);
  const dummy = new THREE.Object3D();
  transforms.forEach(([x, y, z, rx = 0, ry = 0, rz = 0], i) => {
    dummy.position.set(x, y, z);
    dummy.rotation.set(rx, ry, rz);
    dummy.updateMatrix();
    instances.setMatrixAt(i, dummy.matrix);
  });
  instances.castShadow = instances.receiveShadow = true;
  parent.add(instances);
  return instances;
}

function beam(parent, a, b, radius, color, extra = {}) {
  const from = new THREE.Vector3(...a), to = new THREE.Vector3(...b);
  const part = cyl(parent, 0, 0, 0, radius, radius, from.distanceTo(to), color, 12, extra);
  part.position.copy(from).add(to).multiplyScalar(0.5);
  part.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.sub(from).normalize());
  return part;
}

export function buildSharp(ctx) {
  const { places, roofs, cutaways, twinkling } = ctx;
  // 6. Stay sharp — CINEMA HOUSE, ARCADE LOUNGE, STADIUM TRACK & GYM
  // =========================================================================
  const fun = island(places[5], 2.75, { bulbColor: C.neonOrange });
  const brass = { metalness: 0.78, roughness: 0.24 };

  // Retro-Neon Art-Deco Cinema House (MOVIES)
  building(fun, -1.04, -0.56, 1.42, 1.15, 1.5, C.plum, '#6d3c7e', { winA: C.neonPink, winB: C.warmGlow });
  const cinemaFace = new THREE.Group();
  fun.add(cinemaFace);
  cutaways.push({ mesh: cinemaFace, id: 'hobbies' });
  for (const x of [-1.69, -1.47, -0.61, -0.39]) {
    box(cinemaFace, x, 0.96, 0.045, 0.055, 1.28, 0.09, C.gold, brass);
    box(cinemaFace, x, 1.57, 0.045, 0.1, 0.08, 0.12, C.goldLite, brass);
  }
  for (const x of [-1.25, -0.83]) {
    box(cinemaFace, x, 0.63, 0.065, 0.36, 0.7, 0.055, C.charcoal);
    box(cinemaFace, x, 0.68, 0.098, 0.28, 0.49, 0.018, glass(C.glass, 0.42));
    beam(cinemaFace, [x + 0.1, 0.53, 0.125], [x + 0.1, 0.72, 0.125], 0.012, C.goldLite, brass);
  }
  box(cinemaFace, -1.04, 0.3, 0.12, 0.92, 0.08, 0.16, C.gold, brass);

  // Art-Deco stepped roof crown with fluted metal fins
  const decoCrown = new THREE.Group();
  decoCrown.position.set(-1.04, 1.98, -0.56);
  fun.add(decoCrown);
  box(decoCrown, 0, 0, 0, 0.94, 0.2, 0.78, '#572d68');
  box(decoCrown, 0, 0.15, 0, 0.7, 0.14, 0.6, C.plum);
  box(decoCrown, 0, 0.27, 0, 0.42, 0.12, 0.4, '#6d3c7e');
  box(decoCrown, 0, 0.345, 0, 0.46, 0.03, 0.44, C.gold, brass);
  batch(decoCrown, new THREE.BoxGeometry(0.025, 0.34, 0.025), C.goldLite,
    Array.from({ length: 9 }, (_, i) => [-0.36 + i * 0.09, 0.09, 0.4]), brass);
  roofs.push({ mesh: decoCrown, y: decoCrown.position.y, id: 'hobbies' });

  // Glowing marquee canopy + twinkling chase bulbs
  box(fun, -1.04, 1.18, 0.14, 1.38, 0.16, 0.34, '#240f30');
  box(fun, -1.04, 1.095, 0.15, 1.44, 0.035, 0.38, C.gold, brass);
  box(fun, -1.04, 1.265, 0.15, 1.44, 0.025, 0.38, C.goldLite, brass);
  sign(fun, 'MOVIES', -1.04, 1.54, 0.12, 1.4, '#240c32', C.neonPink, '#ff4fd899');
  for (let i = 0; i < 7; i++) {
    const mb = sphere(fun, -1.62 + i * 0.19, 1.18, 0.32, 0.042, neon(i % 2 ? C.warmGlow : C.neonPink, 0.95, 2.2));
    mb.castShadow = false;
    twinkling.push({ mat: mb.material, phase: i * 0.7 });
  }

  // Red carpet entrance + gold stanchions, bases and velvet ropes
  box(fun, -1.04, 0.24, 0.24, 0.44, 0.025, 0.48, '#b82534');
  box(fun, -1.275, 0.255, 0.24, 0.018, 0.012, 0.48, C.goldLite, brass);
  box(fun, -0.805, 0.255, 0.24, 0.018, 0.012, 0.48, C.goldLite, brass);
  for (const sx of [-1.28, -0.8]) {
    for (const sz of [0.22, 0.48]) {
      cyl(fun, sx, 0.27, sz, 0.055, 0.065, 0.035, C.gold, 16, brass);
      cyl(fun, sx, 0.4, sz, 0.018, 0.023, 0.26, C.gold, 16, brass);
      sphere(fun, sx, 0.54, sz, 0.035, C.goldLite);
    }
    beam(fun, [sx, 0.51, 0.22], [sx, 0.47, 0.35], 0.014, C.crimson);
    beam(fun, [sx, 0.47, 0.35], [sx, 0.51, 0.48], 0.014, C.crimson);
  }

  // Cinema cutaway interior: tiered crimson seats + glowing widescreen projection frame
  box(fun, -1.04, 0.96, -1.08, 1.1, 0.62, 0.055, C.charcoal);
  box(fun, -1.04, 0.96, -1.045, 1.02, 0.54, 0.018, neon('#a6f0ff', 0.75, 1.65));
  for (const x of [-1.62, -0.46]) {
    box(fun, x, 0.84, -1.035, 0.09, 0.42, 0.08, C.charcoal);
    for (const y of [0.72, 0.94]) cyl(fun, x, y, -0.985, 0.025, 0.025, 0.018, C.metalDark).rotation.x = Math.PI / 2;
  }
  const seatBottoms = [], seatBacks = [];
  for (let row = 0; row < 3; row++) {
    box(fun, -1.04, 0.3 + row * 0.1, -0.69 + row * 0.22, 1.02, 0.1 + row * 0.02, 0.2, C.plum);
    for (let col = 0; col < 4; col++) {
      const x = -1.39 + col * 0.235, y = 0.4 + row * 0.11, z = -0.68 + row * 0.22;
      seatBottoms.push([x, y, z]);
      seatBacks.push([x, y + 0.09, z - 0.065, -0.12]);
    }
  }
  batch(fun, new THREE.BoxGeometry(0.18, 0.065, 0.15), '#a8263d', seatBottoms);
  batch(fun, new THREE.BoxGeometry(0.18, 0.2, 0.055), C.crimson, seatBacks);

  // Neon Arcade Lounge (GAMES)
  building(fun, -1.08, 0.94, 0.96, 0.84, 1.08, C.indigo, '#543c96', { winA: C.neon, winB: C.neonPink, goldTrim: false });
  sign(fun, 'GAMES', -1.08, 1.36, 1.4, 0.92, '#140e30', C.neon, '#2ef0d888');
  const arcadeTrim = new THREE.Group();
  fun.add(arcadeTrim);
  cutaways.push({ mesh: arcadeTrim, id: 'hobbies' });
  for (const x of [-1.53, -0.63]) box(arcadeTrim, x, 0.78, 1.375, 0.035, 0.92, 0.035, neon(C.neonPink, 0.6, 1.6));
  box(arcadeTrim, -1.08, 0.29, 1.4, 0.98, 0.055, 0.08, C.metalDark);

  // Sculpted Rooftop D-Pad & Arcade Buttons Monument
  const dpad = new THREE.Group();
  dpad.position.set(-1.08, 1.54, 0.94);
  fun.add(dpad);
  box(dpad, -0.08, 0, 0, 0.9, 0.055, 0.54, C.metalDark);
  box(dpad, -0.14, 0.06, 0, 0.32, 0.08, 0.11, C.charcoal);
  box(dpad, -0.14, 0.06, 0, 0.11, 0.08, 0.32, C.charcoal);
  cyl(dpad, -0.14, 0.105, 0, 0.037, 0.037, 0.012, C.metalDark);
  for (const [x, z, color] of [[0.2, -0.08, C.neonPink], [0.28, 0.08, C.neonLime]]) {
    cyl(dpad, x, 0.045, z, 0.082, 0.082, 0.035, C.metal, 20, brass);
    cyl(dpad, x, 0.075, z, 0.065, 0.065, 0.065, neon(color, 0.85, 1.9), 20);
  }
  roofs.push({ mesh: dpad, y: dpad.position.y, id: 'hobbies' });

  // Cutaway interior: 3 glowing arcade cabinets with controls, coin doors and kick plates
  const cabinetButtons = [];
  for (let a = 0; a < 3; a++) {
    const ax = -1.36 + a * 0.28, accent = a === 1 ? C.neonPink : C.neon;
    box(fun, ax, 0.56, 0.72, 0.2, 0.56, 0.22, '#141a2e');
    box(fun, ax, 0.68, 0.84, 0.17, 0.19, 0.035, C.charcoal);
    box(fun, ax, 0.69, 0.862, 0.14, 0.14, 0.012, neon(accent, 0.85, 1.9));
    const controls = box(fun, ax, 0.535, 0.86, 0.21, 0.045, 0.13, C.slateLite);
    controls.rotation.x = -0.16;
    beam(fun, [ax - 0.045, 0.55, 0.88], [ax - 0.045, 0.61, 0.88], 0.009, C.metal);
    sphere(fun, ax - 0.045, 0.615, 0.88, 0.022, accent);
    cabinetButtons.push([ax + 0.025, 0.57, 0.895], [ax + 0.07, 0.57, 0.895]);
    box(fun, ax, 0.36, 0.837, 0.1, 0.1, 0.018, C.metalDark);
    box(fun, ax, 0.37, 0.85, 0.045, 0.012, 0.01, C.charcoal);
    box(fun, ax, 0.29, 0.84, 0.18, 0.04, 0.025, C.metal);
  }
  batch(fun, new THREE.CylinderGeometry(0.014, 0.014, 0.012, 12), C.neonPink, cabinetButtons);

  // Outdoor Stadium Running Track + Glass Gym Pavilion + Calisthenics Park
  box(fun, 1.08, 0.27, 0.28, 1.62, 0.08, 2.08, '#232c3e');
  const track = mesh(new THREE.TorusGeometry(0.72, 0.14, 12, 64), '#e05830', fun, 1.08, 0.35, 0.28);
  track.rotation.x = -Math.PI / 2;
  track.scale.x = 0.72;
  // Crisp white painted lane dividers
  for (const rOff of [-0.07, 0, 0.07]) {
    const lane = mesh(new THREE.TorusGeometry(0.72 + rOff, 0.008, 6, 64), C.white, fun, 1.08, 0.43, 0.28);
    lane.rotation.x = -Math.PI / 2;
    lane.scale.x = 0.72;
  }
  box(fun, 1.08, 0.443, 0.91, 0.39, 0.012, 0.025, C.white);
  const finishMarks = Array.from({ length: 10 }, (_, i) => [0.91 + i * 0.038, 0.45, 0.91 + (i % 2 ? 0.025 : 0)]);
  batch(fun, new THREE.BoxGeometry(0.035, 0.008, 0.025), C.charcoal, finishMarks);
  for (const x of [0.94, 1.2]) {
    const block = box(fun, x, 0.48, 0.75, 0.09, 0.045, 0.16, C.metalDark);
    block.rotation.x = -0.35;
  }

  // Gym Pavilion (back-right) + interior treadmill & dumbbell rack on cutaway
  building(fun, 1.14, -0.94, 0.96, 0.74, 1.24, C.charcoal, C.slate, { winA: C.neonOrange, winB: C.warmGlow });
  sign(fun, 'GYM', 1.14, 1.24, -0.54, 0.82, '#101820', C.neonOrange, '#ff7a3c88');
  const gymGlass = new THREE.Group();
  fun.add(gymGlass);
  cutaways.push({ mesh: gymGlass, id: 'hobbies' });
  box(gymGlass, 1.14, 0.86, -0.515, 0.82, 0.92, 0.018, glass(C.glass, 0.3));
  box(gymGlass, 1.64, 0.86, -0.94, 0.018, 0.92, 0.62, glass(C.glass, 0.3));
  batch(gymGlass, new THREE.BoxGeometry(0.025, 0.96, 0.03), C.metal,
    [[0.77, 0.86, -0.5], [1.14, 0.86, -0.5], [1.51, 0.86, -0.5]], brass);
  box(gymGlass, 1.14, 0.39, -0.5, 0.9, 0.035, 0.035, C.metal, brass);
  box(gymGlass, 1.14, 1.33, -0.5, 0.9, 0.035, 0.035, C.metal, brass);
  box(fun, 0.96, 0.38, -0.98, 0.28, 0.1, 0.5, C.slateLite);
  box(fun, 0.96, 0.435, -0.96, 0.21, 0.018, 0.4, C.charcoal);
  for (const x of [0.84, 1.08]) beam(fun, [x, 0.43, -0.8], [x, 0.68, -1.13], 0.012, C.metal, brass);
  box(fun, 0.96, 0.68, -1.16, 0.28, 0.22, 0.055, C.metalDark);
  box(fun, 0.96, 0.7, -1.125, 0.2, 0.12, 0.018, neon(C.neonOrange, 0.65, 1.5));
  box(fun, 1.36, 0.46, -0.98, 0.28, 0.055, 0.42, C.metalDark);
  for (const x of [1.25, 1.47]) box(fun, x, 0.55, -0.98, 0.035, 0.24, 0.42, C.metalDark);
  const dumbbells = [];
  for (let i = 0; i < 6; i++) dumbbells.push([1.36, 0.54 + (i % 2) * 0.13, -1.14 + Math.floor(i / 2) * 0.15, 0, 0, Math.PI / 2]);
  batch(fun, new THREE.CylinderGeometry(0.045, 0.045, 0.24, 12), C.metal, dumbbells, brass);

  // Outdoor Calisthenics Rig: Pull-up bar, dip bars, Olympic barbell with colored bumper plates & plyo box
  for (const x of [0.62, 1.54]) {
    box(fun, x, 0.72, 0.44, 0.055, 0.92, 0.055, C.charcoal);
    box(fun, x, 0.275, 0.44, 0.14, 0.035, 0.14, C.metalDark);
    cyl(fun, x, 1.16, 0.44, 0.045, 0.045, 0.04, C.gold, 16, brass);
  }
  box(fun, 1.08, 1.16, 0.44, 0.98, 0.05, 0.05, C.metal);
  for (const z of [0.57, 0.75]) {
    beam(fun, [0.7, 0.31, z], [0.7, 0.77, z], 0.022, C.charcoal);
    beam(fun, [1.46, 0.31, z], [1.46, 0.77, z], 0.022, C.charcoal);
    beam(fun, [0.7, 0.77, z], [1.46, 0.77, z], 0.022, C.metal);
  }
  // Weighted Olympic barbell resting on turf inside track
  cyl(fun, 1.08, 0.4, 0.12, 0.018, 0.018, 0.78, C.metal, 16).rotation.z = Math.PI / 2;
  for (const x of [0.77, 0.81, 1.35, 1.39]) {
    cyl(fun, x, 0.4, 0.12, 0.11, 0.11, 0.032, x < 1 ? '#e04e39' : C.neon, 20).rotation.z = Math.PI / 2;
  }
  for (const x of [0.73, 1.43]) cyl(fun, x, 0.4, 0.12, 0.035, 0.035, 0.035, C.gold, 16, brass).rotation.z = Math.PI / 2;
  box(fun, 1.08, 0.42, -0.18, 0.26, 0.22, 0.24, C.wood);
  box(fun, 1.08, 0.535, -0.18, 0.22, 0.012, 0.2, C.woodDark);
  for (const x of [1.01, 1.15]) box(fun, x, 0.545, -0.18, 0.04, 0.008, 0.12, C.charcoal);

  // Coastal Travel Lookout Deck + Brass Sightseeing Telescope (front-right shore)
  box(fun, 0.12, 0.25, 1.78, 0.72, 0.06, 0.52, C.woodDark);
  batch(fun, new THREE.BoxGeometry(0.065, 0.025, 0.5), C.wood,
    Array.from({ length: 10 }, (_, i) => [-0.195 + i * 0.07, 0.292, 1.78]));
  const railPosts = [[-0.21, 0.53, 1.56], [0.12, 0.53, 1.56], [0.45, 0.53, 1.56], [-0.21, 0.53, 1.99], [0.45, 0.53, 1.99]];
  batch(fun, new THREE.CylinderGeometry(0.018, 0.022, 0.48, 12), C.gold, railPosts, brass);
  beam(fun, [-0.21, 0.76, 1.56], [0.45, 0.76, 1.56], 0.018, C.goldLite, brass);
  beam(fun, [-0.21, 0.76, 1.56], [-0.21, 0.76, 1.99], 0.018, C.goldLite, brass);
  beam(fun, [0.45, 0.76, 1.56], [0.45, 0.76, 1.99], 0.018, C.goldLite, brass);
  cyl(fun, 0.12, 0.33, 1.88, 0.09, 0.12, 0.06, C.gold, 20, brass);
  cyl(fun, 0.12, 0.58, 1.88, 0.025, 0.04, 0.48, C.charcoal, 16);
  const scope = new THREE.Group();
  scope.position.set(0.14, 0.86, 1.92);
  scope.rotation.x = Math.PI / 2 - 0.18;
  fun.add(scope);
  cyl(scope, 0, 0, 0, 0.052, 0.065, 0.36, C.gold, 24, brass);
  cyl(scope, 0, 0.19, 0, 0.075, 0.075, 0.055, C.goldLite, 24, brass);
  cyl(scope, 0, 0.222, 0, 0.058, 0.058, 0.012, glass('#8ed8e8', 0.7), 24);
  cyl(scope, 0, -0.205, 0, 0.028, 0.038, 0.055, C.charcoal, 20);
  cyl(scope, 0.075, -0.02, 0, 0.025, 0.025, 0.04, C.gold, 16, brass).rotation.z = Math.PI / 2;

  bigLabel(fun, 'STAY SHARP', 0.16, 2.48, -1.24, 2.55, C.neonOrange, '#1a1008');

  // =========================================================================
}
