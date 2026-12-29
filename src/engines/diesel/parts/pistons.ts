import type { Vec2 } from '../../../types';
import { Path, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { DieselMoving } from '../moving';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';

/** Pistons and wrist pins (instanced, origin at the pin). */
export function pistons(p: Part, moving: DieselMoving): void {
  const c = dims.pinToCrown;
  const R = 0.396;
  const bowl: Vec2[] = [
    [0.208, c - 0.004],
    [0.2, c - 0.02],
    [0.196, c - 0.055],
    [0.206, c - 0.09],
    [0.196, c - 0.125],
    [0.165, c - 0.145],
    [0.13, c - 0.142],
    [0.09, c - 0.118],
    [0.045, c - 0.088],
    [0, c - 0.076],
  ];
  const g = (y0: number, y1: number, ri: number): Vec2[] => [
    [R, y0],
    [ri, y0],
    [ri, y1],
    [R, y1],
  ];
  const crown = Kit.lathe(
    [
      [0.3, c - 0.33],
      [R, c - 0.33],
      ...g(c - 0.272, c - 0.222, 0.362),
      ...g(c - 0.178, c - 0.15, 0.362),
      ...g(c - 0.106, c - 0.078, 0.362),
      [R, c - 0.014],
      [R - 0.014, c],
      [0.215, c],
      [0.208, c - 0.004],
    ],
    56,
  );
  const plan = new Shape();
  const a0 = 0.86; // slipper skirt: thrust faces on +/-X, relieved at the pin ends
  const P = (a: number, r: number): Vec2 => [Math.cos(a) * r, Math.sin(a) * r];
  plan.moveTo(...P(-a0, R));
  plan.absarc(0, 0, R - 0.002, -a0, a0, false);
  plan.lineTo(0.17, 0.245);
  plan.lineTo(-0.17, 0.245);
  plan.absarc(0, 0, R - 0.002, Math.PI - a0, Math.PI + a0, false);
  plan.lineTo(-0.17, -0.245);
  plan.lineTo(0.17, -0.245);
  const inner = new Path();
  const a1 = 0.68;
  const Ri = 0.35;
  inner.absarc(0, 0, Ri, -a1, a1, false);
  inner.lineTo(0.13, 0.16);
  inner.lineTo(-0.13, 0.16);
  inner.absarc(0, 0, Ri, Math.PI - a1, Math.PI + a1, false);
  inner.lineTo(-0.13, -0.16);
  inner.lineTo(0.13, -0.16);
  plan.holes.push(inner);
  const skirt = Kit.plan(plan, -0.25, c - 0.325, { bevel: 0.008, curve: 18 });
  const under = Kit.at(Kit.cyl(0.33, 0.02, 'y', 32), 0, c - 0.32, 0);
  const boss = [-1, 1].map((s) => Kit.at(Kit.ring(0.12, 0.185, 0.13, 'z', 28), 0, 0, s * 0.23));
  const n = 4;
  moving.piston = p.instanced(
    {
      piston: [crown, skirt, under, ...boss],
      bowl: [Kit.lathe(bowl, 48)],
      steel: [Kit.at(Kit.ring(0.06, 0.119, 0.62, 'z', 32), 0, 0, 0)],
    },
    n,
  );
  dims.bores.forEach((z) => p.anchors.push([0, 1.5, z]));
}
