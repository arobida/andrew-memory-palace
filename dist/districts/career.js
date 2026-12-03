import * as THREE from '../assets/three.module.js';
import { C, island, building, cyl, mesh, neon, box, sphere, sign, bigLabel, cone, screenTexture, material, glass } from '../world/builders.js';

function torus(parent, radius, tube, color, x, y, z, segments = 40) {
  const ring = mesh(new THREE.TorusGeometry(radius, tube, 6, segments), color, parent, x, y, z);
  ring.rotation.x = Math.PI / 2;
  return ring;
}

function instances(parent, geometry, mat, transforms) {
  const batch = new THREE.InstancedMesh(geometry, typeof mat === 'string' ? material(mat) : mat, transforms.length);
  const dummy = new THREE.Object3D();
  transforms.forEach(({ position, rotation, scale }, i) => {
    dummy.position.set(...position);
    dummy.rotation.set(...(rotation || [0, 0, 0]));
    dummy.scale.set(...(scale || [1, 1, 1]));
    dummy.updateMatrix();
    batch.setMatrixAt(i, dummy.matrix);
  });
  batch.castShadow = batch.receiveShadow = true;
  batch.instanceMatrix.needsUpdate = true;
  parent.add(batch);
  return batch;
}

export function buildCareer(ctx) {
  const { places, roofs, spinners, sways, beaconBeams } = ctx;
  // 3. Career — HARD DRIVE ARCHIVE, MARINES PLINTH & LIGHTHOUSE SPIRE
  // =========================================================================
  const car = island(places[2], 2.52, { bulbColor: C.goldLite });

  // Main Hard Drive Chassis
  building(car, 0, -0.22, 2.15, 1.72, 1.46, C.slate, '#3b455c', { winA: C.neon, winB: C.goldLite });
  box(car, 0, 0.31, 0.69, 1.92, 0.09, 0.06, C.metalDark);
  box(car, 0, 1.61, 0.655, 1.96, 0.055, 0.055, C.gold, { metalness: 0.72, roughness: 0.28 });
  for (const x of [-0.96, 0.96]) {
    box(car, x, 0.94, 0.655, 0.045, 1.22, 0.045, C.metalDark);
  }
  const chassisVents = Array.from({ length: 10 }, (_, i) => ({ position: [-0.66 + i * 0.147, 0.42, 0.692] }));
  instances(car, new THREE.BoxGeometry(0.075, 0.025, 0.018), C.charcoal, chassisVents);

  // Brushed aluminum Hard Drive Platter Assembly on roof
  const hddGroup = new THREE.Group();
  hddGroup.position.set(0, 1.84, -0.18);
  car.add(hddGroup);
  box(hddGroup, 0, 0, 0, 2.04, 0.075, 1.56, C.metalDark, { metalness: 0.8, roughness: 0.3 });
  box(hddGroup, 0, 0.035, 0, 1.94, 0.035, 1.46, C.charcoal, { metalness: 0.45, roughness: 0.38 });
  for (const x of [-1.005, 1.005]) box(hddGroup, x, 0.075, 0, 0.035, 0.09, 1.52, C.metal);
  for (const z of [-0.75, 0.75]) box(hddGroup, 0, 0.075, z, 2.02, 0.09, 0.035, C.metal);
  // Corner Torx mounting screws
  for (const [sx, sz] of [[-0.95, -0.72], [0.95, -0.72], [-0.95, 0.72], [0.95, 0.72]]) {
    cyl(hddGroup, sx, 0.105, sz, 0.065, 0.065, 0.035, C.metal, 16, { metalness: 0.9, roughness: 0.22 });
    const slotA = box(hddGroup, sx, 0.125, sz, 0.075, 0.008, 0.018, C.charcoal);
    const slotB = box(hddGroup, sx, 0.126, sz, 0.018, 0.008, 0.075, C.charcoal);
    slotA.rotation.y = slotB.rotation.y = Math.PI / 4;
  }
  // Spinning mirror platter with concentric etched magnetic data tracks
  const platterSpin = new THREE.Group();
  hddGroup.add(platterSpin);
  cyl(platterSpin, 0, 0.09, 0, 0.96, 0.96, 0.065, C.metal, 56, { metalness: 0.92, roughness: 0.16, clearcoat: 0.7, clearcoatRoughness: 0.12 });
  torus(platterSpin, 0.92, 0.014, C.metalDark, 0, 0.128, 0, 56);
  for (const [rad, col] of [[0.82, C.gold], [0.71, C.metalDark], [0.60, C.neon], [0.49, C.metalDark], [0.38, C.goldLite]]) {
    torus(platterSpin, rad, rad === 0.71 || rad === 0.49 ? 0.006 : 0.011, rad === 0.71 || rad === 0.49 ? col : neon(col, 0.35, 1.1), 0, 0.13, 0, 48);
  }
  cyl(platterSpin, 0, 0.15, 0, 0.22, 0.24, 0.13, C.charcoal, 24, { metalness: 0.6, roughness: 0.25 });
  cyl(platterSpin, 0, 0.225, 0, 0.11, 0.11, 0.025, C.metal, 24);
  box(platterSpin, 0, 0.242, 0, 0.26, 0.018, 0.045, C.gold);
  spinners.push({ obj: platterSpin, axis: 'y', speed: 0.85 });

  // Sweeping Actuator Read/Write Arm + voice coil housing + glowing laser read head
  const armPivot = new THREE.Group();
  armPivot.position.set(0.84, 0.17, 0.56);
  hddGroup.add(armPivot);
  cyl(armPivot, 0, 0, 0, 0.18, 0.2, 0.12, C.charcoal, 24);
  cyl(armPivot, 0, 0.07, 0, 0.1, 0.1, 0.035, C.metal, 24);
  const arm = box(armPivot, -0.44, 0.04, -0.26, 0.96, 0.045, 0.12, C.gold, { metalness: 0.72, roughness: 0.24 });
  arm.rotation.y = -0.52;
  const armInset = box(armPivot, -0.43, 0.067, -0.26, 0.55, 0.012, 0.045, C.charcoal);
  armInset.rotation.y = -0.52;
  for (const dz of [-0.055, 0.055]) {
    const head = box(armPivot, -0.84, 0.035, -0.48 + dz, 0.22, 0.025, 0.025, C.metal);
    head.rotation.y = -0.52;
  }
  const laserTip = sphere(armPivot, -0.9, 0.035, -0.54, 0.045, neon(C.neon, 0.95, 2.1));
  laserTip.castShadow = false;
  cyl(hddGroup, 0.82, 0.1, 0.48, 0.27, 0.27, 0.06, C.copper, 32, { metalness: 0.75, roughness: 0.3 });
  torus(hddGroup, 0.21, 0.025, C.charcoal, 0.82, 0.14, 0.48, 32);
  const ribbon = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.85, 0.12, 0.55), new THREE.Vector3(0.64, 0.15, 0.7), new THREE.Vector3(0.3, 0.1, 0.68)
  ]);
  mesh(new THREE.TubeGeometry(ribbon, 12, 0.025, 5, false), C.copper, hddGroup);
  ctx.actuatorArm = armPivot;
  roofs.push({ mesh: hddGroup, y: hddGroup.position.y, id: 'career' });

  bigLabel(car, 'CAREER', 0, 2.7, 0.1, 2.2, C.white, '#0f1a26');
  sign(car, 'HARD DRIVE', 0, 1.18, 0.72, 1.85, '#101a24', C.neon);

  // US MARINES Garrison Plinth (front-left) — crimson & dress-gold monument + flagpole
  box(car, -1.28, 0.31, 0.95, 1.02, 0.12, 0.88, C.charcoal);
  box(car, -1.28, 0.39, 0.95, 0.92, 0.22, 0.78, '#5a1419');
  box(car, -1.28, 0.72, 0.95, 0.72, 0.52, 0.58, C.crimson);
  box(car, -1.28, 1.0, 0.95, 0.82, 0.08, 0.68, C.gold, { metalness: 0.55, roughness: 0.36 });
  box(car, -1.28, 1.06, 0.95, 0.68, 0.06, 0.54, C.crimson);
  for (const y of [0.79, 0.9]) {
    for (const side of [-1, 1]) {
      const stripe = box(car, -1.28 + side * 0.125, y, 1.251, 0.3, 0.045, 0.025, C.goldLite, { metalness: 0.55, roughness: 0.3 });
      stripe.rotation.z = side * -0.58;
    }
  }
  for (const x of [-1.59, -0.97]) box(car, x, 0.72, 1.255, 0.025, 0.46, 0.025, C.gold);
  // Flagpole + fluttering crimson/gold pennant
  cyl(car, -1.62, 0.34, 0.75, 0.075, 0.09, 0.1, C.charcoal, 16);
  cyl(car, -1.62, 1.15, 0.75, 0.02, 0.025, 1.55, C.metal, 16);
  for (const y of [0.5, 1.55]) torus(car, 0.032, 0.009, C.gold, -1.62, y, 0.75, 16);
  sphere(car, -1.62, 1.95, 0.75, 0.05, C.goldLite);
  const pennant = new THREE.Group();
  pennant.position.set(-1.62, 1.76, 0.75);
  car.add(pennant);
  const flagShape = new THREE.Shape();
  flagShape.moveTo(0, 0.13);
  flagShape.lineTo(0.48, 0.09);
  flagShape.lineTo(0.36, 0);
  flagShape.lineTo(0.48, -0.09);
  flagShape.lineTo(0, -0.13);
  flagShape.closePath();
  mesh(new THREE.ShapeGeometry(flagShape), material(C.crimson, { side: THREE.DoubleSide, roughness: 0.82 }), pennant);
  box(pennant, 0.12, 0, 0.008, 0.16, 0.075, 0.012, C.goldLite);
  box(pennant, 0.015, 0, 0.012, 0.025, 0.25, 0.012, C.gold);
  sways.push({ obj: pennant, base: 0, amp: 0.14, phase: 0.5 });
  sign(car, 'US MARINES', -1.24, 0.57, 1.32, 1.05, '#6b1212', '#ffe6d0', '#e0b12a88');

  // Cloudflare / AWS Edge Tower (ADZZ, back-left)
  building(car, -1.45, -0.78, 0.64, 0.64, 1.25, C.charcoal, C.slate, { winA: C.neonOrange, winB: C.neon, goldTrim: false });
  box(car, -1.45, 0.29, -0.78, 0.78, 0.12, 0.78, C.metalDark);
  for (const x of [-1.75, -1.15]) box(car, x, 0.91, -0.442, 0.035, 1.18, 0.035, C.metalDark);
  for (const x of [-1.56, -1.45, -1.34]) box(car, x, 0.92, -0.433, 0.018, 1.05, 0.025, C.charcoal);
  const edgeRoof = new THREE.Group();
  edgeRoof.position.set(-1.45, 1.59, -0.78);
  car.add(edgeRoof);
  box(edgeRoof, 0, 0, 0, 0.58, 0.09, 0.58, C.metalDark);
  box(edgeRoof, 0, 0.09, 0, 0.34, 0.1, 0.34, C.charcoal);
  const coolingFins = Array.from({ length: 10 }, (_, i) => ({ position: [-0.22 + i * 0.049, 0.07, 0.296] }));
  instances(edgeRoof, new THREE.BoxGeometry(0.022, 0.12, 0.025), C.metal, coolingFins);
  roofs.push({ mesh: edgeRoof, y: edgeRoof.position.y, id: 'career' });
  cyl(car, -1.45, 1.85, -0.78, 0.025, 0.04, 0.62, C.metal, 16);
  for (const y of [1.7, 1.92]) cyl(car, -1.45, y, -0.78, 0.055, 0.055, 0.035, C.charcoal, 16);
  const edgeRing = torus(car, 0.24, 0.025, neon(C.neonOrange, 0.8, 1.9), -1.45, 1.82, -0.78, 32);
  edgeRing.rotation.z = 0.12;

  // Coastal Lighthouse Spire (Freelance · 55 -> 84 Lighthouse!) on outer east shore
  const lh = new THREE.Group();
  lh.position.set(1.75, 0.22, -0.65);
  car.add(lh);
  cyl(lh, 0, 0.08, 0, 0.38, 0.42, 0.16, C.rock, 24);
  cyl(lh, 0, 0.18, 0, 0.32, 0.35, 0.08, C.white, 24);
  cyl(lh, 0, 0.35, 0, 0.22, 0.3, 0.7, C.white, 24);
  cyl(lh, 0, 0.62, 0, 0.23, 0.25, 0.18, '#d95840', 24);
  cyl(lh, 0, 0.95, 0, 0.17, 0.22, 0.5, C.white, 24);
  box(lh, 0, 0.39, 0.278, 0.13, 0.25, 0.025, C.charcoal);
  box(lh, 0, 0.51, 0.283, 0.15, 0.025, 0.03, C.gold);
  for (const y of [0.77, 0.97]) {
    box(lh, 0, y, 0.205 - (y - 0.77) * 0.1, 0.09, 0.14, 0.025, glass(C.glass, 0.75));
    box(lh, 0, y, 0.222 - (y - 0.77) * 0.1, 0.012, 0.14, 0.015, C.metalDark);
  }
  cyl(lh, 0, 1.15, 0, 0.29, 0.29, 0.065, C.metalDark, 32);
  torus(lh, 0.27, 0.015, C.gold, 0, 1.28, 0, 40);
  const balconyPosts = Array.from({ length: 12 }, (_, i) => {
    const a = i / 12 * Math.PI * 2;
    return { position: [Math.cos(a) * 0.27, 1.215, Math.sin(a) * 0.27] };
  });
  instances(lh, new THREE.CylinderGeometry(0.011, 0.011, 0.14, 8), C.metalDark, balconyPosts);
  cyl(lh, 0, 1.28, 0, 0.17, 0.17, 0.24, glass(C.warmGlow, 0.36), 24);
  const lanternBars = Array.from({ length: 8 }, (_, i) => {
    const a = i / 8 * Math.PI * 2;
    return { position: [Math.cos(a) * 0.175, 1.28, Math.sin(a) * 0.175] };
  });
  instances(lh, new THREE.CylinderGeometry(0.012, 0.012, 0.25, 8), C.charcoal, lanternBars);
  cyl(lh, 0, 1.28, 0, 0.055, 0.07, 0.15, neon(C.warmGlow, 0.9, 2.2), 20);
  cone(lh, 0, 1.5, 0, 0.25, 0.24, '#c44632', 24);
  sphere(lh, 0, 1.63, 0, 0.035, C.goldLite);
  // Rotating light beam cone
  const beamGroup = new THREE.Group();
  beamGroup.position.set(0, 1.28, 0);
  lh.add(beamGroup);
  const beamMat = new THREE.MeshStandardMaterial({ color: C.warmGlow, emissive: C.warmGlow, emissiveIntensity: 0.7, transparent: true, opacity: 0.28, roughness: 0.2, depthWrite: false });
  const beam = new THREE.Mesh(new THREE.ConeGeometry(0.26, 1.2, 16, 1, true), beamMat);
  beam.rotation.z = Math.PI / 2;
  beam.position.x = 0.65;
  beamGroup.add(beam);
  beaconBeams.push(beamGroup);

  // DEV Archive Annex (front-right)
  building(car, 1.32, 0.88, 0.66, 0.72, 1.1, C.charcoal, C.slate, { winA: C.neonLime, winB: C.neon });
  box(car, 1.32, 0.31, 0.88, 0.8, 0.1, 0.86, C.metalDark);
  for (const x of [1.02, 1.62]) box(car, x, 0.85, 1.247, 0.03, 1.02, 0.03, C.gold);
  for (const x of [1.19, 1.43]) box(car, x, 0.85, 1.253, 0.018, 0.86, 0.02, C.metalDark);
  const devRoof = new THREE.Group();
  devRoof.position.set(1.32, 1.43, 0.88);
  car.add(devRoof);
  box(devRoof, 0, 0, 0, 0.52, 0.08, 0.56, C.charcoal);
  const devFins = Array.from({ length: 9 }, (_, i) => ({ position: [-0.2 + i * 0.05, 0.075, 0] }));
  instances(devRoof, new THREE.BoxGeometry(0.022, 0.09, 0.4), C.metalDark, devFins);
  box(devRoof, 0, 0.13, 0, 0.5, 0.025, 0.04, neon(C.neonLime, 0.35, 1.2));
  roofs.push({ mesh: devRoof, y: devRoof.position.y, id: 'career' });
  sign(car, 'DEV', 1.32, 0.78, 1.28, 0.68, '#0c1820', C.neonLime);

  // Cutaway interior inside Hard Drive HQ: illuminated timeline wall + racks
  box(car, 0, 0.95, -0.995, 1.7, 0.91, 0.055, C.charcoal);
  const tlWall = new THREE.Mesh(
    new THREE.PlaneGeometry(1.55, 0.78),
    screenTexture(['2024 ADZZ 200k+', '2019 LH 55->84', '2017 LENDIT API', '2004 USMC 12YR'], '#0c1824', '#f4d66e')
  );
  tlWall.position.set(0, 0.95, -0.96);
  car.add(tlWall);
  for (const x of [-0.81, 0.81]) box(car, x, 0.95, -0.94, 0.035, 0.88, 0.035, C.gold);
  box(car, -0.62, 0.62, -0.25, 0.34, 0.66, 0.44, '#111926');
  for (let i = 0; i < 5; i++) {
    box(car, -0.62, 0.39 + i * 0.115, -0.018, 0.28, 0.075, 0.025, C.slateLite);
    box(car, -0.51, 0.39 + i * 0.115, -0.002, 0.025, 0.018, 0.012, neon(i % 2 ? C.neon : C.neonLime, 0.4, 1.3));
  }
  box(car, 0.58, 0.52, -0.2, 0.58, 0.06, 0.34, C.wood);
  for (const x of [0.36, 0.8]) box(car, x, 0.38, -0.2, 0.045, 0.27, 0.26, C.metalDark);
  box(car, 0.58, 0.72, -0.28, 0.38, 0.3, 0.045, C.charcoal);
  const terminal = mesh(new THREE.PlaneGeometry(0.32, 0.23), screenTexture(['> ARCHIVE', 'READY_'], '#071a1b', C.neonLime), car, 0.58, 0.73, -0.253);
  terminal.castShadow = false;
  box(car, 0.58, 0.56, -0.08, 0.32, 0.025, 0.11, C.slateLite);

  // =========================================================================
}
