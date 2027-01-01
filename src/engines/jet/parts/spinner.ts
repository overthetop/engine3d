import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { radiusAlong } from '../dims';
import { type JetMoving, turning } from '../moving';
import { around, bolts, mm, point, ring, turned, zAt } from '../shapes';

/** Where the front cone ends and the rear cone begins. */
const SPLIT = -130;
const FRONT: readonly Vec2[] = [
  [-330, 0],
  [-328, 14],
  [-321, 30],
  [-306, 50],
  [-280, 73],
  [-240, 100],
  [-190, 124],
  [SPLIT, 146],
];
const REAR: readonly Vec2[] = [
  [SPLIT, 146],
  [-70, 162],
  [-26, 171],
];

/** White comma painted on the nose, so that people on the ground see that the fan turns. */
function spiral(): BufferGeometry {
  const [STEPS, STRIPS] = [48, 5];
  const spot = (t: number, across: number): Vec3 => {
    const width = 26 * Math.sin(Math.PI * Math.min(1, t * 1.08)) ** 0.8;
    const place = -312 + 150 * t + across * width;
    return point([place, 400 * t, radiusAlong(FRONT, place) + 1]);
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

/** Front half of the nose: a cone with a rounded tip. */
export function spinnerfront(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'slow', p.addGroup());
  p.mesh('gloss', [turned([...FRONT, [SPLIT, 139], [-190, 117], [-240, 93], [-306, 43], [-321, 0]], 88)], group); // prettier-ignore
  p.mesh('porcelain', [spiral()], group);
  p.mesh('alu', [ring(SPLIT - 8, SPLIT, 116, 138, 60)], group);
  p.mesh('zinc', around(Kit.at(Kit.hex(0.012, 0.02, 'z'), 0, mm(128), zAt(SPLIT - 12)), 12), group);
  p.anchors.push(point([-210, 60, 116]));
}

/** Rear half, bolted to the fan disk. It also keeps the blades from sliding forward, and carries the balance screws. */
export function spinnerrear(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'slow', p.addGroup());
  p.mesh('gloss', [turned([...REAR, [-26, 164], [-70, 155], [SPLIT, 139], [SPLIT, 146]], 88)], group);
  p.mesh(
    'alu',
    [ring(SPLIT + 1, SPLIT + 8, 112, 139, 60), ring(-26, -17, 112, 172, 88), ring(-18, 15, 122, 133, 60)],
    group,
  );
  const screws = Kit.circle(36, 1).map(([x, y]) => {
    const angle = (Math.atan2(y, x) * 180) / Math.PI;
    return Kit.aim(Kit.cyl(0.0085, 0.004, 'y', 8), point([-44, angle, 167.6]), [x, y, 0.22]);
  });
  p.mesh('zinc', screws, group);
  p.mesh('bolt', bolts(18, [-26, 138], 6, 9, 'front'), group);
  p.anchors.push(point([-70, 60, 160]));
}
