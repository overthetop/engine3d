import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { BmwMoving } from '../moving';

/** Slim forged rods with cracked caps. Their origin is the crankpin. */
export function rods(p: Part, moving: BmwMoving): void {
  const L = dims.rodL;
  const big = new Shape();
  big.absarc(0, 0, 0.315, 0.55, Math.PI - 0.55, false);
  for (const [x, y] of [[-0.355, 0.13], [-0.355, -0.13], [-0.27, -0.19]]) big.lineTo(x, y); // prettier-ignore
  big.absarc(0, 0, 0.315, Math.PI + 0.7, Math.PI * 2 - 0.7, false);
  for (const [x, y] of [[0.27, -0.19], [0.355, -0.13], [0.355, 0.13]]) big.lineTo(x, y); // prettier-ignore
  Kit.hole(big, 0, 0, 0.262);
  const rail = (s: number): Vec2[] => [[s * 0.18, 0.25], [s * 0.1, L - 0.1], [s * 0.062, L - 0.1], [s * 0.115, 0.25]]; // prettier-ignore
  const web: Vec2[] = [[-0.16, 0.25], [0.16, 0.25], [0.085, L - 0.1], [-0.085, L - 0.1]]; // prettier-ignore
  const body = [
    Kit.ext(big, 0.25, { bevel: 0.014, curve: 11 }),
    Kit.ext(Kit.poly(web), 0.06, { bevel: 0 }),
    Kit.at(Kit.ring(0.118, 0.17, 0.24, 'z', 20), 0, L, 0),
    Kit.ext(Kit.poly(rail(1)), 0.17, { bevel: 0.01 }),
    Kit.ext(Kit.poly(rail(-1).reverse()), 0.17, { bevel: 0.01 }),
  ];
  const bolts = [-1, 1].flatMap((s) => [
    ...Kit.boltAt(0.045, 0.07, s * 0.305, -0.14, 0, Math.PI),
    Kit.at(Kit.cyl(0.034, 0.06, 'y', 8), s * 0.305, 0.15, 0),
    // Where the cap was cracked off the rod
    Kit.at(Kit.box(0.1, 0.005, 0.254, 0), s * 0.308, 0, 0),
  ]);
  moving.rods = p.instanced(
    { forged: body, bolt: bolts, bronze: [Kit.at(Kit.ring(0.106, 0.12, 0.244, 'z', 18, 0), 0, L, 0)] }, // prettier-ignore
    dims.bores.length,
  );
  for (const z of dims.bores) p.anchors.push([0, 0.8, z]);
}

/** Two half shells for every crankpin. A stripe on the edge tells them apart: blue in the rod, red in the cap. */
export function rodbearings(p: Part, moving: BmwMoving): void {
  const half = (outer: number, inner: number, upper: boolean) => {
    const s = new Shape();
    const [from, to] = upper ? [0.01, Math.PI - 0.01] : [Math.PI + 0.01, Math.PI * 2 - 0.01];
    s.absarc(0, 0, outer, from, to, false);
    s.absarc(0, 0, inner, to, from, true);
    return Kit.ext(s, 0.226, { bevel: 0, curve: 9 });
  };
  const mark = (y: number) => Kit.at(Kit.box(0.012, 0.012, 0.05, 0), 0.2475, y, 0.09);
  moving.rodShells = p.instanced(
    { bronze: [half(0.253, 0.2465, true), half(0.253, 0.2465, false)], satin: [half(0.2615, 0.253, true), half(0.2615, 0.253, false)], wireBlue: [mark(0.012)], red: [mark(-0.012)] }, // prettier-ignore
    dims.bores.length,
  );
  for (const z of dims.bores) p.anchors.push([0, 0.2, z]);
}
