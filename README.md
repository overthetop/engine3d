# Engine Inspector: 3D Exploded Engines

Three engines, modelled in 3D, that you can take apart in the browser: a common-rail **diesel inline-4**, an air-cooled **gasoline motorcycle V-twin** and a ten-metre **two-stroke ship diesel**. Pull them apart with a slider, see through the castings, run the engine cycle, and click any part to learn what it does and how it fails.

**Open the live version: [diesel](https://overthetop.github.io/engine3d/) · [V-twin](https://overthetop.github.io/engine3d/#vtwin) · [ship engine](https://overthetop.github.io/engine3d/#ship)**

The whole site is available in **English, Bulgarian, Japanese, Chinese (Simplified), Arabic and German**.

It is written in TypeScript with [Three.js](https://threejs.org). All geometry is generated in code, so there are no model or texture files.

| Diesel inline-4                                               | Motorcycle V-twin                                            | Ship two-stroke                                                  |
| ------------------------------------------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------- |
| ![Diesel, assembled](docs/diesel-assembled.jpg)               | ![V-twin, assembled](docs/vtwin-assembled.jpg)               | ![Ship engine, assembled](docs/ship-assembled.jpg)               |
| ![Diesel, exploded](docs/diesel-exploded.jpg)                 | ![V-twin, exploded](docs/vtwin-exploded.jpg)                 | ![Ship engine, exploded](docs/ship-exploded.jpg)                 |
| ![Diesel, X-ray with the cycle running](docs/diesel-xray.jpg) | ![V-twin, X-ray with the cycle running](docs/vtwin-xray.jpg) | ![Ship engine, X-ray with the cycle running](docs/ship-xray.jpg) |

![Part inspector](docs/inspector.jpg)

![The same page in Arabic, laid out right to left, and in Japanese](docs/languages.jpg)

## Run it locally

You need [Node.js](https://nodejs.org) 22.18 or newer, and a current browser with WebGL 2.

```bash
npm install
```

```bash
npm start
```

Then open <http://localhost:8080>. The page updates while you edit.

To host it yourself, run `npm run build` and upload the folder `dist` to any static host. It works in any subfolder. It needs a web server: opening `dist/index.html` by double-click does not work, because browsers do not load modules from files.

## Controls

| Input                      | Action                                                                                                                                                              |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Engine menu, `E`           | Switch engine                                                                                                                                                       |
| Globe menu                 | Change language                                                                                                                                                     |
| Drag / scroll / right-drag | Orbit / zoom / pan                                                                                                                                                  |
| Click a part               | Select it, frame it and open the inspector                                                                                                                          |
| Parts list                 | Hover a name to mark the part in 3D, click to select it                                                                                                             |
| Click empty space, `Esc`   | Clear the selection                                                                                                                                                 |
| `Space`                    | Play or pause auto explode                                                                                                                                          |
| `X`                        | X-ray cutaway                                                                                                                                                       |
| `C`                        | Run the engine cycle                                                                                                                                                |
| `G`                        | Dashed explode guides                                                                                                                                               |
| `R`                        | Reset the camera                                                                                                                                                    |
| `1`–`5`                    | All, rotating, top end, fuel (and air or spark), block (or cases and drive)                                                                                         |
| `6` `7` `8` `9`            | Diesel: pistons, crankshaft, injectors, intake and turbo. V-twin: cylinders, crankshaft, ignition, gearbox. Ship: pistons, crossheads, exhaust valves, turbocharger |
| `←` `→`                    | Previous / next part (reversed in Arabic)                                                                                                                           |
| `?`                        | Show all shortcuts                                                                                                                                                  |

To see the strokes inside the bores, keep the engine assembled and turn on **X-ray** and **Run**.

## What is modelled

All are representative designs, not copies of production engines.

|                  | Diesel inline-4                                       | Motorcycle V-twin                                | Ship two-stroke                                                                      |
| ---------------- | ----------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------ |
| Displacement     | 1,968 cc (81 × 95.5 mm)                               | 1,274 cc (96 × 88 mm)                            | 2,356 L (500 × 2,000 mm)                                                             |
| Layout           | 16 valves, twin belt-driven cams, turbo, water-cooled | 52° V, 2 pushrod valves per cylinder, air-cooled | 6 in line, crossheads, scavenge ports, 1 hydraulic exhaust valve per cylinder, turbo |
| Firing           | 1-3-4-2, every 180°                                   | Uneven, 308° then 412°                           | 1-5-3-4-2-6, every 60°                                                               |
| Selectable parts | 23                                                    | 19                                               | 26                                                                                   |

- **Diesel parts:** block, crankshaft, bearing caps, pistons, rings, rods, head, valves, camshafts, injectors and rail, glow plugs, intake and turbo, exhaust manifold, timing drive and water pump, flywheel, oil pan, valve cover, head gasket, accessory drive, high-pressure pump, EGR, oil pump, starter.
- **V-twin parts:** cases, crankshaft and flywheels, fork-and-blade rods, pistons, rings, finned cylinders, heads, valves and rockers, rocker covers, camshaft and pushrods, cam cover, oil pump and filter, throttle body and air cleaner, spark plugs and coil, exhaust, primary drive with clutch and alternator, primary cover, gearbox, starter.
- **Ship engine parts:** frame box with crosshead guides, bedplate, crankshaft, main and thrust bearings, connecting rods, crossheads, pistons with rods, stuffing boxes, cylinder frame, tie rods, liners with ports, covers, exhaust valves and their housings, camshaft, hydraulic valve drive, fuel pumps, fuel valves, starting air, scavenge air receiver and cooler, exhaust receiver, turbocharger and its rotor, chain drive, turning gear, galleries.
- Pistons and rods follow exact slider-crank motion. Cams turn at half speed, or at full speed in the two-stroke, and the lobe shapes match the valve lift. Every link of the ship engine's camshaft chain moves. V-twin pushrods and rockers move with the lobes.
- Left out for clarity: front timing cover and intercooler (diesel), oil lines to the tank and the full wiring loom (V-twin), and most of the piping and the galleries on the exhaust side (ship).
- The ship engine is drawn at 1:12.5 of the scale of the others. Distances in the inspector are real.
- Pressures, temperatures and wear signs are typical values for learning. Use the manufacturer's data for repairs.

## Languages

The page starts in your browser's language if it is one of the six, and in English otherwise. The globe menu changes it at any time and remembers the choice. Switching keeps the engine, selection, filter and explode position.

- To link to one language, add `?lang=` with `en`, `bg`, `ja`, `zh`, `ar` or `de`, for example <https://overthetop.github.io/engine3d/?lang=de#vtwin>.
- Arabic mirrors the whole layout. The engine itself is not mirrored.
- Marks on the engines, such as "TURBO" or "12 V", stay as they are, like castings and stickers on a real engine.
- Only system fonts are used, so nothing extra is downloaded.
- The translations were written with AI and have not been reviewed by native speakers. Corrections are welcome: see `src/engines/<engine>/text/` and `src/i18n/ui/`.

## How the code is organised

| Folder          | Role                                                                                         |
| --------------- | -------------------------------------------------------------------------------------------- |
| `src/app/`      | The app: state, commands and the render loop                                                 |
| `src/ui/`       | One class per panel, and the style sheets                                                    |
| `src/scene/`    | Camera, explosion, X-ray, outline and shading                                                |
| `src/engines/`  | One folder per engine: dimensions, parts, motion, colors and text in six languages           |
| `src/motion/`   | How engines run. Four-stroke and two-stroke cycles are included; an engine can bring its own |
| `src/modeling/` | Geometry helpers, finishes and the shared shader                                             |
| `src/i18n/`     | Language choice and the interface text                                                       |
| `tests/`        | Unit, engine and browser tests, and the benchmark                                            |

To change a part's text, edit `text/en.ts` in the engine's folder and the five translations beside it. Its travel is in `catalog.ts`, its shape in `parts/`.

### Add another engine

1. Copy the structure of an engine folder, such as `src/engines/vtwin`. For an engine without cylinders, start from `tests/fixtures/motor`.
2. Add one line to `src/engines/registry.ts`. The menu entry, parts list, read-out and direct link follow from that.
3. Run `npm run types`. The compiler lists every part, text and translation that is still missing.
4. Add the expected values to `tests/engines/expected.ts`, and a test for its mechanics.

[`AGENTS.md`](AGENTS.md) has the full guide: required fields, level of detail, budgets and checks.

## Performance

- Frames are drawn only when something changes. An idle page draws nothing.
- Each engine and language is downloaded when first opened. An engine is built once, then kept, so switching back is immediate.
- Repeated parts are instanced, and all static finishes of a part share one mesh. Shadows update only when parts move.
- Internal parts are not drawn while the engine is closed.
- Highlights and X-ray use one shared shader. Contact shading is computed at half resolution.
- If frames run slow, contact shading turns off first, then the resolution drops. Pixel ratio is capped at 2.

Measured with `npm run bench` at 1440 × 860:

| Measure                           | Diesel                        | V-twin                        |
| --------------------------------- | ----------------------------- | ----------------------------- |
| First download, compressed        | 199 KB                        | 195 KB                        |
| Switching to it later             | 21 KB                         | 17 KB                         |
| Parts at rest                     | 83 draw calls, 346k triangles | 71 draw calls, 363k triangles |
| Parts moving, with shadows (peak) | 163 draw calls                | 154 draw calls                |
| Script time per frame, median     | 2.3–3.6 ms                    | 2.1–5.5 ms                    |
| Hover detection, 95th percentile  | 5.6 ms                        | 6.6 ms                        |

**About 60 FPS:** these figures come from a machine with no GPU, where drawing in software ran at only 1–2 FPS. Median script time leaves most of the 16.7 ms frame budget free, but the frame rate on a real GPU has not been measured. To measure yours, open the page with `?bench=1`. It measures the open engine, takes about 25 seconds and shows the results on screen.

| URL option                   | Effect                                                     |
| ---------------------------- | ---------------------------------------------------------- |
| `?bench=1`                   | Run the benchmark on this device                           |
| `?stats=1`                   | Show live frame rate and draw calls                        |
| `?dpr=1`                     | Fix the pixel ratio                                        |
| `?ao=0`                      | Turn contact shading off                                   |
| `?lang=bg`                   | Open in one language: `en`, `bg`, `ja`, `zh`, `ar` or `de` |
| `#diesel`, `#vtwin`, `#ship` | Open an engine directly                                    |

## Tests

```bash
npx playwright install chromium
```

```bash
npm test
```

| Command             | What it checks                                                                                                                                                                                                            |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run check`     | Types, lint rules and format                                                                                                                                                                                              |
| `npm run test:unit` | The shared code, module by module, and every engine: sound data, geometry within budget, complete text in six languages, and mechanics through the whole cycle                                                            |
| `npm run test:e2e`  | The page in a real browser: a mouse click on every part, all shortcuts, zero drift, switching, failure screens, layout at seven sizes in six languages, accessibility (axe), and pictures compared with the expected ones |
| `npm run coverage`  | Both together must run at least 90% of lines, statements, functions and branches                                                                                                                                          |

Run one file with `npm run test:e2e -- drift`. A failed browser test saves a screenshot in `test-results/`.

## Publishing

| Workflow                             | When                    | What it does                                                                                                                 |
| ------------------------------------ | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| [CI](.github/workflows/ci.yml)       | Every pull request      | Runs all of the above. The check named `CI` passes only if every job passes. Screenshots of failed tests are kept for 7 days |
| [Pages](.github/workflows/pages.yml) | Every merge into `main` | Builds the site, publishes it to GitHub Pages, then opens every engine at the live address                                   |

In a copy of this repository, set **Settings > Pages > Source** to **GitHub Actions** once. To publish again without a change, start the Pages workflow by hand.

## Contributing

Contributions are welcome through pull requests:

1. Fork the repository and create a branch.
2. Make your change and run `npm run check` and `npm test`.
3. Open a pull request into `main`. CI runs the tests again.

The repository owner reviews, approves and merges every pull request. Merging into `main` updates the live site.

## Troubleshooting

| Message                       | What to do                                           |
| ----------------------------- | ---------------------------------------------------- |
| This page needs WebGL 2       | Update the browser and turn on hardware acceleration |
| Part of the page did not load | Check the connection, then reload                    |
| The graphics context was lost | Wait a moment for it to recover, or reload           |
