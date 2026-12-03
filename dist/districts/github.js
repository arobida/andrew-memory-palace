import * as THREE from '../assets/three.module.js';
import { C, island, building, sign, bigLabel, box, neon, sphere, mesh, cyl, screenTexture } from '../world/builders.js';

export function buildGithub(ctx) {
  const { places, roofs, spinners } = ctx;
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
  cyl(gh, -1.38, 1.58, -1.12, 0.22, 0.08, 0.34, neon(C.neonLime, 0.7, 1.6), 6); // token funnel crystal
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
}
