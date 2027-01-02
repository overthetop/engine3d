import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { CASE_Z, COOLER, FILTER, onFilter } from './timingcase';
import { boltAt, box } from '../shapes';

const { r: R, high: TOP } = FILTER;
const at = (up: number): Vec3 => FILTER.foot.map((v, i) => v + FILTER.up[i] * up) as unknown as Vec3;

/** Paper element on a core of plastic, clipped to the cap. It comes out upward with it. */
export function filterelement(p: Part): void {
  const [low, high] = [0.1, TOP + 0.02];
  const [inner, outer] = [0.11, R - 0.06];
  const fold = Kit.circle(80, 1).map(([dx, dy], i) => [dx * (i % 2 ? outer : inner), dy * (i % 2 ? outer : inner)] as const); // prettier-ignore
  const paper = Kit.poly(fold.map(([a, b]) => [a, b]));
  Kit.hole(paper, 0, 0, 0.085);
  p.add('coating', onFilter(Kit.plan(paper, low + 0.03, high - 0.03, { bevel: 0, curve: 6, crease: 0.3 })));
  for (const y of [low + 0.015, high - 0.015]) p.add('nylon', onFilter(Kit.at(Kit.ring(0.065, outer + 0.01, 0.03, 'y', 30), 0, y, 0))); // prettier-ignore
  p.anchors.push(at((low + high) / 2));
}

/** Screw cap of black plastic with a hexagon for the socket. The long pipe in its middle closes the drain of the bowl. */
export function filtercap(p: Part): void {
  p.add('rubber', onFilter(Kit.torus(R - 0.005, 0.014, 'y', 34, 6), TOP + 0.012));
  p.add('black', onFilter(Kit.lathe([[0, 0.02], [R + 0.05, 0.02], [R + 0.055, 0.035], [R + 0.055, 0.09], [R + 0.02, 0.11], [R + 0.01, 0.17], [R - 0.06, 0.25], [0.16, 0.29], [0, 0.29]], 31), TOP)); // prettier-ignore
  p.add('black', onFilter(Kit.hex(0.13, 0.16), TOP + 0.35));
  p.add('dark', onFilter(Kit.cyl(0.07, 0.008, 'y', 10, 0), TOP + 0.431));
  for (const [dx, dz] of Kit.circle(20, R + 0.052)) p.add('black', onFilter(Kit.at(box(0.02, 0.055, 0.016, 0.003), dx, 0, dz, 0, Math.atan2(dx, dz) + Math.PI / 2), TOP + 0.065)); // prettier-ignore
  // Thread, and the pipe with its valve and two small seals
  p.add('black', onFilter(Kit.ring(R - 0.06, R - 0.028, 0.12, 'y', 28), TOP - 0.04));
  p.add('plastic', onFilter(Kit.ring(0.045, 0.062, TOP + 0.02, 'y', 12), TOP / 2 + 0.03), onFilter(Kit.cyl(0.04, 0.1, 'y', 8), 0.05)); // prettier-ignore
  for (const up of [0.03, 0.075]) p.add('rubber', onFilter(Kit.torus(0.04, 0.008, 'y', 12, 5), up));
  p.anchors.push(at(TOP + 0.3));
}

/** Stack of plates in front of the chain cover: oil runs through every other gap, coolant through the ones between. */
export function oilcooler(p: Part): void {
  const { x, y } = COOLER;
  const z = CASE_Z + 0.09;
  const base = Kit.rect(1.7, 1.0, 0.1);
  for (const [dx, dy] of [[-0.78, 0.42], [-0.3, 0.45], [0.3, 0.45], [0.78, 0.42], [-0.78, -0.42], [0.78, -0.42]]) Kit.hole(base, dx, dy, 0.03); // prettier-ignore
  p.add('satin', Kit.at(Kit.ext(base, 0.03, { bevel: 0.006, curve: 5 }), x, y, z + 0.015));
  const plate = Kit.rect(1.46, 0.84, 0.13);
  for (let i = 0; i < 11; i++) p.add('satin', Kit.at(Kit.ext(plate, 0.026, { bevel: 0.008, curve: 3 }), x, y, z + 0.05 + i * 0.032)); // prettier-ignore
  p.add('alu', Kit.at(Kit.ext(Kit.rect(1.4, 0.78, 0.12), 0.34, { bevel: 0, curve: 4 }), x, y, z + 0.2));
  p.add('satin', Kit.at(Kit.ext(Kit.rect(1.3, 0.68, 0.1), 0.02, { bevel: 0.006, curve: 5 }), x, y, z + 0.4));
  for (const [dx, dy] of [[-0.78, 0.42], [-0.3, 0.45], [0.3, 0.45], [0.78, 0.42], [-0.78, -0.42], [0.78, -0.42]]) p.add('zinc', boltAt(0.036, 0.05, x + dx, y + dy, z + 0.03, Math.PI / 2)); // prettier-ignore
  p.anchors.push([x, y, z + 0.4]);
}
