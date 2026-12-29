# Engine Inspector: 3D Exploded Engines

Two engines, modelled in 3D, that you can take apart in the browser: a common-rail **diesel inline-4** and an air-cooled **gasoline motorcycle V-twin**. Pull them apart with a slider, see through the castings, run the engine cycle, and click any part to learn what it does and how it fails.

**Open the live version: [diesel](https://overthetop.github.io/engine3d/) · [V-twin](https://overthetop.github.io/engine3d/#vtwin)**

The whole site is available in **English, Bulgarian, Japanese, Chinese (Simplified), Arabic and German**.

Everything is in one file, [`index.html`](index.html). All geometry is generated in code, so there are no model or texture files.

| Diesel inline-4 | Motorcycle V-twin |
|---|---|
| ![Diesel, assembled](docs/diesel-assembled.jpg) | ![V-twin, assembled](docs/vtwin-assembled.jpg) |
| ![Diesel, exploded](docs/diesel-exploded.jpg) | ![V-twin, exploded](docs/vtwin-exploded.jpg) |
| ![Diesel, X-ray with the cycle running](docs/diesel-xray.jpg) | ![V-twin, X-ray with the cycle running](docs/vtwin-xray.jpg) |

![Part inspector](docs/inspector.jpg)

![The same page in Arabic, laid out right to left, and in Japanese](docs/languages.jpg)

## Run it locally

You need a current browser with WebGL 2 and an internet connection. Three.js 0.180.0 loads from `cdn.jsdelivr.net`.

**Simplest:** download `index.html` and double-click it.

**With a local server**, from the repository folder, use either of these and open <http://localhost:8080>:

```bash
python3 -m http.server 8080
```

```bash
npm start
```

There is no build step. To host it, upload `index.html` to any static host.

## Controls

| Input | Action |
|---|---|
| Engine tabs, `E` | Switch engine |
| Globe menu | Change language |
| Drag / scroll / right-drag | Orbit / zoom / pan |
| Click a part | Select it, frame it and open the inspector |
| Parts list | Hover a name to mark the part in 3D, click to select it |
| Click empty space, `Esc` | Clear the selection |
| `Space` | Play or pause auto explode |
| `X` | X-ray cutaway |
| `C` | Run the 4-stroke cycle |
| `G` | Dashed explode guides |
| `R` | Reset the camera |
| `1`–`5` | All, rotating, top end, fuel (and air or spark), block (or cases and drive) |
| `6` `7` `8` `9` | Diesel: pistons, crankshaft, injectors, intake and turbo. V-twin: cylinders, crankshaft, ignition, gearbox |
| `←` `→` | Previous / next part (reversed in Arabic) |
| `?` | Show all shortcuts |

To see the strokes inside the bores, keep the engine assembled and turn on **X-ray** and **Run**.

## What is modelled

Both are representative designs, not copies of production engines.

| | Diesel inline-4 | Motorcycle V-twin |
|---|---|---|
| Displacement | 1,968 cc (81 × 95.5 mm) | 1,274 cc (96 × 88 mm) |
| Layout | 16 valves, twin belt-driven cams, turbo, water-cooled | 52° V, 2 pushrod valves per cylinder, air-cooled |
| Firing | 1-3-4-2, every 180° | Uneven, 308° then 412° |
| Selectable parts | 23 | 19 |

- **Diesel parts:** block, crankshaft, bearing caps, pistons, rings, rods, head, valves, camshafts, injectors and rail, glow plugs, intake and turbo, exhaust manifold, timing drive and water pump, flywheel, oil pan, valve cover, head gasket, accessory drive, high-pressure pump, EGR, oil pump, starter.
- **V-twin parts:** cases, crankshaft and flywheels, fork-and-blade rods, pistons, rings, finned cylinders, heads, valves and rockers, rocker covers, camshaft and pushrods, cam cover, oil pump and filter, throttle body and air cleaner, spark plugs and coil, exhaust, primary drive with clutch and alternator, primary cover, gearbox, starter.
- Pistons and rods follow exact slider-crank motion. Cams turn at half speed, and the lobe shapes match the valve lift. V-twin pushrods and rockers move with the lobes.
- Left out for clarity: front timing cover and intercooler (diesel), and oil lines to the tank and the full wiring loom (V-twin).
- Pressures, temperatures and wear signs are typical values for learning. Use the manufacturer's data for repairs.

## Languages

The page starts in your browser's language if it is one of the six, and in English otherwise. The globe menu changes it at any time and remembers the choice. Switching keeps the engine, selection, filter and explode position.

- To link to one language, add `?lang=` with `en`, `bg`, `ja`, `zh`, `ar` or `de`, for example <https://overthetop.github.io/engine3d/?lang=de#vtwin>.
- Arabic mirrors the whole layout. The engine itself is not mirrored.
- Marks on the engines, such as "TURBO" or "12 V", stay as they are, like castings and stickers on a real engine.
- Only system fonts are used, so nothing extra is downloaded.
- The translations were written with AI and have not been reviewed by native speakers. Corrections are welcome: each language is a block marked `data-lang` near the end of `index.html`.

## How the code is organised

| Section | Role |
|---|---|
| `LANGS`, `I18n` | Language choice and text lookup. The translations are at the end of the file |
| `SCENE_CONFIG` | Camera, damping and quality settings |
| `PARTS_CATALOG` | Per engine: explode vectors, focus views and all English inspector text |
| `ENGINES` | Per engine: name, specs, colors, filters, dimensions, firing and builder |
| `Kit`, `Materials`, `EngineCycle` | Geometry helpers, the shared shader, and pure kinematics |
| `AssemblyBuilder` | Shared base: one named `THREE.Group` per part, with its seat and explode data |
| `DieselBuilder`, `VTwinBuilder` | The geometry and motion of each engine |
| `ContactShading` | Soft shading where surfaces meet |
| `ExplosionController` | Slider, auto explode and guides |
| `CutawayController` | X-ray, filters, and clearing what hides the selected part |
| `CameraRig`, `InspectionUI`, `App` | Framing, panels and input, render loop |

To change a part's text or travel, edit its entry in `PARTS_CATALOG`. If the text changes, update the five translations too.

### Add another engine

1. Add its parts to `PARTS_CATALOG` under a new id, such as `boxer`.
2. Write a builder class that extends `AssemblyBuilder`, with one method per part and the motion in `pose()`. `VTwinBuilder` is the closest example.
3. Add an entry with the same id to `ENGINES`, and an icon with the id `i-boxer`. The tab, parts list and `#boxer` link follow from that. Page colors go in a `body[data-engine=boxer]` CSS rule.
4. Add its text to each translation block.
5. Add the expected values to `ENGINES` in `tests/verify.mjs`, plus a mechanics check for its motion.

[`AGENTS.md`](AGENTS.md) has the full guide: required fields, level of detail, budgets and checks.

## Performance

- Frames are drawn only when something changes. An idle page draws nothing.
- Each engine is built when first opened, then kept, so switching back is immediate.
- Repeated parts are instanced, and all static finishes of a part share one mesh. Shadows update only when parts move.
- Internal parts are not drawn while the engine is closed.
- Highlights and X-ray use one shared shader. Contact shading is computed at half resolution.
- If frames run slow, contact shading turns off first, then the resolution drops. Pixel ratio is capped at 2.

Measured with `npm run bench` at 1440 × 860:

| Measure | Diesel | V-twin |
|---|---|---|
| Three.js download | 154 KB | 154 KB |
| This page, compressed with gzip | 165 KB, about half of it translations | the same file |
| Geometry build | about 350 ms | about 400–600 ms |
| Parts at rest | 83 draw calls, 346k triangles | 71 draw calls, 363k triangles |
| Parts moving, with shadows (peak) | 163 draw calls, 842k triangles | 162 draw calls, 818k triangles |
| Script time per frame, median | 2.1–3.4 ms | 2.1–4.3 ms |
| Script time per frame, 95th percentile | 2.7–6.1 ms | 2.9–16.6 ms |
| Hover detection, 95th percentile | 4.5 ms | 7.4 ms |

**About 60 FPS:** these figures come from a machine with no GPU, where drawing in software ran at only 1–2 FPS. Median script time leaves most of the 16.7 ms frame budget free, but the frame rate on a real GPU has not been measured. To measure yours, open the page with `?bench=1`. It measures the open engine, takes about 25 seconds and shows the results on screen.

| URL option | Effect |
|---|---|
| `?bench=1` | Run the benchmark on this device |
| `?stats=1` | Show live frame rate and draw calls |
| `?dpr=1` | Fix the pixel ratio |
| `?ao=0` | Turn contact shading off |
| `?lang=bg` | Open in one language: `en`, `bg`, `ja`, `zh`, `ar` or `de` |
| `#diesel`, `#vtwin` | Open an engine directly |

## Tests

```bash
npm install
```

```bash
npx playwright install chromium
```

```bash
npm test
```

The tests run on both engines and cover:

- a clean start over `http://` and `file://`, and the drawing budgets
- zero drift after repeated explode cycles
- a real mouse click on every part, Previous/Next, and every shortcut
- piston, valve, rod, cam and pushrod motion through the full 720° cycle
- switching engines, direct links and the parts list
- five screen sizes and the failure screens
- all six languages: no missing text, the same figures as in English, live switching, right-to-left layout, and nothing cut off at seven screen sizes

Run one group with `npm test -- drift`, or one group on one engine with `npm test -- drift:vtwin`. A failed check saves a screenshot in `test-results/`.

**On GitHub,** the [CI workflow](.github/workflows/ci.yml) runs all of this on every pull request. The check named `CI` passes only if every group passes. A failed run keeps its log and screenshots for 7 days.

## Contributing

Contributions are welcome through pull requests:

1. Fork the repository and create a branch.
2. Make your change and run `npm test`.
3. Open a pull request into `main`. CI runs the tests again.

The repository owner reviews, approves and merges every pull request. Merging into `main` updates the live site.

## Troubleshooting

| Message | What to do |
|---|---|
| This page needs WebGL 2 | Update the browser and turn on hardware acceleration |
| The 3D library did not load | Check the connection, and allow `cdn.jsdelivr.net` in blockers or firewalls |
| The graphics context was lost | Wait a moment for it to recover, or reload |
