import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';

/** Middle of the upright housing, and its lower and upper end. */
export const FILTER = { x: 1.12, z: 0.42, from: 1.08, to: 2.2 };
/** Thread of the pressure switch. */
export const OIL_PORT: Vec3 = [FILTER.x + 0.27, 1.3, FILTER.z];
const COOLER = { x: 0.98, y: 1.62, z: -0.13 };

/** Housing for a paper element that is changed from above, with the oil cooler bolted to its side. */
export function oilfilter(p: Part): void {
  const { x, z, from, to } = FILTER;
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, x, 0, z);
  p.add('diecast', put(Kit.lathe([[0, from - 0.08], [0.16, from - 0.08], [0.21, from - 0.02], [0.23, 1.4], [0.235, to - 0.3], [0.255, to - 0.29], [0.255, to - 0.23], [0, to - 0.23]], 40))); // prettier-ignore
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    p.add('diecast', Kit.at(Kit.box(0.03, 0.6, 0.02, 0.005), x + Math.cos(a) * 0.236, 1.55, z + Math.sin(a) * 0.236, 0, -a)); // prettier-ignore
  }
  // Screw cap with a hexagon
  p.add('black', put(Kit.lathe([[0, to - 0.23], [0.25, to - 0.23], [0.25, to - 0.16], [0.225, to - 0.15], [0.225, to - 0.05], [0.19, to], [0, to]], 40)), Kit.at(Kit.hex(0.13, 0.08), x, to + 0.03, z)); // prettier-ignore
  for (const [dx, dz] of Kit.circle(18, 0.228)) p.add('black', Kit.at(Kit.box(0.016, 0.09, 0.026, 0.004), x + dx, to - 0.1, z + dz, 0, -Math.atan2(dz, dx))); // prettier-ignore
  p.label(['OIL', '5W-30'], 0.2, 0.13, [x, to + 0.0715, z, -Math.PI / 2, 0, 0], { color: '#e9b31f', metalness: 0, roughness: 0.5 }); // prettier-ignore
  // Folded paper element, seen in X-ray
  const inside = p.addHidden();
  p.mesh('filter', [Kit.at(Kit.gear(0.18, 40, 0.74, { bore: 0.08, depth: 0.05, bevel: 0 }), x, 1.56, z, Math.PI / 2)], inside); // prettier-ignore
  p.add('diecast', Kit.at(Kit.box(0.32, 0.5, 0.34, 0.03), x - 0.3, 1.52, z), Kit.at(Kit.box(0.06, 0.72, 0.62, 0.02), 0.66, 1.52, z)); // prettier-ignore
  for (const dy of [-0.3, 0.3]) for (const dz of [-0.25, 0.25]) p.add('zinc', Kit.boltAt(0.036, 0.05, 0.69, 1.52 + dy, z + dz, 0, 0, -Math.PI / 2)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.cyl(0.085, 0.14, 'x', 20), OIL_PORT[0] - 0.07, OIL_PORT[1], z));
  cooler(p);
  p.anchors.push([x, 1.8, z], [COOLER.x, COOLER.y, COOLER.z]);
}

/** Stack of plates: oil runs through every other gap, coolant through the ones between. */
function cooler(p: Part): void {
  const { x, y, z } = COOLER;
  const plate = Kit.rect(0.42, 0.62, 0.1);
  for (let i = 0; i < 9; i++) p.add('satin', Kit.at(Kit.ext(plate, 0.032, { bevel: 0.008, curve: 5 }), x, y, z - 0.18 + i * 0.041)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.box(0.5, 0.7, 0.05, 0.015), x, y, z + 0.18), Kit.at(Kit.box(0.34, 0.4, 0.2, 0.02), x + 0.06, y, z + 0.28)); // prettier-ignore
  for (const dy of [-0.2, 0.2]) p.add('satin', Kit.at(Kit.cyl(0.055, 0.12, 'z', 18), x + 0.06, y + dy, z - 0.25), Kit.at(Kit.ring(0.05, 0.064, 0.02, 'z', 18), x + 0.06, y + dy, z - 0.3)); // prettier-ignore
}
