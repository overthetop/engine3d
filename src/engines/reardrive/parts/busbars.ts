import * as Kit from '../../../modeling/kit';
import type { Finish } from '../../../modeling/finishes';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { brick, COLUMNS, inTray, LEADS, PARALLEL, PHASE_Z, POSTS, ROWS, TERMINAL, TRAY, TUNNEL } from '../layout';

const EDGE = 0.74;
const PLUS = 0.225;
const MINUS = 0.25;

/** Flat copper layers that bring plus and minus from the capacitor to the modules. */
export function busbars(p: Part): void {
  const sheet = (finish: Finish, from: number, y: number, thick: number, grow = 0) => {
    const [w, h] = [EDGE - from + grow, 1.76 + grow];
    p.add(finish, inTray(Kit.plan(Kit.rect(w, h, 0.03, (EDGE + from) / 2, 0), y, y + thick, { bevel: 0.002 })));
  };
  // Minus reaches farther than plus, with a film between them. Side by side they cancel each other's field
  sheet('copper', 0.6, PLUS, 0.012);
  sheet('orange', 0.585, PLUS + 0.014, 0.006, 0.016);
  sheet('copper', 0.62, MINUS, 0.012);
  const put = (finish: Finish, w: number, h: number, d: number, at: Vec3) =>
    p.add(finish, inTray(Kit.at(brick(w, h, d), ...at)));
  for (const row of ROWS) {
    for (const dz of PARALLEL) {
      const z = row + dz;
      // Down from the plus layer to the upper switch, and from the minus layer over it to the lower one
      put('copper', 0.05, 0.012, 0.09, [0.585, PLUS + 0.006, z]);
      put('copper', 0.012, 0.05, 0.09, [0.556, PLUS - 0.018, z]);
      put('copper', 0.5, 0.012, 0.05, [0.39, MINUS + 0.006, z]);
      put('copper', 0.012, 0.07, 0.05, [0.135, MINUS - 0.026, z]);
    }
  }
  p.anchors.push([TRAY.x + 0.66, TRAY.y, TRAY.z + MINUS]);
}

/** Three wide bars that gather each phase from its modules, and stand up through the board toward the motor. */
export function phaselugs(p: Part): void {
  const put = (w: number, h: number, d: number, at: Vec3) => p.add('copper', inTray(Kit.at(brick(w, h, d), ...at)));
  for (const [i, row] of ROWS.entries()) {
    // The phase gathers between its two groups of modules, and leaves over the lower one
    put(0.05, 0.012, 0.54, [(COLUMNS.high + COLUMNS.low) / 2 + 0.05, 0.195, row]);
    put(0.05, 0.012, 0.54, [COLUMNS.low - 0.125, 0.195, row]);
    put(0.012, 0.11, 0.3, [COLUMNS.low - 0.15, 0.245, row]);
    const [px, py] = POSTS[i];
    const path: Vec3[] = [
      [COLUMNS.low - 0.145, TERMINAL, row],
      [-0.25, TERMINAL, row],
      [px + 0.22, TERMINAL, py],
      [px + 0.05, TERMINAL, py],
      [px - 0.01, TERMINAL + 0.02, py],
      [px - 0.028, TERMINAL + 0.08, py],
      [px - 0.028, PHASE_Z - TRAY.z + 0.06, py],
    ];
    const face = (k: number): Vec3 => (k < 4 ? [0, 1, 0] : k === 4 ? [1, 1, 0] : [1, 0, 0]);
    p.add('copper', inTray(Kit.bar(path, 0.14, 0.022, face)));
    p.add('black', inTray(Kit.at(Kit.box(0.066, 0.16, 0.16, 0.006), px - 0.028, 0.45, py)));
  }
  p.anchors.push([TUNNEL.x, LEADS[2], PHASE_Z - 0.1]);
}
