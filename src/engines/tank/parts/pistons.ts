import { Path, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { TankMoving } from '../moving';
import { bankOf, CYLINDERS, inBank, sideOf, zOf } from '../shapes';

const R = 0.406;

/** Pistons with a shallow bowl, origin at the pin. */
export function pistons(p: Part, moving: TankMoving): void {
  const c = dims.pinToCrown;
  const groove = (below: number, height: number): Vec2[] => [
    [R, c - below - height],
    [0.372, c - below - height],
    [0.372, c - below],
    [R, c - below],
  ];
  const crown = Kit.lathe(
    [
      [0.3, c - 0.26],
      [R, c - 0.26],
      ...groove(0.185, 0.04),
      ...groove(0.12, 0.028),
      ...groove(0.06, 0.028),
      [R, c - 0.012],
      [R - 0.012, c],
      [0.27, c],
    ],
    36,
  );
  // A flat bowl with a raised center, which turns the spray from the central injector outward
  const bowl = Kit.lathe(
    [
      [0.27, c],
      [0.255, c - 0.03],
      [0.2, c - 0.062],
      [0.12, c - 0.058],
      [0, c - 0.022],
    ],
    28,
  );
  const [open, wall] = [0.82, 0.35];
  const skirt = new Shape();
  const inside = new Path();
  skirt.absarc(0, 0, R - 0.003, -open, open, false);
  skirt.lineTo(0.18, 0.24);
  skirt.lineTo(-0.18, 0.24);
  skirt.absarc(0, 0, R - 0.003, Math.PI - open, Math.PI + open, false);
  skirt.lineTo(-0.18, -0.24);
  skirt.lineTo(0.18, -0.24);
  inside.absarc(0, 0, wall, -0.6, 0.6, false);
  inside.lineTo(0.13, 0.13);
  inside.lineTo(-0.13, 0.13);
  inside.absarc(0, 0, wall, Math.PI - 0.6, Math.PI + 0.6, false);
  inside.lineTo(-0.13, -0.13);
  inside.lineTo(0.13, -0.13);
  skirt.holes.push(inside);
  moving.piston = p.instanced(
    {
      piston: [
        crown,
        Kit.plan(skirt, -0.36, c - 0.255, { bevel: 0, curve: 12 }),
        Kit.at(Kit.cyl(0.35, 0.02, 'y', 20, 0), 0, c - 0.25, 0),
        ...[-1, 1].map((s) => Kit.at(Kit.ring(0.13, 0.19, 0.15, 'z', 16, 0), 0, 0, s * 0.2)),
      ],
      bowl: [bowl],
      steel: [Kit.ring(0.06, 0.13, 0.62, 'z', 20)],
      ringA: [-1, 1].map((s) => Kit.at(Kit.torus(0.118, 0.007, 'z', 18, 4), 0, 0, s * 0.322)),
    },
    CYLINDERS.length,
  );
  for (const i of CYLINDERS) p.anchors.push([...inBank(1.9, 0, sideOf(bankOf(i))), zOf(i)]);
}
