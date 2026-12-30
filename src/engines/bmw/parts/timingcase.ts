import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { TIMING } from '../chain';
import { HALF } from '../shapes';

const BOTTOM = -0.5;
export const CASE_Z = 3.35;

/** Outline of the case, open at the bottom, from the right corner up and over to the left one. */
function outline(grow: number): Vec2[] {
  const [, intake, exhaust] = TIMING.loop.wheels;
  const hull = Kit.hull([[intake.x, intake.y, 0.45], [exhaust.x, exhaust.y, 0.45], [0.56, 0.3, 0.25], [-0.62, 0.3, 0.25], [0.56, -0.9, 0.25], [-0.62, -0.9, 0.25]], grow); // prettier-ignore
  // Counterclockwise from the first point above the joint with the pan
  const first = hull.findIndex(([, y], i) => y > BOTTOM && hull[(i + hull.length - 1) % hull.length][1] <= BOTTOM);
  const above = [...hull.slice(first), ...hull.slice(0, first)].filter(([, y]) => y > BOTTOM);
  const [right, left] = [above[0][0], above[above.length - 1][0]];
  return [[right, BOTTOM], ...above.filter((_, i) => i % 3 === 0), [left, BOTTOM]];
}

/** Cast cover over the chains, bolted to the front of block and head. */
export function timingcase(p: Part): void {
  const outer = outline(0);
  const wall = Kit.poly([...outer, ...outline(-0.05).toReversed()]);
  const front = Kit.poly(outer);
  Kit.hole(front, 0, 0, 0.24);
  const from = HALF + 0.035;
  p.add('diecast', Kit.at(Kit.ext(wall, CASE_Z - from - 0.02, { bevel: 0 }), 0, 0, (from + CASE_Z - 0.02) / 2));
  p.add('diecast', Kit.at(Kit.ext(front, 0.05, { bevel: 0.014, curve: 20 }), 0, 0, CASE_Z - 0.025));
  p.add('rubber', Kit.at(Kit.ring(0.13, 0.24, 0.04, 'z', 36), 0, 0, CASE_Z - 0.025));
  p.add('diecast', Kit.at(Kit.ring(0.24, 0.3, 0.05, 'z', 36), 0, 0, CASE_Z + 0.015));
  // Ribs that keep the flat wall quiet
  for (const x of [-1, 1])
    for (const [dx, y, length, turn] of [
      [0.36, 0.72, 0.86, 1.15],
      [0.46, 2.2, 1.9, 1.52],
      [0.16, 2.6, 1.1, 1.57],
    ])
      // prettier-ignore
      p.add('diecast', Kit.at(Kit.box(length, 0.05, 0.05, 0.016), x * dx, y, CASE_Z + 0.016, 0, 0, x * turn));
  // Bolts in bosses around the edge
  const edge = Kit.along(outline(0.02), 0.52).filter(([, y]) => y > BOTTOM + 0.08);
  for (const [x, y] of edge) p.add('diecast', Kit.at(Kit.cyl(0.055, CASE_Z - from, 'z', 14), x, y, (CASE_Z + from) / 2 + 0.003)); // prettier-ignore
  p.add('zinc', Kit.boltsOn(edge, CASE_Z, 1, 0.028));
  p.anchors.push([0.7, 0.4, CASE_Z], [-0.7, 0.4, CASE_Z], [0, 3.1, CASE_Z]);
}
