import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { TRAY } from '../layout';
import { boltsUp } from '../shapes';

const { x: X, z0, z1, wall: WALL } = TRAY;
const [FLOOR, RIM] = dims.trayY;
const middle = (z0 + z1) / 2;
const depth = z1 - z0;

export const rim = (grow: number): Vec2[] =>
  Kit.rect(2 * (X + grow), depth + 2 * grow, 0.12 + grow, 0, middle).getPoints(5).slice(0, -1).map(({ x, y }): Vec2 => [x, y]); // prettier-ignore
/** x and z of the lid's bolts. */
export const lidBolts = Kit.along(rim(0.045), 0.52);

/** Aluminum tray that holds the electronics. Coolant runs through its floor. */
export function invertercase(p: Part): void {
  const plate = (grow: number) => Kit.rect(2 * (X + grow), depth + 2 * grow, 0.12, 0, -middle);
  const opening = Kit.rectPath(1.04, 0.26, 0.04, 0, -0.93);
  const floor = plate(0);
  floor.holes.push(opening);
  p.add('case', Kit.plan(floor, FLOOR, FLOOR + 0.07, { bevel: 0.012 }));
  const side = plate(0);
  side.holes.push(Kit.rectPath(2 * (X - WALL), depth - 2 * WALL, 0.08, 0, -middle));
  p.add('case', Kit.plan(side, FLOOR + 0.05, RIM, { bevel: 0.01 }));
  const lip = plate(0.075);
  lip.holes.push(Kit.rectPath(2 * (X - WALL), depth - 2 * WALL, 0.08, 0, -middle));
  p.add('case', Kit.plan(lip, RIM - 0.07, RIM, { bevel: 0.01 }));
  p.add('deck', Kit.plan(lip, RIM - 0.002, RIM + 0.002, { bevel: 0 }));
  for (const [x, z] of lidBolts) p.add('case', Kit.at(Kit.cyl(0.065, 0.2, 'y', 20), x, RIM - 0.13, z));
  // Ribs on the walls
  for (let i = 0; i < 9; i++) {
    const z = z0 + 0.2 + i * 0.24;
    for (const x of [-X, X]) p.add('case', Kit.at(Kit.box(0.04, 0.42, 0.035, 0.008), x, (FLOOR + RIM) / 2 - 0.02, z));
  }
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * 0.28;
    p.add('case', Kit.at(Kit.box(0.035, 0.42, 0.04, 0.008), x, (FLOOR + RIM) / 2 - 0.02, z0));
  }
  // Raised seat of the power modules, with the pins that the coolant washes
  p.add('deck', Kit.at(Kit.box(1.84, 0.02, 0.82, 0.004), 0, FLOOR + 0.078, 0.04));
  for (const [x, z] of [
    [-0.92, -1.02],
    [0.92, -1.02],
    [-0.92, 0.62],
    [0.92, 0.62],
  ] as const) {
    // prettier-ignore
    const foot = Math.sign(x) * 1.12;
    p.add('case', Kit.at(Kit.box(0.26, 0.08, 0.24, 0.02), foot, FLOOR + 0.04, z));
    p.add('zinc', boltsUp([[foot + Math.sign(x) * 0.02, z]], FLOOR + 0.08, 0.045));
  }
  p.anchors.push([X, 1.75, 0.2], [0, 1.75, z1]);
}
