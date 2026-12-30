import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { COLUMNS, inTray, PARALLEL, ROWS, TRAY } from '../layout';

/** 24 power modules of silicon carbide: for each phase four side by side toward plus, and four toward minus. */
export function sicmodules(p: Part): void {
  const y = TRAY.floor;
  for (const row of ROWS)
    for (const x of Object.values(COLUMNS))
      for (const dz of PARALLEL) {
        const z = row + dz;
        const put = (g: ReturnType<typeof Kit.box>, dx: number, dy: number, dv = 0) =>
          inTray(Kit.at(g, x + dx, y + dy, z + dv));
        p.add('copper', put(Kit.box(0.2, 0.014, 0.116, 0.003), 0, 0.009));
        p.add('black', put(Kit.loft([{ y: 0, w: 0.166, d: 0.108, r: 0.01 }, { y: 0.026, w: 0.166, d: 0.108, r: 0.01 }, { y: 0.038, w: 0.152, d: 0.096, r: 0.008 }], { seg: 2 }), 0, 0.016)); // prettier-ignore
        // Wide tabs for the current, and three thin legs for control, all bent upward
        for (const dv of [-0.027, 0.027]) p.add('zinc', put(Kit.box(0.05, 0.01, 0.036, 0), 0.104, 0.036, dv));
        p.add('zinc', put(Kit.box(0.05, 0.01, 0.08, 0), -0.104, 0.036));
        for (const dv of [-0.045, -0.033]) {
          p.add('brass', put(Kit.box(0.009, 0.262, 0.007, 0), 0.09, 0.162, dv));
        }
        p.add('dark', put(Kit.cyl(0.009, 0.003, 'y', 10, 0), -0.055, 0.0545, 0.03));
      }
  // One temperature sensor for each phase, on the floor between its two groups
  for (const row of ROWS) p.add('bronze', inTray(Kit.at(Kit.box(0.05, 0.02, 0.05, 0.003), 0.2, y + 0.01, row)));
  p.anchors.push([TRAY.x + COLUMNS.low, TRAY.y, TRAY.z - 0.2], [TRAY.x + COLUMNS.high, TRAY.y + ROWS[2], TRAY.z - 0.2]);
}
