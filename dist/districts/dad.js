import * as THREE from '../assets/three.module.js';
import { C, island, building, mesh, box, bigLabel, cyl, neon, sphere, palm, shrub } from '../world/builders.js';

export function buildDad(ctx) {
  const { places, roofs } = ctx;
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
}
