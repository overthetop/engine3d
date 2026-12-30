import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { ElectricMoving } from '../moving';
import { magnetSeats, SEGMENTS } from '../poles';
import { spinner } from '../shapes';

/** Magnets: 16 in each of the six stacks. */
export function magnets(p: Part, moving: ElectricMoving): void {
  moving.magnets = spinner(p);
  const blocks = SEGMENTS.flatMap(({ z, length, skew }) =>
    magnetSeats.map((seat) =>
      Kit.at(Kit.box(seat.length, seat.thick, length - 0.012, 0.004), seat.x, seat.y, z, 0, 0, seat.tilt).rotateZ(skew),
    ),
  );
  p.mesh('steel', blocks, moving.magnets);
  p.anchors.push([0.6, 0.12, 0.6], [0, 0.6, 0]);
}
