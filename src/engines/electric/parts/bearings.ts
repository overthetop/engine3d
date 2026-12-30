import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { ElectricMoving } from '../moving';
import { ballBearing, spinner } from '../shapes';

/** Inner radius, outer radius, width and z of the rotor's three bearings. */
const SEATS = [
  [0.175, 0.36, 0.17, -1.25],
  [0.15, 0.32, 0.16, 1.21],
  [0.135, 0.25, 0.13, -1.93],
] as const;

/** Rotor bearings, and the ring that leads stray current around them. */
export function bearings(p: Part, moving: ElectricMoving): void {
  moving.races = spinner(p);
  moving.cages = spinner(p);
  for (const [inner, outer, width, z] of SEATS) {
    const { innerRace, outerRace, balls, cage } = ballBearing(inner, outer, width, z);
    p.add('steel', outerRace);
    p.mesh('steel', [innerRace], moving.races);
    p.mesh('porcelain', balls, moving.cages);
    p.mesh('brass', cage, moving.cages);
  }
  const bristles = Kit.circle(40, 0.212).map(([x, y]) =>
    Kit.at(Kit.box(0.034, 0.008, 0.02, 0), 0, 0, 0, 0, 0, Math.atan2(y, x)).translate(x, y, 1.07),
  );
  p.add('copper', Kit.at(Kit.ring(0.21, 0.29, 0.04, 'z', 48), 0, 0, 1.08));
  p.add('dark', bristles);
  p.anchors.push([0, 0.3, 1.24], [0, 0.34, -1.25]);
}
