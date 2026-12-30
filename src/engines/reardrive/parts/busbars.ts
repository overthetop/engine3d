import * as Kit from '../../../modeling/kit';
import type { Finish } from '../../../modeling/finishes';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { COLUMNS, inTray, PARALLEL, POSTS, ROWS, TERMINAL, TRAY } from '../layout';

const EDGE = 0.74;
const PLUS = 0.225;
const MINUS = 0.25;

/** Flat copper layers that join the modules: plus and minus from the capacitor, and one bar out for every phase. */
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
    p.add(finish, inTray(Kit.at(Kit.box(w, h, d, 0), ...at)));
  for (const [i, row] of ROWS.entries()) {
    for (const dz of PARALLEL) {
      const z = row + dz;
      // Down from the plus layer to the upper switch, and from the minus layer over it to the lower one
      put('copper', 0.05, 0.012, 0.09, [0.585, PLUS + 0.006, z]);
      put('copper', 0.012, 0.05, 0.09, [0.556, PLUS - 0.018, z]);
      put('copper', 0.5, 0.012, 0.05, [0.39, MINUS + 0.006, z]);
      put('copper', 0.012, 0.07, 0.05, [0.135, MINUS - 0.026, z]);
    }
    // The phase gathers between its two groups of modules, and leaves over the lower one
    put('copper', 0.05, 0.012, 0.54, [(COLUMNS.high + COLUMNS.low) / 2 + 0.05, 0.195, row]);
    put('copper', 0.05, 0.012, 0.54, [COLUMNS.low - 0.125, 0.195, row]);
    put('copper', 0.012, 0.11, 0.3, [COLUMNS.low - 0.15, 0.245, row]);
    const [px, py] = POSTS[i];
    const path: Vec3[] = [
      [COLUMNS.low - 0.145, TERMINAL, row],
      [-0.25, TERMINAL, row],
      [px + 0.22, TERMINAL, py],
      [px + 0.02, TERMINAL, py],
    ];
    p.add('copper', inTray(Kit.bar(path, 0.17, 0.02, () => [0, 1, 0])));
    p.add('zinc', ...Kit.boltAt(0.032, 0.04, px + 0.09, TERMINAL + 0.01, py).map(inTray));
  }
  p.anchors.push([TRAY.x + 0.66, TRAY.y, TRAY.z - MINUS], [TRAY.x - 0.3, TRAY.y, TRAY.z - TERMINAL]);
}
