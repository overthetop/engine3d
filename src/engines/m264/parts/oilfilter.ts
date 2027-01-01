import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { FILTER } from './timingcase';

/** Paper element with a core of plastic. It comes out upward with the cap. */
export function filterelement(p: Part): void {
  const { x, z, from, to } = FILTER;
  const [low, high] = [from + 0.1, to - 0.02];
  const middle = (low + high) / 2;
  const fold = Kit.circle(72, 1).map(
    ([dx, dy], i) => [dx * (i % 2 ? 0.178 : 0.1), dy * (i % 2 ? 0.178 : 0.1)] as const,
  );
  const paper = Kit.poly(fold.map(([a, b]) => [a, b]));
  Kit.hole(paper, 0, 0, 0.075);
  p.add('coating', Kit.at(Kit.plan(paper, low + 0.03, high - 0.03, { bevel: 0, curve: 6, crease: 0.3 }), x, 0, z));
  for (const y of [low + 0.015, high - 0.015]) p.add('nylon', Kit.at(Kit.ring(0.06, 0.188, 0.03, 'y', 28), x, y, z));
  p.add('plastic', Kit.at(Kit.ring(0.055, 0.074, high - low + 0.1, 'y', 18), x, middle, z));
  p.anchors.push([x, middle, z]);
}

/** Screw cap of plastic, with a hexagon for the socket and a seal that is renewed with the element. */
export function filtercap(p: Part): void {
  const { x, z, r, to } = FILTER;
  p.add('rubber', Kit.at(Kit.torus(r - 0.005, 0.013, 'y', 32, 6), x, to + 0.012, z));
  p.add('plastic', Kit.at(Kit.lathe([[0, 0.02], [r + 0.035, 0.02], [r + 0.04, 0.035], [r + 0.04, 0.09], [r, 0.13], [0.12, 0.17], [0, 0.175]], 34), x, to, z)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.ring(r - 0.05, r - 0.022, 0.16, 'y', 28), x, to - 0.06, z));
  p.add('plastic', Kit.at(Kit.hex(0.13, 0.11), x, to + 0.2, z));
  for (const [dx, dz] of Kit.circle(16, r + 0.036)) p.add('plastic', Kit.at(Kit.box(0.02, 0.055, 0.016, 0.003), x + dx, to + 0.065, z + dz, 0, Math.atan2(dx, dz) + Math.PI / 2)); // prettier-ignore
  p.anchors.push([x, to + 0.18, z]);
}

/** Middle of the heat exchanger, on the intake side of the crankcase. */
const COOLER = { x: 1.14, y: 1.0, z: -0.42 };

/** Stack of plates: oil runs through every other gap, coolant through the ones between. */
export function oilcooler(p: Part): void {
  const { x, y, z } = COOLER;
  const plate = Kit.rect(0.5, 0.6, 0.11);
  for (let i = 0; i < 7; i++) p.add('satin', Kit.at(Kit.ext(plate, 0.034, { bevel: 0.008, curve: 5 }).rotateY(Math.PI / 2), x - 0.1 + i * 0.044, y, z)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.box(0.08, 0.72, 0.62, 0.02), x - 0.17, y, z), Kit.at(Kit.box(0.24, 0.36, 0.46, 0.03), x - 0.3, y + 0.16, z)); // prettier-ignore
  for (const [dy, dz] of [[0.31, 0.25], [0.31, -0.25], [-0.31, 0.25], [-0.31, -0.25]]) p.add('zinc', Kit.boltAt(0.03, 0.04, x - 0.13, y + dy, z + dz, 0, 0, -Math.PI / 2)); // prettier-ignore
  for (const s of [-1, 1]) p.add('satin', Kit.at(Kit.cyl(0.06, 0.05, 'x', 16), x + 0.19, y + s * 0.18, z + s * 0.14));
  p.anchors.push([x, y, z]);
}
