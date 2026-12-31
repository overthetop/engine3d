import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import type { M47Moving } from '../moving';

/** How far it sits behind the places given below, which count from the end of a shorter crankshaft. */
const BACK = -0.06;
/** Teeth and radius of the ring that the starter turns. */
export const RING_GEAR = { teeth: 132, r: 1.22, z: -2.2 };
/** z of the toothed wheel for the speed sensor, and its radius. */
export const TRIGGER = { z: -2.09, r: 0.62 };

/** Dual-mass flywheel: two discs with long springs between them that swallow the jolts of the four cylinders. */
export function flywheel(p: Part, moving: M47Moving): void {
  const spin = (moving.flywheel = p.addGroup(0, 0, BACK));
  const at = (g: BufferGeometry, z: number) => Kit.at(g, 0, 0, z);
  // First mass, bolted to the crankshaft, with a channel for the springs
  p.mesh('forged', [at(Kit.lathe([[0.12, -0.05], [0.5, -0.05], [0.54, -0.1], [0.66, -0.16], [1.1, -0.16], [1.14, -0.12], [1.14, 0.04], [0.72, 0.04], [0.68, 0.02], [0.4, 0.02], [0.38, 0.05], [0.12, 0.05], [0.12, -0.05]], 72, 'z'), -2.15)], spin); // prettier-ignore
  p.mesh('steel', [at(Kit.gear(RING_GEAR.r, RING_GEAR.teeth, 0.1, { bore: 1.138, depth: 0.04, bevel: 0.004 }), RING_GEAR.z)], spin); // prettier-ignore
  // Trigger wheel for the speed sensor: 60 teeth, and two of them left out
  const rim = Array.from({ length: 60 }, (_, i) => {
    const r = i < 2 ? TRIGGER.r - 0.05 : TRIGGER.r;
    const edge = (share: number, radius: number): Vec2 => [Math.cos(((i + share) / 30) * Math.PI) * radius, Math.sin(((i + share) / 30) * Math.PI) * radius]; // prettier-ignore
    const low = TRIGGER.r - 0.05;
    return [edge(0, low), edge(0.1, r), edge(0.5, r), edge(0.6, low)];
  }).flat();
  p.mesh('zinc', [at(Kit.ext(Kit.hole(Kit.poly(rim), 0, 0, 0.4), 0.02, { bevel: 0, curve: 14 }), TRIGGER.z)], spin);
  // Lid over the springs, and the springs seen in the gap
  p.mesh('zinc', [at(Kit.ring(0.74, 1.12, 0.03, 'z', 72), -2.33)], spin);
  const springs = [0, Math.PI].map((turn) =>
    Kit.tube(
      Array.from({ length: 150 }, (_, i) => {
        // prettier-ignore
        const a = turn + 0.2 + (i / 149) * (Math.PI - 0.4);
        const c = (i / 149) * Math.PI * 2 * 20;
        const r = 0.9 + Math.cos(c) * 0.05;
        return [Math.cos(a) * r, Math.sin(a) * r, -2.36 + Math.sin(c) * 0.03] as const;
      }),
      0.013,
      210,
      3,
    ),
  );
  p.mesh('satin', springs, spin);
  // Second mass with the face for the clutch, and the holes for its bolts
  const face = Kit.poly(Kit.circle(72, 1.08));
  Kit.hole(face, 0, 0, 0.32);
  for (const [x, y] of Kit.circle(9, 0.99)) Kit.hole(face, x, y, 0.035);
  for (const [x, y] of Kit.circle(6, 0.52, 0.2)) Kit.hole(face, x, y, 0.07);
  p.mesh('satin', [at(Kit.ext(face, 0.07, { bevel: 0.012, curve: 10 }), -2.45), at(Kit.ring(0.32, 0.42, 0.14, 'z', 48), -2.42)], spin); // prettier-ignore
  p.mesh('polish', [at(Kit.ring(0.62, 0.93, 0.008, 'z', 72, 0), -2.487)], spin);
  p.mesh(
    'bolt',
    Kit.circle(8, 0.23).flatMap(([x, y]) => Kit.boltAt(0.045, 0.06, x, y, -2.2, -Math.PI / 2)),
    spin,
  );
  p.mesh(
    'steel',
    Kit.circle(3, 0.99, 0.35).map(([x, y]) => Kit.at(Kit.cyl(0.03, 0.1, 'z', 12), x, y, -2.5)),
    spin,
  );
  p.anchors.push([0, 0, -2.3]);
}
