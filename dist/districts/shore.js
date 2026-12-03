import * as THREE from '../assets/three.module.js';
import { C, circuitBridge, boat, buoy, rnd, box, palm, rock, cyl } from '../world/builders.js';

export function buildShore(ctx) {
  const { places, scene, ripples, shoalMats } = ctx;
  // CIRCUIT BRIDGES, BOATS, BUOYS, RIPPLES & OUTER ISLETS
  // =========================================================================
  places.slice(1).forEach((p, idx) => circuitBridge(places[0], p, idx));

  // Sailboats around the archipelago + moored sailboat by Dad's pier
  boat(-6.2, 5.75, 0.78, '#fff7ec', '#d96b43');
  boat(-8.6, 3.2, 0.9, C.white, '#1ec8d4');
  boat(3.5, 8.7, 0.85, C.white, '#e0b12a');
  boat(7.4, -8.1, 0.74, C.white, '#ff7a3c');
  boat(-5.4, -8.4, 0.72, C.white, '#2ef0d8');
  boat(9.5, 1.3, 0.82, C.white, '#d96b43');
  boat(-10.2, -2.1, 0.65, C.white, '#1ec8d4');

  buoy(-3.4, 4.9);
  buoy(3.6, 5.2);
  buoy(8.4, -2.5);

  // Subtle ocean shimmer ripples
  for (let i = 0; i < 60; i++) {
    const x = (rnd() - 0.5) * 34, z = (rnd() - 0.5) * 30;
    if (places.some(p => Math.hypot(x - p.x, z - p.z) < 3.45)) continue;
    const wave = box(scene, x, -0.07, z, 0.22 + rnd() * 0.42, 0.01, 0.032, '#c8f8f5');
    wave.rotation.y = -0.45;
    wave.castShadow = false;
    ripples.push(wave);
  }

  // Scenic satellite tropical islets with shoal rings
  for (const [x, z, r] of [[-12.2, -7.2, 1.05], [-8.6, -12, 0.72], [11.6, -9.2, 0.95], [13.5, 5.4, 0.68], [-8.5, 10.4, 0.82], [9.2, 11, 0.58]]) {
    const g = new THREE.Group();
    g.position.set(x, -0.1, z);
    scene.add(g);
    const shoalMat = new THREE.MeshStandardMaterial({ color: C.shoal, roughness: 0.35, transparent: true, opacity: 0.42 });
    shoalMats.push(shoalMat);
    cyl(g, 0, -0.06, 0, r * 1.34, r * 1.4, 0.03, shoalMat, 24).castShadow = false;
    cyl(g, 0, 0, 0, r, r * 1.15, 0.22, C.sand, 24);
    cyl(g, 0, 0.14, 0, r * 0.78, r * 0.9, 0.08, C.grass, 24);
    palm(g, 0, 0, 0.72);
    rock(g, r * 0.75, 0.2, 0.11);
  }}
