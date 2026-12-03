# Plan: higher-fidelity 3D assets

Branch: `high-fidelity`. Workers: Kimi CLI with model `kimi-code/k3.1-pro` on low thinking. Each worker runs in its own Rex tab.

## Where the assets live

Every 3D asset is procedural Three.js in `dist/app.js`. There are no GLB files.

| Area | Lines | Contents |
|---|---|---|
| Shared builders | 749–1289 | `material`, `neon`, `glass`, `mesh`, `box`, `cyl`, `sphere`, `cone`, `palm`, `shrub`, `rock`, `lamp`, `pcbPlate`, `island`, `building`, `sign`, `screenTexture`, `bigLabel`, `circuitBridge`, `boat`, `buoy`, `createOceanMaterial`, CRT texture |
| 1. @theafr: CPU hub and studio | 1291–1363 | |
| 2. GitHub: forge and repo landmarks | 1364–1445 | |
| 3. Career: hard drive, Marines plinth, lighthouse | 1446–1541 | |
| 4. Terminal: monolith and keycap plaza | 1542–1621 | |
| 5. Dad: villa, pier, garden | 1622–1702 | |
| 6. Stay sharp: cinema, arcade, track, gym | 1703–1784 | |
| Bridges, boats, buoys, outer islets | 1785–1826 | |
| Renderer, lights, `animate` | 1827+ | |

All of this sits in one 2,100-line file. Parallel agents editing it would conflict, so phase 0 splits it up first.

## Phase 0: split the file and record a baseline (one tab, run in sequence)

1. Move each district into `dist/districts/<name>.js` and export `build<Name>(scene, helpers)`. Move the shared builders into `dist/world/builders.js`. `makeCity()` then only calls the district functions. This step moves code without changing it. No bundler is needed because the page already loads native ES modules (`index.html:140`).
2. Take baseline screenshots of the overview and each district's close-up with Playwright, and save them to `docs/plans/baseline/`. Record the draw calls, triangle count and FPS from `renderer.info` on desktop and at a mobile viewport.
3. Check: the site loads (`bun run dev`, Lightpanda shows no console errors) and the screenshots match the pre-split render pixel for pixel. Commit the result.

## Phase 1: shared fidelity upgrades (one tab, before the districts)

These changes reach every district, so they go in first:

- Builders: add bevelled or rounded boxes (`RoundedBoxGeometry` from three/addons, vendored next to `OrbitControls.js`), raise the segment counts on `cyl`, `sphere` and `cone`, and give `palm`, `shrub` and `rock` more detail with some per-instance variation.
- Materials: switch to `MeshStandardMaterial`/`MeshPhysicalMaterial` with roughness and metalness, and add a `RoomEnvironment` PMREM env map for reflections. Add procedural canvas textures for wood, brushed metal, terracotta and stone.
- Lighting: soft shadows (`PCFSoftShadowMap`) on the key light, ACES tone mapping and sRGB output, and optional bloom on neon (`UnrealBloomPass`) behind a quality flag.
- Performance guard: `InstancedMesh` for repeated parts (pins, fins, lane lines, fence posts) and the existing `mobile()` check to lower quality on phones.

Check against the baseline: no console errors, and FPS stays within the budget (desktop ≥ 55 FPS, mid-range phone ≥ 30 FPS).

## Phase 2: districts in parallel (7 Rex tabs)

Each worker gets its own git worktree, so there are no write conflicts:

```sh
for d in theafr github career terminal dad sharp shore; do
  git worktree add /Users/arobida/Dev/Projects/amp-hf-$d -b hf/$d high-fidelity
  # interactive kimi (no -p) so the tab stays a live session we can steer
  # --interactive: kimi is only on PATH via ~/.zshrc
  b=$(rex run -s high-fidelity-changes --focus=false --interactive --json -- \
    zsh -c "cd /Users/arobida/Dev/Projects/amp-hf-$d && kimi -m kimi-code/k3.1-pro --auto" | sed -n 's/.*"\(block:[^"]*\)".*/\1/p')
  until rex capture -b "$b" | grep -q 'No session yet'; do sleep 1; done; sleep 3  # text sent before the input box is ready is lost
  rex send -b "$b" "Follow docs/plans/prompts/$d.md exactly."  # one line, so it can't submit early
  rex send-key -b "$b" Enter
done
```

Low thinking: the `kimi-code/k3.1-pro` override in `~/.kimi-code/config.toml` already sets `default_effort = 'low'`. Confirm this before launching, because the CLI has no effort flag.

Each prompt in `docs/plans/prompts/<d>.md` contains:

- Scope: edit only `dist/districts/<d>.js`. Use `dist/world/builders.js` without changing it.
- Goal: make every landmark listed in that district's section comments higher fidelity, with real proportions, bevels, trim, sub-parts and surface detail, while keeping the theme, the palette (`C.*`), the footprint and the positions. Interactive anchors and place IDs stay the same.
- Budget: no more than about 2× the baseline triangles for that district. Use instancing for repeated parts.
- Done when: the page loads with no console errors and a Playwright screenshot is saved to `docs/plans/after/<d>.png`, then the worker commits.

Watch the workers with `rex capture -b <block>` and `rex wait`.

## Phase 3: review and merge (Claude, in sequence)

For each `hf/<d>` branch:

1. Read the diff and confirm that only that district's file changed.
2. Run it with Lightpanda (no console errors), compare Playwright before and after screenshots, and check the triangle and FPS budget.
3. Send it back to the same Kimi tab with fixes (`kimi -S <session>`) or merge it into `high-fidelity`.

Finally, test the full scene on desktop and mobile (`dist/mobile-qa.html`), clean up the worktrees (`git worktree remove`), and open a PR.

## Out of scope

- Imported GLB models or a build step.
- New districts or layout changes.
- UI and HUD changes.

## Risks

- Mobile performance is the main risk. That is why the budget sits in every prompt and the quality flag exists.
- Phase 0 has to change nothing visible. If it does, every later comparison is misleading.
