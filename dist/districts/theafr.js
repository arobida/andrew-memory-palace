import * as THREE from '../assets/three.module.js';
import { C, island, building, box, cone, sign, cyl, neon, mesh, bigLabel, screenTexture, sphere } from '../world/builders.js';

export function buildTheafr(ctx) {
  const { places, roofs, spinners } = ctx;
  // 1. @theafr — CENTRAL PROCESSOR HUB & ARCHITECT'S STUDIO
  // =========================================================================
  const hub = island(places[0], 2.45, { bulbColor: C.neon });

  // Main CPU die housing (with cutaway front/side so interior studio opens cleanly!)
  building(hub, 0, 0, 1.75, 1.65, 1.12, C.charcoal, C.metal, { winA: C.neon, winB: C.goldLite, goldTrim: true });
  // Stepped silver IHS heat spreader lid + gold corner alignment triangle
  const ihs = box(hub, 0, 1.56, 0, 1.48, 0.16, 1.4, C.metal, { metalness: 0.65, roughness: 0.25 });
  const ihsCore = box(hub, 0, 1.66, 0, 0.92, 0.06, 0.86, C.charcoal);
  const cornerTri = cone(hub, -0.58, 1.67, 0.54, 0.11, 0.04, C.goldLite, 3);
  roofs.push(
    { mesh: ihs, y: ihs.position.y, id: 'about' },
    { mesh: ihsCore, y: ihsCore.position.y, id: 'about' },
    { mesh: cornerTri, y: cornerTri.position.y, id: 'about' }
  );
  sign(hub, '@theafr', 0, 1.15, 0.88, 1.55, '#0c1824', C.neon);

  // Dense peripheral gold CPU contact pins & SMD capacitors around all 4 edges
  for (let i = -3; i <= 3; i++) {
    box(hub, i * 0.25, 0.32, 1.04, 0.08, 0.08, 0.18, C.gold, { metalness: 0.6, roughness: 0.3 });
    box(hub, i * 0.25, 0.32, -1.04, 0.08, 0.08, 0.18, C.gold, { metalness: 0.6, roughness: 0.3 });
    box(hub, 1.08, 0.32, i * 0.24, 0.18, 0.08, 0.08, C.gold, { metalness: 0.6, roughness: 0.3 });
    box(hub, -1.08, 0.32, i * 0.24, 0.18, 0.08, 0.08, C.gold, { metalness: 0.6, roughness: 0.3 });
  }

  // Twin copper heat-pipes + finned anodized heatsink towers flanking the CPU
  for (const side of [-1, 1]) {
    const hx = side * 1.32;
    // Copper pipes arching out
    cyl(hub, side * 1.04, 1.05, -0.22, 0.055, 0.055, 1.25, C.copper, 10, { metalness: 0.65, roughness: 0.3 });
    cyl(hub, side * 1.04, 1.05, 0.22, 0.055, 0.055, 1.25, C.copper, 10, { metalness: 0.65, roughness: 0.3 });
    // Stacked heatsink cooling fins
    for (let f = 0; f < 6; f++) {
      box(hub, hx, 0.45 + f * 0.16, -0.1, 0.42, 0.04, 0.68, f % 2 ? C.metal : C.slateLite, { metalness: 0.5, roughness: 0.35 });
    }
    // Glowing cyan coolant spine
    box(hub, hx + side * 0.22, 0.85, -0.1, 0.035, 0.88, 0.1, neon(C.neon, 0.75, 1.8));
  }

  // Orbiting holographic data ring + central beacon spire above CPU
  const haloRing = mesh(new THREE.TorusGeometry(0.68, 0.035, 8, 32), neon(C.neon, 0.85, 1.9), hub, 0, 2.02, 0);
  haloRing.rotation.x = Math.PI / 2 - 0.18;
  haloRing.castShadow = false;
  spinners.push({ obj: haloRing, axis: 'z', speed: 0.9 });
  cyl(hub, 0, 1.95, 0, 0.04, 0.08, 0.58, C.metal, 10);
  bigLabel(hub, '@theafr', 0, 2.55, 0, 2.25, C.white, '#0b1622');

  // Flanking corner architect studios
  building(hub, -1.28, 1.02, 0.6, 0.58, 0.98, C.slate, C.charcoal, { winA: C.neon, winB: C.neonLime, acUnit: true });
  building(hub, 1.28, 1.02, 0.6, 0.58, 1.12, C.slate, C.charcoal, { winA: C.neonOrange, winB: C.neon });

  // Cutaway interior: Andrew's architect studio inside the CPU core
  box(hub, -0.1, 0.3, 0, 1.38, 0.03, 1.24, '#133140'); // studio rug
  box(hub, -0.22, 0.52, -0.32, 0.95, 0.06, 0.42, C.wood); // walnut desk
  box(hub, -0.62, 0.38, -0.32, 0.06, 0.28, 0.36, C.charcoal);
  box(hub, 0.18, 0.38, -0.32, 0.06, 0.28, 0.36, C.charcoal);
  // Dual curved code monitors with canvas screen
  const codeMat = screenTexture(['> smcli --dev', 'fn main() {', '  ship(idea);', '}'], '#081822', '#2ef0d8');
  const monL = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, 0.03), codeMat);
  monL.position.set(-0.36, 0.7, -0.4); monL.rotation.y = 0.18; hub.add(monL);
  const monR = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.24, 0.03), codeMat);
  monR.position.set(0.02, 0.7, -0.4); monR.rotation.y = -0.18; hub.add(monR);
  // Mechanical keyboard, warm desk lamp, mug, chair & mini server rack
  box(hub, -0.2, 0.56, -0.2, 0.34, 0.025, 0.12, C.metal);
  cyl(hub, 0.15, 0.59, -0.2, 0.04, 0.035, 0.08, '#e86b4a', 8); // coffee mug
  cyl(hub, -0.58, 0.66, -0.42, 0.015, 0.02, 0.26, C.gold, 6);
  sphere(hub, -0.54, 0.79, -0.38, 0.06, neon(C.warmGlow, 0.9, 2.0));
  box(hub, -0.2, 0.46, 0.15, 0.24, 0.06, 0.24, '#e06e4d'); // swivel chair seat
  box(hub, -0.2, 0.62, 0.25, 0.24, 0.28, 0.05, '#e06e4d'); // chair back
  box(hub, 0.52, 0.64, -0.42, 0.28, 0.72, 0.28, '#0f1622'); // server rack
  for (let l = 0; l < 4; l++) box(hub, 0.52, 0.42 + l * 0.14, -0.27, 0.18, 0.03, 0.02, neon(l % 2 ? C.neonLime : C.neon, 0.9, 1.9));

  // =========================================================================
}
