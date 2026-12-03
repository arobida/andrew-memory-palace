## Phase 1: shared fidelity upgrades (one tab, before the districts)

These changes reach every district, so they go in first:

- Builders: add bevelled or rounded boxes (`RoundedBoxGeometry` from three/addons, vendored next to `OrbitControls.js`), raise the segment counts on `cyl`, `sphere` and `cone`, and give `palm`, `shrub` and `rock` more detail with some per-instance variation.
- Materials: switch to `MeshStandardMaterial`/`MeshPhysicalMaterial` with roughness and metalness, and add a `RoomEnvironment` PMREM env map for reflections. Add procedural canvas textures for wood, brushed metal, terracotta and stone.
- Lighting: soft shadows (`PCFSoftShadowMap`) on the key light, ACES tone mapping and sRGB output, and optional bloom on neon (`UnrealBloomPass`) behind a quality flag.
- Performance guard: `InstancedMesh` for repeated parts (pins, fins, lane lines, fence posts) and the existing `mobile()` check to lower quality on phones.

Check against the baseline: no console errors, and FPS stays within the budget (desktop ≥ 55 FPS, mid-range phone ≥ 30 FPS).

Scope: edit dist/world/builders.js, dist/app.js (renderer/lights only) and vendor files under dist/. Do not edit dist/districts/*. Keep every builder's signature. Done when the page loads with no console errors, a Playwright screenshot is saved to docs/plans/after/phase1.png, and you commit on the high-fidelity branch.
