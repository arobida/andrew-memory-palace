import * as THREE from '../assets/three.module.js';
import { C, island, building, cyl, mesh, neon, box, sphere, sign, bigLabel, cone, screenTexture } from '../world/builders.js';

export function buildCareer(ctx) {
  const { places, roofs, spinners, sways, beaconBeams } = ctx;
  // 3. Career — HARD DRIVE ARCHIVE, MARINES PLINTH & LIGHTHOUSE SPIRE
  // =========================================================================
  const car = island(places[2], 2.52, { bulbColor: C.goldLite });

  // Main Hard Drive Chassis
  building(car, 0, -0.22, 2.15, 1.72, 1.46, C.slate, '#3b455c', { winA: C.neon, winB: C.goldLite });

  // Brushed aluminum Hard Drive Platter Assembly on roof
  const hddGroup = new THREE.Group();
  hddGroup.position.set(0, 1.84, -0.18);
  car.add(hddGroup);
  // Corner Torx mounting screws
  for (const [sx, sz] of [[-0.95, -0.72], [0.95, -0.72], [-0.95, 0.72], [0.95, 0.72]]) {
    cyl(hddGroup, sx, 0.04, sz, 0.06, 0.06, 0.06, C.metal, 6);
  }
  // Spinning mirror platter with concentric etched magnetic data tracks
  const platterSpin = new THREE.Group();
  hddGroup.add(platterSpin);
  cyl(platterSpin, 0, 0.05, 0, 0.98, 0.98, 0.07, C.metal, 40, { metalness: 0.78, roughness: 0.2 });
  for (const [rad, col] of [[0.84, C.gold], [0.64, C.neon], [0.44, C.goldLite]]) {
    const tr = mesh(new THREE.TorusGeometry(rad, 0.015, 6, 36), neon(col, 0.5, 1.35), platterSpin, 0, 0.095, 0);
    tr.rotation.x = Math.PI / 2;
  }
  cyl(platterSpin, 0, 0.12, 0, 0.22, 0.24, 0.12, C.charcoal, 16);
  box(platterSpin, 0, 0.19, 0, 0.26, 0.025, 0.05, C.gold); // visible spin key
  spinners.push({ obj: platterSpin, axis: 'y', speed: 0.85 });

  // Sweeping Actuator Read/Write Arm + voice coil housing + glowing laser read head
  const armPivot = new THREE.Group();
  armPivot.position.set(0.84, 0.14, 0.56);
  hddGroup.add(armPivot);
  cyl(armPivot, 0, 0, 0, 0.18, 0.2, 0.12, C.charcoal, 16);
  box(armPivot, -0.44, 0.02, -0.26, 0.96, 0.045, 0.12, C.gold, { metalness: 0.65, roughness: 0.28 }).rotation.y = -0.52;
  const laserTip = sphere(armPivot, -0.82, 0.01, -0.48, 0.055, neon(C.neon, 0.95, 2.1));
  laserTip.castShadow = false;
  ctx.actuatorArm = armPivot;
  roofs.push({ mesh: hddGroup, y: hddGroup.position.y, id: 'career' });

  bigLabel(car, 'CAREER', 0, 2.7, 0.1, 2.2, C.white, '#0f1a26');
  sign(car, 'HARD DRIVE', 0, 1.18, 0.72, 1.85, '#101a24', C.neon);

  // US MARINES Garrison Plinth (front-left) — crimson & dress-gold monument + flagpole
  box(car, -1.28, 0.36, 0.95, 0.92, 0.22, 0.78, '#5a1419');
  box(car, -1.28, 0.72, 0.95, 0.72, 0.52, 0.58, C.crimson);
  // Gold chevron stripes
  box(car, -1.28, 0.92, 1.25, 0.52, 0.05, 0.03, C.goldLite);
  box(car, -1.28, 0.82, 1.25, 0.52, 0.05, 0.03, C.goldLite);
  // Flagpole + fluttering crimson/gold pennant
  cyl(car, -1.62, 1.15, 0.75, 0.02, 0.025, 1.55, C.metal, 8);
  sphere(car, -1.62, 1.95, 0.75, 0.05, C.goldLite);
  const pennant = box(car, -1.42, 1.76, 0.75, 0.42, 0.24, 0.03, C.crimson);
  box(pennant, 0, 0, 0.02, 0.16, 0.08, 0.01, C.goldLite);
  sways.push({ obj: pennant, base: 0, amp: 0.14, phase: 0.5 });
  sign(car, 'US MARINES', -1.24, 0.62, 1.32, 1.05, '#6b1212', '#ffe6d0', '#e0b12a88');

  // Cloudflare / AWS Edge Tower (ADZZ, back-left)
  building(car, -1.45, -0.78, 0.64, 0.64, 1.25, C.charcoal, C.slate, { winA: C.neonOrange, winB: C.neon, goldTrim: false });
  cyl(car, -1.45, 1.85, -0.78, 0.025, 0.04, 0.62, C.metal, 8);
  const edgeRing = mesh(new THREE.TorusGeometry(0.24, 0.025, 6, 20), neon(C.neonOrange, 0.8, 1.9), car, -1.45, 1.82, -0.78);
  edgeRing.rotation.x = Math.PI / 2;

  // Coastal Lighthouse Spire (Freelance · 55 -> 84 Lighthouse!) on outer east shore
  const lh = new THREE.Group();
  lh.position.set(1.75, 0.22, -0.65);
  car.add(lh);
  cyl(lh, 0, 0.35, 0, 0.22, 0.3, 0.7, C.white, 14);
  cyl(lh, 0, 0.62, 0, 0.23, 0.25, 0.18, '#d95840', 14);
  cyl(lh, 0, 0.95, 0, 0.17, 0.22, 0.5, C.white, 14);
  cyl(lh, 0, 1.28, 0, 0.19, 0.19, 0.22, neon(C.warmGlow, 0.9, 2.2), 12); // lantern room
  cone(lh, 0, 1.5, 0, 0.23, 0.24, '#c44632', 12); // lighthouse dome cap
  // Rotating light beam cone
  const beamGroup = new THREE.Group();
  beamGroup.position.set(0, 1.28, 0);
  lh.add(beamGroup);
  const beamMat = new THREE.MeshStandardMaterial({ color: C.warmGlow, emissive: C.warmGlow, emissiveIntensity: 0.7, transparent: true, opacity: 0.28, roughness: 0.2 });
  const beam = new THREE.Mesh(new THREE.ConeGeometry(0.26, 1.2, 10, 1, true), beamMat);
  beam.rotation.z = Math.PI / 2;
  beam.position.x = 0.65;
  beamGroup.add(beam);
  beaconBeams.push(beamGroup);

  // DEV Archive Annex (front-right)
  building(car, 1.32, 0.88, 0.66, 0.72, 1.1, C.charcoal, C.slate, { winA: C.neonLime, winB: C.neon });
  sign(car, 'DEV', 1.32, 0.78, 1.28, 0.68, '#0c1820', C.neonLime);

  // Cutaway interior inside Hard Drive HQ: illuminated timeline wall + racks
  const tlWall = new THREE.Mesh(
    new THREE.PlaneGeometry(1.55, 0.78),
    screenTexture(['2024 ADZZ 200k+', '2019 LH 55->84', '2017 LENDIT API', '2004 USMC 12YR'], '#0c1824', '#f4d66e')
  );
  tlWall.position.set(0, 0.95, -0.96);
  car.add(tlWall);
  box(car, -0.62, 0.62, -0.25, 0.34, 0.66, 0.44, '#111926');
  box(car, 0.58, 0.52, -0.2, 0.58, 0.06, 0.34, C.wood);

  // =========================================================================
}
