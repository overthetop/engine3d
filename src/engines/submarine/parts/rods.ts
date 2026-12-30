import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Finish } from '../../../modeling/finishes';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import type { SubmarineMoving } from '../moving';
import { bolts } from '../shapes';

const L = dims.rodL;
const SMALL_R = 0.112;

/** One connecting rod, with the crankpin at the origin and the piston pin at y = L. */
function rod() {
  const big = new Shape();
  big.absarc(0, 0, 0.168, 0.75, Math.PI - 0.75, false);
  big.lineTo(-0.2, 0.05);
  big.lineTo(-0.2, -0.05);
  big.absarc(0, 0, 0.168, Math.PI + 0.75, Math.PI * 2 - 0.75, false);
  big.lineTo(0.2, -0.05);
  big.lineTo(0.2, 0.05);
  Kit.hole(big, 0, 0, 0.136);
  const web = Kit.poly([
    [-0.105, 0.13],
    [0.105, 0.13],
    [0.062, L - 0.08],
    [-0.062, L - 0.08],
  ]);
  const rail = (s: 1 | -1) => {
    const [a, b, c, d] = [s * 0.112, s * 0.07, s * 0.042, s * 0.078];
    const outline = Kit.poly([
      [a, 0.12],
      [b, L - 0.08],
      [c, L - 0.08],
      [d, 0.12],
    ]);
    return Kit.ext(outline, 0.115, { bevel: 0.007 });
  };
  const eye = Kit.at(Kit.ring(0.078, SMALL_R, 0.15, 'z', 22), 0, L, 0);
  const finishes: Partial<Record<Finish, ReturnType<typeof Kit.ext>[]>> = {
    forged: [Kit.ext(big, 0.18, { bevel: 0.01, curve: 8 }), Kit.ext(web, 0.045, { bevel: 0 }), rail(1), rail(-1), eye],
    bolt: [
      ...[-1, 1].flatMap((s) =>
        [-0.05, 0.05].flatMap((z) => [
          ...bolts([[s * 0.172, -0.072, z]], [0, -1, 0], 0.02),
          ...bolts([[s * 0.172, 0.072, z]], [0, 1, 0], 0.014),
        ]),
      ),
      ...[-1, 1].map((s) => Kit.at(Kit.box(0.07, 0.004, 0.182, 0), s * 0.168, 0, 0)),
    ],
    bronze: [Kit.at(Kit.ring(0.07, 0.08, 0.154, 'z', 20, 0), 0, L, 0), Kit.ring(0.126, 0.137, 0.184, 'z', 24, 0)],
  };
  return finishes;
}

/** Rods on the lower crankshaft. */
export function rods(p: Part, moving: SubmarineMoving): void {
  moving.rods = p.instanced(rod(), dims.cylinders.length);
  for (const z of dims.cylinders) p.anchors.push([0, 0.7, z]);
}

/** Rods that hang from the upper crankshaft. */
export function upperrods(p: Part, moving: SubmarineMoving): void {
  moving.upperRods = p.instanced(rod(), dims.cylinders.length);
  for (const z of dims.cylinders) p.anchors.push([0, dims.top - 0.7, z]);
}
