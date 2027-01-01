import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { brick } from '../layout';
import { type RearDriveMoving, turnWith } from '../moving';
import { magnetSeats, SEGMENTS } from '../poles';

/** Magnets: 12 in each of the four stacks, each glued from thin slices. */
export function magnets(p: Part, moving: RearDriveMoving): void {
  const group = turnWith(moving, 'rotor', p.addGroup());
  const slices = 6;
  const blocks = SEGMENTS.flatMap(({ z, length, skew }) =>
    magnetSeats.flatMap((seat) =>
      Array.from({ length: slices }, (_, i) => {
        const deep = (length - 0.012) / slices;
        const block = brick(seat.length, seat.thick, deep - 0.003);
        return Kit.at(block, seat.x, seat.y, z + (i - (slices - 1) / 2) * deep, 0, 0, seat.tilt).rotateZ(skew);
      }),
    ),
  );
  p.mesh('polish', blocks, group);
  p.anchors.push([-0.6, 0.12, 0.6], [0, 0.6, 0]);
}
