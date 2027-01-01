import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { DieselMoving } from '../moving';

/** Forged rods with cracked caps. Their origin is the crankpin. */
export function rods(p: Part, moving: DieselMoving): void {
  const L = dims.rodL;
  const big = new Shape();
  big.absarc(0, 0, 0.305, 0.55, Math.PI - 0.55, false);
  for (const [x, y] of [[-0.35, 0.14], [-0.35, -0.14], [-0.27, -0.2]]) big.lineTo(x, y); // prettier-ignore
  big.absarc(0, 0, 0.305, Math.PI + 0.72, Math.PI * 2 - 0.72, false);
  for (const [x, y] of [[0.27, -0.2], [0.35, -0.14], [0.35, 0.14]]) big.lineTo(x, y); // prettier-ignore
  Kit.hole(big, 0, 0, 0.247);
  const rail = (s: number): Vec2[] => [[s * 0.2, 0.24], [s * 0.125, L - 0.13], [s * 0.08, L - 0.13], [s * 0.13, 0.24]]; // prettier-ignore
  const web: Vec2[] = [[-0.17, 0.24], [0.17, 0.24], [0.1, L - 0.13], [-0.1, L - 0.13]]; // prettier-ignore
  const body = [
    Kit.ext(big, 0.26, { bevel: 0.014, curve: 7 }),
    Kit.ext(Kit.poly(web), 0.07, { bevel: 0 }),
    Kit.at(Kit.ring(0.152, 0.205, 0.24, 'z', 18), 0, L, 0),
    Kit.ext(Kit.poly(rail(1)), 0.19, { bevel: 0.012 }),
    Kit.ext(Kit.poly(rail(-1).reverse()), 0.19, { bevel: 0.012 }),
  ];
  const bolts = [-1, 1].flatMap((s) => [
    ...Kit.boltAt(0.045, 0.07, s * 0.298, -0.145, 0, Math.PI),
    Kit.at(Kit.cyl(0.034, 0.05, 'y', 10), s * 0.298, 0.15, 0),
    // Where the cap was cracked off the rod
    Kit.at(Kit.box(0.1, 0.005, 0.264, 0), s * 0.3, 0, 0),
  ]);
  moving.rods = p.instanced(
    { forged: body, bolt: bolts, bronze: [Kit.at(Kit.ring(0.1405, 0.154, 0.242, 'z', 22, 0), 0, L, 0)] }, // prettier-ignore
    dims.bores.length,
  );
  for (const z of dims.bores) p.anchors.push([0, 0.8, z]);
}

/** Two half shells for each crankpin. */
export function rodbearings(p: Part, moving: DieselMoving): void {
  const half = (from: number) => {
    const s = new Shape();
    s.absarc(0, 0, 0.2475, from + 0.012, from + Math.PI - 0.012, false);
    s.absarc(0, 0, 0.227, from + Math.PI - 0.012, from + 0.012, true);
    return Kit.ext(s, 0.24, { bevel: 0, curve: 9 });
  };
  moving.rodShells = p.instanced({ satin: [half(0)], bronze: [half(Math.PI)] }, dims.bores.length);
  for (const z of dims.bores) p.anchors.push([0, 0.2, z]);
}
