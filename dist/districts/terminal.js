import * as THREE from '../assets/three.module.js';
import { C, island, building, createCrtTexture, cyl, neon, sphere, bigLabel, cone, sign, box, screenTexture } from '../world/builders.js';

export function buildTerminal(ctx) {
  const { places, cutaways, twinkling, roofs } = ctx;
  // 4. Terminal — MAINFRAME COMMAND MONOLITH & MECHANICAL KEYCAP PLAZA
  // =========================================================================
  const term = island(places[3], 2.52, { tech: true, bulbColor: C.neonLime });

  // Towering Terminal Mainframe Monolith
  building(term, 0, -0.24, 1.56, 1.46, 2.86, '#121a26', '#0c141d', { winA: C.neonLime, winB: C.neon });

  // Large procedural live-styled Terminal Screen Facade on the monolith
  const termScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.26, 0.96),
    new THREE.MeshBasicMaterial({ map: createCrtTexture(), toneMapped: false })
  );
  termScreen.position.set(0, 2.1, 0.52);
  term.add(termScreen);
  cutaways.push({ mesh: termScreen, id: 'tools' });

  // Rooftop Telemetry Antenna Array + pulsing lime beacon
  const antGroup = new THREE.Group();
  antGroup.position.set(0, 3.24, -0.24);
  term.add(antGroup);
  cyl(antGroup, -0.42, 0.35, -0.25, 0.022, 0.035, 0.72, C.metal, 8);
  cyl(antGroup, 0.42, 0.25, -0.25, 0.022, 0.032, 0.52, C.metal, 8);
  const topBeacon = sphere(antGroup, -0.42, 0.74, -0.25, 0.07, neon(C.neonLime, 0.95, 2.2));
  twinkling.push({ mat: topBeacon.material, phase: 1.2 });
  roofs.push({ mesh: antGroup, y: antGroup.position.y, id: 'tools' });

  bigLabel(term, 'TERMINAL', 0, 3.72, 0.14, 2.35, C.neonLime, '#071612');

  // Distinct Stack Pavilions
  // Apple / SwiftUI pavilion — sleek silver cube with glowing coral Swift crystal wing
  building(term, 1.32, 0.56, 0.66, 0.62, 1.0, '#dce4ee', '#adb9c9', { winA: C.neonOrange, winB: C.neon, goldTrim: false });
  const swiftWing = cone(term, 1.32, 1.62, 0.56, 0.26, 0.38, neon(C.neonOrange, 0.7, 1.65), 4);
  swiftWing.rotation.z = -0.35;
  sign(term, 'swift', 1.32, 0.9, 0.91, 0.64, '#1b1d26', C.neonOrange, '#ff7a3c88');

  // Edge / Cloudflare & mise pod
  building(term, -1.28, 0.56, 0.62, 0.62, 1.02, C.slate, C.charcoal, { winA: C.neon, winB: C.neonOrange, goldTrim: false });
  sign(term, 'zsh', -1.28, 0.9, 0.91, 0.58, '#0b1414', C.neon);

  // Back tool towers (lazygit, zoxide, mise)
  const backTools = [['lazygit', -1.18, -1.0], ['zoxide', 1.18, -1.0], ['mise', 0, -1.28]];
  backTools.forEach(([name, tx, tz], i) => {
    building(term, tx, tz, 0.58, 0.56, 0.96 + i * 0.08, C.slate, C.charcoal, { winA: C.neonLime, winB: C.neon, goldTrim: false });
    sign(term, name, tx, 0.88 + i * 0.08, tz + 0.32, 0.58, '#0b1512', C.neon);
  });

  // 3D Sculpted Mechanical Keycap Courtyard (4 glowing keycaps on front plaza!)
  const keyLabels = ['⌘', '›_', '⇥', '↵'];
  keyLabels.forEach((lbl, i) => {
    const kx = -0.66 + i * 0.44;
    const kz = 1.18;
    // Neon switch underglow base
    box(term, kx, 0.25, kz, 0.34, 0.06, 0.34, neon(i % 2 ? C.neonLime : C.neon, 0.8, 1.85));
    // Sculpted beveled keycap top
    cyl(term, kx, 0.37, kz, 0.14, 0.19, 0.18, '#192432', 4).rotation.y = Math.PI / 4;
    sign(term, lbl, kx, 0.47, kz, 0.26, '#14202e', C.neonLime, '#b9ff4a66').rotation.x = -Math.PI / 2;
  });

  // Cutaway interior inside Terminal Monolith: illuminated command wall, triple-screen console + twin server racks
  box(term, 0, 0.3, -0.24, 1.32, 0.03, 1.2, '#10352f');
  box(term, 0, 0.32, 0.14, 1.1, 0.02, 0.05, neon(C.neonLime, 0.7, 1.6));
  const innerTermWall = new THREE.Mesh(
    new THREE.PlaneGeometry(1.18, 1.05),
    screenTexture(['$ bun run build', 'edge: 12ms OK', 'swift: signed', 'cli:  4 ready'], '#0a201d', '#b9ff4a')
  );
  innerTermWall.position.set(0, 1.55, -0.89);
  term.add(innerTermWall);
  box(term, 0, 0.56, -0.52, 1.02, 0.06, 0.38, C.metal);
  for (const [mx, ry] of [[-0.32, 0.22], [0, 0], [0.32, -0.22]]) {
    const sc = box(term, mx, 0.78, -0.58, 0.28, 0.24, 0.03, neon(C.neonLime, 0.9, 1.9));
    sc.rotation.y = ry;
  }
  box(term, -0.56, 1.05, -0.24, 0.24, 1.4, 0.42, '#172634');
  box(term, 0.56, 1.05, -0.24, 0.24, 1.4, 0.42, '#172634');
  for (let l = 0; l < 5; l++) {
    box(term, -0.43, 0.55 + l * 0.22, -0.24, 0.025, 0.055, 0.26, neon(l % 2 ? C.neonLime : C.neon, 0.95, 2.0));
    box(term, 0.43, 0.55 + l * 0.22, -0.24, 0.025, 0.055, 0.26, neon(l % 2 ? C.neon : C.neonLime, 0.95, 2.0));
  }

  // =========================================================================
}
