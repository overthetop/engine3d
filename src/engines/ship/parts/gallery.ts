import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { bar, wallX } from '../shapes';

const UPPER = 4.28;
const LOWER = 1.55;
const RAIL = 0.86; // 1.1 m, so that the size of the engine can be judged

/** Walkways, handrails and ladders on the front and on the camshaft side. */
export function gallery(p: Part): void {
  // Upper platform: along the camshaft side and around the front
  floor(p, [-2.02, -1.4], [-2.1, 2.5], UPPER);
  floor(p, [-2.02, 1.3], [2.72, 3.3], UPPER);
  floor(p, [-2.02, -1.4], [2.5, 2.72], UPPER);
  railing(p, [[-1.42, -2.08], [-2.0, -2.08], [-2.0, 3.28], [0.62, 3.28]], UPPER); // prettier-ignore
  railing(p, [[1.28, 3.28], [1.28, 2.74]], UPPER); // prettier-ignore
  // Lower platform at the front, at the height of the crossheads
  floor(p, [-1.2, 1.3], [2.72, 3.3], LOWER);
  railing(p, [[-0.62, 3.28], [-1.18, 3.28], [-1.18, 2.74]], LOWER); // prettier-ignore
  railing(p, [[0.0, 3.28], [1.28, 3.28], [1.28, 2.74]], LOWER); // prettier-ignore
  ladder(p, 0.95, LOWER, UPPER);
  ladder(p, -0.31, -1.05, LOWER);
  // Brackets to the engine
  for (const z of [1.9, 0.68, -0.68, -1.9]) {
    const bracket = Kit.poly([[-1.98, UPPER - 0.09], [-1.4, UPPER - 0.4], [-1.28, UPPER - 0.72], [-1.28, UPPER - 0.09]].toReversed().map(([a, b]): Vec2 => [a, b])); // prettier-ignore
    p.add('enamel', Kit.at(Kit.ext(bracket, 0.03, { bevel: 0.005 }), 0, 0, z));
  }
  for (const y of [UPPER, LOWER])
    for (const x of [-0.7, 0.7]) {
      const reach = y === UPPER ? 2.2 : 2.24;
      const depth = 3.26 - reach;
      const arm = Kit.poly([[0, -0.09], [0, -0.55], [0.08, -0.55], [depth, -0.16], [depth, -0.09]].map(([a, b]): Vec2 => [a, b])); // prettier-ignore
      p.add('enamel', Kit.at(Kit.ext(arm, 0.03, { bevel: 0.005 }), x, y, reach, 0, -Math.PI / 2));
    }
  p.anchors.push([-2, UPPER + RAIL, 0], [0, LOWER + RAIL, 3.28], [wallX(2), UPPER, 3.28]);
}

/** Grating in a frame. */
function floor(p: Part, [x0, x1]: Vec2, [z0, z1]: Vec2, y: number): void {
  const [w, d] = [x1 - x0, z1 - z0];
  const [cx, cz] = [(x0 + x1) / 2, (z0 + z1) / 2];
  const along = w > d;
  const count = Math.round(Math.max(w, d) / 0.045);
  const bars: BufferGeometry[] = [];
  for (let i = 1; i < count; i++) {
    const t = i / count;
    bars.push(along ? bar(0.008, 0.03, d, x0 + w * t, y - 0.02, cz) : bar(w, 0.03, 0.008, cx, y - 0.02, z0 + d * t));
  }
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    bars.push(
      along ? bar(w, 0.018, 0.008, cx, y - 0.016, z0 + d * t) : bar(0.008, 0.018, d, x0 + w * t, y - 0.016, cz),
    );
  }
  p.add('zinc', bars);
  for (const x of [x0, x1]) p.add('enamel', Kit.at(Kit.box(0.025, 0.09, d, 0.004), x, y - 0.045, cz));
  for (const z of [z0, z1]) p.add('enamel', Kit.at(Kit.box(w, 0.09, 0.025, 0.004), cx, y - 0.045, z));
}

function railing(p: Part, corners: readonly Vec2[], y: number): void {
  corners.slice(1).forEach(([bx, bz], i) => {
    const [ax, az] = corners[i];
    const length = Math.hypot(bx - ax, bz - az);
    const direction: Vec3 = [bx - ax, 0, bz - az];
    for (const [height, r] of [
      [RAIL, 0.017],
      [RAIL * 0.55, 0.012],
    ] as const) {
      p.add(
        'yellow',
        Kit.aim(Kit.at(Kit.cyl(r, length, 'y', 10, 0), 0, length / 2, 0), [ax, y + height, az], direction),
      );
    }
    const count = Math.max(1, Math.round(length / 0.8));
    for (let k = i ? 1 : 0; k <= count; k++) {
      const [x, z] = [ax + ((bx - ax) * k) / count, az + ((bz - az) * k) / count];
      p.add('yellow', Kit.at(Kit.cyl(0.017, RAIL + 0.05, 'y', 10), x, y + RAIL / 2 - 0.02, z));
    }
  });
}

/** Steep ladder that stands in front of the platforms and leads up from the left end of its opening. */
function ladder(p: Part, x: number, from: number, to: number): void {
  const [foot, head] = [3.9, 3.32];
  const rise = to - from;
  const length = Math.hypot(rise, foot - head);
  const lean = -Math.atan2(foot - head, rise);
  for (const s of [-1, 1]) {
    p.add('enamel', Kit.at(Kit.box(0.03, length, 0.09, 0.005), x + s * 0.24, from + rise / 2, (foot + head) / 2, lean));
    p.add('yellow', Kit.at(Kit.cyl(0.014, length, 'y', 10), x + s * 0.24, from + rise / 2 + 0.5, (foot + head) / 2 + 0.12, lean)); // prettier-ignore
    for (const t of [0.12, 0.88]) p.add('yellow', Kit.at(Kit.cyl(0.011, 0.5, 'y', 8), x + s * 0.24, from + rise * t + 0.25, foot + (head - foot) * t + 0.06, 0.2)); // prettier-ignore
  }
  const steps = Math.round(rise / 0.2);
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    p.add('zinc', Kit.at(Kit.box(0.45, 0.018, 0.12, 0.003), x, from + rise * t, foot + (head - foot) * t));
  }
}
