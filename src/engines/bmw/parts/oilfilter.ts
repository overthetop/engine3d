import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';

/** Middle of the filter, and the height of its joint. */
export const FILTER = { x: 1.13, z: 1.72 };
const RIM = 1.98;

/** Housing of the oil filter with its lid, held by one bolt in the middle, and the lines to the oil cooler. */
export function oilfilter(p: Part): void {
  const { x, z } = FILTER;
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, x, 0, z);
  p.add('diecast', put(Kit.lathe([[0, 0.86], [0.24, 0.86], [0.31, 0.93], [0.34, 1.08], [0.34, RIM - 0.08], [0.37, RIM - 0.06], [0.37, RIM], [0.31, RIM], [0.31, 1.06], [0, 1.02]], 40))); // prettier-ignore
  p.add('diecast', Kit.at(Kit.box(0.26, 0.76, 0.5, 0.03), x - 0.38, 1.4, z), Kit.at(Kit.box(0.09, 0.94, 0.68, 0.02), x - 0.5, 1.4, z)); // prettier-ignore
  for (const dy of [-0.38, 0.38]) for (const dz of [-0.28, 0.28]) p.add('zinc', Kit.boltAt(0.034, 0.05, x - 0.455, 1.4 + dy, z + dz, 0, 0, -Math.PI / 2)); // prettier-ignore
  // Lid with ribs and the long bolt in its middle
  p.add('diecast', put(Kit.lathe([[0, RIM], [0.37, RIM], [0.37, RIM + 0.05], [0.33, RIM + 0.09], [0.16, RIM + 0.15], [0, RIM + 0.15]], 40))); // prettier-ignore
  for (const [dx, dz] of Kit.circle(6, 0.23)) p.add('diecast', Kit.at(Kit.box(0.24, 0.05, 0.026, 0.006), x + dx, RIM + 0.11, z + dz, 0, -Math.atan2(dz, dx), 0)); // prettier-ignore
  p.add('copper', Kit.at(Kit.ring(0.05, 0.08, 0.014, 'y', 20), x, RIM + 0.157, z));
  p.add('zinc', Kit.at(Kit.hex(0.075, 0.08), x, RIM + 0.2, z));
  // Thermostat for the cooler and its two unions
  p.add('diecast', Kit.at(Kit.cyl(0.11, 0.56, 'z', 24), x + 0.1, 1.0, z + 0.12));
  p.add('bolt', Kit.at(Kit.hex(0.09, 0.05, 'z'), x + 0.1, 1.0, z + 0.42));
  for (const [i, dy] of [0, 0.22].entries()) {
    const from = z - 0.06 + i * 0.02;
    p.add('zinc', Kit.at(Kit.hex(0.07, 0.08, 'x'), x + 0.35, 1.14 + dy, from));
    p.add('satin', Kit.tube([[x + 0.38, 1.14 + dy, from], [x + 0.5, 1.14 + dy, z], [x + 0.55, 1.08 + dy * 0.9, z + 0.14], [x + 0.56, 0.94 + dy * 0.8, z + 0.32]], 0.046, 18, 10)); // prettier-ignore
    p.add('rubber', Kit.at(Kit.cyl(0.06, 0.16, 'z', 12), x + 0.56, 0.92 + dy * 0.8, z + 0.36, 0.7));
  }
  p.label(['OIL', '10W-60'], 0.3, 0.18, [x + 0.3425, 1.6, z, 0, Math.PI / 2, 0], { color: '#14171c', background: '#dfe3e8', metalness: 0, roughness: 0.5 }); // prettier-ignore
  p.anchors.push([x, RIM + 0.1, z]);
}

/** Paper element inside the housing. */
export function filterelement(p: Part): void {
  const { x, z } = FILTER;
  const pleats = Array.from({ length: 72 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2;
    const r = i % 2 ? 0.28 : 0.22;
    return [Math.cos(a) * r, Math.sin(a) * r] as const;
  });
  const paper = Kit.poly(pleats);
  Kit.hole(paper, 0, 0, 0.13);
  p.add('filter', Kit.at(Kit.plan(paper, 1.12, 1.84, { bevel: 0 }), x, 0, z));
  for (const y of [1.11, 1.85]) p.add('black', Kit.at(Kit.ring(0.1, 0.295, 0.025, 'y', 36), x, y, z));
  p.anchors.push([x, 1.5, z]);
}
