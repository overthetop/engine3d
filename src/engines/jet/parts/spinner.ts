import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { radiusAlong } from '../dims';
import { type JetMoving, movingGroup } from '../moving';
import { point, ring, turned } from '../shapes';

const NOSE: readonly Vec2[] = [
  [-330, 0],
  [-328, 14],
  [-321, 30],
  [-306, 50],
  [-280, 73],
  [-240, 100],
  [-190, 124],
  [-130, 146],
  [-70, 162],
  [-26, 171],
];

/** White comma painted on the nose, so that people on the ground see that the fan turns. */
function spiral(): BufferGeometry {
  const [STEPS, STRIPS] = [56, 6];
  const spot = (t: number, across: number): Vec3 => {
    const width = 26 * Math.sin(Math.PI * Math.min(1, t * 1.08)) ** 0.8;
    const place = -312 + 150 * t + across * width;
    return point([place, 400 * t, radiusAlong(NOSE, place) + 1]);
  };
  const pos: number[] = [];
  for (let i = 0; i < STEPS; i++) {
    for (let k = 0; k < STRIPS; k++) {
      const [t, u, near, far] = [i / STEPS, (i + 1) / STEPS, k / STRIPS, (k + 1) / STRIPS];
      const [a, b, c, d] = [spot(t, far), spot(u, far), spot(u, near), spot(t, near)];
      pos.push(...a, ...b, ...c, ...a, ...c, ...d);
    }
  }
  return Kit.crease(Kit.geo(pos, pos), 0.8);
}

/** Nose cone. */
export function spinner(p: Part, moving: JetMoving): void {
  const group = (moving.spinner = movingGroup(p));
  p.mesh(
    'gloss',
    [turned([...NOSE, [-26, 165], [-70, 156], [-130, 140], [-240, 94], [-306, 44], [-320, 0]], 96)],
    group,
  );
  p.mesh('porcelain', [spiral()], group);
  p.mesh('titanium', [ring(-26, -16, 120, 172, 96)], group);
  const screws = Kit.circle(24, 1).map(([x, y]) => {
    const angle = (Math.atan2(y, x) * 180) / Math.PI;
    return Kit.aim(Kit.cyl(0.0085, 0.004, 'y', 10), point([-40, angle, 169.5]), [x, y, 0.22]);
  });
  p.mesh('zinc', screws, group);
  p.anchors.push(point([-150, 60, 138]));
}
