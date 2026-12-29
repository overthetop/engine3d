import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { DieselMoving } from '../moving';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';

/** Connecting rods (instanced, origin at the big end). */
export function rods(p: Part, moving: DieselMoving): void {
  const L = dims.rodL;
  const big = new Shape();
  big.absarc(0, 0, 0.275, 0.62, Math.PI - 0.62, false);
  big.lineTo(-0.33, 0.12);
  big.lineTo(-0.33, -0.12);
  big.lineTo(-0.25, -0.17);
  big.absarc(0, 0, 0.275, Math.PI + 0.75, Math.PI * 2 - 0.75, false);
  big.lineTo(0.25, -0.17);
  big.lineTo(0.33, -0.12);
  big.lineTo(0.33, 0.12);
  Kit.hole(big, 0, 0, 0.2);
  const web = Kit.poly([
    [-0.16, 0.2],
    [0.16, 0.2],
    [0.095, L - 0.12],
    [-0.095, L - 0.12],
  ]);
  const rail = (s: 1 | -1) =>
    Kit.ext(
      Kit.poly([
        [s * 0.175, 0.2],
        [s * 0.11, L - 0.12],
        [s * 0.065, L - 0.12],
        [s * 0.115, 0.2],
      ]),
      0.19,
      { bevel: 0.012 },
    );
  const body = [
    Kit.ext(big, 0.3, { bevel: 0.016, curve: 22 }),
    Kit.ext(web, 0.075, { bevel: 0 }),
    Kit.at(Kit.ring(0.14, 0.2, 0.27, 'z', 36), 0, L, 0),
    rail(1),
    Kit.ext(
      Kit.poly([
        [-0.115, 0.2],
        [-0.065, L - 0.12],
        [-0.11, L - 0.12],
        [-0.175, 0.2],
      ]),
      0.19,
      { bevel: 0.012 },
    ),
  ];
  const bolts = [-1, 1].flatMap((s) => [
    ...Kit.bolt(0.042, 0.06).map((g) => Kit.at(g, s * 0.285, -0.135, 0, Math.PI)),
    Kit.at(Kit.cyl(0.032, 0.08, 'y', 12), s * 0.285, 0.15, 0),
  ]);
  bolts.push(...[-1, 1].map((s) => Kit.at(Kit.box(0.14, 0.006, 0.304, 0), s * 0.27, 0, 0)));
  moving.rods = p.instanced(
    {
      forged: body,
      bolt: bolts,
      bronze: [Kit.at(Kit.ring(0.121, 0.142, 0.275, 'z', 32), 0, L, 0), Kit.ring(0.185, 0.202, 0.305, 'z', 36)],
    },
    4,
  );
  dims.bores.forEach((z) => p.anchors.push([0, 0.8, z]));
}
