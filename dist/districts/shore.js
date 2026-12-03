import * as THREE from '../assets/three.module.js';
import { C, material, mesh, neon, rnd, box, cyl, sphere, palm, rock } from '../world/builders.js';

const dummy = new THREE.Object3D();

function instances(parent, geometry, color, transforms, extra = {}) {
  const batch = new THREE.InstancedMesh(geometry, typeof color === 'string' ? material(color, extra) : color, transforms.length);
  transforms.forEach(({ p, r = [0, 0, 0], s = [1, 1, 1] }, i) => {
    dummy.position.set(...p);
    dummy.rotation.set(...r);
    dummy.scale.set(...s);
    dummy.updateMatrix();
    batch.setMatrixAt(i, dummy.matrix);
  });
  batch.castShadow = batch.receiveShadow = true;
  parent.add(batch);
  return batch;
}

function cable(parent, points, color = C.metalDark, radius = 0.006) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  return mesh(new THREE.TubeGeometry(curve, 8, radius, 4, false), color, parent);
}

function detailedBridge(a, b, idx, ctx) {
  const from = new THREE.Vector3(a.x, 0, a.z);
  const to = new THREE.Vector3(b.x, 0, b.z);
  const dir = new THREE.Vector3().subVectors(to, from).normalize();
  from.addScaledVector(dir, 2.08);
  to.addScaledVector(dir, -2.08);
  const g = new THREE.Group();
  const len = from.distanceTo(to);
  g.position.copy(from.clone().add(to).multiplyScalar(0.5));
  g.position.y = 0.1;
  g.rotation.y = Math.atan2(to.x - from.x, to.z - from.z);
  ctx.scene.add(g);

  box(g, 0, -0.075, 0, 0.82, 0.12, len, C.pcbDark);
  for (const x of [-0.4, 0.4]) {
    box(g, x, -0.055, 0, 0.055, 0.17, len, C.pcbEdge, { metalness: 0.25 });
    box(g, x, 0.22, 0, 0.025, 0.025, len, C.metal, { metalness: 0.75, roughness: 0.25 });
    box(g, x, 0.1, 0, 0.018, 0.018, len, C.metalDark);
    box(g, x * 0.94, 0.02, 0, 0.025, 0.035, len, neon(C.neon, 0.45, 1.4));
  }
  for (const x of [-0.22, 0, 0.22]) box(g, x, 0.005, 0, 0.07, 0.025, len - 0.08, C.gold, { metalness: 0.65, roughness: 0.3 });

  const count = Math.max(2, Math.floor(len / 0.48));
  const posts = [], pads = [], seams = [];
  for (let i = 0; i <= count; i++) {
    const z = -len / 2 + 0.12 + i * (len - 0.24) / count;
    for (const x of [-0.4, 0.4]) {
      posts.push({ p: [x, 0.11, z] });
      pads.push({ p: [x, -0.005, z] });
    }
    seams.push({ p: [0, -0.004, z] });
  }
  instances(g, new THREE.CylinderGeometry(0.018, 0.023, 0.23, 8), C.metal, posts, { metalness: 0.75 });
  instances(g, new THREE.CylinderGeometry(0.055, 0.055, 0.018, 12), C.goldLite, pads, { metalness: 0.65 });
  instances(g, new THREE.BoxGeometry(0.73, 0.015, 0.018), C.pcbEdge, seams);
  for (const z of [-len / 2 + 0.08, len / 2 - 0.08]) {
    box(g, 0, -0.14, z, 0.94, 0.09, 0.16, C.charcoal);
    for (const x of [-0.32, 0.32]) sphere(g, x, -0.09, z + 0.085, 0.022, C.goldLite);
  }
  const orb = mesh(new THREE.SphereGeometry(0.085, 12, 8), neon(idx % 2 ? C.neon : C.goldLite, 0.9, 2), g, 0, 0.12, 0);
  orb.castShadow = false;
  ctx.pulses.push({ orb, len: len - 0.25, phase: idx * 1.35, speed: 0.52 + (idx % 3) * 0.1 });
}

function sailGeometry(a, b, c, billow) {
  const positions = [], indices = [], rows = [];
  const n = 8;
  for (let i = 0; i <= n; i++) {
    rows[i] = [];
    for (let j = 0; j <= n - i; j++) {
      const u = i / n, v = j / n, w = 1 - u - v;
      rows[i][j] = positions.length / 3;
      positions.push(
        a[0] * w + b[0] * u + c[0] * v,
        a[1] * w + b[1] * u + c[1] * v,
        Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * billow
      );
    }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) {
    indices.push(rows[i][j], rows[i + 1][j], rows[i][j + 1]);
    if (j < n - i - 1) indices.push(rows[i + 1][j], rows[i + 1][j + 1], rows[i][j + 1]);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function sailboat(x, z, scale, hullColor, stripe, ctx, moored = false) {
  const g = new THREE.Group();
  g.position.set(x, -0.02, z);
  g.scale.setScalar(scale);
  ctx.scene.add(g);
  const hull = new THREE.Shape();
  hull.moveTo(0, -0.62);
  hull.bezierCurveTo(0.2, -0.45, 0.29, -0.2, 0.25, 0.32);
  hull.quadraticCurveTo(0.18, 0.48, 0, 0.5);
  hull.quadraticCurveTo(-0.18, 0.48, -0.25, 0.32);
  hull.bezierCurveTo(-0.29, -0.2, -0.2, -0.45, 0, -0.62);
  const hullGeo = new THREE.ExtrudeGeometry(hull, { depth: 0.13, bevelEnabled: true, bevelSize: 0.045, bevelThickness: 0.045, bevelSegments: 2, curveSegments: 8 });
  hullGeo.rotateX(Math.PI / 2);
  mesh(hullGeo, hullColor, g, 0, 0.11, 0, { roughness: 0.38, clearcoat: 0.55, clearcoatRoughness: 0.25 });
  box(g, 0, 0.105, 0.02, 0.41, 0.035, 0.7, C.wood);
  for (const side of [-1, 1]) {
    box(g, side * 0.235, 0.115, 0.08, 0.025, 0.055, 0.58, stripe, { roughness: 0.42 });
    cable(g, [[side * 0.22, 0.18, -0.25], [side * 0.25, 0.2, 0.12], [side * 0.18, 0.18, 0.38]], C.metal, 0.005);
  }
  box(g, 0, 0.18, 0.13, 0.29, 0.13, 0.32, C.white);
  box(g, 0, 0.255, 0.13, 0.32, 0.035, 0.35, stripe);
  for (const side of [-1, 1]) {
    box(g, side * 0.151, 0.205, 0.1, 0.012, 0.055, 0.19, material(C.glass, { roughness: 0.12, metalness: 0.35 }));
    cyl(g, side * 0.15, 0.18, -0.18, 0.026, 0.026, 0.065, C.metalDark, 10);
  }
  box(g, 0, 0.19, 0.296, 0.16, 0.052, 0.012, C.glass);
  cyl(g, 0, 0.71, -0.08, 0.012, 0.02, 1.22, C.metal, 12, { metalness: 0.8 });
  const boom = cyl(g, 0.24, 0.3, -0.08, 0.014, 0.014, 0.52, C.metalDark, 10);
  boom.rotation.z = Math.PI / 2;
  const sailMat = material('#f2fcff', { side: THREE.DoubleSide, roughness: 0.78 });
  const main = mesh(sailGeometry([0.025, 0.32], [0.025, 1.29], [0.51, 0.32], 0.1), sailMat, g, 0, 0, -0.08);
  main.rotation.y = -0.5;
  const jib = mesh(sailGeometry([-0.025, 0.29], [-0.025, 1.02], [-0.34, 0.29], 0.065), material('#dff7fb', { side: THREE.DoubleSide, roughness: 0.8 }), g, 0, 0, -0.08);
  jib.rotation.y = -0.5;
  for (const side of [-1, 1]) cable(g, [[0, 1.27, -0.08], [side * 0.055, 0.7, -0.04], [side * 0.21, 0.16, 0.22]], C.metalDark, 0.004);
  cable(g, [[0, 1.25, -0.08], [0, 0.7, -0.36], [0, 0.15, -0.57]], C.metalDark, 0.004);
  const ring = mesh(new THREE.TorusGeometry(0.065, 0.018, 6, 16), '#ff7a3c', g, -0.265, 0.19, 0.2);
  ring.rotation.y = Math.PI / 2;
  const railPosts = [];
  for (const side of [-1, 1]) for (const zz of [-0.28, 0, 0.3]) railPosts.push({ p: [side * (zz > 0.2 ? 0.18 : 0.23), 0.19, zz] });
  instances(g, new THREE.CylinderGeometry(0.005, 0.005, 0.13, 6), C.metal, railPosts);
  if (moored) cable(g, [[0.18, 0.15, 0.35], [0.34, 0.03, 0.55], [0.5, 0.12, 0.68]], C.woodDark, 0.009);
  ctx.boats.push({ g, x, z, phase: rnd() * 6 });
}

function detailedBuoy(x, z, ctx) {
  const g = new THREE.Group();
  g.position.set(x, -0.04, z);
  ctx.scene.add(g);
  cyl(g, 0, 0.06, 0, 0.14, 0.2, 0.2, '#d96b43', 20, { roughness: 0.42 });
  cyl(g, 0, 0.17, 0, 0.15, 0.15, 0.045, C.white, 20);
  cyl(g, 0, 0.22, 0, 0.09, 0.12, 0.08, '#d96b43', 20);
  cyl(g, 0, 0.29, 0, 0.065, 0.065, 0.06, C.charcoal, 16);
  const cage = [];
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    cage.push({ p: [Math.cos(a) * 0.065, 0.37, Math.sin(a) * 0.065] });
  }
  instances(g, new THREE.CylinderGeometry(0.008, 0.008, 0.18, 6), C.metalDark, cage);
  cyl(g, 0, 0.46, 0, 0.1, 0.1, 0.018, C.metal, 16);
  const top = sphere(g, 0, 0.4, 0, 0.052, neon(C.neonLime, 0.85, 2));
  top.castShadow = false;
  const reflector = box(g, 0, 0.53, 0, 0.1, 0.1, 0.018, C.metal);
  reflector.rotation.z = Math.PI / 4;
  ctx.twinkling.push({ mat: top.material, phase: rnd() * 6 });
}

export function buildShore(ctx) {
  const { places, scene, ripples, shoalMats } = ctx;
  places.slice(1).forEach((p, idx) => detailedBridge(places[0], p, idx, ctx));

  sailboat(-6.2, 5.75, 0.78, '#fff7ec', '#d96b43', ctx, true);
  sailboat(-8.6, 3.2, 0.9, C.white, '#1ec8d4', ctx);
  sailboat(3.5, 8.7, 0.85, C.white, '#e0b12a', ctx);
  sailboat(7.4, -8.1, 0.74, C.white, '#ff7a3c', ctx);
  sailboat(-5.4, -8.4, 0.72, C.white, '#2ef0d8', ctx);
  sailboat(9.5, 1.3, 0.82, C.white, '#d96b43', ctx);
  sailboat(-10.2, -2.1, 0.65, C.white, '#1ec8d4', ctx);

  detailedBuoy(-3.4, 4.9, ctx);
  detailedBuoy(3.6, 5.2, ctx);
  detailedBuoy(8.4, -2.5, ctx);

  const shimmer = [];
  for (let i = 0; i < 60; i++) {
    const x = (rnd() - 0.5) * 34, z = (rnd() - 0.5) * 30;
    if (places.some(p => Math.hypot(x - p.x, z - p.z) < 3.45)) continue;
    shimmer.push({ p: [x, -0.07, z], r: [0, -0.45, 0], s: [0.22 + rnd() * 0.42, 1, 1] });
  }
  const waves = instances(scene, new THREE.BoxGeometry(1, 0.008, 0.026), material('#c8f8f5', { roughness: 0.18, metalness: 0.25, transparent: true, opacity: 0.72 }), shimmer);
  waves.castShadow = false;
  ripples.push(waves);

  for (const [x, z, r] of [[-12.2, -7.2, 1.05], [-8.6, -12, 0.72], [11.6, -9.2, 0.95], [13.5, 5.4, 0.68], [-8.5, 10.4, 0.82], [9.2, 11, 0.58]]) {
    const g = new THREE.Group();
    g.position.set(x, -0.1, z);
    scene.add(g);
    const shoalMat = new THREE.MeshStandardMaterial({ color: C.shoal, roughness: 0.35, transparent: true, opacity: 0.42 });
    shoalMats.push(shoalMat);
    cyl(g, 0, -0.06, 0, r * 1.34, r * 1.4, 0.03, shoalMat, 32).castShadow = false;
    cyl(g, 0, -0.015, 0, r, r * 1.15, 0.22, C.sand, 32);
    cyl(g, 0, 0.11, 0, r * 0.82, r * 0.9, 0.12, C.grass, 32);
    const foam = mesh(new THREE.TorusGeometry(r * 1.13, 0.018, 4, 48), material('#dffcf5', { transparent: true, opacity: 0.62, roughness: 0.25 }), g, 0, 0.035, 0);
    foam.rotation.x = Math.PI / 2;
    foam.castShadow = false;
    const pebbles = [];
    for (let i = 0; i < 9; i++) {
      const a = i * Math.PI * 2 / 9 + rnd() * 0.18;
      pebbles.push({ p: [Math.cos(a) * r * 0.88, 0.1, Math.sin(a) * r * 0.88], r: [rnd(), rnd() * 3, 0], s: [0.09, 0.055, 0.075] });
    }
    instances(g, new THREE.DodecahedronGeometry(1, 0), C.rock, pebbles);
    palm(g, 0, 0, 0.72);
    rock(g, r * 0.75, 0.2, 0.11);
  }
}
