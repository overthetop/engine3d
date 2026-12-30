import { Path, Shape, Vector2 } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { ElectricMoving } from '../moving';
import { magnetSeats, SEGMENTS } from '../poles';
import { spinner } from '../shapes';

/** Rotor core: short stacks of steel sheets, each turned a little further, with slots for the magnets. */
export function rotor(p: Part, moving: ElectricMoving): void {
  moving.rotor = spinner(p);
  const stacks = SEGMENTS.map(({ z, length, skew }) =>
    Kit.at(Kit.ext(sheet(), length - 0.004, { bevel: 0.003, curve: 20 }), 0, 0, z, 0, 0, skew),
  );
  p.mesh('satin', stacks, moving.rotor);
  p.anchors.push([0.5, 0.5, 0], [0, 0.6, 0.7]);
}

function sheet(): Shape {
  const { rotorR, shaftR, polePairs } = dims;
  const poles = polePairs * 2;
  const shape = new Shape();
  // A shallow dip between the poles, as the magnetic field needs it there least
  const rim = Array.from({ length: 160 }, (_, i) => {
    const a = (i / 160) * Math.PI * 2;
    const between = Math.abs(((a * poles) / (Math.PI * 2)) % 1) - 0.5;
    const r = rotorR - 0.012 * Math.max(0, 1 - Math.abs(between) * 14);
    return new Vector2(Math.cos(a) * r, Math.sin(a) * r);
  });
  shape.setFromPoints(rim);
  Kit.hole(shape, 0, 0, shaftR);
  for (const { x, y, tilt, length, thick } of magnetSeats) {
    const along: Vec2 = [Math.cos(tilt), Math.sin(tilt)];
    const at = (u: number, v: number) => new Vector2(x + along[0] * u - along[1] * v, y + along[1] * u + along[0] * v);
    const [u, v] = [length / 2 + 0.014, thick / 2 + 0.003];
    // The slot is longer than the magnet: the pockets of air steer the field into the pole
    const slot = [at(-u, -v * 0.5), at(0.012 - u, -v), at(u - 0.012, -v), at(u, -v * 0.5), at(u, v * 0.5), at(u - 0.012, v), at(0.012 - u, v), at(-u, v * 0.5)]; // prettier-ignore
    shape.holes.push(new Path(slot.toReversed()));
  }
  for (const [x, y] of Kit.circle(poles, 0.4, Math.PI / poles)) Kit.hole(shape, x, y, 0.062);
  return shape;
}
