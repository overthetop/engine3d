import { Group } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { TankMoving } from '../moving';
import { OUTLETS, PUMP_Y } from '../fuel-lines';

/** In-line injection pump with twelve plungers, deep in the V and driven at half crankshaft speed. */
export function injectionpump(p: Part, moving: TankMoving): void {
  const z0 = (OUTLETS[0] + OUTLETS[11]) / 2;
  p.add('aluDark', Kit.at(Kit.loft([{ y: 1.09, w: 0.4, d: 3.3, r: 0.05 }, { y: 1.2, w: 0.46, d: 3.32, r: 0.06 }, { y: 1.42, w: 0.46, d: 3.32, r: 0.06 }, { y: 1.5, w: 0.34, d: 3.24, r: 0.05 }]), 0, 0, z0)); // prettier-ignore
  for (const z of OUTLETS) {
    p.add('satin', Kit.at(Kit.lathe([[0, 0], [0.075, 0], [0.075, 0.05], [0.055, 0.07], [0.055, 0.12], [0.03, 0.14], [0, 0.14]], 18), 0, 1.5, z)); // prettier-ignore
    p.add('zinc', Kit.at(Kit.hex(0.04, 0.05), 0, PUMP_Y - 0.03, z));
    p.anchors.push([0, 1.6, z]);
  }
  for (let i = 0; i < 13; i++)
    for (const x of [-1, 1]) p.add('zinc', Kit.at(Kit.hex(0.016, 0.02, 'x'), x * 0.235, 1.3, z0 + 1.56 - i * 0.26));
  // Governor at the rear, with its lever and cover
  p.add('aluDark', Kit.at(Kit.box(0.5, 0.5, 0.42, 0.04), 0, 1.36, z0 - 1.88));
  p.add('black', Kit.at(Kit.box(0.42, 0.38, 0.05, 0.02), 0, 1.36, z0 - 2.11));
  for (const [x, y] of [[-0.17, 0.15], [0.17, 0.15], [-0.17, -0.15], [0.17, -0.15]]) p.add('zinc', Kit.at(Kit.hex(0.02, 0.03, 'z'), x, 1.36 + y, z0 - 2.145)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.cyl(0.035, 0.12, 'x', 14), 0.28, 1.5, z0 - 1.88), Kit.at(Kit.box(0.025, 0.24, 0.05, 0.008), 0.33, 1.58, z0 - 1.86, -0.3)); // prettier-ignore
  p.label('12 PL', 0.4, 0.1, [0.232, 1.31, z0 + 0.3, 0, Math.PI / 2, 0], { color: '#c9cdd2' });
  // Drive shaft with its coupling to the timing gears
  const spin = new Group();
  spin.position.set(0, 1.3, 0);
  p.content.add(spin);
  p.mesh('steel', [Kit.at(Kit.cyl(0.05, 1.7, 'z', 20), 0, 0, 2.42)], spin);
  p.mesh('forged', [Kit.at(Kit.cyl(0.14, 0.06, 'z', 28), 0, 0, 1.92), Kit.at(Kit.cyl(0.14, 0.06, 'z', 28), 0, 0, 2.06)], spin); // prettier-ignore
  p.mesh('rubber', [Kit.at(Kit.cyl(0.125, 0.09, 'z', 24), 0, 0, 1.99)], spin);
  p.mesh('zinc', Kit.circle(4, 0.1).flatMap(([x, y]) => [1.875, 2.105].map((z) => Kit.at(Kit.hex(0.02, 0.03, 'z'), x, y, z))), spin); // prettier-ignore
  moving.injection = { spin, ratio: 0.5 };
}
