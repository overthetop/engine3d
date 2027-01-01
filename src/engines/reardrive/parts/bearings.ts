import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { brick } from '../layout';
import { type RearDriveMoving, turnWith } from '../moving';

/** Bearing between the rotor and the first gear. */
export function innerbearing(p: Part, moving: RearDriveMoving): void {
  bearing(p, moving, 0.175, 0.362, 0.16, -1.24);
}

/** Bearing in the end cover of the motor. */
export function rearbearing(p: Part, moving: RearDriveMoving): void {
  bearing(p, moving, 0.15, 0.32, 0.16, 1.21);
}

/** Bearing behind the first gear. */
export function pinionbearing(p: Part, moving: RearDriveMoving): void {
  bearing(p, moving, 0.135, 0.25, 0.13, -1.815);
}

function bearing(p: Part, moving: RearDriveMoving, inner: number, outer: number, width: number, z: number): void {
  const race = turnWith(moving, 'rotor', p.addGroup());
  const cages = turnWith(moving, 'cages', p.addGroup());
  const { innerRace, outerRace, balls, cage } = Kit.ballBearing(inner, outer, width, z);
  p.add('steel', outerRace);
  p.mesh('steel', [innerRace], race);
  p.mesh('porcelain', balls, cages);
  p.mesh('brass', cage, cages);
  p.anchors.push([0, outer - 0.02, z + width / 2]);
}

/** Ring with bristles that leads stray current from the shaft to the housing. */
export function groundring(p: Part): void {
  const bristles = Kit.circle(40, 0.231).map(([x, y]) =>
    Kit.at(brick(0.034, 0.008, 0.02), 0, 0, 0, 0, 0, Math.atan2(y, x)).translate(x, y, 1.07),
  );
  p.add('copper', Kit.at(Kit.ring(0.23, 0.32, 0.04, 'z', 48), 0, 0, 1.08));
  p.add('dark', bristles);
  p.anchors.push([0, 0.3, 1.1]);
}
