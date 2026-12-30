import { Group } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { GEARS } from '../dims';
import type { TankMoving } from '../moving';
import { BANKS, gearTurns, inBank, sideOf, timingGear } from '../shapes';

/** Spur gears from the crankshaft up both banks. The pair on one shaft halves the speed. */
export function gears(p: Part, moving: TankMoving): void {
  const { crank, large, small, lower, upper } = GEARS;
  const [front, behind] = GEARS.z;
  moving.gears = [];
  const wheel = (up: number, side: number, ratio: number) => {
    const spin = new Group();
    const [x, y] = inBank(up, 0, side);
    spin.position.set(x, y, 0);
    p.content.add(spin);
    moving.gears.push({ spin, ratio });
    p.mesh('steel', [Kit.at(Kit.cyl(0.075, 0.42, 'z', 24), 0, 0, 3.5)], spin);
    p.mesh('bolt', [Kit.at(Kit.hex(0.06, 0.05, 'z'), 0, 0, 3.72)], spin);
    p.anchors.push([x, y, behind]);
    return spin;
  };
  const half = crank.teeth / large.teeth;
  const slow = half * (small.teeth / lower.teeth);
  for (const bank of BANKS) {
    const side = sideOf(bank);
    const turns = gearTurns(bank);
    const pair = wheel(large.up, side, half);
    p.mesh('satin', [Kit.at(timingGear(large.r, large.teeth, 0.13, 0.07, 6).rotateZ(turns.large), 0, 0, front)], pair);
    p.mesh('forged', [Kit.at(timingGear(small.r, small.teeth, 0.15, 0.07).rotateZ(turns.small), 0, 0, behind)], pair);
    for (const [gear, turn, ratio] of [
      [lower, turns.lower, -slow],
      [upper, turns.upper, slow],
    ] as const) {
      const spin = wheel(gear.up, side, ratio);
      p.mesh('satin', [Kit.at(timingGear(gear.r, gear.teeth, 0.13, 0.07, 5).rotateZ(turn), 0, 0, behind)], spin);
    }
  }
}
