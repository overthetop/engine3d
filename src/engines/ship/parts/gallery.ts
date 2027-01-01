import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { bar, wallX } from '../shapes';

const UPPER = 4.088;
const LOWER = 2.392;
const RAIL = 0.86; // 1.1 m, so that the size of the engine can be judged

/** Platforms on the camshaft side and at the front, with handrails and ladders. Heights and widths follow the outline. */
export function gallery(p: Part): void {
  // Upper platform, 5,110 mm above the crankshaft. It leaves room for the fuel pipes along the camshaft's box
  floor(p, [-2.3, -1.24], [-2.6, 2.9], UPPER);
  floor(p, [-1.24, 1.15], [2.6, 2.9], UPPER);
  railing(p, [[-1.3, -2.58], [-2.28, -2.58], [-2.28, 2.88], [0.47, 2.88]], UPPER); // prettier-ignore
  railing(p, [[1.13, 2.88], [1.13, 2.62]], UPPER); // prettier-ignore
  // Lower platform, 2,990 mm above it, in front of the covers of the camshaft
  floor(p, [-2.036, -1.05], [-2.6, 2.82], LOWER);
  floor(p, [-1.05, 1.44], [2.55, 2.82], LOWER);
  railing(p, [[-1.1, -2.58], [-2.016, -2.58], [-2.016, 2.8], [-1.81, 2.8]], LOWER); // prettier-ignore
  railing(p, [[-1.19, 2.8], [1.42, 2.8], [1.42, 2.56]], LOWER); // prettier-ignore
  ladder(p, 0.8, LOWER, UPPER);
  ladder(p, -1.5, -1.25, LOWER);
  // Brackets to the engine
  for (const z of [2.04, 0.68, -0.68, -2.04]) {
    const upper = Kit.poly([[-2.28, UPPER - 0.09], [-0.9, UPPER - 0.33], [-0.9, UPPER - 0.25], [-1.24, UPPER - 0.09]].map(([a, b]): Vec2 => [a, b])); // prettier-ignore
    const lower = Kit.poly([[-2.01, LOWER - 0.09], [-2.0, LOWER - 0.16], [-wallX(2.0), 1.96], [-wallX(2.3), LOWER - 0.09]].map(([a, b]): Vec2 => [a, b])); // prettier-ignore
    for (const shape of [upper, lower]) p.add('enamel', Kit.at(Kit.ext(shape, 0.03, { bevel: 0.005 }), 0, 0, z));
  }
  for (const x of [-0.7, 0.7])
    for (const y of [UPPER, LOWER]) {
      // The upper arms stand on the lower platform, the lower ones on the front of the frame
      if (y === UPPER) p.add('enamel', Kit.at(Kit.box(0.05, UPPER - LOWER - 0.06, 0.05, 0.004), x, (UPPER + LOWER) / 2 - 0.05, 2.7)); // prettier-ignore
      else p.add('enamel', Kit.at(Kit.box(0.05, 0.08, 0.66, 0.005), x, LOWER - 0.12, 2.5), Kit.at(Kit.box(0.04, 0.6, 0.04, 0.004), x, LOWER - 0.34, 2.42, 0.95)); // prettier-ignore
    }
  p.anchors.push([-2.28, UPPER + RAIL, 0], [-2.0, LOWER + RAIL, 0], [0, LOWER + RAIL, 2.8]);
}

/** Engine side console on the lower platform: the engine can be started, reversed and stopped here by hand. */
export function console(p: Part): void {
  const [x, z] = [-1.42, 2.2];
  p.add('enamel', Kit.at(Kit.box(0.36, 0.74, 0.5, 0.015), x, LOWER + 0.37, z));
  p.add('enamel', Kit.at(Kit.loft([{ y: 0, w: 0.4, d: 0.54, r: 0.02 }, { y: 0.1, w: 0.4, d: 0.54, r: 0.02 }, { y: 0.34, w: 0.16, d: 0.54, r: 0.02, x: 0.12 }], { seg: 3 }), x, LOWER + 0.74, z)); // prettier-ignore
  // Instruments and buttons on the slanted face, which looks to the platform
  const face = (g: BufferGeometry, up: number, along: number) => Kit.at(g, x - 0.085 + (up - 0.22) * 0.55 - 0.002, LOWER + 0.74 + up, z + along, 0, 0, Math.PI / 2 - 0.5); // prettier-ignore
  for (const [i, along] of [-0.18, -0.06, 0.06, 0.18].entries()) {
    p.add('satin', face(Kit.ring(0.035, 0.048, 0.02, 'y', 18, 0), 0.25, along));
    p.add('filter', face(Kit.cyl(0.036, 0.012, 'y', 18, 0), 0.25, along));
    p.add('red', face(bar(0.004, 0.016, 0.05), 0.25, along));
    p.add(i === 3 ? 'red' : 'black', face(Kit.cyl(0.02, 0.03, 'y', 14, 0), 0.15, along));
  }
  // Handwheel for the speed, and the lever that gives control to the bridge or to this place
  p.add('black', Kit.at(Kit.torus(0.13, 0.012, 'x', 28, 7), x - 0.25, LOWER + 0.56, z + 0.08));
  p.add('steel', Kit.at(Kit.cyl(0.014, 0.12, 'x', 10, 0), x - 0.2, LOWER + 0.56, z + 0.08));
  for (const a of [0, 1, 2]) p.add('black', Kit.at(bar(0.01, 0.25, 0.014), x - 0.25, LOWER + 0.56, z + 0.08, (a * Math.PI) / 3)); // prettier-ignore
  p.add('red', Kit.at(bar(0.012, 0.2, 0.025), x - 0.22, LOWER + 0.62, z - 0.16, 0, 0, 0.3), Kit.at(Kit.cyl(0.02, 0.05, 'x', 12, 0), x - 0.255, LOWER + 0.72, z - 0.16)); // prettier-ignore
  for (const dz of [-0.1, 0, 0.1]) p.add('copper', Kit.tube([[x + 0.16, LOWER + 0.5, z + dz], [x + 0.3, LOWER + 0.52, z + dz], [x + 0.36, LOWER + 0.8, z + dz], [x + 0.36, 3.84, z + dz * 0.5]], 0.008, 14, 6)); // prettier-ignore
  p.anchors.push([x, LOWER + 1, z]);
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
  for (const x of [x0, x1]) p.add('enamel', Kit.at(bar(0.025, 0.09, d), x, y - 0.045, cz));
  for (const z of [z0, z1]) p.add('enamel', Kit.at(bar(w, 0.09, 0.025), cx, y - 0.045, z));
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
      p.add('yellow', Kit.at(Kit.cyl(0.017, RAIL + 0.05, 'y', 8, 0), x, y + RAIL / 2 - 0.02, z));
    }
  });
}

/** Steep ladder that stands in front of the platforms and leads up from the left end of its opening. */
function ladder(p: Part, x: number, from: number, to: number): void {
  const [foot, head] = [3.5, 2.94];
  const rise = to - from;
  const length = Math.hypot(rise, foot - head);
  const lean = -Math.atan2(foot - head, rise);
  for (const s of [-1, 1]) {
    p.add('enamel', Kit.at(bar(0.03, length, 0.09), x + s * 0.24, from + rise / 2, (foot + head) / 2, lean));
    p.add('yellow', Kit.at(Kit.cyl(0.014, length, 'y', 10, 0), x + s * 0.24, from + rise / 2 + 0.5, (foot + head) / 2 + 0.12, lean)); // prettier-ignore
    for (const t of [0.12, 0.88]) p.add('yellow', Kit.at(Kit.cyl(0.011, 0.5, 'y', 8, 0), x + s * 0.24, from + rise * t + 0.25, foot + (head - foot) * t + 0.06, 0.2)); // prettier-ignore
  }
  const steps = Math.round(rise / 0.2);
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    p.add('zinc', bar(0.45, 0.018, 0.12, x, from + rise * t, foot + (head - foot) * t));
  }
}
