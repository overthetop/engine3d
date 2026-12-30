import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { COOLER, TRAY } from '../layout';
import { COOLER_PORTS } from './heatexchanger';
import { PORTS } from './invertercase';

const Z = TRAY.z - 0.2;
const X = TRAY.x - TRAY.halfW - 0.2;
const [HIGH, LOW] = PORTS.map((z) => TRAY.y - z);
const EX = COOLER.x - COOLER.w / 2 - 0.1;
const EY = COOLER.top - 0.2;
const [BACK, FRONT] = COOLER_PORTS.map((dz) => COOLER.z + dz);

/** Center line of each hose. The coolant passes the inverter first, then the heat exchanger, then leaves. */
const HOSES: readonly (readonly Vec3[])[] = [
  [[X, HIGH, Z], [X - 0.2, HIGH, Z], [X - 0.36, HIGH + 0.08, Z + 0.05], [X - 0.42, HIGH + 0.36, Z + 0.16], [X - 0.42, HIGH + 0.75, Z + 0.22]], // prettier-ignore
  [[X, LOW, Z], [X - 0.18, LOW, Z], [X - 0.32, LOW - 0.12, Z + 0.14], [-2.2, -1.15, -2.0], [-2.05, EY - 0.02, -1.25], [-1.75, EY, BACK - 0.08], [EX - 0.14, EY, BACK], [EX, EY, BACK]], // prettier-ignore
  [[EX, EY, FRONT], [EX - 0.2, EY, FRONT], [-1.72, EY + 0.03, FRONT + 0.12], [-1.86, EY + 0.12, FRONT + 0.5], [-1.88, EY + 0.16, FRONT + 1.0]], // prettier-ignore
];

/** Coolant hoses with their clamps and pipe ends. */
export function coolant(p: Part): void {
  for (const path of HOSES) p.add('rubber', Kit.tube(path, 0.088, 44, 16));
  const ends = HOSES.flatMap((path) => [[path[0], path[1]], [path[path.length - 1], path[path.length - 2]]] as const); // prettier-ignore
  ends.forEach(([end, next], i) => {
    const inward: Vec3 = [next[0] - end[0], next[1] - end[1], next[2] - end[2]];
    const place = (g: BufferGeometry, along: number) => Kit.aim(Kit.at(g, 0, along, 0), end, inward);
    p.add('polish', place(Kit.ring(0.087, 0.098, 0.05, 'y', 36), 0.07));
    p.add('zinc', place(Kit.at(Kit.box(0.06, 0.04, 0.05, 0.008), 0.11, 0, 0), 0.07));
    // The first and last hose lead to the radiator: a connector closes them
    if (i !== 1 && i !== 5) return;
    p.add('black', place(Kit.ring(0.05, 0.075, 0.3, 'y', 28), -0.06), place(Kit.ring(0.05, 0.1, 0.05, 'y', 28), -0.1));
  });
  p.anchors.push([-2.2, -1.1, -2.0], [X - 0.42, HIGH + 0.4, Z + 0.17]);
}
