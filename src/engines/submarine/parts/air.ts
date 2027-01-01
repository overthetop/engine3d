import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { band, bolts, boltsFacing, onBothSides, perCylinder, slab } from '../shapes';
import { FRAME } from './block';

const [FRONT, BACK] = [4.2, -2.16];
const [BOTTOM, TOP] = [2.74, 3.42];
/** Depth of the duct in front of the wall. */
const OUT = 0.23;
const WALL = FRAME.wide;
const Y = (BOTTOM + TOP) / 2;

/** Air receivers along both sides: they hold the air of the blower ready at the ports. */
export function receiver(p: Part): void {
  const length = FRONT - BACK;
  const mid = (FRONT + BACK) / 2;
  onBothSides((s, bank) => {
    const add = (...args: Parameters<Part['add']>) => p.addBank(bank, ...args);
    // A welded duct, open toward the ports
    const outer: Vec2[] = [[0, BOTTOM], [OUT - 0.07, BOTTOM], [OUT, BOTTOM + 0.07], [OUT, TOP - 0.07], [OUT - 0.07, TOP], [0, TOP]]; // prettier-ignore
    const inner = outer.map(([x, y]): Vec2 => [x ? x - 0.022 : 0, y + (y > Y ? -0.025 : 0.025)]);
    const duct = Kit.ext(Kit.poly([...outer, ...inner.toReversed()]), length - 0.02, { bevel: 0.005 });
    add('enamel', Kit.at(s === 1 ? duct : duct.rotateY(Math.PI), s * WALL, 0, mid));
    const end = Kit.ext(Kit.poly(outer), 0.025, { bevel: 0.005 });
    for (const z of [FRONT - 0.012, BACK + 0.012]) {
      const g = end.clone();
      add('enamel', Kit.at(s === 1 ? g : g.rotateY(Math.PI), s * WALL, 0, z));
    }
    // Flanges against the frame
    for (const [edge, out] of [
      [BOTTOM - 0.02, -0.035],
      [TOP + 0.02, 0.035],
    ]) {
      // prettier-ignore
      add('enamel', Kit.at(slab(0.025, 0.07, length, 0.006), s * (WALL + 0.013), edge, mid));
      add('bolt', ...bolts(Array.from({ length: 21 }, (_, i): Vec3 => [s * (WALL + 0.026), edge + out * 0.3, 4.1 - i * 0.305]), [s, 0, 0], 0.014)); // prettier-ignore
    }
    for (const z of dims.mains.slice(1, 10)) add('enamel', Kit.at(slab(0.02, TOP - BOTTOM - 0.16, 0.03, 0.004), s * (WALL + OUT + 0.004), Y, z)); // prettier-ignore
    p.anchors.push([s * (WALL + OUT), Y, dims.mains[3]], [s * (WALL + OUT), Y, dims.mains[8]]);
  });
}

/** Hand covers on the air receivers. Through them one sees the air ports and the rings of the upper pistons. */
export function aircovers(p: Part): void {
  onBothSides((s, bank) => {
    const x = WALL + OUT;
    for (const z of dims.cylinders) {
      p.addBank(bank, 'rubber', Kit.at(band(0.18, 0.008, 18), s * (x + 0.002), Y, z));
      p.addBank(bank, 'satin', Kit.aim(Kit.lathe([[0, 0], [0.19, 0], [0.19, 0.02], [0.18, 0.026], [0.13, 0.026], [0.118, 0.04], [0, 0.043]], 18), [s * (x + 0.006), Y, z], [s, 0, 0])); // prettier-ignore
    }
    p.addBank(bank, 'bolt', ...perCylinder((z) => boltsFacing(6, 0.16, [s * (x + 0.032), Y, z], s, 0.013)));
    p.anchors.push([s * (x + 0.05), Y, dims.cylinders[1]], [s * (x + 0.05), Y, dims.cylinders[7]]);
  });
}

/** Oil separator of the crankcase ventilation: the blower draws the vapor through a screen of copper ribbon. */
export function separator(p: Part): void {
  const [x, y, z] = [-0.3, 2.06, -3.12];
  p.add('enamel', Kit.at(slab(0.34, 0.36, 0.22, 0.02), x, y, z), Kit.at(slab(0.4, 0.42, 0.03, 0.008), x, y, z + 0.125)); // prettier-ignore
  p.add('enamel', Kit.at(slab(0.28, 0.3, 0.026, 0.01), x, y, z - 0.12));
  p.add('bolt', ...bolts([-0.17, 0.17].flatMap((a) => [-0.18, 0, 0.18].map((b): Vec3 => [x + a, y + b, z + 0.11])), [0, 0, -1], 0.014)); // prettier-ignore
  p.add('copper', Kit.at(slab(0.24, 0.26, 0.012, 0.002), x, y, z - 0.132));
  for (let i = 0; i < 9; i++) p.add('copper', Kit.at(Kit.torus(0.03, 0.005, 'z', 10, 4), x - 0.09 + (i % 3) * 0.09, y - 0.09 + Math.floor(i / 3) * 0.09, z - 0.14)); // prettier-ignore
  p.add('enamel', Kit.tube([[x - 0.16, y + 0.06, z], [x - 0.3, y + 0.07, z], [x - 0.42, y + 0.2, z - 0.02], [x - 0.45, y + 0.5, z - 0.05], [x - 0.45, 2.9, z - 0.1], [x - 0.45, 4.1, z - 0.2], [x - 0.44, 4.42, z - 0.34], [x - 0.36, 4.56, z - 0.52], [x - 0.16, 4.58, z - 0.6]], 0.045, 44, 12)); // prettier-ignore
  p.add('satin', Kit.at(Kit.ring(0.03, 0.08, 0.02, 'x', 20), x - 0.19, y + 0.06, z));
  p.anchors.push([x, y, z - 0.12]);
}

/** Ends and height of the receivers, where the ducts of the blower meet them. */
export const RECEIVER = { FRONT, BACK, BOTTOM, TOP, x: WALL + OUT / 2 };
