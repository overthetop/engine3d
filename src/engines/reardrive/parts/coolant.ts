import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { COOLANT_PORTS, TRAY } from '../layout';
import { COOLER_FRONT } from './heatexchanger';

const Z = TRAY.z + 0.2;
/** Heights at which coolant enters on one side of the inverter and leaves on the other. */
const IN = TRAY.y + 0.62;
const OUT = TRAY.y + 0.76;
const LEFT = TRAY.x - TRAY.halfW;
const RIGHT = TRAY.x + TRAY.halfW;
const [[AX, AY], [BX, BY]] = COOLANT_PORTS;
const TIP = COOLER_FRONT + 0.14;
/** Mouth of the bent coupling on the inverter's outlet. */
const ELBOW: Vec3 = [RIGHT + 0.33, OUT + 0.19, Z + 0.06];

type Ends = readonly (readonly [end: Vec3, toward: Vec3])[];

/** Two plastic couplings on the inverter: a straight one where coolant enters, a bent one where it leaves. */
export function couplings(p: Part): void {
  p.add('black', Kit.at(Kit.cyl(0.1, 0.05, 'x', 32), LEFT - 0.105, IN, Z));
  p.add('black', Kit.at(Kit.ring(0.05, 0.072, 0.24, 'x', 28), LEFT - 0.2, IN, Z));
  p.add('black', Kit.at(Kit.cyl(0.1, 0.05, 'x', 32), RIGHT + 0.105, OUT, Z));
  p.add('black', Kit.tube([[RIGHT + 0.09, OUT, Z], [RIGHT + 0.2, OUT + 0.01, Z], [RIGHT + 0.26, OUT + 0.07, Z + 0.02], ELBOW], 0.072, 20, 20)); // prettier-ignore
  for (const [x, y, side] of [
    [LEFT - 0.09, IN, -1],
    [RIGHT + 0.09, OUT, 1],
  ] as const) {
    p.add('black', Kit.at(Kit.box(0.04, 0.16, 0.08, 0.01), x, y - 0.1, Z));
    p.add('zinc', Kit.boltAt(0.024, 0.03, x + side * 0.02, y - 0.15, Z, 0, 0, (-side * Math.PI) / 2));
    p.add('rubber', Kit.at(Kit.torus(0.062, 0.01, 'x', 32, 8), x - side * 0.01, y, Z));
  }
  p.anchors.push([LEFT - 0.15, IN + 0.08, Z], [RIGHT + 0.2, OUT + 0.08, Z]);
}

/** Hose from the battery to the inverter. */
export function inlethose(p: Part): void {
  const x = LEFT - 0.2;
  const path: Vec3[] = [[x, IN, Z], [x - 0.2, IN, Z], [x - 0.36, IN + 0.08, Z + 0.05], [x - 0.42, IN + 0.36, Z + 0.16], [x - 0.42, IN + 0.75, Z + 0.22]]; // prettier-ignore
  hose(p, path, [1]);
  p.anchors.push([x - 0.5, IN + 0.4, Z + 0.17]);
}

/** Hose from the inverter over the gear housing to the heat exchanger. */
export function linkhose(p: Part): void {
  const path: Vec3[] = [
    ELBOW,
    [1.64, 1.17, -2.68],
    [1.72, 1.2, -2.2],
    [1.72, 1.2, -1.5],
    [AX, 1.25, -0.7],
    [AX, 1.24, -0.42],
    [AX, AY + 0.17, -0.3],
    [AX, AY + 0.04, -0.4],
    [AX, AY, TIP],
  ];
  hose(p, path, []);
  p.anchors.push([1.72, 1.3, -1.8]);
}

/** Hose from the heat exchanger back to the radiator. */
export function outlethose(p: Part): void {
  const path: Vec3[] = [[BX, BY, TIP], [BX, BY, TIP + 0.22], [BX + 0.06, BY + 0.06, -0.3], [BX + 0.24, BY + 0.24, -0.06], [BX + 0.34, BY + 0.62, 0.02]]; // prettier-ignore
  hose(p, path, [1]);
  p.anchors.push([BX + 0.24, BY + 0.24, 0]);
}

/** Rubber hose with a clamp at each end. "open" names the ends that lead on to the car and carry a quick coupling. */
function hose(p: Part, path: readonly Vec3[], open: readonly number[]): void {
  p.add('rubber', Kit.tube(path, 0.088, 48, 16));
  const last = path.length - 1;
  const ends: Ends = [[path[0], path[1]], [path[last], path[last - 1]]]; // prettier-ignore
  ends.forEach(([end, next], i) => {
    const inward: Vec3 = [next[0] - end[0], next[1] - end[1], next[2] - end[2]];
    const place = (g: BufferGeometry, along: number) => Kit.aim(Kit.at(g, 0, along, 0), end, inward);
    p.add('polish', place(Kit.ring(0.087, 0.098, 0.05, 'y', 36), 0.07));
    p.add('zinc', place(Kit.at(Kit.box(0.06, 0.04, 0.05, 0.008), 0.11, 0, 0), 0.07));
    if (!open.includes(i)) return;
    p.add('black', place(Kit.ring(0.05, 0.075, 0.3, 'y', 28), -0.06), place(Kit.ring(0.05, 0.1, 0.05, 'y', 28), -0.1));
  });
}
