import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { BALANCER, GEAR_TURN, GEARS } from '../chain';
import type { M264Moving } from '../moving';
import { box } from '../shapes';

/** Bearings of the shafts, as z and width. They hang under the main bearing caps. */
const SEATS = [0, -0.9].map((z): Vec2 => [z, 0.17]).concat([[0.87, 0.1]]);
/** Middle and length of the off-center weights. */
const WEIGHTS = [
  [-0.45, 0.66],
  [0.34, 0.46],
] as const;
const SHAFTS = [BALANCER.driven, BALANCER.geared] as const;
const Y = BALANCER.driven[1];

/** Two shafts with off-center weights, at twice the speed of the crankshaft and against each other. */
export function balancers(p: Part, moving: M264Moving): void {
  SHAFTS.forEach(([x, y], i) => {
    const spin = turning(moving, p.addGroup(x, y), i ? 2 : -2);
    // At top dead center the pistons pull upward the most, so the weights hang down
    p.mesh('forged', [...WEIGHTS.map(([z, length]) => Kit.at(Kit.ext(weight(), length, { bevel: 0.02, curve: 6 }), 0, 0, z)), Kit.at(Kit.cyl(0.085, 2.0, 'z', 10), 0, 0, 0.02)], spin); // prettier-ignore
    p.mesh(
      'steel',
      SEATS.map(([z, w]) => Kit.at(Kit.cyl(0.12, w + 0.03, 'z', 14), 0, 0, z)),
      spin,
    );
    const gear = (slant: number) => Kit.helicalGear(GEARS.shaft, GEARS.width, slant * GEARS.helix, 0.08);
    p.mesh('steel', [Kit.at(gear(i ? -1 : 1), 0, 0, GEARS.pairZ, 0, 0, i ? GEAR_TURN.geared : 0)], spin);
    if (i === 0) p.mesh('steel', [Kit.at(gear(-1), 0, 0, GEARS.crankZ, 0, 0, GEAR_TURN.driven)], spin);
    p.anchors.push([x, y, -0.45]);
  });
}

/** Aluminum tray with the bearings of both shafts. It is bolted under the crankshaft. */
export function balancerhousing(p: Part): void {
  const outline = Kit.hull(SHAFTS.map(([x, y]) => [x, y, 0.262] as const)).filter((_, i) => i % 2 === 0);
  // Only the lower half: the crank webs turn right above it
  const low = outline.filter(([, y]) => y < Y - 0.02);
  const shell = (grow: number): Vec2[] => Kit.inset(low, -grow).toSorted((a, b) => a[0] - b[0]);
  const [out, within] = [shell(0), shell(-0.032)];
  p.add('diecast', Kit.at(Kit.ext(Kit.poly([...out, ...within.toReversed()]), 1.54, { bevel: 0, crease: 0.6 }), 0, 0, -0.19)); // prettier-ignore
  for (const z of [-0.76, -0.45, -0.14, 0.17, 0.46]) p.add('diecast', Kit.at(box(0.98, 0.03, 0.035, 0.008), 0, Y - 0.268, z)); // prettier-ignore
  for (const [z, w] of SEATS) {
    const s = Kit.poly([[-0.62, Y - 0.1], [-0.35, Y - 0.24], [0.35, Y - 0.24], [0.62, Y - 0.1], [0.62, Y + 0.24], [0.5, Y + 0.44], [0.34, Y + 0.44], [0.26, Y + 0.22], [-0.26, Y + 0.22], [-0.34, Y + 0.44], [-0.5, Y + 0.44], [-0.62, Y + 0.24]]); // prettier-ignore
    for (const [x, y] of SHAFTS) Kit.hole(s, x, y, 0.128);
    p.add('diecast', Kit.at(Kit.ext(s, w, { bevel: 0.01, curve: 7 }), 0, 0, z));
    for (const x of [-0.42, 0.42]) p.add('zinc', Kit.at(Kit.cyl(0.03, 0.16, 'y', 8), x, Y + 0.47, z));
  }
  for (const z of [-0.9, 0]) for (const [x, y] of SHAFTS) p.add('bronze', Kit.at(Kit.ring(0.121, 0.13, 0.176, 'z', 18, 0), x, y, z)); // prettier-ignore
  p.anchors.push([0, Y - 0.26, -0.45], [0, Y, 0.87]);
}

/** Trough of plastic clipped below the shafts, so that they do not churn the oil in the pan. */
export function balancercover(p: Part): void {
  const outline = Kit.hull(SHAFTS.map(([x, y]) => [x, y, 0.3] as const)).filter((_, i) => i % 2 === 0);
  const low = outline.filter(([, y]) => y < Y + 0.1);
  const shell = (grow: number): Vec2[] => Kit.inset(low, grow).toSorted((a, b) => a[0] - b[0]);
  p.add('plastic', Kit.at(Kit.ext(Kit.poly([...shell(0), ...shell(0.014).toReversed()]), 1.6, { bevel: 0, crease: 0.6 }), 0, 0, -0.16)); // prettier-ignore
  for (const z of [-0.6, -0.3, 0.3]) for (const x of [-0.5, 0, 0.5]) p.add('dark', Kit.at(box(0.14, 0.004, 0.05, 0), x * 0.56, Y - 0.302, z)); // prettier-ignore
  for (const x of [-1, 1]) for (const z of [-0.7, 0.1, 0.5]) p.add('plastic', Kit.at(box(0.05, 0.16, 0.12, 0.01), x * 0.655, Y + 0.06, z)); // prettier-ignore
  p.anchors.push([0, Y - 0.3, 0.3]);
}

/** Half a cylinder below the axis, with a slim back. */
function weight(): Shape {
  const s = new Shape();
  s.absarc(0, 0, BALANCER.r, Math.PI + 0.12, -0.12, false);
  s.lineTo(0.1, 0.03);
  s.absarc(0, 0, 0.1, 0.3, Math.PI - 0.3, false);
  s.lineTo(-0.1, 0.03);
  return s;
}
