import { RAD } from '../../math';
import { poseBelt } from '../../modeling/toothed-belt';
import { inlinePose } from '../../motion/four-stroke-inline';
import { turnWheels } from '../../motion/wheels';
import type { Pose } from '../types';
import { dims, FINGER } from './dims';
import { OIL_DRIVE, OIL_TEETH, TEETH, TIMING } from './drives';
import type { DieselMoving } from './moving';
import { KINDS, SIDES, valveAt } from './shapes';

/** Above the piston pin. */
export const RING_HEIGHTS = [0.35, 0.285, 0.225];
/** Foot and length of the springs along the stem, with the valve closed. */
export const SPRING = { y: 0.55, length: 0.37 };
/** The real one turns about 40 times as fast as the crankshaft. That would only be a blur. */
const TURBO_RATIO = 7;

/** Sets every moving piece. Nothing is allocated per frame. */
export function createPose(moving: DieselMoving): Pose {
  // Both valves of a kind stand under different camshafts, and open together
  const seats = KINDS.map((kind) => dims.bores.map((z) => SIDES.map((side) => valveAt(side, z, kind))));
  const poseCylinders = inlinePose(
    { dims, finger: FINGER, spring: SPRING, ringHeights: RING_HEIGHTS, seats },
    {
      onPin: [moving.piston, moving.pins],
      onRod: [moving.rods, moving.rodShells],
      rings: moving.rings,
      onValve: [[moving.intakeValves, moving.exhaustValves]],
      springs: moving.springs,
      fingers: moving.fingers,
    },
  );

  return (phase, explode) => {
    const turn = -phase * RAD;
    const turns = phase / 360;
    turnWheels(moving.wheels, turn);
    moving.turbo.rotation.z = turn * TURBO_RATIO;
    poseBelt(moving.timingTeeth, TIMING.loop, TIMING.z, turns * TEETH.crank);
    poseBelt(moving.oilTeeth, OIL_DRIVE.loop, OIL_DRIVE.z, turns * OIL_TEETH.crank);
    poseCylinders(phase, explode);
  };
}
