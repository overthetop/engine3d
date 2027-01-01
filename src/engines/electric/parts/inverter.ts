/* Housing of the inverter, its lid, and what seals and fastens them. */
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { feet, LEVEL, LINK, MODULE, PASSAGE, TRAY } from '../layout';

const { x: X, z0, z1, wall: WALL } = TRAY;
const [FLOOR, RIM] = dims.trayY;
const middle = (z0 + z1) / 2;
const depth = z1 - z0;
const plate = (grow: number, r = 0.12) => Kit.rect(2 * (X + grow), depth + 2 * grow, r, 0, -middle);
const inner = () => Kit.rectPath(2 * (X - WALL), depth - 2 * WALL, 0.08, 0, -middle);

const rim = Kit.rect(2 * (X + 0.045), depth + 0.09, 0.165, 0, middle).getPoints(5).slice(0, -1).map(({ x, y }): Vec2 => [x, y]); // prettier-ignore
/** x and z of the lid's bolts. */
const lidBolts = Kit.along(rim, 0.42);
/** The feet stand out beside the walls, where a wrench can reach their bolts. */
const footBolts = feet.map(([x, z]): Vec2 => [Math.sign(x) * 1.16, z]);

/** Aluminum tray that holds the electronics. */
export function invertercase(p: Part): void {
  const floor = plate(0);
  floor.holes.push(Kit.rectPath(PASSAGE.w, PASSAGE.d, 0.04, PASSAGE.x, -PASSAGE.z));
  Kit.hole(floor, LINK[0], -LINK[1], 0.1);
  p.add('diecast', Kit.plan(floor, FLOOR, FLOOR + 0.07, { bevel: 0.01 }));
  const side = plate(0);
  side.holes.push(inner());
  p.add('diecast', Kit.plan(side, FLOOR + 0.05, RIM, { bevel: 0.01 }));
  const lip = plate(0.075);
  lip.holes.push(inner());
  p.add('diecast', Kit.plan(lip, RIM - 0.07, RIM, { bevel: 0.01 }));
  p.add('deck', Kit.plan(lip, RIM - 0.002, RIM + 0.001, { bevel: 0 }));
  for (const [x, z] of lidBolts) p.add('diecast', Kit.at(Kit.cyl(0.06, 0.24, 'y', 16), x, RIM - 0.14, z));
  const height = (FLOOR + RIM) / 2 - 0.02;
  for (let i = 0; i < 11; i++)
    for (const x of [-X, X])
      p.add('diecast', Kit.at(Kit.box(0.04, 0.68, 0.035, 0.008), x, height, z0 + 0.2 + i * 0.264));
  for (let i = 0; i < 7; i++) p.add('diecast', Kit.at(Kit.box(0.035, 0.68, 0.04, 0.008), (i - 3) * 0.28, height, z0));
  for (const [x, z] of footBolts) p.add('diecast', Kit.at(Kit.box(0.3, 0.1, 0.24, 0.02), x - Math.sign(x) * 0.02, FLOOR + 0.05, z)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.cyl(0.12, 0.08, 'z', 28), 0.74, 1.64, z1 + 0.02));
  p.anchors.push([X, 1.85, 0.2], [0, 1.85, z1]);
}

/** Bolts that hold the inverter on the motor. */
export function inverterbolts(p: Part): void {
  for (const [x, z] of footBolts) {
    p.add('steel', Kit.at(Kit.cyl(0.032, 0.3, 'y', 12, 0), x - Math.sign(x) * 0.14, FLOOR - 0.03, z));
    p.add('zinc', Kit.boltAt(0.052, 0.06, x + Math.sign(x) * 0.03, FLOOR + 0.1, z));
    p.anchors.push([x, FLOOR + 0.15, z]);
  }
}

/** Box below the power module. The coolant flows through it and touches the base of the module. */
export function cooler(p: Part): void {
  const [x, z] = MODULE;
  const box = (grow: number) => Kit.rect(1.16 + grow, 0.84 + grow, 0.06, x, -z);
  const walls = box(0);
  walls.holes.push(Kit.rectPath(0.98, 0.58, 0.05, x, -z));
  p.add('diecast', Kit.plan(box(0), LEVEL.cooler, LEVEL.cooler + 0.03, { bevel: 0.006 }));
  p.add('diecast', Kit.plan(walls, LEVEL.cooler + 0.02, LEVEL.module - 0.008, { bevel: 0.004 }));
  // Posts that carry it over the capacitor
  for (const [dx, dz] of [[-0.55, -0.46], [-0.55, 0.46], [0.55, -0.25], [0.55, 0.46]] as const) // prettier-ignore
    p.add('diecast', Kit.at(Kit.cyl(0.045, LEVEL.module - FLOOR - 0.07, 'y', 14), x + dx, (LEVEL.module + FLOOR + 0.05) / 2, z + dz)); // prettier-ignore
  // Way from the hose connection in, and out to the motor
  p.add('diecast', Kit.tube([[0.74, 1.64, z1 - 0.05], [0.7, 1.66, 1.4], [0.5, 1.8, 0.6], [0.28, 1.85, 0.1]], 0.07, 24, 14)); // prettier-ignore
  p.add('diecast', Kit.tube([[0.28, 1.85, -0.3], [0.34, 1.74, 0.1], [0.44, 1.64, 0.7], [LINK[0], 1.6, LINK[1] - 0.06], [LINK[0], 1.53, LINK[1]]], 0.06, 32, 14)); // prettier-ignore
  p.add(
    'diecast',
    Kit.at(Kit.ring(0.045, 0.072, 0.03, 'z', 24), 0.74, 1.64, z1 - 0.05),
    Kit.at(Kit.cyl(0.046, 0.01, 'z', 20, 0), 0.74, 1.64, z1 - 0.05),
  );
  p.anchors.push([x, LEVEL.module, z + 0.38], [0.5, 1.8, 0.6]);
}

/** Seal between that box and the power module. */
export function moduleseal(p: Part): void {
  const ring = Kit.rect(1.05, 0.65, 0.07, MODULE[0], -MODULE[1]);
  ring.holes.push(Kit.rectPath(1.01, 0.61, 0.06, MODULE[0], -MODULE[1]));
  p.add('rubber', Kit.plan(ring, LEVEL.module - 0.014, LEVEL.module, { bevel: 0 }));
  p.anchors.push([MODULE[0], LEVEL.module, MODULE[1] + 0.32]);
}

/** Metal sheet between the two boards, which keeps the noise of the switches from the processor. */
export function screen(p: Part): void {
  const sheet = Kit.rect(1.9, 1.72, 0.06, 0, 0.18);
  sheet.holes.push(Kit.rectPath(0.34, 0.14, 0.02, -0.55, -0.4));
  for (const x of [-0.8, 0.22, 0.8]) for (const z of [-0.94, 0.58]) Kit.hole(sheet, x, -z, 0.02);
  p.add('alu', Kit.plan(sheet, LEVEL.screen, LEVEL.screen + 0.012, { bevel: 0.002 }));
  for (const [x, z, w, d] of [
    [-0.3, -0.35, 0.5, 0.4],
    [0.5, -0.1, 0.4, 0.7],
    [0.3, -0.8, 0.9, 0.12],
  ] as const)
    // prettier-ignore
    p.add('alu', Kit.at(Kit.box(w, 0.012, d, 0.004), x, LEVEL.screen + 0.014, z));
  for (const x of [-0.8, 0.22, 0.8])
    for (const z of [-0.94, 0.58]) p.add('zinc', Kit.boltsUp([[x, z]], LEVEL.screen + 0.012, 0.02), Kit.at(Kit.cyl(0.022, 0.55, 'y', 10, 0), x, LEVEL.screen - 0.28, z)); // prettier-ignore
  p.anchors.push([0.5, LEVEL.screen, 0.5], [-0.8, LEVEL.screen, 0.5]);
}

/** Lid of the inverter. It also keeps radio noise in. */
export function invertercover(p: Part): void {
  const y = RIM;
  p.add('alu', Kit.plan(plate(0.075), y + 0.01, y + 0.05, { bevel: 0.01 }));
  p.add('alu', Kit.plan(plate(-0.06, 0.14), y + 0.04, y + 0.08, { bevel: 0.02, round: 2 }));
  // Ribs spread from the middle like a star
  for (let i = 0; i < 4; i++) {
    const rib = Kit.box(0.045, 0.02, [1.8, 2.7, 2.0, 2.7][i], 0.008);
    p.add('alu', Kit.at(rib, 0, y + 0.084, middle, 0, [Math.PI / 2, 0.52, 0, -0.52][i], 0));
  }
  p.add('alu', Kit.at(Kit.cyl(0.24, 0.02, 'y', 40), 0, y + 0.084, middle));
  p.label(['DANGER', 'HIGH VOLTAGE'], 0.44, 0.24, [0.62, y + 0.083, middle + 0.36, -Math.PI / 2, 0, 0], {
    background: '#e0a100',
    color: '#15130a',
    metalness: 0,
    roughness: 0.5,
  });
  p.anchors.push([0.5, y + 0.08, 0.9], [-0.5, y + 0.08, -0.4]);
}

/** Seal below the lid. */
export function lidseal(p: Part): void {
  const ring = plate(0.03);
  ring.holes.push(Kit.rectPath(2 * X - 0.02, depth - 0.02, 0.1, 0, -middle));
  p.add('rubber', Kit.plan(ring, RIM + 0.001, RIM + 0.01, { bevel: 0 }));
  p.anchors.push([X, RIM, 0.5], [-X, RIM, 0.5]);
}

/** The many small bolts of the lid. */
export function lidbolts(p: Part): void {
  p.add('zinc', Kit.boltsUp(lidBolts, RIM + 0.05, 0.03));
  for (const [x, z] of lidBolts) p.add('steel', Kit.at(Kit.cyl(0.018, 0.2, 'y', 8, 0), x, RIM - 0.045, z));
  p.anchors.push([lidBolts[2][0], RIM + 0.09, lidBolts[2][1]], [lidBolts[14][0], RIM + 0.09, lidBolts[14][1]]);
}

/** Socket for the two cables from the battery. */
export function dcsocket(p: Part): void {
  const [y, z] = [1.88, -0.7];
  p.add('alu', Kit.at(Kit.box(0.05, 0.42, 0.74, 0.012), X + 0.04, y, z));
  p.add('orange', Kit.at(Kit.box(0.13, 0.3, 0.6, 0.03), X + 0.12, y, z));
  for (const dy of [-0.17, 0.17])
    for (const dz of [-0.32, 0.32])
      p.add('zinc', Kit.boltAt(0.024, 0.03, X + 0.065, y + dy, z + dz, 0, 0, -Math.PI / 2));
  for (const dz of [-0.15, 0.15]) {
    p.add('copper', Kit.at(Kit.cyl(0.05, 0.3, 'x', 20), X + 0.02, y, z + dz));
    p.add('copper', Kit.at(Kit.box(0.28, 0.03, 0.12, 0.004), X - 0.16, y, z + dz));
  }
  p.anchors.push([X + 0.12, y + 0.15, z]);
}

/** Two orange cables from the battery with their plug. */
export function connectors(p: Part): void {
  const [Y, Z, END] = [1.88, -0.7, -2.1];
  p.add('orange', Kit.at(Kit.box(0.2, 0.34, 0.64, 0.03), X + 0.285, Y, Z));
  p.add('orange', Kit.at(Kit.box(0.12, 0.05, 0.16, 0.014), X + 0.26, Y + 0.19, Z));
  p.add('red', Kit.at(Kit.box(0.05, 0.03, 0.1, 0.008), X + 0.3, Y + 0.225, Z));
  // The front cable bends farther out, so that both run side by side
  for (const [dz, reach] of [
    [-0.15, 0.68],
    [0.15, 0.94],
  ]) {
    // prettier-ignore
    const z = Z + dz;
    const x = X + reach;
    const path: Vec3[] = [[X + 0.36, Y, z], [x - 0.2, Y, z], [x - 0.06, Y - 0.03, z - 0.07], [x, Y - 0.07, z - 0.3], [x, Y - 0.1, END + 0.5], [x, Y - 0.1, END]]; // prettier-ignore
    p.add('orange', Kit.tube(path, 0.075, 48, 18));
    p.add('black', Kit.at(Kit.cyl(0.105, 0.12, 'x', 28), X + 0.42, Y, z));
    // Cut end: insulation and copper core
    p.add('porcelain', Kit.at(Kit.cyl(0.056, 0.16, 'z', 24), x, Y - 0.1, END - 0.05));
    p.add('copper', Kit.at(Kit.cyl(0.042, 0.28, 'z', 20), x, Y - 0.1, END - 0.07));
  }
  p.add('black', Kit.at(Kit.box(0.44, 0.05, 0.07, 0.01), X + 0.81, Y - 0.1, END + 0.4));
  p.anchors.push([X + 0.3, Y + 0.17, Z], [X + 0.94, Y - 0.1, -1.6]);
}

/** Small plug for 12 V and data. */
export function signalplug(p: Part): void {
  const [x, y] = [0.1, 1.86];
  p.add('black', Kit.at(Kit.box(0.46, 0.24, 0.16, 0.016), x, y, z1 + 0.07));
  p.add('plastic', Kit.at(Kit.box(0.4, 0.18, 0.2, 0.014), x, y, z1 + 0.18));
  p.add('filter', Kit.at(Kit.box(0.48, 0.035, 0.08, 0.008), x, y, z1 + 0.22)); // lever
  p.anchors.push([x, y + 0.12, z1 + 0.1]);
}
