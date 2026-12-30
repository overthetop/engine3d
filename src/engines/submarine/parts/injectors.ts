import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { bolts, onBothSides } from '../shapes';

const Y = dims.top / 2;

/** Two injectors per cylinder, facing each other across the bore, with their high-pressure pipes and leak-off rail. */
export function injectors(p: Part): void {
  onBothSides((s, bank) => {
    const add = (...args: Parameters<typeof p.add>) => p.addBank(bank, ...args);
    for (const z of dims.cylinders) {
      const outward = (g: ReturnType<typeof Kit.cyl>, x: number) => Kit.aim(g, [s * x, Y, z], [s, 0, 0]);
      add('steel', outward(Kit.lathe([[0, 0], [0.008, 0.002], [0.014, 0.014], [0.022, 0.02], [0.022, 0.08], [0.028, 0.09], [0.028, 0.18]], 10), 0.203)); // prettier-ignore
      add('satin', outward(Kit.lathe([[0.028, 0], [0.043, 0.004], [0.043, 0.1], [0.036, 0.11], [0.036, 0.15], [0.02, 0.16], [0.02, 0.19], [0, 0.19]], 12), 0.36)); // prettier-ignore
      // Clamp with two studs
      add('forged', Kit.at(Kit.box(0.03, 0.05, 0.19, 0.006), s * 0.45, Y, z));
      add(
        'zinc',
        ...bolts(
          [-0.072, 0.072].map((o): Vec3 => [s * 0.465, Y, z + o]),
          [s, 0, 0],
          0.017,
        ),
      );
      for (const o of [-0.072, 0.072]) add('satin', Kit.at(Kit.cyl(0.009, 0.14, 'x', 6, 0), s * 0.42, Y, z + o));
      add('brass', outward(Kit.hex(0.024, 0.04), 0.565));
      // Thick-walled pipe from the pump above, around the air receiver
      add('steel', Kit.tube([[s * 0.76, 2, z], [s * 0.762, 1.86, z], [s * 0.755, 1.7, z], [s * 0.7, 1.61, z], [s * 0.57, Y, z]], 0.012, 14, 6)); // prettier-ignore
      add('zinc', Kit.at(Kit.hex(0.022, 0.04), s * 0.76, 1.985, z));
      add('copper', Kit.tube([[s * 0.5, Y - 0.03, z], [s * 0.505, Y - 0.07, z + 0.015], [s * 0.505, Y - 0.115, z + 0.03]], 0.007, 5, 5)); // prettier-ignore
    }
    add('copper', Kit.at(Kit.cyl(0.013, 5.75, 'z', 12), s * 0.505, Y - 0.12, 1.02));
    for (const z of dims.mains.slice(1, 10)) add('zinc', Kit.at(Kit.box(0.15, 0.03, 0.014, 0), s * 0.438, Y - 0.12, z));
    p.anchors.push([s * 0.5, Y, dims.cylinders[0]], [s * 0.5, Y, dims.cylinders[4]], [s * 0.5, Y, dims.cylinders[9]]);
  });
}
