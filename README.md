# Inline-4 Diesel Engine: 3D Exploded Inspector

An interactive 3D model of a 4-stroke, common-rail inline-4 diesel. Pull it apart with a slider, see through the block, run the engine cycle, and click any part to learn what it does and how it fails.

**[Open the live version](https://overthetop.github.io/motors3d/)**

Everything is in one file, [`index.html`](index.html). All geometry is generated in code, so there are no model or texture files.

![Assembled engine](docs/assembled.jpg)

| Exploded with guides | X-ray with the cycle running |
|---|---|
| ![Exploded view](docs/exploded.jpg) | ![X-ray view](docs/xray.jpg) |

![Part inspector](docs/inspector.jpg)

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
| Drag / scroll / right-drag | Orbit / zoom / pan |
| Click a part | Select it, frame it and open the inspector |
| Click empty space, `Esc` | Clear the selection |
| `Space` | Play or pause auto explode |
| `X` | X-ray cutaway |
| `C` | Run the 4-stroke cycle |
| `G` | Dashed explode guides |
| `R` | Reset the camera |
| `1`–`5` | All, Rotating, Top End, Fuel & Air, Block & Cooling |
| `6` `7` `8` `9` | Pistons, crankshaft, injectors, intake and turbo |
| `←` `→` | Previous / next part |

To see the strokes inside the bores, keep the engine assembled and turn on **X-ray** and **Cycle**.

## What is modelled

A representative 2.0 L engine (81 × 95.5 mm, 16 valves, firing order 1-3-4-2), not a copy of a production one. There are 16 selectable parts: the block, crankshaft, bearing caps, pistons, rings, rods, head, valves, camshafts, injectors and rail, glow plugs, intake and turbo, exhaust manifold, timing drive and water pump, flywheel, and oil pan.

- Pistons and rods follow exact slider-crank motion. Cams turn at half speed, and the lobe shapes match the valve lift.
- Left out for clarity: valve cover, front timing cover, intercooler, high-pressure pump, oil pump and head bolts.
- Pressures, temperatures and wear signs are typical values for learning. Use the manufacturer's data for repairs.

## How the code is organised

| Section | Role |
|---|---|
| `SCENE_CONFIG` | Dimensions, camera, damping and quality settings |
| `PARTS_CATALOG` | Explode vectors, focus views and all inspector text |
| `Kit`, `Materials`, `EngineCycle` | Geometry helpers, the shared shader, and pure kinematics |
| `AssemblyBuilder` | Builds one named `THREE.Group` per part, with its seat and explode data |
| `ExplosionController` | Slider, auto explode and guides |
| `CutawayController` | X-ray, filters, and clearing what hides the selected part |
| `CameraRig`, `InspectionUI`, `App` | Framing, panels and input, render loop |

To change a part's text or travel, edit its entry in `PARTS_CATALOG`.

## Performance

- Frames are drawn only when something changes. An idle page draws nothing.
- Repeated parts are instanced and the rest are merged by material. Shadows update only when parts move.
- Highlights and X-ray use one shared shader, with no post-processing.
- Pixel ratio is capped at 2 and drops automatically if frames run slow.

Measured with `npm run bench` at 1440 × 860:

| Measure | Result |
|---|---|
| Three.js download | 154 KB |
| Geometry build | about 230 ms |
| Parts at rest | 91 draw calls, 239k triangles |
| Parts moving, with shadows | 141 draw calls, 414k triangles |
| Script time per frame, median / 95th percentile | 1.3–2.6 ms / up to 4.1 ms |
| Hover detection, 95th percentile | 2.3 ms |

**About 60 FPS:** these figures come from a machine with no GPU, where drawing in software ran at only 2–4 FPS. Script time leaves most of the 16.7 ms frame budget free, but the frame rate on a real GPU has not been measured. To measure yours, open the page with `?bench=1`. It takes about 25 seconds and shows the results on screen.

| URL option | Effect |
|---|---|
| `?bench=1` | Run the benchmark on this device |
| `?stats=1` | Show live frame rate and draw calls |
| `?dpr=1` | Fix the pixel ratio |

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

The tests cover a clean start over `http://` and `file://`, zero drift after repeated explode cycles, a real mouse click on all 16 parts, Previous/Next, every shortcut, piston and valve clearance through the full 720° cycle, five screen sizes, and the failure screens. Run one group with, for example, `node tests/verify.mjs drift`. Use `HEADED=1 npm run bench` to benchmark in a real browser window.

## Contributing

Contributions are welcome through pull requests:

1. Fork the repository and create a branch.
2. Make your change and run `npm test`.
3. Open a pull request into `main`.

The repository owner reviews, approves and merges every pull request. Merging into `main` updates the live site.

## Troubleshooting

| Message | What to do |
|---|---|
| This page needs WebGL 2 | Update the browser and turn on hardware acceleration |
| The 3D library did not load | Check the connection, and allow `cdn.jsdelivr.net` in blockers or firewalls |
| The graphics context was lost | Wait a moment for it to recover, or reload |
