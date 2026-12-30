import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';

/** Middle of the filter. */
export const FILTER = { x: 1.0, z: 1.75 };

/** Upright oil filter with a screw cap, its thermostat and the lines to the oil cooler. */
export function oilfilter(p: Part): void {
  const { x, z } = FILTER;
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, x, 0, z);
  p.add('diecast', put(Kit.lathe([[0, 0.92], [0.17, 0.92], [0.22, 0.98], [0.23, 1.1], [0.23, 1.92], [0.255, 1.94], [0.255, 1.99], [0, 1.99]], 36))); // prettier-ignore
  p.add('diecast', Kit.at(Kit.box(0.3, 0.72, 0.5, 0.03), x - 0.27, 1.42, z), Kit.at(Kit.box(0.09, 0.94, 0.68, 0.02), x - 0.4, 1.42, z)); // prettier-ignore
  for (const dy of [-0.38, 0.38]) for (const dz of [-0.28, 0.28]) p.add('zinc', Kit.boltAt(0.034, 0.05, x - 0.355, 1.42 + dy, z + dz, 0, 0, -Math.PI / 2)); // prettier-ignore
  // Cap with grip ribs and a hexagon for the wrench
  p.add('plastic', put(Kit.lathe([[0, 2.17], [0.1, 2.17], [0.14, 2.15], [0.235, 2.12], [0.245, 2.1], [0.245, 1.99], [0, 1.99]].map(([r, y]) => [r, y] as const).toReversed(), 32))); // prettier-ignore
  for (const [dx, dz] of Kit.circle(20, 0.243)) p.add('plastic', Kit.at(Kit.box(0.02, 0.1, 0.02, 0), x + dx, 2.05, z + dz, 0, Math.atan2(dx, dz), 0)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.hex(0.09, 0.06), x, 2.2, z));
  // Thermostat for the cooler and its two unions
  p.add('diecast', Kit.at(Kit.cyl(0.09, 0.5, 'z', 22), x + 0.08, 1.06, z + 0.18));
  p.add('bolt', Kit.at(Kit.hex(0.08, 0.05, 'z'), x + 0.08, 1.06, z + 0.45));
  for (const [i, dy] of [0, 0.2].entries()) {
    p.add('zinc', Kit.at(Kit.hex(0.07, 0.08, 'x'), x + 0.25, 1.16 + dy, z - 0.06 + i * 0.02));
    p.add('satin', Kit.tube([[x + 0.28, 1.16 + dy, z - 0.06 + i * 0.02], [x + 0.4, 1.16 + dy, z], [x + 0.44, 1.12 + dy * 0.9, z + 0.2], [x + 0.46, 1.0 + dy * 0.8, z + 0.5]], 0.042, 18, 10)); // prettier-ignore
    p.add('rubber', Kit.at(Kit.cyl(0.056, 0.16, 'z', 12), x + 0.46, 1.0 + dy * 0.8, z + 0.52, 0.4));
  }
  p.label(['OIL', '10W-60'], 0.26, 0.16, [x, 1.55, z + 0.2325, 0, 0, 0], { color: '#14171c', background: '#dfe3e8', metalness: 0, roughness: 0.5 }); // prettier-ignore
  p.anchors.push([x, 2.1, z]);
}
