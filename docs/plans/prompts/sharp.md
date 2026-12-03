# Phase 2: high-fidelity pass on `dist/districts/sharp.js`

Repo: static Three.js site in `dist/` with native ES modules. Serve with `bun run dev` (port 4173). Read `docs/plans/high-fidelity-3d-assets.md` for context.

**Scope: edit only `dist/districts/sharp.js`.** Import from `dist/world/builders.js` but do not change it. If you need a new helper, keep it local to your file.

District: Stay sharp: art-deco cinema (stepped crown, marquee and chase bulbs, red carpet and stanchions, seat and screen cutaway), neon arcade (rooftop D-pad and buttons, cabinet cutaway), running track and lanes, glass gym with treadmill and dumbbells, calisthenics rig, barbell, lookout deck and brass telescope.

Goal: make every landmark above clearly higher fidelity.
- Use real proportions, bevels and chamfers (the `RoundedBoxGeometry` and higher segment counts from phase 1).
- Add trim, seams, sub-parts and small believable details (bolts, vents, railings, window mullions, cables).
- Use material variety (metal, wood, glass, emissive) through the phase 1 materials.
- Keep the existing theme, the palette (`C.*`), each object's footprint and position, and the island layout.
- Keep every entry pushed into the `ctx` arrays (roofs, cutaways, animated parts) and every place id. Hover, picking, cutaways and animation must keep working.

Budget: no more than about 2× this district's current triangle count. Use `InstancedMesh` or merged geometry for anything repeated more than about 8 times. Use no external models or textures; canvas textures are allowed.

Done when:
1. The page loads with no console errors.
2. `bunx playwright screenshot --wait-for-timeout 5000 --viewport-size 1440,900 http://localhost:4173 docs/plans/after/sharp.png` shows the district intact and more detailed.
3. You have committed on your branch with the message `hf(sharp): high-fidelity pass`.
