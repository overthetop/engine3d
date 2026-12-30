import { Group } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { RAD } from '../../../math';
import { dims } from '../dims';
import { BEVEL, bevelGear, BOX_PHASE, spurGear, TOP_PHASE, TRAIN } from '../gears';
import { type JetMoving, movingGroup } from '../moving';
import { mm, zAt } from '../shapes';

/** Place of the spur gears. */
export const TRAIN_AT = 855;

/** The way of the power from the core to the accessories: a shaft through the lowest strut, and seven gears. */
export function drive(p: Part, moving: JetMoving): void {
  const radial = (moving.radial = movingGroup(p));
  radial.position.z = zAt(dims.radialAt);
  const [main] = TRAIN;
  const bottom = main.y + BEVEL.box.r;
  const top = -BEVEL.core.r;
  const upright = (gear: ReturnType<typeof bevelGear>, phase: number, y: number, up: 1 | -1) =>
    Kit.at(Kit.at(gear, 0, 0, 0, 0, 0, phase * RAD), 0, mm(y), 0, (-up * Math.PI) / 2);
  p.mesh('steel', [upright(bevelGear(BEVEL.top, BEVEL.core, 9), TOP_PHASE, top, 1), upright(bevelGear(BEVEL.bottom, BEVEL.box, 9), 0, bottom, -1)], radial); // prettier-ignore
  p.mesh('forged', [Kit.at(Kit.cyl(mm(12), mm(top - bottom), 'y', 24), 0, mm((top + bottom) / 2), 0)], radial);
  p.mesh(
    'satin',
    [top - 24, -430, bottom + 24].map((y) => Kit.at(Kit.ring(mm(11), mm(21), mm(20), 'y', 28), 0, mm(y), 0)),
    radial,
  );
  p.mesh(
    'bronze',
    [top - 24, -430, bottom + 24].map((y) => Kit.at(Kit.ring(mm(20), mm(24), mm(9), 'y', 28), 0, mm(y), 0)),
    radial,
  );

  moving.gears = TRAIN.map((wheel, i) => {
    const group = new Group();
    group.position.set(mm(wheel.x), mm(wheel.y), 0);
    p.content.add(group);
    const at = zAt(TRAIN_AT);
    p.mesh(i % 2 ? 'steel' : 'satin', [Kit.at(spurGear(wheel, 20), 0, 0, at)], group);
    p.mesh('forged', [Kit.at(Kit.ring(mm(13), mm(21), mm(30), 'z', 28), 0, 0, at)], group);
    const [front, rear] = i ? [828, 882] : [746, 882];
    p.mesh('forged', [Kit.at(Kit.cyl(mm(14), mm(rear - front), 'z', 20), 0, 0, zAt((front + rear) / 2))], group);
    for (const end of [front + 8, rear - 8])
      p.mesh('bronze', [Kit.at(Kit.ring(mm(14), mm(24), mm(10), 'z', 24), 0, 0, zAt(end))], group);
    return group;
  });
  const [mainGroup] = moving.gears;
  const gear = Kit.at(bevelGear(BEVEL.box, BEVEL.bottom, 13), 0, 0, 0, 0, 0, BOX_PHASE * RAD);
  p.mesh('steel', [Kit.at(gear, 0, 0, zAt(dims.radialAt - BEVEL.bottom.r), 0, Math.PI)], mainGroup);
  p.anchors.push([0, mm(-600), zAt(dims.radialAt)]);
}
