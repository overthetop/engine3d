import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { TankMoving } from '../moving';
import { bankOf, CYLINDERS, inBank, sideOf, zOf } from '../shapes';

const WIDTH = 0.19;

/** Twelve I-beam rods, origin at the crankpin. Two of them share each pin, side by side. */
export function rods(p: Part, moving: TankMoving): void {
  const L = dims.rodL;
  const web: Vec2[] = [
    [-0.15, 0.27],
    [0.15, 0.27],
    [0.085, L - 0.16],
    [-0.085, L - 0.16],
  ];
  const flange = (s: number): Vec2[] => {
    const edge: Vec2[] = [
      [s * 0.2, 0.26],
      [s * 0.125, L - 0.14],
      [s * 0.075, L - 0.14],
      [s * 0.135, 0.3],
    ];
    return s > 0 ? edge : edge.toReversed();
  };
  // The big end is split at an angle, so that the rod still passes through the cylinder
  const split = -0.6;
  const cap = (half: 1 | -1) =>
    Kit.at(Kit.box(0.14, 0.17, WIDTH, 0.014), half * 0.315 * Math.cos(split), half * 0.315 * Math.sin(split), 0, 0, 0, split); // prettier-ignore
  const bolts = [1, -1].flatMap((half) => {
    const [x, y] = [half * 0.33 * Math.cos(split), half * 0.33 * Math.sin(split)];
    return [
      Kit.at(Kit.hex(0.036, 0.05), x + Math.sin(split) * 0.1, y - Math.cos(split) * 0.1, 0, 0, 0, split),
      Kit.at(Kit.cyl(0.022, 0.24, 'y', 8, 0), x, y, 0, 0, 0, split),
    ];
  });
  moving.rods = p.instanced(
    {
      forged: [
        Kit.ext(Kit.poly(web), 0.06, { bevel: 0 }),
        Kit.ext(Kit.poly(flange(1)), WIDTH * 0.92, { bevel: 0.01 }),
        Kit.ext(Kit.poly(flange(-1)), WIDTH * 0.92, { bevel: 0.01 }),
        Kit.ring(0.262, 0.34, WIDTH, 'z', 28),
        Kit.at(Kit.ring(0.155, 0.215, WIDTH, 'z', 22), 0, L, 0),
        cap(1),
        cap(-1),
      ],
      bolt: bolts,
      bronze: [
        Kit.ring(0.244, 0.263, WIDTH * 0.96, 'z', 26, 0),
        Kit.at(Kit.ring(0.133, 0.156, WIDTH * 1.02, 'z', 20, 0), 0, L, 0),
      ],
    },
    CYLINDERS.length,
  );
  for (const c of CYLINDERS) p.anchors.push([...inBank(0.9, 0, sideOf(bankOf(c))), zOf(c)]);
}
