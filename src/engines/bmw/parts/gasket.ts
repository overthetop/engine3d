import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { BOLT_X, FLOOR_Y, HALF } from '../shapes';

/** Head gasket: a steel sheet with a fire ring around every bore. */
export function gasket(p: Part): void {
  const sheet = Kit.rect(1.3, HALF * 2, 0.08);
  for (const z of dims.bores) {
    Kit.hole(sheet, 0, z, 0.455);
    for (const x of [-0.53, 0.53]) for (const dz of [-0.17, 0.17]) Kit.hole(sheet, x, z + dz, 0.03);
    p.add('copper', Kit.at(Kit.ring(0.438, 0.466, 0.0148, 'y', 36, 0), 0, 2.1425, z));
  }
  for (const z of dims.mains) for (const x of [-BOLT_X, BOLT_X]) Kit.hole(sheet, x, z * 0.99, 0.052);
  p.add('gloss', Kit.plan(sheet, 2.136, 2.149, { bevel: 0, curve: 12 }));
  p.add('satin', Kit.at(Kit.box(0.16, 0.012, 0.24, 0.003), 0.7, 2.1425, 2.5));
  p.anchors.push([0.6, 2.14, 2.7], [-0.6, 2.14, 2.7], [0.6, 2.14, -2.7], [-0.6, 2.14, -2.7]);
}

/** Fourteen bolts under the camshafts, 11 mm thick and 99 mm long. */
export function headbolts(p: Part): void {
  const length = 0.99;
  for (const z of dims.mains)
    for (const x of [-BOLT_X, BOLT_X]) {
      const at = (g: ReturnType<typeof Kit.cyl>, y: number) => Kit.at(g, x, y, z * 0.99);
      p.add('steel', at(Kit.cyl(0.046, length - 0.36, 'y', 9, 0), FLOOR_Y - (length - 0.36) / 2));
      p.add('bolt', at(Kit.lathe([[0.046, -0.36], ...Array.from({ length: 11 }, (_, i): [number, number] => [i % 2 ? 0.047 : 0.055, -0.35 + i * 0.03]), [0.046, 0]], 9), FLOOR_Y - length + 0.36)); // prettier-ignore
      p.add('zinc', at(Kit.ring(0.056, 0.1, 0.02, 'y', 16, 0), FLOOR_Y + 0.01));
      p.add('bolt', at(Kit.cyl(0.08, 0.07, 'y', 14, 0.01), FLOOR_Y + 0.055), at(Kit.hex(0.052, 0.03), FLOOR_Y + 0.105));
    }
  p.anchors.push([BOLT_X, FLOOR_Y, 0], [-BOLT_X, FLOOR_Y, 0]);
}
