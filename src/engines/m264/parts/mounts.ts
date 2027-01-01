import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { MOUNT, SIDE_X } from './block';

/** An aluminum arm on each side of the crankcase, and the mount below it: rubber and oil inside a plastic housing. */
export function mounts(p: Part): void {
  const { y, z } = MOUNT;
  for (const [bank, s] of [
    [0, 1],
    [1, -1],
  ] as const) {
    const at = (g: ReturnType<typeof Kit.cyl>, x: number, dy: number, dz = 0, rz = 0) => Kit.at(g, s * x, y + dy, z + dz, 0, 0, s * rz); // prettier-ignore
    p.addBank(bank, 'alu', at(Kit.box(0.07, 0.62, 0.58, 0.03), SIDE_X + 0.095, 0));
    // The arm narrows outward, with a web in the middle
    p.addBank(bank, 'alu', ...[-0.2, 0.2].map((dz) => at(Kit.box(0.74, 0.3, 0.05, 0.015), SIDE_X + 0.42, 0.03, dz, -0.12))); // prettier-ignore
    p.addBank(bank, 'alu', at(Kit.box(0.76, 0.06, 0.42, 0.02), SIDE_X + 0.43, 0.14, 0, -0.16));
    p.addBank(bank, 'alu', at(Kit.box(0.66, 0.24, 0.05, 0.015), SIDE_X + 0.38, 0.05, 0, -0.1));
    p.addBank(bank, 'alu', at(Kit.cyl(0.19, 0.12, 'y', 22), SIDE_X + 0.86, 0.02));
    for (const dy of [-0.23, 0.23]) for (const dz of [-0.22, 0.22]) p.addBank(bank, 'zinc', ...Kit.boltAt(0.038, 0.05, s * (SIDE_X + 0.13), y + dy, z + dz, 0, 0, (-s * Math.PI) / 2)); // prettier-ignore
    // Mount: bolt, rubber cone, and the housing of plastic with its feet
    const foot = (g: ReturnType<typeof Kit.cyl>) => at(g, SIDE_X + 0.86, 0);
    p.addBank(
      bank,
      'zinc',
      foot(Kit.at(Kit.hex(0.08, 0.08), 0, 0.12, 0)),
      foot(Kit.at(Kit.cyl(0.05, 0.3, 'y', 12), 0, -0.05, 0)),
    );
    p.addBank(
      bank,
      'rubber',
      foot(
        Kit.lathe(
          [
            [0, -0.04],
            [0.13, -0.04],
            [0.2, -0.16],
            [0.215, -0.2],
            [0, -0.2],
          ],
          30,
        ),
      ),
    );
    p.addBank(bank, 'plastic', foot(Kit.lathe([[0, -0.5], [0.2, -0.5], [0.235, -0.47], [0.25, -0.22], [0.235, -0.18], [0.205, -0.18], [0, -0.19]], 26)), foot(Kit.at(Kit.box(0.26, 0.05, 0.66, 0.015), 0, -0.49, 0))); // prettier-ignore
    for (const dz of [-0.27, 0.27])
      p.addBank(bank, 'bolt', ...Kit.boltAt(0.035, 0.05, s * (SIDE_X + 0.86), y - 0.465, z + dz));
    for (const [dx, dz] of Kit.circle(6, 0.242)) p.addBank(bank, 'plastic', Kit.at(Kit.box(0.03, 0.24, 0.03, 0.006), s * (SIDE_X + 0.86) + dx, y - 0.34, z + dz, 0, Math.atan2(dx, dz))); // prettier-ignore
    p.anchors.push([s * (SIDE_X + 0.5), y + 0.1, z]);
  }
}
