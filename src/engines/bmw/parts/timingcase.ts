import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { CASE_Z, HALF } from '../shapes';

/** Right half of the outline, from the pan up to the joint with the head. */
const RIGHT: Vec2[] = [[0.98, -0.5], [0.98, -0.36], [0.86, -0.1], [0.82, 0.3], [0.78, 0.9], [0.78, 1.7], [0.8, dims.deckY]]; // prettier-ignore
const outline: Vec2[] = [...RIGHT, ...RIGHT.toReversed().map(([x, y]): Vec2 => [-x, y])];

/** Cast case over the lower chain, bolted to the front of the block. Pan and head close it below and above. */
export function timingcase(p: Part): void {
  const from = HALF + 0.004;
  const inner = Kit.inset(outline, 0.05).map(([x, y]): Vec2 => [x, y > 2 ? dims.deckY : y < -0.4 ? -0.5 : y]);
  const mid = (from + CASE_Z) / 2;
  for (const half of [1, -1]) {
    const take = (list: readonly Vec2[]) => list.filter(([x]) => x * half > 0);
    const [out, into] = [take(outline), take(inner)];
    p.add('diecast', Kit.at(Kit.ext(Kit.poly([...out, ...into.toReversed()]), CASE_Z - from, { bevel: 0 }), 0, 0, mid));
    // Flange toward the block
    const wide = out.map(([x, y]): Vec2 => [x + half * 0.07, y]);
    p.add('diecast', Kit.at(Kit.ext(Kit.poly([...wide, ...into.toReversed()]), 0.05, { bevel: 0.008 }), 0, 0, from + 0.025)); // prettier-ignore
    for (const [x, y] of [[0.99, 0.15], [0.86, 0.72], [0.85, 1.25], [0.86, 1.98]]) p.add('zinc', Kit.boltAt(0.03, 0.045, half * (x - 0.02), y, from + 0.05, Math.PI / 2)); // prettier-ignore
  }
  const front = Kit.poly(outline);
  Kit.hole(front, 0, 0, 0.27);
  p.add('diecast', Kit.at(Kit.ext(front, 0.05, { bevel: 0.014, curve: 24 }), 0, 0, CASE_Z - 0.025));
  // Shaft seal around the hub of the damper
  p.add('rubber', Kit.at(Kit.ring(0.235, 0.27, 0.05, 'z', 40), 0, 0, CASE_Z - 0.02));
  p.add('diecast', Kit.at(Kit.ring(0.27, 0.33, 0.04, 'z', 40), 0, 0, CASE_Z + 0.004));
  // Boss of the coolant pump, ribs that keep the flat wall quiet
  p.add('diecast', Kit.at(Kit.ring(0.2, 0.28, 0.03, 'z', 40), 0, 1.85, CASE_Z + 0.004));
  for (const x of [-1, 1]) {
    p.add('diecast', Kit.at(Kit.box(0.05, 0.9, 0.04, 0.014), x * 0.5, 0.85, CASE_Z + 0.008));
    p.add('diecast', Kit.at(Kit.box(0.4, 0.05, 0.04, 0.014), x * 0.52, 0.35, CASE_Z + 0.008, 0, 0, x * 0.5));
  }
  // Thread for the chain tensioner
  p.add('diecast', Kit.at(Kit.ring(0.13, 0.19, 0.12, 'x', 28), -0.82, 1.79, 3.13));
  p.anchors.push([0.7, 0.4, CASE_Z], [-0.7, 0.4, CASE_Z], [0.6, 2, CASE_Z]);
}
