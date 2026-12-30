import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { PUMP } from '../layout';
import { boltsOn } from '../shapes';

const [X, Y] = PUMP;
const PLATES = 11;
const COOLER = { x: -0.42, z: 0.1, top: -1.44, w: 0.86, d: 0.62 };

/** Electric oil pump, its filter, and the cooler that passes the heat of the oil to the coolant. */
export function oilpump(p: Part): void {
  const front = dims.wallZ + 0.05;
  const at = (g: ReturnType<typeof Kit.cyl>, z: number) => Kit.at(g, X, Y, z);
  p.add('case', at(Kit.cyl(0.235, 0.16, 'z', 44), front + 0.08), at(Kit.cyl(0.2, 0.12, 'z', 40), front + 0.2));
  p.add('satin', at(Kit.cyl(0.175, 0.48, 'z', 44), front + 0.48));
  p.add('black', at(Kit.cyl(0.19, 0.16, 'z', 44), front + 0.78));
  p.add('case', at(Kit.cyl(0.183, 0.03, 'z', 44), front + 0.71));
  p.add('zinc', boltsOn(Kit.circle(4, 0.205, 0.6).map(([x, y]) => [X + x, Y + y] as const), front + 0.16, 1, 0.024)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.box(0.16, 0.14, 0.14, 0.012), X + 0.18, Y - 0.05, front + 0.79));
  p.add('dark', Kit.at(Kit.box(0.02, 0.1, 0.1, 0.004), X + 0.262, Y - 0.05, front + 0.79));
  p.label('OIL 12 V', 0.3, 0.09, [X + 0.177, Y, front + 0.48, 0, Math.PI / 2, 0], { color: '#23272c', metalness: 0.2 });
  cooler(p);
  filter(p);
  p.anchors.push([X, Y + 0.1, front + 0.5], [COOLER.x, -1.6, 0.3]);
}

/** Stack of pressed plates: oil flows in every second gap, coolant in the others. */
function cooler(p: Part): void {
  const { x, z, top, w, d } = COOLER;
  p.add('case', Kit.at(Kit.box(w * 0.7, 0.24, d * 0.8, 0.02), x, top + 0.1, z));
  p.add('case', Kit.plan(Kit.rect(w + 0.06, d + 0.06, 0.08, x, -z), top - 0.03, top));
  for (let i = 0; i < PLATES; i++) {
    const y = top - 0.03 - i * 0.026;
    p.add('satin', Kit.loft([
      { y: y - 0.024, w: w - 0.04, d: d - 0.04, r: 0.07, x, z },
      { y: y - 0.008, w, d, r: 0.08, x, z },
      { y, w, d, r: 0.08, x, z },
    ])); // prettier-ignore
  }
  const bottom = top - 0.03 - PLATES * 0.026;
  for (const [dx, dz] of [
    [-0.3, -0.2],
    [0.3, 0.2],
  ] as const)
    // prettier-ignore
    p.add('satin', Kit.at(Kit.cyl(0.08, 0.02, 'y', 28), x + dx, bottom, z + dz));
  for (const dz of [-0.17, 0.17]) {
    p.add('satin', Kit.at(Kit.cyl(0.065, 0.24, 'x', 28), x - w / 2 - 0.08, top - 0.12, z + dz));
    p.add('satin', Kit.at(Kit.torus(0.066, 0.012, 'x', 28, 8), x - w / 2 - 0.17, top - 0.12, z + dz));
  }
}

/** Screw-in cartridge beside the pump. */
function filter(p: Part): void {
  const [x, y, z] = [0.12, -1.55, -0.72];
  p.add('case', Kit.at(Kit.box(0.34, 0.3, 0.3, 0.03), x, y + 0.14, z - 0.35));
  p.add('case', Kit.at(Kit.box(0.42, 0.16, 0.16, 0.02), x + 0.3, y + 0.08, z - 0.42));
  p.add('black', Kit.at(Kit.cyl(0.13, 0.42, 'z', 36, 0.03), x, y + 0.08, z));
  for (const [dx, dy] of Kit.circle(12, 0.13))
    p.add('black', Kit.at(Kit.cyl(0.012, 0.3, 'z', 6, 0), x + dx, y + 0.08 + dy, z));
  p.add('black', Kit.at(Kit.hex(0.07, 0.07, 'z'), x, y + 0.08, z + 0.24));
}
