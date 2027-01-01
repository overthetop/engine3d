import { Path, Shape, Vector2 } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { type RearDriveMoving, turnWith } from '../moving';
import { magnetSeats, SEGMENTS } from '../poles';

const { rotorR, shaftR, polePairs } = dims;
const POLES = polePairs * 2;

/** Rotor core: four stacks of steel sheets, each turned a little further, with slots for the magnets. */
export function rotor(p: Part, moving: RearDriveMoving): void {
  const group = turnWith(moving, 'rotor', p.addGroup());
  const stacks = SEGMENTS.map(({ z, length, skew }) =>
    Kit.at(Kit.ext(sheet(), length - 0.004, { bevel: 0.003, curve: 14 }), 0, 0, z, 0, 0, skew),
  );
  p.mesh('satin', stacks, group);
  // Lines between the sheets, a hair above the core
  const lines = Array.from({ length: 28 }, (_, i) => {
    const z = ((i + 0.5) / 28 - 0.5) * dims.stackZ * 2;
    return Kit.lathe([[rotorR + 0.0004, z - 0.004], [rotorR + 0.0004, z + 0.004]], 72, 'z'); // prettier-ignore
  });
  p.mesh('forged', lines, group);
  p.anchors.push([-0.5, 0.5, 0], [0, 0.6, 0.66]);
}

function sheet(): Shape {
  const shape = new Shape();
  // Shallow dips beside each pole calm the pull of the stator's teeth
  const rim = Array.from({ length: 144 }, (_, i) => {
    const a = (i / 144) * Math.PI * 2;
    const between = Math.abs((((a * POLES) / (Math.PI * 2)) % 1) - 0.5);
    const r = rotorR - 0.008 * Math.max(0, 1 - Math.abs(between - 0.09) * 26);
    return new Vector2(Math.cos(a) * r, Math.sin(a) * r);
  });
  shape.setFromPoints(rim);
  Kit.hole(shape, 0, 0, shaftR);
  for (const { x, y, tilt, length, thick } of magnetSeats) {
    const [cos, sin] = [Math.cos(tilt), Math.sin(tilt)];
    const at = (u: number, v: number) => new Vector2(x + cos * u - sin * v, y + sin * u + cos * v);
    const [u, v] = [length / 2 + 0.018, thick / 2 + 0.003];
    // The slot is longer than the magnet: the pockets of air steer the field into the pole
    const slot = [at(-u, -v * 0.4), at(0.014 - u, -v), at(u - 0.014, -v), at(u, -v * 0.4), at(u, v * 0.4), at(u - 0.014, v), at(0.014 - u, v), at(-u, v * 0.4)]; // prettier-ignore
    shape.holes.push(new Path(slot.toReversed()));
  }
  for (const [x, y] of Kit.circle(POLES, 0.52, Math.PI / POLES)) Kit.hole(shape, x, y, 0.055);
  for (const [x, y] of Kit.circle(POLES, 0.44)) Kit.hole(shape, x, y, 0.032);
  return shape;
}
