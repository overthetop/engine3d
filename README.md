# Engine Inspector: 3D Exploded Engines

[![Live site](https://img.shields.io/website?url=https%3A%2F%2Foverthetop.github.io%2Fengine3d%2F&label=live%20site&up_message=online&down_message=offline)](https://overthetop.github.io/engine3d/)
[![Publishing](https://img.shields.io/github/actions/workflow/status/overthetop/engine3d/pages.yml?branch=main&label=publishing&logo=github)](https://github.com/overthetop/engine3d/actions/workflows/pages.yml)
[![Checks of the latest pull request](https://img.shields.io/github/actions/workflow/status/overthetop/engine3d/ci.yml?event=pull_request&label=CI%20of%20latest%20PR&logo=githubactions&logoColor=white)](https://github.com/overthetop/engine3d/actions/workflows/ci.yml)
[![Test coverage of at least 90%, enforced by CI](https://img.shields.io/badge/coverage-%E2%89%A5%2090%25-brightgreen)](#tests)

[![Number of engines](https://img.shields.io/github/directory-file-count/overthetop/engine3d/src%2Fengines?type=dir&label=engines&color=orange)](#what-is-modelled)
[![Number of languages](https://img.shields.io/github/directory-file-count/overthetop/engine3d/src%2Fi18n%2Fui?type=file&extension=ts&label=languages&color=orange)](#languages)
[![Phones and tablets supported](https://img.shields.io/badge/phones%20and%20tablets-supported-orange)](#tests)
[![WebGL 2](https://img.shields.io/badge/WebGL-2-990000?logo=webgl)](#run-it-locally)

[![Three.js version](https://img.shields.io/github/package-json/dependency-version/overthetop/engine3d/three?label=Three.js&logo=threedotjs&color=blue)](https://threejs.org)
[![TypeScript version](https://img.shields.io/github/package-json/dependency-version/overthetop/engine3d/dev/typescript?label=TypeScript&logo=typescript&logoColor=white&color=blue)](https://www.typescriptlang.org)
[![Vite version](https://img.shields.io/github/package-json/dependency-version/overthetop/engine3d/dev/vite?label=Vite&logo=vite&color=blue)](https://vite.dev)
[![Vitest version](https://img.shields.io/github/package-json/dependency-version/overthetop/engine3d/dev/vitest?label=Vitest&logo=vitest&color=blue)](https://vitest.dev)
[![Playwright version](https://img.shields.io/github/package-json/dependency-version/overthetop/engine3d/dev/@playwright/test?label=Playwright&color=blue)](https://playwright.dev)
[![Node.js version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Foverthetop%2Fengine3d%2Fmain%2Fpackage.json&query=%24.engines.node&label=Node.js&logo=nodedotjs&logoColor=white&color=blue)](https://nodejs.org)

[![Last commit](https://img.shields.io/github/last-commit/overthetop/engine3d/main)](https://github.com/overthetop/engine3d/commits/main)
[![Commits per month](https://img.shields.io/github/commit-activity/m/overthetop/engine3d/main)](https://github.com/overthetop/engine3d/pulse)
[![Open issues](https://img.shields.io/github/issues/overthetop/engine3d)](https://github.com/overthetop/engine3d/issues)
[![Open pull requests](https://img.shields.io/github/issues-pr/overthetop/engine3d)](https://github.com/overthetop/engine3d/pulls)
[![Pull requests welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](#contributing)
[![License: all rights reserved](https://img.shields.io/badge/license-all%20rights%20reserved-lightgrey)](LICENSE)

Engines, modelled in 3D, that you can take apart in the browser: the **Volkswagen 2.0 TDI** diesel (EA288), the high-revving **BMW S54 straight six**, the **BMW M47** diesel of the 320d and X3, the turbocharged **Audi 2.0 TFSI** four-cylinder, the **Mercedes-Benz M264** of the GLE 350, the air-cooled **S&S V124 motorcycle V-twin**, the air-cooled, twin-turbo **AVDS-1790 V12** of the M60 tank, the **CFM56-7B turbofan** of the Boeing 737, the **Volkswagen APP 310** electric drive of the ID.3 and ID.4, a **Tesla rear drive unit**, the nine-metre-tall **MAN B&W S50MC-C two-stroke ship engine** and the opposed-piston **Fairbanks-Morse 38D8⅛** of submarines. Pull them apart with a slider, see through the castings, run them, and click any part to learn what it does and how it fails.

**Open the live version: [Volkswagen 2.0 TDI](https://overthetop.github.io/engine3d/) · [BMW S54](https://overthetop.github.io/engine3d/#bmw) · [BMW M47](https://overthetop.github.io/engine3d/#m47) · [Audi 2.0 TFSI](https://overthetop.github.io/engine3d/#audi) · [Mercedes-Benz M264](https://overthetop.github.io/engine3d/#m264) · [Volkswagen 1.5 TSI](https://overthetop.github.io/engine3d/#tsi) · [S&S V124](https://overthetop.github.io/engine3d/#vtwin) · [tank V12](https://overthetop.github.io/engine3d/#tank) · [CFM56-7B turbofan](https://overthetop.github.io/engine3d/#jet) · [Volkswagen APP 310](https://overthetop.github.io/engine3d/#electric) · [Tesla rear drive](https://overthetop.github.io/engine3d/#reardrive) · [MAN B&W S50MC-C ship engine](https://overthetop.github.io/engine3d/#ship) · [Fairbanks-Morse submarine diesel](https://overthetop.github.io/engine3d/#submarine)**

The whole site is available in **English, Bulgarian, Japanese, Chinese (Simplified), Arabic and German**.

It is written in TypeScript with [Three.js](https://threejs.org). All geometry is generated in code, so there are no model or texture files.

|                    | Assembled                                                     | Exploded                                                    | X-ray, running                                       |
| ------------------ | ------------------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------- |
| Volkswagen 2.0 TDI | ![Volkswagen 2.0 TDI, assembled](docs/diesel-assembled.jpg)   | ![Volkswagen 2.0 TDI, exploded](docs/diesel-exploded.jpg)   | ![Volkswagen 2.0 TDI, X-ray](docs/diesel-xray.jpg)   |
| BMW S54            | ![BMW S54, assembled](docs/bmw-assembled.jpg)                 | ![BMW S54, exploded](docs/bmw-exploded.jpg)                 | ![BMW S54, X-ray](docs/bmw-xray.jpg)                 |
| BMW M47            | ![BMW M47, assembled](docs/m47-assembled.jpg)                 | ![BMW M47, exploded](docs/m47-exploded.jpg)                 | ![BMW M47, X-ray](docs/m47-xray.jpg)                 |
| Audi 2.0 TFSI      | ![Audi 2.0 TFSI, assembled](docs/audi-assembled.jpg)          | ![Audi 2.0 TFSI, exploded](docs/audi-exploded.jpg)          | ![Audi 2.0 TFSI, X-ray](docs/audi-xray.jpg)          |
| Mercedes-Benz M264 | ![Mercedes-Benz M264, assembled](docs/m264-assembled.jpg)     | ![Mercedes-Benz M264, exploded](docs/m264-exploded.jpg)     | ![Mercedes-Benz M264, X-ray](docs/m264-xray.jpg)     |
| Volkswagen 1.5 TSI | ![Volkswagen 1.5 TSI, assembled](docs/tsi-assembled.jpg)      | ![Volkswagen 1.5 TSI, exploded](docs/tsi-exploded.jpg)      | ![Volkswagen 1.5 TSI, X-ray](docs/tsi-xray.jpg)      |
| S&S V124 V-twin    | ![S&S V124, assembled](docs/vtwin-assembled.jpg)              | ![S&S V124, exploded](docs/vtwin-exploded.jpg)              | ![S&S V124, X-ray](docs/vtwin-xray.jpg)              |
| Tank V12           | ![Tank V12, assembled](docs/tank-assembled.jpg)               | ![Tank V12, exploded](docs/tank-exploded.jpg)               | ![Tank V12, X-ray](docs/tank-xray.jpg)               |
| Jet turbofan       | ![Jet, assembled](docs/jet-assembled.jpg)                     | ![Jet, exploded](docs/jet-exploded.jpg)                     | ![Jet, X-ray](docs/jet-xray.jpg)                     |
| Volkswagen APP 310 | ![Volkswagen APP 310, assembled](docs/electric-assembled.jpg) | ![Volkswagen APP 310, exploded](docs/electric-exploded.jpg) | ![Volkswagen APP 310, X-ray](docs/electric-xray.jpg) |
| Tesla rear drive   | ![Tesla rear drive, assembled](docs/reardrive-assembled.jpg)  | ![Tesla rear drive, exploded](docs/reardrive-exploded.jpg)  | ![Tesla rear drive, X-ray](docs/reardrive-xray.jpg)  |
| MAN B&W S50MC-C    | ![MAN B&W S50MC-C, assembled](docs/ship-assembled.jpg)        | ![MAN B&W S50MC-C, exploded](docs/ship-exploded.jpg)        | ![MAN B&W S50MC-C, X-ray](docs/ship-xray.jpg)        |
| Submarine diesel   | ![Submarine diesel, assembled](docs/submarine-assembled.jpg)  | ![Submarine diesel, exploded](docs/submarine-exploded.jpg)  | ![Submarine diesel, X-ray](docs/submarine-xray.jpg)  |

![Part inspector](docs/inspector.jpg)

Every engine also has its **wiring harness**: every sensor and actuator in 3D, a harness layout and a wiring diagram.

![Harness layout of the Volkswagen 2.0 TDI, with every sensor numbered](docs/wiring-layout.jpg)

![Wiring diagram of the Volkswagen 2.0 TDI](docs/wiring-diagram.jpg)

![Harness layout of the BMW S54](docs/bmw-wiring.jpg)

![Harness layout of the BMW M47](docs/m47-wiring.jpg)

![Harness layout of the Audi 2.0 TFSI](docs/audi-wiring.jpg)

![Harness layout of the Mercedes-Benz M264](docs/m264-wiring.jpg)

![Harness layout of the Volkswagen 1.5 TSI](docs/tsi-wiring.jpg)

![Harness layout of the S&S V124](docs/vtwin-wiring.jpg)

![Harness layout of the tank V12](docs/tank-wiring.jpg)

![Harness layout of the jet turbofan](docs/jet-wiring.jpg)

![Harness layout of the MAN B&W S50MC-C](docs/ship-wiring.jpg)

![Harness layout of the submarine diesel](docs/submarine-wiring.jpg)

![Harness layout of the Volkswagen APP 310](docs/electric-wiring.jpg)

![Harness layout of the Tesla rear drive](docs/reardrive-wiring.jpg)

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

The build minifies all code and obfuscates the project's own: most names and texts are hidden behind a lookup, and no source maps are published. Three.js and the translations are only minified. To read the code in the browser's developer tools, use `npm start`.

## Controls

| Input                      | Action                                                                                                     |
| -------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Engine menu, `E`           | Switch engine                                                                                              |
| Globe menu                 | Change language                                                                                            |
| Drag / scroll / right-drag | Orbit / zoom / pan                                                                                         |
| Click a part               | Select it, frame it and open the inspector                                                                 |
| Parts list                 | Hover a name to mark the part in 3D, click to select it                                                    |
| Click empty space, `Esc`   | Clear the selection                                                                                        |
| `Space`                    | Play or pause auto explode                                                                                 |
| `X`                        | X-ray cutaway                                                                                              |
| `C`                        | Run the engine                                                                                             |
| `G`                        | Dashed explode guides                                                                                      |
| `W`                        | Harness layout, wiring diagram and details of every sensor, for engines with a harness                     |
| `R`                        | Reset the camera                                                                                           |
| `1`–`5`                    | All, rotating, top end, fuel (and air or spark), block (or cases and drive)                                |
| `6` `7` `8` `9`            | Four main parts of the engine, such as pistons, crankshaft, turbochargers and cooling fans on the tank V12 |
| `←` `→`                    | Previous / next part (reversed in Arabic)                                                                  |
| `?`                        | Show all shortcuts                                                                                         |

To see the strokes inside the bores, keep the engine assembled and turn on **X-ray** and **Run**. In the BMW S54 they also show the air on its way through the six intake funnels and the hot gas in the exhaust headers, and in the Audi, the Mercedes-Benz, the two Volkswagens and the BMW M47 the compressed air in the intake manifold and the exhaust on its way to the turbocharger. In the jet they show the air on its way around and through the core, and the flame. In the electric drives the same two buttons show the magnetic field: red teeth of the stator are north poles, blue ones south poles, and the rotor follows them. The Tesla drive also shows the cooling oil in gold and the currents in its three phase bars.

## What is modelled

All are representative designs, not copies of production engines. The Tesla rear drive is the 3DU unit of the Model 3 and Model Y. Its outer parts, seals and bolts follow Tesla's service manual, which is free at service.tesla.com; its rated power of 195 kW, 6 poles and the ratio of 9.04 follow Tesla's papers for the US authority EPA; its slots, teeth and modules follow published teardowns. Torque, top speed and dimensions without a published figure are estimates. The BMW S54 follows the dimensions and descriptions in BMW's training manual for the E46 M3, two BMW service bulletins and BMW's parts catalog, which gives the sizes of its bolts, seals and belts; shapes without a published figure are estimates. The Audi 2.0 TFSI follows Audi's training documents for the third generation of the EA888, in the 252 hp version of the 2017 A4 for the USA (engine code CYMC), in the same way. The Mercedes-Benz M264 is the 2.0 litre engine 264.920 of the 2020 GLE 350, 255 hp and 370 Nm. Its figures follow the specification sheet of Mercedes-Benz USA, and its systems the maker's workshop magazine StarTuned and bulletins published by the US road safety agency NHTSA. Its parts and many shapes follow the drawings of the Mercedes-Benz parts catalog and photos of a real engine, which show its electric coolant pump, two-piece oil pan, oil cooler, brackets and shields. Where these show no detail, it follows the maker's Introduction into Service Manual of its direct predecessor, the M274, and the text says so; tooth counts, the drive of the balance shafts, the rod length, the way of the hoses and dimensions without a published figure are estimates. The BMW M47 is the 150 hp version of the 2005 X3 2.0d and 320d (M47TU2D20, code 204D4). It follows BMW's press documents on this engine of 2001 and 2004, BMW service bulletins and the parts catalog of the X3, which also gives the sizes of its bolts, seals, bearings and belts; tooth counts, valve timing, the course of the main belt and shapes without a published figure are estimates. The Volkswagen 1.5 TSI is the evo2 engine of the full hybrid Golf and T-Roc of 2026, 170 hp together with its electric drive. Bore, stroke, valve angles and firing order are published. Its parts follow Volkswagen's press documents and a training manual for the version sold in the United States; their sizes, and the whole outside of the hybrid module, are estimates. The Volkswagen 2.0 TDI is the EA288 diesel of the 2015 model year for the USA, 150 hp (engine codes CRUA and CVCA, in the Golf, Jetta, Passat, Beetle and Audi A3). It follows Audi's training document 920143 on this engine, Audi's repair procedure 23Y9 for the exhaust of the 2015 A3, Volkswagen service bulletins and the maintenance schedule of the 2015 Jetta TDI, all published by the US road safety agency NHTSA; tooth counts, valve timing and shapes without a published figure are estimates. The V-twin is the S&S Cycle V124, a 124 cubic inch V-Series engine for motorcycle frames of 1984 to 1999, with S&S's VFI fuel injection. It follows the owner's manual 510-0365 and S&S's instruction sheets for its flywheels, crankcases, oil pump, cylinders, pushrods, rocker covers and fuel injection; shapes and tooth counts without a published figure are estimates. S&S sells it without a gearbox, primary drive, starter and exhaust, so those are examples of what a motorcycle adds. The tank engine is the AVDS-1790-2CA, the 750 hp diesel of the M60 tank. It follows the US Army's maintenance manual TM 9-2815-220-24 of December 2005, its parts manual TM 9-2815-220-24P and the specification MIL-DTL-62177E, all approved for public release; the distance of the cylinders, tooth counts, valve angles and shapes without a published figure are estimates. The jet is the CFM56-7B of the Boeing 737 Next Generation. Its main dimensions, stages, speeds, limits and gear ratios follow the type certificate data sheet E.004 of EASA. The fan follows the NTSB's report AAR-19/03, and the repair advice airworthiness directives of the FAA; the maker's manuals are not public, so the shapes inside, the numbers of blades and vanes apart from the 24 fan blades, and the places of many units are estimates. The Volkswagen APP 310 is the 150 kW rear drive of the ID.3 and ID.4, with the gearbox of code UMF. It follows Volkswagen's training booklets SSP 811213 and 891213, its recalls 93EA and 97ZZ and its maintenance schedule, published by the US road safety agency NHTSA, a study of the motor by RWTH Aachen University and a teardown by Munro; the numbers of poles and slots, and dimensions without a published figure, are estimates. The submarine diesel is the Fairbanks-Morse 38D8⅛ with ten cylinders and a gear-driven blower, 1,600 hp at 720 rpm. Bore, stroke, the lead of the lower crankshaft, the longer lower rods and the way of oil, water and chain follow the US Navy's public training courses Engineman 3 and Engineman 2 of 1957 and Engineman 3 & 2, and the report NUREG/CR-4590 of the US nuclear regulator; tooth counts, port heights, the generator, the controls, the piping and most outside shapes are estimates. This project is not affiliated with Tesla, BMW, Audi, Mercedes-Benz, Volkswagen, S&S Cycle, CFM International, Boeing, Fairbanks Morse, the makers of the AVDS-1790 or the US Army.

**Repairs:** each part of the three Volkswagens, the Audi, the Mercedes-Benz, the two BMWs, the Tesla rear drive, the S&S V-twin, the AVDS-1790 and the submarine diesel says what has to come off first in the model, what the maker's documents say about servicing it, and how well its shape is documented. The BMW S54 shows a few torques and clearances, each from BMW's training manual or a BMW bulletin about this engine. The Volkswagen 2.0 TDI shows torques for its exhaust system, sensors, charge-air pipe, fuel metering valve and oil drain plug, and its oil and coolant quantity, each from a document named in the text; no free official source gives those of its head, bearings, rods, flywheel or timing belt, so they are left out. The Audi, the Volkswagen 1.5 TSI and the BMW M47 show no torques, for the same reason. The Audi shows its oil and coolant quantity and its service intervals from Audi's tables for the 2017 A4. The Mercedes-Benz M264 shows one torque only, 10 Nm for the oil lines of the turbocharger, from a recall of other cars with this engine, and no oil quantity; advice from the manual of the M274 is marked as such and has to be checked for the M264. Where only Volkswagen's instructions for the sister engine of the 1.5 TSI describe a step, the text says so. The BMW M47 shows bolt and seal sizes from the parts catalog of the X3 2.0d and advice from BMW's service bulletins; BMW's fluid quantities are known for the 2002 320d only, and the text says so. The S&S V124 shows torques, clearances and the steps for its pushrods, each from S&S's own documents, which apply to this engine with a 4 1/8 inch bore and S&S parts only; the parts that belong to the motorcycle show none. The AVDS-1790 shows torques, clearances and wear limits from the Army's manual, each with the work package where it stands. The Volkswagen APP 310 shows no torques or clearances, because Volkswagen publishes none for free; its limits for voltage, insulation, temperature and oil each name their source, and only people qualified for high voltage may work on the real unit. The Tesla rear drive names the page of Tesla's service manual for each part, and shows no torques and no oil quantity: those belong on Tesla's own pages, where they stay up to date. Tesla publishes no instructions for opening the motor or the gears, and the text says so. Here too, only people qualified for high voltage may work on the real unit. The Fairbanks-Morse submarine diesel shows no torques, clearances or pressures, because no open source gives them for this engine; its advice comes from the Navy's courses and from the report CG-D-11-78, which the maker wrote for the US Coast Guard about the turbocharged version with 12 cylinders, and the text says so. All of this helps to find your way, and does not replace the manufacturer's repair manual, which Volkswagen and Audi sell on their erWin portals, and BMW and Mercedes-Benz on their own service portals. S&S publishes its instruction sheets on its website. For the AVDS-1790, work with the current Army manual.

| Engine             | Displacement                | Layout                                                                                                                                                          | Firing                          | Selectable parts |
| ------------------ | --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- | ---------------- |
| Volkswagen 2.0 TDI | 1,968 cc (81 × 95.5 mm)     | 4 in line, 16 valves with roller fingers, common rail, belt-driven cams, one adjustable, balancer shafts, turbo with movable vanes, particulate filter with SCR | 1-3-4-2, every 180°             | 83               |
| BMW S54            | 3,246 cc (87 × 91 mm)       | 6 in line, 24 valves with finger followers, chain-driven cams with variable timing, 6 throttles                                                                 | 1-5-3-6-2-4, every 120°         | 83               |
| BMW M47            | 1,995 cc (84 × 90 mm)       | 4 in line, 16 equal valves with roller fingers, common rail, two timing chains in series, turbo with movable vanes, front axle drive                            | 1-3-4-2, every 180°             | 85               |
| Audi 2.0 TFSI      | 1,984 cc (82.5 × 92.8 mm)   | 4 in line, 16 valves with roller fingers, chain-driven cams with variable timing and lift, balance shafts, turbo                                                | 1-3-4-2, every 180°             | 82               |
| Mercedes-Benz M264 | 1,991 cc (83.0 × 92.0 mm)   | 4 in line, 16 valves with roller fingers, chain-driven cams with variable timing, sliding intake cam sleeves for two lifts, balance shafts, twin-scroll turbo   | 1-3-4-2, every 180°             | 118              |
| Volkswagen 1.5 TSI | 1,498 cc (74.5 × 85.9 mm)   | 4 in line, 16 valves with roller fingers, Miller cycle, belt-driven cams with variable timing, turbo with movable vanes, hybrid drive                           | 1-3-4-2, every 180°             | 70               |
| S&S V124 V-twin    | 2,026 cc (104.8 × 117.5 mm) | 45° V, 2 pushrod valves per cylinder, hydraulic tappets, one camshaft, fuel injection, air-cooled                                                               | Uneven, 315° then 405°          | 79               |
| AVDS-1790 tank V12 | 29.3 L (146.05 × 146.05 mm) | 90° V of twelve separate cylinders, 24 valves, one overhead cam per bank driven by shafts and bevel gears, twin turbo, air-cooled by two fans                   | Uneven, 30° and 90° in turn     | 81               |
| MAN B&W S50MC-C    | 2,356 L (500 × 2,000 mm)    | 6 in line, 9,960 kW at 127 rpm, crossheads, scavenge ports, 1 hydraulic exhaust valve per cylinder, turbo                                                       | 1-5-3-4-2-6, every 60°          | 85               |
| Submarine diesel   | 170 L (206 × 2 × 254 mm)    | Two-stroke, 10 cylinders with 2 pistons each, 2 crankshafts, ports instead of valves, water-cooled                                                              | 1-8-7-3-5-9-4-2-10-6, every 36° | 91               |

| Engine                 | Thrust                       | Air                                   | Shafts                                     | Selectable parts |
| ---------------------- | ---------------------------- | ------------------------------------- | ------------------------------------------ | ---------------- |
| Jet turbofan, CFM56-7B | 91.6 to 121.4 kN at take-off | 1,550 mm fan, 2,508 mm long, 2,386 kg | Fan up to 5,382 rpm, core up to 15,183 rpm | 84               |

| Engine             | Output                           | Motor                                                                                              | Gears                                                           | Selectable parts |
| ------------------ | -------------------------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ---------------- |
| Volkswagen APP 310 | 150 kW, 310 Nm, up to 16,000 rpm | 8 magnet poles, 48 slots, hairpin windings, 0.8 mm air gap, stator 220 mm across                   | 23 / 68 and 18 / 79 teeth, 12.976 : 1 in all, with differential | 71               |
| Tesla rear drive   | 195 kW, 400 Nm, up to 18,000 rpm | 6 magnet poles, 54 slots, round-wire windings, 0.7 mm air gap, stator 225 mm across, cooled by oil | 31 / 81 and 24 / 83 teeth, 9.04 : 1 in all, with differential   | 78               |

- **Volkswagen 2.0 TDI parts:** cast iron block, crankshaft, main bearing shells and caps, baffle plate, two balancer shafts, pistons, pins, rings, rods, rod bearing shells, piston cooling jets, rear seal flange, dual-mass flywheel, belt pulley with damper, oil and vacuum pump with its belt and cover, oil pressure valve, oil pan, dipstick, oil filter module with its element, oil cooler, timing belt with its wheels, tensioner and idlers, two belt covers, engine bracket, head gasket, head bolts, head, intake and exhaust valves, springs, roller fingers with their adjusters, two camshafts in their frame, camshaft adjuster with its valve and oil pressure accumulator, cylinder head cover, breather with oil filler, injectors, fuel rail, high-pressure lines, fuel hoses, high-pressure pump, glow plugs with pressure sensors, intake manifold, charge-air cooler, throttle, charge and intake pipes, exhaust return valve and cooler, exhaust manifold with turbine housing, compressor housing, turbocharger rotor, vanes with vacuum actuator, oil lines, sound damper, oxidation converter, particulate filter with SCR coating and its mounts, reductant injector, exhaust sensors, front pipe with exhaust flap, switchable coolant pump, thermostat, coolant pipes, ribbed belt and tensioner, alternator, air conditioning compressor, starter, wiring harness.
- **BMW S54 parts:** cast iron block, crankshaft, main bearing shells and caps, pistons, pins, rings, rods, rod bearing shells, piston oil jets, rear seal, engine mounts, vibration damper, dual-mass flywheel, clutch, oil pan with its gasket and lower cover, two-stage oil pump with its chain and pickup pipes, dipstick, oil filter housing and element, starter, timing chain with its sprockets, rails and tensioner, timing case, double VANOS unit with its pistons, splined shafts, oil pump, solenoid valves and accumulator, head gasket, head bolts, head, intake and exhaust valves, springs, cam followers and their shafts, shims, two camshafts with their caps and sensor wheels, valve cover with gasket and filler cap, oil separator and return pipe, coils, spark plugs, injectors, fuel rail, six throttle bodies with linkage and motor, idle air valve and pipe, intake sleeves, plenum, funnels, bellows, air mass meter, two exhaust manifolds with converters, coolant pump, thermostat, coolant pipe, two ribbed belts, belt tensioner, alternator, power steering pump, air conditioning compressor, wiring harness.
- **BMW M47 parts:** cast iron block, crankshaft, main bearing shells and caps, stiffening plate, pistons, pins, rings, rods, rod bearing shells, vibration damper, dual-mass flywheel, intermediate plate, rear seal with sensor wheel, piston cooling jets, oil pan with axle tunnel, splash plate, oil pump with its chain, pickup, dipstick, front axle drive, crankshaft chain wheel, lower and upper timing chain with their guides and tensioners, double wheel of the high-pressure pump, camshaft wheel, chain case, head gasket, head bolts, head, valves, springs, roller fingers, two camshafts and their caps, cylinder head cover, oil separator, oil filler cap, vacuum pump, injectors, fuel rail, injector lines, fuel hoses, high-pressure pump, glow plugs and their control unit, intake manifold, swirl flaps, exhaust gas recirculation valve and cooler, exhaust manifold, heat shield, turbocharger housings, rotor, vanes, oil lines and boost control, catalytic converter, air filter, air mass meter, air and charge pipes, oil filter and cooler, coolant pump, thermostat, coolant pipe, two ribbed belts, tensioner, alternator, steering pump, air conditioning compressor, starter, engine mounts, wiring harness.
- **Audi 2.0 TFSI parts:** cast iron block, crankshaft, main bearing shells and caps, pistons, pins, rings, rods, rod bearing shells, balance shafts with their bearings, vibration damper, dual-mass flywheel, rear seal flange, piston cooling jets, upper and lower oil pan with honeycomb insert, oil pump with pickup, chain and pressure valve, auxiliaries bracket with oil filter and cooler, timing chain, balance shaft chain, their guides and tensioners, crankshaft chain wheel, two cam adjusters and their solenoids, bearing bridge, two timing covers, oil filler cap, head gasket, head bolts, head with the exhaust manifold cast in, intake and exhaust valves, springs, roller fingers, two camshafts, valvelift actuators, cylinder head cover, oil separator, breather pipes, coils, spark plugs, injectors, fuel rail, high-pressure pump and line, vacuum pump, intake manifold with flaps, throttle, turbocharger housings, rotor, wastegate actuator, recirculation valve and lines, air pipes, catalyst, coolant module, rotary valves with actuator, coolant pump, its belt and cover, ribbed belt, tensioner, alternator, air conditioning compressor, starter, wiring harness.
- **Mercedes-Benz M264 parts:** block, cylinder liners, crankshaft, main bearing shells and caps, pistons, pins, rings, rods, rod bearing shells, balance shafts with their housing and cover, crankshaft pulley and its bolt, driveplate, rear seal cover with magnet ring, piston cooling jets, upper and lower oil pan with baffle and drain plug, engine mount brackets and mounts, speed sensor shield, oil pump with pickup, chain, guide and pressure valve, oil filter element and cap, oil cooler, timing chain with two guides, tensioner rail and tensioner, crankshaft chain wheel, two cam adjusters with their central valves and solenoids, timing cover, front shaft seal, front cover, oil filler neck and cap, head gasket, head bolts, head, lifting eyes, valve seats, intake and exhaust valves, stem seals, springs, hydraulic lifters, intake and exhaust roller fingers, intake camshaft with sliding cam sleeves, exhaust camshaft, bearing caps, cover gasket, cylinder head cover, valve lift actuator, cable duct, engine cover, coils, spark plugs, piezo injectors and their clamps, fuel rail, fuel feed line, high-pressure pump with its cover and line, vacuum pump, intake manifold, throttle, air filter with its box and duct, air pipe, exhaust manifold with gasket, two heat shields, turbocharger with its compressor housing, rotor and bracket, wastegate actuator, blow-off valve, oil and coolant lines, charge-air cooler with its hot and cold pipes, catalytic converter, oil separator, crankcase vent hoses, purge valve, electric coolant pump and its bracket, thermostat module, coolant hoses and pipes, ribbed belt, tensioner, guide pulley, accessory bracket, alternator, air conditioning compressor, starter, wiring harness.
- **Volkswagen 1.5 TSI parts:** aluminum block, crankshaft, main bearing shells and caps, pistons, pins, rings, rods, rod bearing shells, vibration damper, flywheel, front and rear seal flanges, piston cooling jets, upper and lower oil pan, oil and vacuum pump with its chain and pressure valve, oil filter, oil cooler, electric oil separator, timing belt, tensioner, crankshaft wheel, two cam adjusters and their valves, two timing covers, engine mount, head gasket, head bolts, head, intake and exhaust valves, springs, roller fingers, two camshafts with ball bearings and housing, crankcase breather, oil filler cap, coils, spark plugs, injectors, fuel rail, high-pressure pump and line, fuel vapor line, intake manifold, throttle, charge-air cooler, pressure and intake pipes, turbocharger housings, vanes, rotor, vane actuator and lines, catalytic converter, coolant module, rotary valves with actuator, coolant pump wheel and belt, hybrid module, power electronics, wiring harness.
- **S&S V124 parts:** two crankcase halves and their bolts, plugs and oil pressure switch, flywheels with crankpin, fork-and-blade rods with their rollers, pistons, pins, rings, taper roller bearings, shaft seal, right main bearing, piston oil jets, finned cylinders, studs and gaskets, heads with head bolts, valves, seats, guides, springs and retainers, compression releases, rocker boxes with shafts, roller rocker arms and supports, rocker covers, camshaft with its bearing and shims, hydraulic tappets with their guides and oil screen, adjustable pushrods and their tubes, pinion gear, breather gear, gear cover, oil pump with its gears, drive shaft, valves and cover, oil hoses, oil filter, intake manifold, throttle body, injectors, fuel rail, air cleaner, breather hoses, spark plugs, ignition coil, exhaust flanges, pipes and muffler, and as examples from a motorcycle: alternator, engine sprocket, primary chain and its adjuster, clutch, primary housing, gearbox, pulley, starter and wiring harness.
- **AVDS-1790 tank V12 parts:** crankcase, main bearing caps with cross tie rods, bearings, crankshaft, vibration damper, gears, rear seal, flywheel and its adapter, rods side by side, pins, pistons, rings, piston oil sprayers, twelve separate finned cylinders with their base nuts, valves, springs, retainers, rocker arms and shafts, rocker covers and adjusting covers, camshafts with bearings, sleeves, oil drain tubes, bevel gears and housings, inclined drive shafts, accessory shaft and housing, injection advance unit, fan drive shafts and housings, fan clutches, two cooling fans with rings and vane housings, top, end and turbocharger shrouds, engine and transmission oil coolers with frames and screens, cylinder deflectors, fuel supply pump, primary filter, fuel/water separator, injection pump, tubes, nozzles and return hoses, throttle linkage, oil pan with baffle, oil pump, filters and housing, valves, hoses, filler and dipstick, intake manifolds, tubes and heaters, exhaust manifolds and pipes, turbochargers, exhaust outlets, dust ejector tubes, starter, generator and their gears, fire extinguisher tube, wiring harness.
- **Jet parts:** fan case with its lining, spinner cones, fan blades with platforms, shims and spacers, fan disk, booster spool, blades, vanes and case, fan shaft, bearings 1 to 5 with the front support, fan frame, outlet guide vanes, variable bleed valves, radial shaft, transfer gearbox, horizontal shaft, accessory gearbox with its gears, hand-cranking cover, chip detectors, lubrication unit, oil tank, oil-to-fuel heat exchanger, fuel pump, filter, hydromechanical unit, fuel manifold and nozzles, igniters, exciters, engine computer with its identification plug and alternator, aircraft generator, hydraulic pump, air starter and its valve, compressor front shaft, spools, disk, blades and discharge seal, compressor case with variable and fixed vanes and their actuators, bleed air ducts and valves, combustor case, PS3 line, liner and dome, high-pressure turbine nozzle, seals, shroud, shafts, disk and blades, low-pressure turbine shaft, support, disks, blades, nozzles and case, case cooling pipes, clearance control valves, exhaust gas temperature probes, rear frame, exhaust nozzle and plug, mounts, wiring harness.
- **Volkswagen APP 310 parts:** stator housing, long clamping bolts, bearing shield with its cover, liquid seals, middle housing, coolant link, inlet hose and outlet, stator core, slot liners, hairpin windings, phase leads, terminal block, rotor position sensor, temperature sensor and their wires, rotor core, two kinds of magnets, end plates, rotor bolts, rotor shaft, its bearings, retainer and seal, sender wheel, gearbox cover with bolts and seal, input shaft, first large gear, output shaft, their bearings and shims, final gear with its bolts, differential cage, side gears, pinions, bearings, drive shaft seals, oil collector, filler and drain plugs, breather, two drive shafts, inverter housing with its bolts, phase opening seal, phase bars, current sensors, cooler, power module with its seal, capacitor, discharge resistor, driver board, shield plate, board connector, control board, input filter, inverter lid with seal and bolts, battery socket, high-voltage cables, signal plug, wiring harness.
- **Tesla rear drive parts:** both halves of the gear housing with their sealant and bolts, oil shroud, breather, fill plug, axle seals, motor housing, end cover with its ring and bolts, three mounts, ground strap, label, stator core, slot liners, windings with their leads and temperature sensor, oil spray rings, rotor core, magnets, end plates, hollow shaft with the first gear, three rotor bearings, grounding ring, position sensor with its sender wheel, lid and plug, counter shaft with two gears and its bearings, final gear and its bolts, differential with cage, side gears, pinions, cross and bearings, half shafts with circlips, oil filter, electric oil pump and its seals, heat exchanger and its seals, coolant hoses and couplings, phase bars with their bolts, cover and seals, inverter housing with its gasket, bolts and coolant plate, 24 silicon carbide modules, busbars, phase lugs, current sensors, capacitor, control board with bleeder resistors, gap pad and pyrotechnic fuse, high-voltage socket and cables, signal plug, wiring harness.
- **MAN B&W 6S50MC-C8 ship engine parts:** frame box with guides, bedplate, oil pan, holding-down bolts, tie rods, crankcase doors, relief valves, chain casing, front casing, main oil pipe, platforms, engine side console, cylinder frame, inspection covers, main bearings and shells, thrust bearing, crankshaft, axial vibration damper, camshaft chains with wheels, tightener and guide bars, turning wheel and gear, connecting rods, crankpin and crosshead bearings, crosshead pins, guide shoes, telescopic oil pipes, piston rods, cooling oil pipes, pistons, skirts, rings, stuffing boxes and their rings, liners, cooling jackets, piston cleaning rings, covers and studs, indicator cocks, cooling water pipes, cylinder lubricators with pump station, exhaust valves with seats, housings, air springs, hydraulic cylinders, high-pressure pipes and actuators, roller guides, camshaft and bearings, fuel pumps with plungers, puncture valves and reversing gear, regulating shaft and governor, double-walled fuel pipes, fuel valves, fuel supply, starting air pipe, main starting valve, distributor and starting valves, scavenge air receiver, flaps, air cooler, water mist catcher, auxiliary blowers, exhaust receiver, compensators, turbocharger with rotor and silencer, sensors and wiring.
- **Fairbanks-Morse 38D8⅛ submarine diesel parts:** welded frame, top cover with inspection lids, crankcase doors with relief valves, covers of the injection space, vertical drive, front and accessory drive, oil pan, holding-down bolts, oil suction pipe, main bearing caps and shells of both crankshafts, thrust bearings, lower and upper crankshaft with their bevel gears, torsional damper, lower and upper connecting rods with their caps and bearing shells, both halves of the vertical drive, its spring coupling and bearings, flexible drive gear, governor drive, lower and upper pistons, their rings, pins and carriers, liners, water jackets, liner seals, nozzle adapters, exhaust belts, cylinder relief valves, fuel supply pump, fuel filter, camshafts, timing chain, chain tightener with timing bracket, pump tappets, injection pumps, control rods, injection pipes, fuel rail, nozzles, air receivers with covers, air ducts, blower with end cover, silencer, rotors, timing gears, flexible drive gear and pinion, crankcase oil separator, exhaust manifolds with cleaning covers and elbows, starting air valves, main air valve and distributor, governor, overspeed governor, start lever, gauges, oil pump, strainer, lower and upper oil header, fresh and sea water pump, water outlet header, coupling, turning gear, generator armature, frame, brushes and air cooler, power cables with shunt, wiring harness.
- **Volkswagen 2.0 TDI wiring:** 17 kinds of sensors, 16 kinds of actuators, engine computer, alternator and vehicle plug.
- **BMW S54 wiring:** 10 kinds of sensors, 6 kinds of actuators, engine computer, alternator and vehicle plug.
- **BMW M47 wiring:** 10 kinds of sensors, 9 kinds of actuators, engine computer, alternator and vehicle plug.
- **Audi 2.0 TFSI wiring:** 13 kinds of sensors, 13 kinds of actuators, engine computer, alternator and vehicle plug.
- **Mercedes-Benz M264 wiring:** 12 kinds of sensors, 16 kinds of actuators, engine computer, alternator and vehicle plug.
- **Volkswagen 1.5 TSI wiring:** 10 kinds of sensors, 10 kinds of actuators, engine computer, and the plugs of the hybrid drive and the car.
- **S&S V124 wiring:** 9 kinds of sensors, 5 kinds of actuators, engine computer, alternator with regulator and motorcycle plug.
- **AVDS-1790 tank V12 wiring:** 6 kinds of senders and switches, 6 kinds of actuators and motors, generator, and the plugs to the hull, the starter cables and the transmission. The engine has no computer: the senders only feed the instruments and warning lamps of the driver. All wires are black, as in the manual, and carry circuit numbers.
- **Jet wiring:** 12 kinds of sensors, 4 kinds of actuators, engine computer with its own generator, and the plug to the aircraft. Real engines have most circuits twice; here each is drawn once.
- **Ship engine wiring:** 15 kinds of sensors, 5 kinds of actuators and motors, control cabinet, and two plugs for the ship's power and data. Real ships have a second, separate set of sensors that can only stop the engine; it is left out.
- **Submarine diesel wiring:** 9 kinds of sensors, the alarm horn, an alarm panel and the plug to the boat. As on engines of the 1940s, the wires only measure and warn: governor, injection and starting work without current.
- **Volkswagen APP 310 wiring:** 5 kinds of sensors, 3 of them inside the inverter, the motor, inverter control, and the plugs for the car and the high-voltage battery.
- **Tesla rear drive wiring:** 8 kinds of sensors, 3 of them inside the inverter, the motor of the oil pump and the motor phases, inverter control, and the plugs for the car and the high-voltage battery.
- Every wire has its color, cross-section and pin. These are representative harnesses, not those of particular vehicles. The 3D harness, both drawings and the tables come from one description per engine, `wiring.ts`.
- Pistons and rods follow exact slider-crank motion. Cams turn at half speed, or at full speed in the two-strokes, and the lobe shapes match the valve lift. V-twin pushrods and rockers move with the lobes, and the two accessory gears of the tank engine mesh tooth by tooth. Every link of the ship's camshaft chain and of the BMWs', Audi's and Mercedes-Benz's chains moves. The balance shafts of the Audi, the Mercedes-Benz and the Volkswagen 2.0 TDI turn at twice the speed of the crankshaft.
- The jet's core turns 2.8 times as fast as its fan, and the gears of its accessory drive mesh at their true ratios.
- The gears of both electric drives have involute teeth and turn at their true ratio. The rotor turns in step with the field of the three currents in the read-out, which runs a quarter of a cycle ahead of it.
- Left out for clarity: the radiators, the clutch, the tank for the reductant and the exhaust behind the flap (Volkswagen 2.0 TDI), the trim over the coils (BMW S54 and Audi), the charcoal filter and the hoses to the radiator (Mercedes-Benz M264), the fan on the coolant pump and the coolant hoses (BMW S54), the foam-lined cover, the intercooler, the clutch and the drive shafts beyond their first joint (BMW M47), the intercooler and the low-pressure fuel line (Audi), the coolant hoses and the low-pressure fuel line (Volkswagen 1.5 TSI), the oil tank, the fuel tank and the clutch lever's cable (S&S V124), the smoke device, the transmission and most small brackets (AVDS-1790), the nacelle and most small pipes (jet), the radiator, the coolant pump and the joints at the wheels (Volkswagen APP 310), the oil channels inside the housing (Tesla), most of the piping, the galleries on the exhaust side and the top bracing to the hull (ship), and coolers, connecting pipes and the hull (submarine).
- On the BMW S54 three things differ from the car so that they can be seen: the engine computer sits on the engine instead of beside it, the intake funnels come out of the plenum as a part of their own, and the air mass meter sits at the end of the intake hose.
- On the BMW M47 the engine computer sits at the rear of the head instead of in its box in the car. It is built as in the X3: the front axle runs through the oil pan, and a stiffening plate takes the place of the balance shafts of the 320d.
- On the Audi the engine computer sits at the rear of the head instead of in its box in the car. It has direct injection only; some versions have a second set of injectors in the intake.
- On the Mercedes-Benz M264 the charge-air cooler sits close to the engine instead of further ahead in the car, so that both of its pipes can be seen. It has a normal alternator, because the US data of the GLE 350 list no 48 volt system; other cars with this engine have a 48 volt starter-alternator there.
- On the Volkswagen 2.0 TDI the engine computer sits at the rear of the head instead of in its box in the car.
- On the S&S V124 the engine computer sits above the gearbox instead of in the frame of the motorcycle.
- On the Volkswagen 1.5 TSI the engine computer sits on the power electronics so that the cables can be followed. The hybrid module is closed, because nothing about its inside has been published. The turbocharger's rotor turns far slower than the real one, which would only be a blur.
- The ship engine is drawn at a smaller scale than the others. Distances in the inspector are real.
- Pressures, temperatures and wear signs are typical values for learning. Use the manufacturer's data for repairs.

## Languages

The page starts in your browser's language if it is one of the six, and in English otherwise. The globe menu changes it at any time and remembers the choice. Switching keeps the engine, selection, filter and explode position.

- To link to one language, add `?lang=` with `en`, `bg`, `ja`, `zh`, `ar` or `de`, for example <https://overthetop.github.io/engine3d/?lang=de#vtwin>.
- Arabic mirrors the whole layout. The engine itself is not mirrored.
- Marks on the engines, such as "TURBO" or "12 V", stay as they are, like castings and stickers on a real engine.
- Only system fonts are used, so nothing extra is downloaded.
- The translations were written with AI and have not been reviewed by native speakers. Corrections are welcome: see `src/engines/<engine>/text/` and `src/i18n/ui/`.

## How the code is organized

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
- Internal parts, and hidden pieces inside visible parts, are not drawn while the engine is closed.
- Highlights, X-ray and every surface, from sand-cast iron to brushed steel, use one shared shader. Contact shading is computed at half resolution, and the same pass finds the edges that wear bright.
- The light comes from one small picture of a photo studio, drawn once when the page starts.
- If frames run slow, contact shading turns off first, then the resolution drops. Pixel ratio is capped at 2.

Measured with `npm run bench` at 1440 × 860:

| Engine             | First download, compressed | Switching to it later | Parts at rest                  | Peak while moving, with shadows | Script time per frame, median | Hover detection, 95th percentile |
| ------------------ | -------------------------- | --------------------- | ------------------------------ | ------------------------------- | ----------------------------- | -------------------------------- |
| Volkswagen 2.0 TDI | 269 KB                     | 55 KB                 | 111 draw calls, 436k triangles | 254 draw calls                  | 1.6–3.4 ms                    | 3.0 ms                           |
| BMW S54            | 264 KB                     | 49 KB                 | 100 draw calls, 402k triangles | 231 draw calls                  | 1.9–3.3 ms                    | 3.3 ms                           |
| BMW M47            | 271 KB                     | 56 KB                 | 102 draw calls, 443k triangles | 229 draw calls                  | 2.7–4.6 ms                    | 3.7 ms                           |
| Audi 2.0 TFSI      | 267 KB                     | 50 KB                 | 105 draw calls, 420k triangles | 253 draw calls                  | 1.6–3.2 ms                    | 3.4 ms                           |
| Mercedes-Benz M264 | 283 KB                     | 68 KB                 | 127 draw calls, 429k triangles | 255 draw calls                  | 3.4–5.4 ms                    | 5.3 ms                           |
| Volkswagen 1.5 TSI | 260 KB                     | 47 KB                 | 88 draw calls, 437k triangles  | 259 draw calls                  | 1.8–4.2 ms                    | 3.6 ms                           |
| S&S V124           | 258 KB                     | 47 KB                 | 108 draw calls, 437k triangles | 257 draw calls                  | 1.8–3.2 ms                    | 2.7 ms                           |
| AVDS-1790 tank V12 | 260 KB                     | 51 KB                 | 141 draw calls, 444k triangles | 260 draw calls                  | 2.0–3.8 ms                    | 2.6 ms                           |
| CFM56-7B turbofan  | 255 KB                     | 49 KB                 | 86 draw calls, 382k triangles  | 168 draw calls                  | 1.6–3.4 ms                    | 4.8 ms                           |
| Volkswagen APP 310 | 244 KB                     | 36 KB                 | 55 draw calls, 197k triangles  | 147 draw calls                  | 1.4–2.5 ms                    | 1.5 ms                           |
| Tesla rear drive   | 249 KB                     | 41 KB                 | 68 draw calls, 312k triangles  | 166 draw calls                  | 1.6–2.8 ms                    | 3.4 ms                           |
| MAN B&W S50MC-C    | 260 KB                     | 49 KB                 | 105 draw calls, 445k triangles | 225 draw calls                  | 1.9–3.0 ms                    | 4.1 ms                           |
| Submarine          | 258 KB                     | 48 KB                 | 107 draw calls, 290k triangles | 232 draw calls                  | 1.8–3.1 ms                    | 2.4 ms                           |

**About 60 FPS:** these figures come from a machine with no GPU, where drawing in software ran at only 1–2 FPS. Median script time leaves most of the 16.7 ms frame budget free, but the frame rate on a real GPU has not been measured. The M264 was measured later than the others, on a slower machine where the Audi engine took 3.3–6.0 ms. To measure yours, open the page with `?bench=1`. It measures the open engine, takes about 25 seconds and shows the results on screen.

| URL option                                                                                                                       | Effect                                                     |
| -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `?bench=1`                                                                                                                       | Run the benchmark on this device                           |
| `?stats=1`                                                                                                                       | Show live frame rate and draw calls                        |
| `?dpr=1`                                                                                                                         | Fix the pixel ratio                                        |
| `?ao=0`                                                                                                                          | Turn contact shading off                                   |
| `?lang=bg`                                                                                                                       | Open in one language: `en`, `bg`, `ja`, `zh`, `ar` or `de` |
| `#diesel`, `#bmw`, `#m47`, `#audi`, `#m264`, `#tsi`, `#vtwin`, `#tank`, `#jet`, `#electric`, `#reardrive`, `#ship`, `#submarine` | Open an engine directly                                    |

## Tests

```bash
npx playwright install chromium
```

```bash
npm test
```

| Command               | What it checks                                                                                                                                                                                                            |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run check`       | Types, lint rules and format                                                                                                                                                                                              |
| `npm run test:unit`   | The shared code, module by module, and every engine: sound data, geometry within budget, complete text in six languages, and mechanics through the whole cycle                                                            |
| `npm run test:e2e`    | The page in a real browser: a mouse click on every part, all shortcuts, zero drift, switching, failure screens, layout at seven sizes in six languages, accessibility (axe), and pictures compared with the expected ones |
| `npm run test:mobile` | The part of the browser tests about phones and tablets: taps, drags and pinches, controls large enough for fingers, room to read, and nothing cut off or behind the camera, on nine screens in six languages              |
| `npm run coverage`    | Both together must run at least 90% of lines, statements, functions and branches                                                                                                                                          |

Run one file with `npm run test:e2e -- drift`. A failed browser test saves a screenshot in `test-results/`.

## Publishing

| Workflow                                 | When                            | What it does                                                                                                                                           |
| ---------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [CI](.github/workflows/ci.yml)           | Every pull request              | Runs all of the above. The check named `CI` passes only if every job passes. Screenshots of failed tests are kept for 7 days                           |
| [Approve](.github/workflows/approve.yml) | Every pull request of the owner | Approves it, unless it is a draft. All others wait for the owner's approval                                                                            |
| [Pages](.github/workflows/pages.yml)     | Every merge into `main`         | Builds the site, publishes it to GitHub Pages, then opens every engine at the live address. If that fails twice, publishes the last good version again |

In a copy of this repository, set **Settings > Pages > Source** to **GitHub Actions** once. To publish again without a change, start the Pages workflow by hand.

## Contributing

Contributions are welcome through pull requests:

1. Fork the repository and create a branch.
2. Make your change and run `npm run check` and `npm test`.
3. Open a pull request into `main`. CI runs the tests again.

The repository owner reviews and approves every contribution. The owner's own pull requests are approved by a workflow and merge when CI passes. Merging into `main` updates the live site.

## Troubleshooting

| Message                       | What to do                                           |
| ----------------------------- | ---------------------------------------------------- |
| This page needs WebGL 2       | Update the browser and turn on hardware acceleration |
| Part of the page did not load | Check the connection, then reload                    |
| The graphics context was lost | Wait a moment for it to recover, or reload           |

## License

Copyright (c) 2026 Ivan Georgiev (overthetop). All rights reserved. This is not open source: you may read the code and contribute to it, but any other use needs written permission. See [LICENSE](LICENSE).
