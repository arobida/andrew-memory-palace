import * as THREE from '../assets/three.module.js';
import { C, island, building, box, sign, bigLabel, sphere, neon, cyl, mesh } from '../world/builders.js';

export function buildSharp(ctx) {
  const { places, roofs, twinkling } = ctx;
  // 6. Stay sharp — CINEMA HOUSE, ARCADE LOUNGE, STADIUM TRACK & GYM
  // =========================================================================
  const fun = island(places[5], 2.75, { bulbColor: C.neonOrange });

  // Retro-Neon Art-Deco Cinema House (MOVIES)
  building(fun, -1.04, -0.56, 1.42, 1.15, 1.5, C.plum, '#6d3c7e', { winA: C.neonPink, winB: C.warmGlow });
  // Art-Deco stepped roof crown
  const decoCrown = box(fun, -1.04, 1.98, -0.56, 0.86, 0.24, 0.72, '#572d68');
  roofs.push({ mesh: decoCrown, y: decoCrown.position.y, id: 'hobbies' });
  // Glowing marquee canopy + twinkling chase bulbs
  box(fun, -1.04, 1.18, 0.14, 1.38, 0.16, 0.34, '#240f30');
  sign(fun, 'MOVIES', -1.04, 1.54, 0.12, 1.4, '#240c32', C.neonPink, '#ff4fd899');
  for (let i = 0; i < 7; i++) {
    const mb = sphere(fun, -1.62 + i * 0.19, 1.18, 0.32, 0.042, neon(i % 2 ? C.warmGlow : C.neonPink, 0.95, 2.2));
    mb.castShadow = false;
    twinkling.push({ mat: mb.material, phase: i * 0.7 });
  }
  // Red carpet entrance + gold stanchions
  box(fun, -1.04, 0.24, 0.24, 0.44, 0.025, 0.48, '#b82534');
  for (const sx of [-1.28, -0.8]) cyl(fun, sx, 0.38, 0.36, 0.02, 0.025, 0.28, C.gold, 8);
  // Cinema cutaway interior: tiered crimson seats + glowing widescreen projection frame
  box(fun, -1.04, 0.96, -1.08, 1.06, 0.56, 0.04, neon('#a6f0ff', 0.75, 1.65));
  for (let row = 0; row < 3; row++) {
    box(fun, -1.04, 0.36 + row * 0.12, -0.68 + row * 0.24, 0.92, 0.14, 0.14, '#a8263d');
  }

  // Neon Arcade Lounge (GAMES)
  building(fun, -1.08, 0.94, 0.96, 0.84, 1.08, C.indigo, '#543c96', { winA: C.neon, winB: C.neonPink, goldTrim: false });
  sign(fun, 'GAMES', -1.08, 1.36, 1.4, 0.92, '#140e30', C.neon, '#2ef0d888');
  // Sculpted Rooftop D-Pad & Arcade Buttons Monument
  const dpad = new THREE.Group();
  dpad.position.set(-1.08, 1.54, 0.94);
  fun.add(dpad);
  box(dpad, -0.14, 0.06, 0, 0.32, 0.08, 0.11, C.charcoal);
  box(dpad, -0.14, 0.06, 0, 0.11, 0.08, 0.32, C.charcoal);
  cyl(dpad, 0.2, 0.06, -0.08, 0.065, 0.065, 0.08, neon(C.neonPink, 0.85, 1.9), 10);
  cyl(dpad, 0.28, 0.06, 0.08, 0.065, 0.065, 0.08, neon(C.neonLime, 0.85, 1.9), 10);
  roofs.push({ mesh: dpad, y: dpad.position.y, id: 'hobbies' });
  // Cutaway interior: 3 glowing arcade cabinets
  for (let a = 0; a < 3; a++) {
    const ax = -1.36 + a * 0.28;
    box(fun, ax, 0.56, 0.72, 0.2, 0.56, 0.22, '#141a2e');
    box(fun, ax, 0.68, 0.84, 0.15, 0.16, 0.03, neon(a === 1 ? C.neonPink : C.neon, 0.85, 1.9));
  }

  // Outdoor Stadium Running Track + Glass Gym Pavilion + Calisthenics Park
  box(fun, 1.08, 0.27, 0.28, 1.62, 0.08, 2.08, '#232c3e');
  const track = mesh(new THREE.TorusGeometry(0.72, 0.14, 8, 44), '#e05830', fun, 1.08, 0.35, 0.28);
  track.rotation.x = -Math.PI / 2;
  track.scale.x = 0.72;
  // Crisp white painted lane dividers
  for (const rOff of [-0.07, 0, 0.07]) {
    const lane = mesh(new THREE.TorusGeometry(0.72 + rOff, 0.01, 6, 40), C.white, fun, 1.08, 0.48, 0.28);
    lane.rotation.x = -Math.PI / 2;
    lane.scale.x = 0.72;
  }
  // Gym Pavilion (back-right) + interior treadmill & dumbbell rack on cutaway
  building(fun, 1.14, -0.94, 0.96, 0.74, 1.24, C.charcoal, C.slate, { winA: C.neonOrange, winB: C.warmGlow });
  sign(fun, 'GYM', 1.14, 1.24, -0.54, 0.82, '#101820', C.neonOrange, '#ff7a3c88');
  box(fun, 0.96, 0.42, -0.98, 0.24, 0.12, 0.46, C.slateLite); // treadmill deck
  box(fun, 0.96, 0.64, -1.16, 0.24, 0.34, 0.05, C.neonOrange); // console
  box(fun, 1.36, 0.46, -0.98, 0.26, 0.34, 0.16, C.metalDark); // dumbbell rack

  // Outdoor Calisthenics Rig: Pull-up bar, dip bars, Olympic barbell with colored bumper plates & plyo box
  box(fun, 1.54, 0.72, 0.44, 0.055, 0.92, 0.055, C.charcoal);
  box(fun, 0.62, 0.72, 0.44, 0.055, 0.92, 0.055, C.charcoal);
  box(fun, 1.08, 1.16, 0.44, 0.98, 0.05, 0.05, C.metal);
  // Weighted Olympic barbell resting on turf inside track
  cyl(fun, 1.08, 0.4, 0.12, 0.018, 0.018, 0.62, C.metal, 8).rotation.z = Math.PI / 2;
  cyl(fun, 0.84, 0.4, 0.12, 0.11, 0.11, 0.04, '#e04e39', 12).rotation.z = Math.PI / 2;
  cyl(fun, 1.32, 0.4, 0.12, 0.11, 0.11, 0.04, '#e04e39', 12).rotation.z = Math.PI / 2;
  box(fun, 1.08, 0.42, -0.18, 0.26, 0.22, 0.24, C.wood); // plyo box

  // Coastal Travel Lookout Deck + Brass Sightseeing Telescope (front-right shore)
  box(fun, 0.12, 0.25, 1.78, 0.72, 0.06, 0.52, C.wood);
  cyl(fun, 0.12, 0.56, 1.88, 0.025, 0.035, 0.56, C.charcoal, 8);
  const scope = cyl(fun, 0.14, 0.86, 1.92, 0.042, 0.052, 0.32, C.gold, 10, { metalness: 0.7, roughness: 0.25 });
  scope.rotation.x = Math.PI / 2 - 0.18;

  bigLabel(fun, 'STAY SHARP', 0.16, 2.48, -1.24, 2.55, C.neonOrange, '#1a1008');

  // =========================================================================
}
