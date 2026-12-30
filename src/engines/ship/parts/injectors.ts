import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';

/** Two fuel valves in each cover, and the high-pressure pipes from the pump. */
export function injectors(p: Part): void {
  const pumpTop = dims.camY + 1.02;
  for (const z of dims.bores) {
    const zp = z + dims.fuelCam.z;
    const block = [-0.44, 5.72, z + 0.05] as const;
    p.add('forged', Kit.at(Kit.box(0.09, 0.07, 0.11, 0.012), ...block));
    p.add('steel', Kit.tube([[dims.camX, pumpTop, zp], [dims.camX, 4.75, zp], [-0.9, 5.2, zp - 0.02], [-0.7, 5.6, zp - 0.05], [-0.48, 5.72, z + 0.05]], 0.02, 20, 6)); // prettier-ignore
    p.add('zinc', Kit.at(Kit.hex(0.034, 0.05), dims.camX, pumpTop + 0.03, zp));
    for (const s of [-1, 1]) {
      const zv = z + s * 0.24;
      const body = Kit.lathe(
        [
          [0, 5.12],
          [0.012, 5.125],
          [0.018, 5.16],
          [0.026, 5.2],
          [0.03, 5.42],
          [0.042, 5.43],
          [0.042, 5.5],
          [0.032, 5.52],
          [0.032, 5.58],
          [0.018, 5.6],
          [0, 5.6],
        ],
        12,
      );
      p.add('satin', Kit.at(body, 0, 0, zv));
      // Flange with two studs that press the valve onto its seat
      p.add('forged', Kit.at(Kit.box(0.17, 0.022, 0.05, 0.005), 0, 5.51, zv));
      for (const x of [-0.065, 0.065]) {
        p.add('zinc', Kit.at(Kit.hex(0.017, 0.022), x, 5.532, zv));
        p.add('satin', Kit.at(Kit.cyl(0.009, 0.14, 'y', 8), x, 5.48, zv));
      }
      p.add('steel', Kit.tube([[-0.42, 5.72, z + 0.05 + s * 0.03], [-0.36, 5.74, z + s * 0.14], [-0.2, 5.73, zv], [-0.05, 5.7, zv], [0, 5.66, zv], [0, 5.58, zv]], 0.0145, 18, 6)); // prettier-ignore
      p.add('zinc', Kit.at(Kit.hex(0.026, 0.036), 0, 5.615, zv));
      // Drain for leaking fuel
      p.add('copper', Kit.tube([[0.03, 5.55, zv], [0.07, 5.57, zv], [0.1, 5.62, zv - s * 0.02], [0.2, 5.445, zv - s * 0.05]], 0.007, 8, 5)); // prettier-ignore
      p.anchors.push([0, 5.5, zv]);
    }
  }
}
