# Guide for coding agents

Engine Inspector is a single-page 3D viewer of engines that can be taken apart. Live at <https://overthetop.github.io/engine3d/>. `README.md` explains it to users; this file is for anyone changing the code.

## Commands

```bash
npm ci
npm start                        # http://localhost:8080
npm test                         # every check, every engine (several minutes)
npm test -- mechanics:vtwin      # one group on one engine
npm run bench -- vtwin           # draw calls, triangles, script time
```

Test groups: `load`, `mechanics`, `drift`, `select`, `controls`, `responsive`, `failure`, `language` (each takes `:<engine>`) and `switch`. A failed check saves a screenshot in `test-results/`. If Chromium is missing, run `npx playwright install chromium`.

## Hard rules

- **One file.** The app is `index.html`. No build step, framework, or extra runtime file.
- **No external assets.** Geometry, textures and icons are made in code. Three.js 0.180.0 from the CDN is the only download.
- **Zero drift.** At 0% every part is exactly at `assembledPos` / `assembledQuat`. Compute positions from the explode value; never add up increments.
- **Draw only on change.** Call `invalidate()` when something changes. An idle page must render nothing.
- **The user's hand wins.** A drag cancels any camera move.
- **Every part must be clickable,** and the 3D highlight, parts list and inspector must agree.
- **Zero console errors or warnings** from the app.
- **Honest claims.** Only quote performance numbers you measured, and say on what hardware. The test browser has no GPU, so its FPS says nothing about real devices.
- **Six languages, always complete.** Every text a person can see or hear from a screen reader exists in `en`, `bg`, `ja`, `zh`, `ar` and `de`. See [Text and languages](#text-and-languages).
- **No real brands,** logos or product names. Engines are representative designs.

## Code map

All in `index.html`, in this order:

| Section | Role |
|---|---|
| `LANGS` (in the head) | Languages, and which one to start in |
| `I18n` | Text lookup: `t(key)`, `I18n.engine(id)`, `I18n.part(engineId, partId)` |
| `SCENE_CONFIG` | Camera, damping, quality |
| `PARTS_CATALOG` | Per engine: part data and English inspector text |
| `ENGINES` | Per engine: name, specs, theme colors, filters, dimensions, builder |
| `Kit` | Geometry helpers: `lathe`, `cyl`, `ring`, `ext`, `plan`, `box`, `loft`, `tube`, `gear`, `bolt` |
| `Materials` | Finishes (`defs`) and the one shared shader |
| `EngineCycle` | Pure four-stroke math: piston, rod tilt, valve lift |
| `Part`, `AssemblyBuilder` | Shared part and engine set-up |
| `DieselBuilder`, `VTwinBuilder` | One method per part, plus `bore(c)` and `pose(phi, e)` |
| `ExplosionController`, `CutawayController`, `CameraRig`, `InspectionUI`, `App` | Shared behavior |
| `<script data-lang=…>` | One JSON block per language, after the main script |

Shared sections must not name a specific engine. If a new engine needs something different, add a field to `ENGINES` or the catalog and read that.

**Conventions**

- 1 unit = 100 mm. The crankshaft runs along Z at the origin, and +Y is up. Keep geometry within ±8 units on each axis, or `Kit.crease` breaks.
- Write geometry in engine coordinates. `Part` handles the pivot.
- `phi` is crank angle in degrees, 0–720. `e` is the explode amount, 0–1.
- `window.__engine` is the running app, for tests and debugging: `select(id)`, `setExplode(0..1)`, `setXray(on)`, `setCycle(on)`, `setGuides(on)`, `setEngine(id)`, `setLanguage(id)`.

## Text and languages

English engine text lives in `PARTS_CATALOG` and `ENGINES`. Interface text and all translations live in the `data-lang` blocks.

- **Never write visible text in code or HTML.** Use `t('key')`, or `data-text`, `data-label` (`aria-label`) and `data-tip` (`title`) on the element, and add the key to all six blocks. For an engine's text, use `I18n.engine(id)` or `I18n.part(...)`, not `p.name`.
- **Change all languages together.** An edit to an English text changes the other five in the same commit.
- **Translate the meaning, not the words.** Use the terms a mechanic in that language uses. Keep every figure, and use that language's decimal mark, units and quotation marks. Text that names a control must match its label.
- **Keep names short.** Tabs, filters, stroke names and dock buttons have little room.
- **Layout goes both ways.** Use logical CSS (`margin-inline`, `inset-inline-start`, `text-align: start`), `var(--flip)` for transforms and gradients, and the class `flip` for icons that point sideways. `App.layout()` gives real left and right insets.
- **System fonts only.** Each script has its own `html:lang()` font stack.
- A language change must not rebuild geometry or lose the selection, filter or explode position.
- Marks printed on the model with `p.label` are not translated.

**To add a language:** add it to `LANGS`, copy a `data-lang` block and translate it, add a font stack if the script needs one, add a line to the `noscript` text, and add it to `LANGUAGES` in `tests/verify.mjs` and to the README.

## Adding an engine

Use one lowercase id everywhere, such as `boxer`. Read `VTwinBuilder` first: it is the closest template.

### 1. Research and fix the numbers

Choose a typical engine of its kind. Settle bore, stroke, rod length, compression, valve timing, firing order and bank angle **before** modeling. Check that:

- displacement = π/4 × bore² × stroke × cylinders, and matches the specs shown
- `crankR` is half the stroke
- the firing gaps in `tdcOffset` add up to 720°

### 2. Register it

- **`ENGINES.boxer`:** copy the fields of an existing entry. `dims` must have `crankR`, `rodL`, `boreR`, `headY`, `pinToCrown`, `tdcOffset` (one per cylinder) and the valve angles `evoDeg`, `evcDeg`, `ivoDeg`, `ivcDeg`.
- **Filters:** use the subsystem ids `all`, `rotating`, `topend`, `fuel`, `block`. Labels may differ, but the colors and keys `1`–`5` depend on the ids.
- **`heroes`:** four part ids for keys `6`–`9`. The second must be `crank`.
- **Icon:** an SVG `<symbol id="i-boxer">`, 32 × 32, in the style of the others.
- **Theme:** a `body[data-engine=boxer]` CSS rule that is clearly different from the others, with readable contrast.

The tab, `#boxer` link, parts list, specs, stroke read-out and `E` key then work by themselves.

### 3. Write the catalog

Each part needs `id`, `name`, `subsystem`, `material`, `explode: [direction, distance, stage]`, `pivot`, `view: [azimuth, elevation]`, `hiddenBy`, and the text fields below.

| Flag | Use it for |
|---|---|
| `shell` | Housings that turn to glass in X-ray. At least three |
| `boreShell` | The part around the cylinders. Exactly one, also a `shell`; the colored gas shows through it |
| `reveal` | The fixed housing, if parts sit inside it |
| `internal` | Parts nobody can see while the engine is closed. They are then not drawn |
| `bank` | Parts that travel along each cylinder's own axis |
| `clear` | Parts to turn to glass when this one is selected and exploded (`hiddenBy` does it when assembled) |

**Explode layout:** exactly one part stays fixed, with distance 0. The others leave in the order a mechanic would remove them; use `stage` to delay inner layers. At 100% nothing should overlap or hide another part.

**Text:** plain English for a curious beginner, factual and specific.

| Field | Content | Length |
|---|---|---|
| `what` | What it is and where it sits | 15–35 words |
| `purpose` | What it does and where the forces or heat go | 20–45 words |
| `note` | What is special in *this* type of engine, ideally compared with another one on the page | 20–40 words |
| `wear` | Two or more `[symptom, likely cause]` pairs | One short line each |

**Translations:** add the engine to the `engines` section of all five translation blocks, with the same fields and part ids in the same order. The `language` test lists anything missing.

### 4. Build the parts

`build()` calls the method named after each part id. In it:

- `p.add(finish, ...geometry)` for static pieces. **Use this by default:** all finishes of a part merge into at most two meshes.
- `p.addBank(c, finish, ...)` for pieces that belong to one bank. Needs `dims.bankDeg`, and supports two banks.
- `p.instanced({ finish: [...] }, count)` for repeated pieces that move, such as pistons, valves and springs.
- `p.label(text, w, h, place)` for casting marks and stickers. Each costs a draw call, so use a few.
- `p.anchors` for the points that name labels attach to. Every part needs at least one.

Implement `bore(c)`, the matrix from a cylinder's own frame to the engine, and `pose(phi, e)`, which sets every moving part from `EngineCycle`. Allocate nothing per frame in `pose`: reuse cached matrices and vectors, and set `instanceMatrix.needsUpdate`. For instanced parts marked `bank`, pass `lateral(e, 1)` to `bore()` as `VTwinBuilder.pose` does, or they will not follow their cylinder when exploded.

### 5. Level of detail

Match the existing engines. They have 19 and 23 parts, at about 350k triangles.

- **All main systems:** housings, rotating parts, top end, valve drive, fuel or ignition, intake, exhaust, lubrication, starting and drive.
- **Real shapes:** pistons with ring grooves and pin bosses, rods with split caps and bolts, crank webs with counterweights, coils on springs, teeth on gears. Never a bare box or cylinder.
- **Small hardware:** bolts at flanges, gaskets, clamps, connectors, wiring, casting ribs and marks. Hoses and wires follow a believable route; where they leave the model, end them cleanly.
- **Chamfer every edge** that catches light. Sharp edges look fake.
- **Several finishes per part,** chosen from `Materials.defs`: cast, machined, forged, plated, rubber. Add a finish only if none fits.
- **Smooth where it shows:** more segments on large visible curves, fewer on small or hidden ones.
- **Parts must touch** what they bolt to. Nothing floats, and nothing passes through another part.
- **Moving parts must work:** gears mesh, belts and chains wrap their wheels, and cam lobe shapes match the valve lift.

**Budget per engine** (enforced by the `load` test):

| State | Draw calls | Triangles |
|---|---|---|
| At rest | ≤ 160 (today 71–83) | ≤ 450k |
| Moving, with shadows | ≤ 260 (today about 163) | – |

If you exceed it, merge more and cut hidden detail. Do not raise the limit.

### 6. Update the shared pieces

- **Tabs:** two engines nearly fill the tab bar on a 390 px phone. A third needs a layout change there.
- **`tests/verify.mjs`:** add the engine to `ENGINES` with its part count, title, heroes and expected strokes. In `mechanics()`, add its own check, or it will run the diesel's.
- **Description:** `description` in every `data-lang` block names the engines.
- **`README.md`:** the comparison table, parts list, figures from `npm run bench`, and three screenshots in `docs/`.
- CI needs no change. It runs every engine in the test list.

### 7. The mechanics check

Test the built geometry, not the formulas that made it. Over the full 720°, at least:

- piston crown clears the head, and valves clear the piston
- piston skirts clear the crank
- rods stay joined to crankpin and piston pin
- cam lobes match the valve lift
- top dead centers are at the intended angles

## Look at it

Tests cannot tell whether an engine looks right. Before you finish, take screenshots and look at them:

- [ ] every part selected, both assembled and exploded
- [ ] X-ray with the cycle running
- [ ] the whole engine at 0%, 50% and 100%
- [ ] desktop, tablet and phone sizes, with the inspector open and closed
- [ ] switching to and from every other engine
- [ ] every language, especially Arabic (mirrored) and German and Bulgarian (long words)

Common faults: floating or intersecting parts, a selected part hidden behind others, wrong finish, flickering surfaces, unreadable labels.

## Finishing a change

1. Run the groups you touched while working, then all of `npm test`.
2. After changes to geometry, shaders or rendering, run `npm run bench` and update the README figures.
3. Never skip, loosen or delete a check to make it pass. Find the cause.
4. Work on a branch and open a pull request into `main`. The `CI` check must pass, and the owner merges. Merging updates the live site.
5. Never force-push `main`, and keep secrets and personal email addresses out of the repository.
