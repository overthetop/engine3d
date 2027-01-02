# Guide for coding agents

Engine Inspector is a 3D viewer of engines that can be taken apart, live at <https://overthetop.github.io/engine3d/>. `README.md` explains it to users; this file is for anyone changing the code.

It is TypeScript and Three.js, built with Vite into static files. There is no server and no user interface framework.

## Commands

```bash
npm ci
npm start                               # http://localhost:8080, updates as you type
npm run check                           # types, lint and format
npm run test:unit                       # unit and engine tests, seconds
npm run test:e2e                        # browser tests, several minutes
npm run test:e2e -- select -g vtwin     # one file, one engine
npm run test:mobile                     # phones and tablets, a minute or two
npm test                                # all tests, then the coverage of both together
npm run bench -- vtwin                  # sizes, draw calls, script time
npm run format:fix
```

If Chromium is missing, run `npx playwright install chromium`. A failed browser test saves a screenshot in `test-results/`.

## Hard rules

- **No external assets.** Geometry, textures and icons are made in code. Nothing is downloaded from another site. Three.js stays at 0.180.0 and is the only runtime dependency.
- **Zero drift.** At 0% every part is exactly at `assembledPos` / `assembledQuat`. Compute positions from the explode value; never add up increments.
- **Draw only on change.** Call `invalidate()` when something changes. An idle page must render nothing.
- **The user's hand wins.** A drag cancels any camera move.
- **Every part must be clickable,** and the 3D highlight, parts list and inspector must agree.
- **Zero console errors or warnings** from the app.
- **Coverage of at least 90%** in lines, statements, functions and branches, unit and browser tests together. CI fails below that. Raise the limit, never lower it.
- **Works with fingers.** On a touch screen every control takes taps on at least 44 × 44 pixels, nothing depends on hovering, and no text is smaller than 11 pixels. The check `Mobile friendly` tests this on nine screens in all languages.
- **The published code is obfuscated,** without source maps. `vite.config.ts` does it, for `npm run build` only. Three.js and the translations are left out, and names in `HOT` stay readable because loops use them millions of times. If a new loop slows the start, add its names there.
- **Honest claims.** Only quote performance numbers you measured, and say on what hardware. The test browser has no GPU, so its FPS says nothing about real devices.
- **Six languages, always complete.** Every text a person can see or hear from a screen reader exists in `en`, `bg`, `ja`, `zh`, `ar` and `de`. See [Text and languages](#text-and-languages).
- **No real brands,** logos or product names. Engines are representative designs. The exceptions, by the owner's choice, are the names of the Tesla drive (`reardrive`), the BMW S54 (`bmw`), the BMW M47 (`m47`), the Audi 2.0 TFSI (`audi`), the Mercedes-Benz M264 (`m264`), the Volkswagen 1.5 TSI (`tsi`), the Volkswagen 2.0 TDI (`diesel`), the S&S V124 (`vtwin`), the AVDS-1790 (`tank`), the CFM56-7B (`jet`), the Volkswagen APP 310 (`electric`), the MAN B&W S50MC-C (`ship`) and the Fairbanks-Morse 38D8⅛ (`submarine`); never add their logos.

## Code map

| Folder                   | Role                                                                                                          | May import                            |
| ------------------------ | ------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `src/main.ts`, `boot.ts` | Start: language, WebGL check, then load the app and the first engine side by side                             | anything                              |
| `src/app/`               | `App` holds the state, carries out commands and draws frames. Loading engines, pointer, statistics            | `scene`, `ui`, `engines/types`, below |
| `src/ui/`                | One class per panel, and the style sheets. Reads `AppState`, calls `Commands`                                 | `i18n`, types of the rest             |
| `src/scene/`             | Camera, explosion, X-ray, outline, shading. `Viewer` ties them together                                       | `modeling`, `motion` types            |
| `src/engines/`           | `registry.ts` lists the engines. **One folder per engine**                                                    | `modeling`, `motion`                  |
| `src/motion/`            | `Motion`, the interface for how an engine runs. Four-stroke, two-stroke, piston and synchronous motor helpers | `modeling`                            |
| `src/modeling/`          | `Kit` (geometry helpers), finishes and shader, `Part`, `Assembly`, and `wiring.ts` with `harness/`            | `math.ts`                             |
| `src/i18n/`              | Languages, text lookup, and the interface text in `ui/`                                                       | nothing, types only                   |
| `tests/unit/`            | Shared code, module by module                                                                                 |                                       |
| `tests/engines/`         | What every engine must fulfill, and the mechanics of each                                                     |                                       |
| `tests/e2e/`             | The page in a real browser. `screenshots/` holds the expected pictures                                        |                                       |
| `tests/browser.ts`       | How the browser tests, the benchmark and the check of the live site start Chromium                            |                                       |
| `tests/fixtures/motor/`  | An engine without cylinders, never published. It proves that shared code needs none                           |                                       |

The linter enforces this order. Types may be imported from anywhere above, code may not.

An engine folder:

| File                   | Content                                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| `entry.ts`             | Id, icon, name in the engine menu, and how to load the rest. The only file in the first download |
| `index.ts`             | `defineEngine({...})`: colors, home view, heroes, motion, and a builder for every part           |
| `catalog.ts`           | Part data: explode path, pivot, view, what hides it                                              |
| `dims.ts`              | Dimensions and timing                                                                            |
| `parts/<id>.ts`        | One function that builds one part                                                                |
| `moving.ts`, `pose.ts` | The pieces that move, and where they are at any phase                                            |
| `text/<language>.ts`   | All text of the engine in one language                                                           |
| `theme.css`            | Colors of the page                                                                               |
| `wiring.ts`            | Sensors, actuators, their wires and the way of the cables. Optional, see below                   |

**Conventions**

- 1 unit = 100 mm. An engine too large for that sets `mmPerUnit`, and the inspector shows real distances. The crankshaft runs along Z at the origin, and +Y is up. Keep geometry within ±8 units on each axis, or `Kit.crease` breaks.
- Write geometry in engine coordinates. `Part` handles the pivot.
- `phase` is the angle of the motion in degrees; for a four-stroke engine, crank angle from 0 to 720. `explode` goes from 0 to 1.
- `window.__engine` is the running `App`, for tests and debugging.

## How to write code here

**Keep it simple.** The best change is the smallest one that reads well.

- Write what is needed now. No options, layers or helpers for a future that nobody asked for.
- Prefer a plain function. Use a class only for something that holds state over time.
- Copying three lines is better than a helper with four parameters. Extract when the third copy appears.
- Say why in a comment when the code cannot. Do not repeat what it says.
- A new dependency needs a strong reason. Ask the owner first.

**SOLID, in terms of this code**

- **One reason to change.** A file does one thing, and its name says what. A panel does not touch the scene, and an engine does not touch the page. The linter stops files over 450 lines and functions with more than 15 branches.
- **Open to extension.** A new engine is a new folder and one line in `registry.ts`. Shared code never names an engine and never asks which one it is. If an engine needs something new, add an optional field to `PartDefinition`, `EngineDefinition` or `Motion`, and handle it for all of them.
- **Substitutable.** Every engine passes the same tests in `tests/engines/contract.test.ts` and `tests/e2e/`. Nothing outside `crank.ts`, `piston.ts`, `four-stroke*.ts`, `two-stroke*.ts`, `gas.ts`, `flow.ts` and `cylinder-readout.ts` in `src/motion/` and the piston engines may assume cylinders, strokes or a crankshaft.
- **Small interfaces.** Panels receive `AppState` and `Commands`, not `App`. A function asks for the values it uses, not for the object that has them.
- **Depend on types, not on parts of the page.** Pass collaborators to the constructor. Code that computes takes numbers and returns numbers, so that a test needs no browser.

**TypeScript:** strict. No `any`, no `!`, no `@ts-ignore`. Let the compiler find what is missing: derive types from data with `as const satisfies`, as the catalogs do.

## Tests

- Every change comes with a test that fails without it. For a bug, write that test first.
- Test at the lowest level that can show the fault: math and state in `tests/unit`, geometry in `tests/engines`, and only what needs a page in `tests/e2e`.
- Test behavior, not private details. In the browser, act as a person does, with mouse and keys, and wait for a state, never for a time.
- Never skip, loosen or delete a check to make it pass. Find the cause.
- Tests of phones and tablets go in `tests/e2e/mobile.spec.ts` with the tag `@mobile`. They have their own check in CI, and the other browser tests leave them out.
- `npm run coverage` lists the lines that no test runs.
- After a change that is meant to look different, run `npm run test:e2e -- screenshots --update-snapshots` and look at the new pictures before you commit them.

## Text and languages

Interface text is in `src/i18n/ui/`, engine text in `src/engines/<id>/text/`. English defines the type, so a missing key does not compile. The page downloads only the language in use, and English for its error messages.

- **Never write visible text in code or HTML.** Use `t('key')`, or `data-text`, `data-label` (`aria-label`) and `data-tip` (`title`) on the element, and add the key to all six files.
- **Change all languages together.** An edit to an English text changes the other five in the same commit.
- **Translate the meaning, not the words.** Use the terms a mechanic in that language uses. Keep every figure, and use that language's decimal mark, units and quotation marks. Text that names a control must match its label.
- **Keep names short.** The engine menu, filters, stroke names and dock buttons have little room.
- **Layout goes both ways.** Use logical CSS (`margin-inline`, `inset-inline-start`, `text-align: start`), `var(--flip)` for transforms and gradients, and the class `flip` for icons that point sideways.
- **Font sizes come from the list in `base.css`,** `--text-xs` to `--text-h1`. A test refuses any other.
- **Hover styles go inside `@media (hover: hover)`,** or a button stays lit after a tap.
- **System fonts only.** Each script has its own `html:lang()` font stack.
- A language change must not rebuild geometry or lose the selection, filter or explode position.
- Marks printed on the model with `p.label` are not translated.

**To add a language:** add it to `LANGUAGES` in `src/i18n/languages.ts` and let `npm run types` show what is missing. Then add a font stack if the script needs one, a line in the `noscript` text, and the language in `tests/e2e/fixtures.ts` and the README.

## Adding an engine

Use one lowercase id everywhere, such as `boxer`. Closest example for a piston engine: `src/engines/audi`, `src/engines/m264`, `src/engines/bmw`, `src/engines/m47` or `src/engines/diesel` for a diesel, `src/engines/tsi` for one with very many parts and a timing belt, `src/engines/vtwin` for one with pushrods and air cooling, `src/engines/tank` for one with many separate cylinders, fans and shaft-driven cams, or `src/engines/ship` for a two-stroke or a very large one; for one with shafts and blades: `src/engines/jet`; for an electric motor with gears: `src/engines/electric`. Smallest complete example, without cylinders: `tests/fixtures/motor`.

### 1. Research and fix the numbers

Choose a typical engine of its kind and settle its dimensions and timing **before** modeling. For a piston engine, check that:

- displacement = π/4 × bore² × stroke × cylinders, and matches the specs shown
- `crankR` is half the stroke
- the firing gaps in `tdcOffset` add up to 720°

For any other engine, check the same kind of facts, such as speeds, ratios, blade or pole counts and power.

### 2. Create the folder

- **`entry.ts`:** id, name and note for the engine menu in six languages, and an icon on a 32 × 32 grid in the style of the others.
- **`theme.css`:** a `body[data-engine='boxer']` rule that is clearly different from the others, with readable contrast. The accessibility tests check it.
- **`index.ts`:** `defineEngine({...})`. `heroes` are four part ids for keys `6`–`9`; the second must be a `rotating` part, because the browser tests select it together with that filter. Set `bankDeg` only for a V engine with two banks.
- **Filters:** the subsystem ids are always `rotating`, `topend`, `fuel` and `block`, and all four must have parts. The engine's text gives them labels that fit, such as "Combustor" or "Windings".
- **`registry.ts`:** add the entry to `ENGINES`. The menu entry, `#boxer` link, parts list, specs, read-out and `E` key then work by themselves.

### 3. Write the catalog and text

`src/modeling/definition.ts` explains every field of a part.

| Flag        | Use it for                                                                                                                      |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `shell`     | Housings that turn to glass in X-ray. At least three                                                                            |
| `boreShell` | The part around the cylinders, also a `shell`; the colored gas shows through it. Exactly one in a piston engine, none in others |
| `reveal`    | The fixed housing, if parts sit inside it                                                                                       |
| `internal`  | Parts nobody can see while the engine is closed. They are then not drawn                                                        |
| `bank`      | Parts that travel along each cylinder bank's own axis                                                                           |
| `sides`     | Two halves that leave to +X and -X, such as doors on both sides of an engine. Build them with `p.addBank(0 or 1)`               |
| `clear`     | Parts to turn to glass when this one is selected and exploded (`hiddenBy` does it when assembled)                               |

An engine meant to help with repairs also fills in these. The inspector then shows a section "Repair":

| Field         | Content                                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------------------- |
| `removeFirst` | Catalog: the parts that come off before this one, in order                                              |
| `basis`       | Catalog: whether its shape is `published` by the maker, `partly` published or `estimated`               |
| `service`     | Text: facts from the maker's own documents. Never a torque, clearance or quantity without such a source |
| `repairNote`  | Text, once per engine: what the advice rests on, and what is missing                                    |

`compact: true` in the catalog draws a part in one go instead of two. `shadowless: true` leaves out the shadow of a small or hidden part, which saves two of its three draws. Use them only if an engine has so many parts that it exceeds the draw calls.

**Explode layout:** exactly one part stays fixed, with distance 0. The others leave in the order a mechanic would remove them; use `stage` to delay inner layers. At 100% nothing should overlap or hide another part.

**Text:** plain English for a curious beginner, factual and specific.

| Field     | Content                                                                                 | Length              |
| --------- | --------------------------------------------------------------------------------------- | ------------------- |
| `what`    | What it is and where it sits                                                            | 15–35 words         |
| `purpose` | What it does and where the forces or heat go                                            | 20–45 words         |
| `note`    | What is special in _this_ type of engine, ideally compared with another one on the page | 20–40 words         |
| `wear`    | Two or more `[symptom, likely cause]` pairs                                             | One short line each |

Then translate it into the other five languages. The compiler finds missing parts and fields; `text.test.ts` finds missing figures and text left in English.

### 4. Build the parts

Each file in `parts/` exports a function `(p, moving)`:

- `p.add(finish, ...geometry)` for static pieces. **Use this by default:** all finishes of a part merge into at most two meshes.
- `p.mesh(finish, geometry, p.addGroup(x, y, z))` for a piece that turns or shifts as a whole. Keep the group in `moving`.
- `p.addBank(c, finish, ...)` for pieces that belong to one cylinder bank.
- `p.instanced({ finish: [...] }, count)` for repeated pieces that move, such as pistons, valves and springs.
- `p.label(text, w, h, place)` for casting marks and stickers. Each costs a draw call, so use a few.
- `p.addHidden()` instead of `p.addGroup()` for pieces deep inside a part that is itself visible, such as vanes inside a case. Like `internal` parts, they are not drawn while the engine is closed.
- `p.anchors` for the points that name labels attach to. Every part needs at least one.

Look for a helper before you write a shape. `src/modeling/kit/` has rounded boxes, tubes, bolts, springs, gears and more. `Kit.boltAt` puts a bolt in its place, `Kit.holeOf` cuts any outline out of a shape, and `Kit.meshed` turns a gear so that its teeth fall into the gaps of the one that drives it. `src/motion/piston.ts` shapes and moves piston rings and skirts, and `crank.ts` says where a piston is. `src/modeling/chain.ts` lays a chain with real links around its wheels, `outside: true` for those on its back, `chain-guides.ts` makes its guides and tensioners, `toothed-belt.ts` does the same for a toothed belt, `serpentine.ts` for a ribbed belt that bends both ways, `starter-motor.ts` makes a starter, and `withFlow` in `src/motion/flow.ts` lets gas stream through the manifolds.

### 5. Make it move

- **`motion`:** use `fourStroke(dims, bore)` for a four-stroke engine, `twoStroke(cycle, chamber)` for a two-stroke one with ports, and `synchronousMotor(dims, axleRatio, period)` for an electric one. For anything else, implement `Motion` from `src/motion/types.ts`: speed, period, and what the read-out shows. `createEffect` draws what only shows while it runs, such as gas or a flame; `shinesThrough` in `src/motion/xray.ts` says when to show it. New read-out words and tones go in all six files of `src/i18n/ui/` and in `readout.css`.
- **`createPose(moving, parts)`** returns `(phase, explode) => void`, which places every moving piece. For upright cylinders in a row with four valves each and fingers below the camshafts, `inlinePose` in `src/motion/four-stroke-inline.ts` sets pistons, rods, rings and valves, and `lobeOutline` shapes the cams. `turning` in `wheels.ts` keeps the list of everything that turns with a fixed ratio. Allocate nothing in it per frame: reuse matrices and vectors, and set `instanceMatrix.needsUpdate`. Pass `lateral(explode, 1)` for instanced parts marked `bank`, as the V-twin does, or they will not follow their cylinder.

### 6. Wire it up

An engine with a wiring harness has the part `harness` and a `wiring.ts`; closest example: `src/engines/diesel`. The 3D harness, the harness layout, the wiring diagram, the pin tables and the `W` key all come from this one file, and an engine without it shows none of them. An older or mechanical engine gets only the few senders and gauges it would really have.

- **`devices`** starts with the `unit` that all wires lead to. A device has a kind, a body from `modeling/harness/shapes.ts`, a circuit symbol, a `spot` for every copy, and its wires in the order of its pins, as color and role. `B+` runs to the battery and `E` into the metal of the engine; everything else ends at the unit, sensors on plug X1, high voltage (`highVoltage`) on the screws X3, and the rest on X2. `hiddenBy` names the parts that turn to glass to show a device inside a housing.
- **`runs`** are the thick arms of the loom. The `lead` of each spot ends on one of them.
- In `index.ts`, build the part with `harness: (p) => buildHarness(p, wiring)` and pass on `wiring`. Remove wires and plugs that other parts already show, or name them with the shape `none`.
- **Text:** `text/wiring/<language>.ts` has a name, `what`, `signal` with typical figures, and `fault` for every device, up to 45 words each. Use `WiredText` for the type, so that a missing one does not compile. Keep names under 42 letters.
- **Test:** put the number of `devices` in `expected.ts`. `harness.test.ts` then finds cables that pass through a part, sensors that float, and cables that miss the loom.

### 7. Level of detail

Match the existing engines. Without the harness, `tsi` has 69 parts, `electric` 70, `reardrive` 77, `vtwin` 79, `tank` 80, `audi` 81, `bmw` and `diesel` 82, `jet` 83, `m47` and `ship` 84, `submarine` 90 and `m264` 117, at 350k to 450k triangles. All parts count, hidden ones too, so an engine with many cylinders needs few segments on each repeated piece. Large pieces count twice on the page, because contact shading draws them again: check `npm run bench`.

- **All main systems:** housings, rotating parts, top end, valve drive, fuel or ignition, intake, exhaust, lubrication, starting and drive.
- **Real shapes:** pistons with ring grooves and pin bosses, rods with split caps and bolts, crank webs with counterweights, coils on springs, teeth on gears. Never a bare box or cylinder.
- **Small hardware:** bolts at flanges, gaskets, clamps, connectors, wiring, casting ribs and marks. Hoses and wires follow a believable route; where they leave the model, end them cleanly.
- **Chamfer every edge** that catches light. Sharp edges look fake.
- **Several finishes per part,** chosen from `src/modeling/finishes.ts`: cast, machined, forged, plated, rubber. Add a finish only if none fits.
- **Surface detail comes from the finish:** grain, tool marks, worn edges (`edges`), and rust or heat colors (`patina`) in `finishes.ts`, not from extra geometry. Round pieces with a brushed finish get circular lathe marks by themselves, as long as each is a geometry of its own.
- **Smooth where it shows:** more segments on large visible curves, fewer on small or hidden ones.
- **Parts must touch** what they bolt to. Nothing floats, and nothing passes through another part.
- **Moving parts must work:** gears mesh, belts and chains wrap their wheels, and cam lobe shapes match the valve lift.

**Budget per engine** (enforced by the tests, in `tests/engines/expected.ts`):

| State                | Draw calls            | Triangles |
| -------------------- | --------------------- | --------- |
| At rest              | ≤ 160 (today 55–141)  | ≤ 450k    |
| Moving, with shadows | ≤ 260 (today 147–260) | –         |

If you exceed it, merge more and cut hidden detail. Do not raise the limit.

### 8. Test it

- **`tests/engines/expected.ts`:** part count, title, heroes and read-out. Every shared test then runs on the engine.
- **`tests/engines/boxer.test.ts`:** its mechanics. Test the built geometry with `measure.ts`, not the formulas that made it. For a piston engine, over the full 720°, at least:
  - piston crown clears the head, and valves clear the piston
  - piston skirts clear the crank
  - rods stay joined to crankpin and piston pin
  - cam lobes match the valve lift
  - top dead centers are at the intended angles
- For other engines, test what must hold there: rotors clear their housings, gears turn at the right ratio, blades do not touch the vanes.
- **Screenshots:** make the pictures for the new engine and look at them.

### 9. Update the shared pieces

- **Description:** `description` in every file of `src/i18n/ui/` names the engines.
- **`README.md`:** the comparison table, parts list, figures from `npm run bench`, and three screenshots in `docs/`.
- CI needs no change.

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

1. Run `npm run check` and the tests you touched while working, then all of `npm test`.
2. After changes to geometry, shaders or rendering, run `npm run bench` and update the README figures.
3. Work on a branch and open a pull request into `main`. The `CI` check must pass. Merging publishes the site and checks the live address; if that check fails, the last good version is published again, and `main` needs a fix.
   - **Pull requests of the owner** are approved by the `Approve` workflow. Turn on auto-merge (squash), and GitHub merges when `CI` passes.
   - **Pull requests of anybody else** need the owner's approval.
4. Never force-push `main`, and keep secrets and personal email addresses out of the repository.
5. Keep this file true. If a change makes a line here wrong, fix the line in the same pull request.
