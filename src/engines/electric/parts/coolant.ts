import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { TRAY } from '../layout';

/** Center line of each hose. The coolant passes the inverter first, then the motor, then leaves. */
const HOSES: readonly (readonly Vec3[])[] = [
  [[-0.35, 1.56, TRAY.z1 + 0.1], [-0.35, 1.56, 1.62], [-0.45, 1.5, 1.85], [-0.8, 1.42, 1.95], [-1.2, 1.38, 1.95]], // prettier-ignore
  [[-1.1, 1.56, 0.2], [-1.38, 1.56, 0.2], [-1.68, 1.44, 0.26], [-1.8, 1.0, 0.48], [-1.72, 0.5, 0.6], [-1.5, 0.35, 0.62]], // prettier-ignore
  [[-1.5, -0.45, 0.62], [-1.72, -0.45, 0.66], [-1.88, -0.5, 0.85], [-1.92, -0.6, 1.2], [-1.92, -0.66, 1.55]], // prettier-ignore
];

/** Coolant hoses with their clamps and pipe ends. */
export function coolant(p: Part): void {
  for (const path of HOSES) p.add('rubber', Kit.tube(path, 0.105, 56, 20));
  const ends = HOSES.flatMap((path) => [[path[0], path[1]], [path[path.length - 1], path[path.length - 2]]] as const); // prettier-ignore
  ends.forEach(([end, next], i) => {
    const inward: Vec3 = [next[0] - end[0], next[1] - end[1], next[2] - end[2]];
    const place = (g: BufferGeometry, along: number) => Kit.aim(Kit.at(g, 0, along, 0), end, inward);
    p.add('steel', place(Kit.ring(0.104, 0.116, 0.05, 'y', 36), 0.09));
    p.add('zinc', place(Kit.at(Kit.box(0.07, 0.045, 0.05, 0.008), 0.13, 0, 0), 0.09));
    // The first and last hose lead to the radiator: a connector closes them
    const open = i === 1 || i === 5;
    p.add(open ? 'black' : 'alu', place(Kit.ring(0.06, 0.085, open ? 0.3 : 0.16, 'y', 28), open ? -0.06 : -0.03));
    if (open) p.add('black', place(Kit.ring(0.06, 0.115, 0.05, 'y', 28), -0.1));
  });
  p.anchors.push([-0.8, 1.45, 1.95], [-1.8, 1.0, 0.48]);
}
