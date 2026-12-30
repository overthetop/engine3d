import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';

const LAND = 0.045;
const CHANNELS = 8;
const LENGTH = 1.5;

/** Cooling jacket: a sleeve with channels that the housing closes from outside. */
export function jacket(p: Part): void {
  const { statorR, jacketR } = dims;
  const floor = statorR + 0.04;
  const half = LENGTH / 2;
  const pitch = (LENGTH - 0.24) / CHANNELS;
  const profile: Vec2[] = [
    [statorR + 0.002, -half],
    [jacketR - 0.004, -half],
  ];
  for (let i = 0; i < CHANNELS; i++) {
    const z = 0.12 - half + i * pitch;
    profile.push([jacketR - 0.004, z + LAND / 2], [floor, z + LAND / 2 + 0.01]);
    profile.push([floor, z + pitch - LAND / 2 - 0.01], [jacketR - 0.004, z + pitch - LAND / 2]);
  }
  profile.push([jacketR - 0.004, half], [statorR + 0.002, half], [statorR + 0.002, -half]);
  p.add('case', Kit.lathe(profile, 96, 'z'));
  // Gates through which the coolant changes to the next channel, and walls that send it all the way round
  for (let i = 0; i < CHANNELS; i++) {
    const z = 0.12 - half + (i + 0.5) * pitch;
    p.add('case', Kit.at(Kit.box(0.08, 0.06, pitch - 0.03, 0.006), 0, 1.178, z).rotateZ(i % 2 ? 1.72 : 1.42));
    for (let k = 0; k < 28; k++) {
      const a = (k / 28) * Math.PI * 2 + (i % 2) * 0.11;
      p.add('case', Kit.at(Kit.cyl(0.014, 0.05, 'x', 8, 0), 1.165, 0, z).rotateZ(a));
    }
  }
  for (const z of [0.055 - half, half - 0.055])
    p.add('rubber', Kit.at(Kit.torus(jacketR - 0.012, 0.014, 'z', 80, 8), 0, 0, z));
  p.anchors.push([0.86, 0.86, 0], [0, 1.2, 0.6]);
}
