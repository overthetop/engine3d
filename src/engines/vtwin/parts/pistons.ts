import type { Vec2 } from '../../../types';
import { Path, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { VTwinMoving } from '../moving';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';

/** Pistons, origin at the pin. */
export function pistons(p: Part, moving: VTwinMoving): void {
  const c = dims.pinToCrown;
  const R = 0.472;
  const g = (a: number, b: number): Vec2[] => [
    [R, a],
    [0.435, a],
    [0.435, b],
    [R, b],
  ];
  const crown = Kit.lathe(
    [
      [0.36, c - 0.3],
      [R, c - 0.3],
      ...g(c - 0.26, c - 0.2),
      ...g(c - 0.16, c - 0.13),
      ...g(c - 0.09, c - 0.06),
      [R, c - 0.012],
      [R - 0.012, c],
      [0.4, c],
      [0.39, c - 0.008],
      [0, c - 0.008],
    ],
    60,
  );
  const a0 = 0.8;
  const a1 = 0.66;
  const Ri = 0.42;
  const skirt = new Shape();
  const inner = new Path();
  skirt.moveTo(Math.cos(a0) * R, -Math.sin(a0) * R);
  skirt.absarc(0, 0, R - 0.003, -a0, a0, false);
  skirt.lineTo(0.2, 0.26);
  skirt.lineTo(-0.2, 0.26);
  skirt.absarc(0, 0, R - 0.003, Math.PI - a0, Math.PI + a0, false);
  skirt.lineTo(-0.2, -0.26);
  skirt.lineTo(0.2, -0.26);
  inner.absarc(0, 0, Ri, -a1, a1, false);
  inner.lineTo(0.15, 0.17);
  inner.lineTo(-0.15, 0.17);
  inner.absarc(0, 0, Ri, Math.PI - a1, Math.PI + a1, false);
  inner.lineTo(-0.15, -0.17);
  inner.lineTo(0.15, -0.17);
  skirt.holes.push(inner);
  const pad = [1, -1].map((s) => {
    const q = new Shape();
    const m = s > 0 ? 0 : Math.PI;
    q.absarc(0, 0, R + 0.0005, m - 0.6, m + 0.6, false);
    q.absarc(0, 0, R - 0.012, m + 0.6, m - 0.6, true);
    return Kit.plan(q, -0.34, c - 0.33, { bevel: 0, curve: 16 });
  });
  moving.piston = p.instanced(
    {
      piston: [
        crown,
        Kit.plan(skirt, -0.39, c - 0.295, { bevel: 0.008, curve: 20 }),
        Kit.at(Kit.cyl(0.4, 0.02, 'y', 36), 0, c - 0.29, 0),
        ...[-1, 1].map((s) => Kit.at(Kit.ring(0.108, 0.17, 0.16, 'z', 30), 0, 0, s * 0.24)),
      ],
      friction: pad,
      steel: [Kit.at(Kit.ring(0.055, 0.107, 0.76, 'z', 32), 0, 0, 0)],
      ringA: [-1, 1].map((s) => Kit.at(Kit.torus(0.094, 0.008, 'z', 28, 6), 0, 0, s * 0.39)),
    },
    2,
  );
  p.anchors.push([0.95, 1.95, 0], [-0.95, 1.95, 0]);
}
