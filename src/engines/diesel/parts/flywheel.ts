import { Group } from 'three';
import * as Kit from '../../../modeling/kit';
import type { DieselMoving } from '../moving';
import type { Part } from '../../../modeling/part';

/** Flywheel. */
export function flywheel(p: Part, moving: DieselMoving): void {
  const spin = (moving.flywheel = new Group());
  spin.position.z = -2.45;
  p.content.add(spin);
  p.mesh(
    'satin',
    [
      Kit.lathe(
        [
          [0.1, -0.09],
          [0.36, -0.09],
          [0.38, -0.05],
          [0.68, -0.05],
          [0.7, -0.1],
          [1.12, -0.1],
          [1.13, -0.09],
          [1.13, 0.1],
          [0.5, 0.1],
          [0.46, 0.06],
          [0.3, 0.06],
          [0.28, 0.14],
          [0.1, 0.14],
          [0.1, -0.09],
        ],
        72,
        'z',
      ),
    ],
    spin,
  );
  p.mesh('forged', [Kit.at(Kit.gear(1.21, 108, 0.09, { bore: 1.128, depth: 0.045, bevel: 0.004 }), 0, 0, 0.04)], spin);
  const b = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    b.push(...Kit.bolt(0.045, 0.06).map((g) => Kit.at(g, Math.cos(a) * 0.19, Math.sin(a) * 0.19, -0.09, -Math.PI / 2)));
  }
  for (let i = 0; i < 9; i++) {
    const a = (i * Math.PI * 2) / 9;
    b.push(Kit.at(Kit.cyl(0.026, 0.05, 'z', 14), Math.cos(a) * 1.05, Math.sin(a) * 1.05, -0.12));
  }
  p.mesh('bolt', b, spin);
  p.anchors.push([0, 0, -2.3]);
}
