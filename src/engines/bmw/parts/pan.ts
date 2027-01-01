import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { CASE_Z, HALF } from '../shapes';

const BACK = -HALF - 0.03;
const MIDDLE = (BACK + CASE_Z) / 2;
const LENGTH = CASE_Z - BACK;

/** Outline of the joint with the block and the timing case. */
function flange() {
  const rim = Kit.rect(2.04, LENGTH, 0.12);
  rim.holes.push(Kit.rectPath(1.72, LENGTH - 0.14, 0.12));
  return rim;
}
/** Middle of the deep part at the rear, and its flange for the cover below. */
const DEEP = -1.75;
const FOOT = -1.56;

/** Cast oil pan: shallow at the front, where it clears the front axle, and deep at the rear. */
export function pan(p: Part): void {
  // plan() turns the outline over, so z runs the other way there
  p.add('case', Kit.at(Kit.plan(flange(), -0.555, -0.5045, { bevel: 0.01 }), 0, 0, MIDDLE));
  const open = { capTop: false, seg: 5 };
  p.add('case', Kit.loft([{ y: -1.3, w: 1.36, d: LENGTH - 0.34, r: 0.2, z: MIDDLE }, { y: -1.26, w: 1.5, d: LENGTH - 0.22, r: 0.24, z: MIDDLE }, { y: -1.16, w: 1.58, d: LENGTH - 0.14, r: 0.24, z: MIDDLE }, { y: -0.6, w: 1.76, d: LENGTH - 0.06, r: 0.2, z: MIDDLE }, { y: -0.54, w: 1.82, d: LENGTH - 0.02, r: 0.2, z: MIDDLE }], open)); // prettier-ignore
  p.add('case', Kit.loft([{ y: FOOT, w: 1.42, d: 2.08, r: 0.24, z: DEEP }, { y: -1.14, w: 1.54, d: 2.24, r: 0.22, z: DEEP }], open)); // prettier-ignore
  p.add('case', Kit.at(Kit.plan(footRing(), FOOT, FOOT + 0.05, { bevel: 0.01 }), 0, 0, DEEP));
  // Stiffening ribs
  for (let i = 0; i < 7; i++) p.add('case', Kit.at(Kit.box(1.2, 0.045, 0.035, 0.008), 0, -1.315, -0.35 + i * 0.5));
  for (const x of [-1, 1])
    for (let i = 0; i < 11; i++) {
      const at = BACK + 0.35 + i * 0.56;
      p.add('case', Kit.at(Kit.box(0.04, 0.58, 0.035, 0.01), x * 0.855, -0.86, at, 0, 0, x * -0.15));
      p.add('zinc', Kit.boltAt(0.034, 0.045, x * 0.95, -0.556, at - 0.2, Math.PI));
    }
  p.anchors.push([-0.96, -0.53, 2.9], [0.96, -0.53, 2.9], [-0.96, -0.53, -2.8], [0.96, -0.53, -2.8]);
}

/** Joint of the deep part with its cover. */
function footRing() {
  const ring = Kit.rect(1.58, 2.24, 0.26);
  ring.holes.push(Kit.rectPath(1.3, 1.96, 0.2));
  return ring;
}

/** One rubber-coated sheet between the pan and the engine. */
export function pangasket(p: Part): void {
  p.add('gloss', Kit.at(Kit.plan(flange(), -0.5045, -0.5, { bevel: 0 }), 0, 0, MIDDLE));
  p.anchors.push([-0.96, -0.5, 2.9], [0.96, -0.5, -2.8]);
}

/** Cover that closes the deep part from below, with its gasket, the drain plug and the oil level sensor's seat. */
export function pancover(p: Part): void {
  p.add('rubber', Kit.at(Kit.plan(footRing(), FOOT - 0.012, FOOT, { bevel: 0 }), 0, 0, DEEP));
  p.add('case', Kit.at(Kit.plan(footRing(), FOOT - 0.055, FOOT - 0.012, { bevel: 0.01 }), 0, 0, DEEP));
  const wall = Kit.rect(1.38, 2.04, 0.24);
  wall.holes.push(Kit.rectPath(1.26, 1.92, 0.18));
  p.add('case', Kit.at(Kit.plan(wall, -1.77, FOOT - 0.05, { bevel: 0 }), 0, 0, DEEP));
  p.add('case', Kit.at(Kit.plan(Kit.rect(1.38, 2.04, 0.24), -1.8, -1.765, { bevel: 0.012 }), 0, 0, DEEP));
  for (let i = 0; i < 9; i++) p.add('case', Kit.at(Kit.box(0.03, 0.045, 1.6, 0.008), -0.48 + i * 0.12, -1.81, DEEP));
  const edge: Vec2[] = [[0.72, 0.8], [0.72, 0.27], [0.72, -0.27], [0.72, -0.8]]; // prettier-ignore
  for (const [x, z] of [...edge, ...edge.map(([a, b]): Vec2 => [-a, b]), [0.4, 1.05], [-0.4, 1.05], [0.4, -1.05], [-0.4, -1.05]]) p.add('zinc', Kit.boltAt(0.032, 0.045, x, FOOT - 0.055, DEEP + z, Math.PI)); // prettier-ignore
  p.add('brass', Kit.at(Kit.hex(0.075, 0.06), 0.35, -1.86, DEEP + 0.75));
  p.add('copper', Kit.at(Kit.ring(0.05, 0.088, 0.02, 'y', 20), 0.35, -1.82, DEEP + 0.75));
  p.anchors.push([0.6, -1.7, DEEP], [-0.6, -1.7, DEEP]);
}

/** Tube on the intake side with the dipstick, sealed with small rings. */
export function dipstick(p: Part): void {
  p.add('satin', Kit.tube([[0.88, -0.44, 1.02], [1.0, -0.2, 1.02], [1.02, 0.4, 1.0], [0.84, 1.0, 0.98], [0.76, 1.7, 0.95], [0.8, 2.12, 0.93], [1.0, 2.26, 0.93], [1.24, 2.32, 0.93]], 0.03, 44, 8)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.box(0.2, 0.012, 0.1, 0.003), 0.69, 1.66, 0.95), Kit.boltAt(0.028, 0.04, 0.63, 1.666, 0.95));
  p.add(
    'steel',
    Kit.tube(
      [
        [0.88, -0.44, 1.02],
        [0.84, -0.7, 1.0],
        [0.8, -1.05, 0.98],
      ],
      0.009,
      8,
      6,
    ),
  );
  p.add('yellow', Kit.at(Kit.torus(0.055, 0.015, 'z', 18, 6), 1.3, 2.34, 0.93), Kit.at(Kit.cyl(0.036, 0.07, 'x', 12), 1.22, 2.32, 0.93)); // prettier-ignore
  p.anchors.push([0.8, 1.5, 0.95]);
}
