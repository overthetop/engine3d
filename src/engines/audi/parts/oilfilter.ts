import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';

/** Middle of the filter, which is changed from above. */
export const FILTER = { x: 1.2, z: 1.72, from: 1.78, to: 2.74 };
/** z of the threads for the pressure switches and for the valve of the piston jets. */
export const OIL_PORTS = [1.2, 0.95, 0.68] as const;
export const OIL_PORT = { x: 0.79, y: 1.82 };
/** Middle of the oil cooler. */
const COOLER = { x: 1.24, y: 1.4, z: 0.72 };

/** The filter: a black can with a hexagon on its closed end. */
export function oilfilter(p: Part): void {
  const { x, z, from, to } = FILTER;
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, x, 0, z);
  p.add('gloss', put(Kit.lathe([[0, from + 0.14], [0.21, from + 0.14], [0.215, from + 0.15], [0.215, to - 0.14], [0.2, to - 0.08], [0.15, to - 0.04], [0, to - 0.03]], 44))); // prettier-ignore
  for (const [dx, dz] of Kit.circle(14, 0.207)) p.add('gloss', Kit.at(Kit.box(0.03, 0.1, 0.018, 0.004), x + dx, to - 0.15, z + dz, 0, Math.atan2(dx, dz) + Math.PI / 2)); // prettier-ignore
  p.add('gloss', Kit.at(Kit.hex(0.1, 0.05), x, to - 0.01, z));
  p.add('rubber', Kit.at(Kit.ring(0.19, 0.218, 0.025, 'y', 36), x, from + 0.128, z));
  p.label(['OIL', 'VW 502 00'], 0.24, 0.16, [x + 0.217, 2.28, z, 0, Math.PI / 2, 0], { color: '#14171c', background: '#dfe3e8', metalness: 0, roughness: 0.5 }); // prettier-ignore
  p.anchors.push([x, 2.3, z]);
}

/** One aluminum bracket carries the filter, the oil cooler, the belt tensioner, the alternator and the compressor. */
export function bracket(p: Part): void {
  // A plate on the block with arms that reach outward
  p.add('diecast', Kit.at(Kit.box(0.08, 0.9, 1.34, 0.02), 0.64, 1.6, 1.2));
  p.add('diecast', Kit.at(Kit.box(0.5, 0.09, 0.42, 0.02), 0.92, 1.7, 1.68), Kit.at(Kit.box(0.5, 0.09, 0.62, 0.02), 0.92, 1.24, 1.2)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.box(0.5, 0.5, 0.06, 0.02), 0.9, 1.46, 1.84), Kit.at(Kit.box(0.09, 0.62, 0.09, 0.02), 1.08, 0.96, 1.74)); // prettier-ignore
  for (const y of [1.24, 1.96]) for (const z of [0.62, dims.bores[0] - 0.12, 1.8]) p.add('zinc', Kit.boltAt(0.04, 0.055, 0.68, y, z, 0, 0, -Math.PI / 2)); // prettier-ignore
  // Seat of the filter
  const { x, z: middle, from } = FILTER;
  p.add('diecast', Kit.at(Kit.lathe([[0, from - 0.12], [0.12, from - 0.12], [0.2, from - 0.04], [0.225, from], [0.225, from + 0.115], [0, from + 0.115]], 36), x, 0, middle)); // prettier-ignore
  p.anchors.push([0.9, 1.7, 1.7], [0.7, 1.4, 1.2]);
  // Pressure sensors and the switch for the piston jets screw in here
  for (const z of OIL_PORTS) p.add('diecast', Kit.at(Kit.cyl(0.1, 0.14, 'x', 20), 0.72, OIL_PORT.y, z));
}

/** Stack of plates: oil runs through every other gap, coolant through the ones between. */
export function oilcooler(p: Part): void {
  const { x, y, z } = COOLER;
  const plate = Kit.rect(0.62, 0.52, 0.12);
  for (let i = 0; i < 9; i++) p.add('satin', Kit.at(Kit.ext(plate, 0.034, { bevel: 0.008, curve: 5 }).rotateY(Math.PI / 2), x - 0.2 + i * 0.044, y, z)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.box(0.06, 0.62, 0.72, 0.02), x - 0.26, y, z), Kit.at(Kit.box(0.36, 0.3, 0.5, 0.03), x - 0.44, y, z)); // prettier-ignore
  p.add('satin', Kit.at(Kit.cyl(0.07, 0.05, 'x', 18), x + 0.18, y + 0.14, z + 0.18));
  p.add('satin', Kit.at(Kit.cyl(0.07, 0.05, 'x', 18), x + 0.18, y - 0.14, z - 0.18));
  p.anchors.push([x, y, z]);
}
