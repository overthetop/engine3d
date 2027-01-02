import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { M264Moving } from '../moving';
import { boltAt, box } from '../shapes';

/** Forged rods with caps broken off on purpose, and a bushing in the small end. Their origin is the crankpin. */
export function rods(p: Part, moving: M264Moving): void {
  const L = dims.rodL;
  const big = new Shape();
  big.absarc(0, 0, 0.31, 0.55, Math.PI - 0.55, false);
  for (const [x, y] of [[-0.345, 0.13], [-0.345, -0.13], [-0.265, -0.19]]) big.lineTo(x, y); // prettier-ignore
  big.absarc(0, 0, 0.31, Math.PI + 0.7, Math.PI * 2 - 0.7, false);
  for (const [x, y] of [[0.265, -0.19], [0.345, -0.13], [0.345, 0.13]]) big.lineTo(x, y); // prettier-ignore
  Kit.hole(big, 0, 0, 0.256);
  const rail = (s: number): Vec2[] => [[s * 0.185, 0.25], [s * 0.105, L - 0.11], [s * 0.065, L - 0.11], [s * 0.12, 0.25]]; // prettier-ignore
  const web: Vec2[] = [[-0.16, 0.25], [0.16, 0.25], [0.09, L - 0.11], [-0.09, L - 0.11]]; // prettier-ignore
  // The eye is narrow at the top, where little pulls on it, and wide at the bottom, where the gas pushes
  const ring = Kit.lathe([[0.1165, -0.11], [0.168, -0.11], [0.174, -0.1], [0.174, 0.1], [0.168, 0.11], [0.1165, 0.11], [0.1165, -0.11]], 18, 'z'); // prettier-ignore
  const position = ring.getAttribute('position');
  for (let i = 0; i < position.count; i++) position.setZ(i, position.getZ(i) * (1 - Math.max(0, position.getY(i)) * 2));
  const body = [
    Kit.ext(big, 0.25, { bevel: 0.014, curve: 10 }),
    Kit.ext(Kit.poly(web), 0.06, { bevel: 0 }),
    Kit.at(ring, 0, L, 0),
    Kit.ext(Kit.poly(rail(1)), 0.17, { bevel: 0.012 }),
    Kit.ext(Kit.poly(rail(-1).reverse()), 0.17, { bevel: 0.012 }),
  ];
  const bolts = [-1, 1].flatMap((s) => [
    ...boltAt(0.045, 0.07, s * 0.298, -0.14, 0, Math.PI),
    Kit.at(Kit.cyl(0.034, 0.05, 'y', 8), s * 0.298, 0.14, 0),
    // Where the cap was cracked off the rod
    Kit.at(box(0.09, 0.005, 0.254, 0), s * 0.301, 0, 0),
  ]);
  const bushing = Kit.at(Kit.ring(0.1155, 0.124, 0.2, 'z', 16, 0), 0, L, 0);
  moving.rods = p.instanced({ forged: body, bolt: bolts, bronze: [bushing] }, dims.bores.length);
  for (const z of dims.bores) p.anchors.push([0, 0.8, z]);
}

/** Two half shells for each crankpin. */
export function rodbearings(p: Part, moving: M264Moving): void {
  const shell = new Shape();
  shell.absarc(0, 0, 0.2555, 0.02, Math.PI - 0.02, false);
  shell.absarc(0, 0, 0.2405, Math.PI - 0.02, 0.02, true);
  const half = (turn: number) => Kit.at(Kit.ext(shell, 0.235, { bevel: 0, curve: 11 }), 0, 0, 0, 0, 0, turn);
  // A lug on each shell falls into a notch of the rod
  const lugs = [1, -1].map((s) => Kit.at(box(0.01, 0.03, 0.05, 0.002), s * 0.254, s * 0.025, 0.06));
  moving.rodShells = p.instanced({ bronze: [half(0), half(Math.PI)], steel: lugs }, dims.bores.length);
  for (const z of dims.bores) p.anchors.push([0, 0.3, z]);
}
