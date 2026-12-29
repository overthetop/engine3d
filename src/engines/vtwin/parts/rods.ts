import type { Vec2 } from '../../../types';
import { Group } from 'three';
import * as Kit from '../../../modeling/kit';
import type { VTwinMoving } from '../moving';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';

/** Fork and blade rods, origin at the crankpin. */
export function rods(p: Part, moving: VTwinMoving): void {
  const L = dims.rodL,
    beam = (w: number, y0: number) => [
      Kit.ext(
        Kit.poly([
          [-0.11, y0],
          [0.11, y0],
          [0.07, L - 0.13],
          [-0.07, L - 0.13],
        ]),
        w * 0.45,
        { bevel: 0 },
      ),
      ...[1, -1].map((s) => {
        const q: Vec2[] = [
          [s * 0.145, y0],
          [s * 0.1, L - 0.12],
          [s * 0.055, L - 0.12],
          [s * 0.085, y0],
        ];
        return Kit.ext(Kit.poly(s > 0 ? q : q.slice().reverse()), w, { bevel: 0.01 });
      }),
      Kit.at(Kit.ring(0.13, 0.19, 0.24, 'z', 36), 0, L, 0),
    ];
  const eye = (w: number, z: number) => Kit.at(Kit.ring(0.185, 0.275, w, 'z', 44), 0, 0, z);
  moving.rods = [0, 1].map(() => {
    const g = new Group();
    p.content.add(g);
    return g;
  });
  const yoke = [1, -1].flatMap((s) => [
    eye(0.085, s * 0.125),
    Kit.at(Kit.box(0.26, 0.3, 0.085, 0.012), 0, 0.36, s * 0.125),
  ]);
  yoke.push(Kit.at(Kit.box(0.24, 0.14, 0.33, 0.014), 0, 0.5, 0)); // clears the blade rod
  p.mesh('forged', [...beam(0.17, 0.46), ...yoke], moving.rods[0]);
  p.mesh('forged', [...beam(0.15, 0.22), eye(0.15, 0)], moving.rods[1]);
  const bush = () => Kit.at(Kit.ring(0.107, 0.132, 0.245, 'z', 32), 0, L, 0);
  const cages = [0.17, -0.17].map((z) => Kit.at(Kit.ring(0.134, 0.182, 0.02, 'z', 32), 0, 0, z));
  const rollers = Array.from({ length: 18 }, (_, k) => {
    const angle = (k * Math.PI) / 9;
    return Kit.at(Kit.cyl(0.026, 0.3, 'z', 10), Math.cos(angle) * 0.158, Math.sin(angle) * 0.158, 0);
  });
  p.mesh('bronze', [bush()], moving.rods[0]);
  p.mesh('bronze', [bush(), ...cages], moving.rods[1]);
  p.mesh('steel', rollers, moving.rods[1]);
  p.anchors.push([0.5, 1.02, 0], [-0.5, 1.02, 0]);
}
