import { RAD } from '../../math';
import { poseChain } from '../../modeling/chain';
import { inlinePose } from '../../motion/four-stroke-inline';
import { turnWheels } from '../../motion/wheels';
import type { Pose } from '../types';
import { HP_RATIO, LOWER, OIL_DRIVE, OIL_TEETH, TEETH, UPPER } from './chain';
import { dims, FINGER } from './dims';
import type { M47Moving } from './moving';
import { SIDES, valveFrame } from './shapes';

/** Above the piston pin. */
export const RING_HEIGHTS = [0.35, 0.285, 0.225];
/** Foot and length of the springs along the stem, with the valve closed. */
export const SPRING = { y: 0.55, length: 0.37 };
/** The real one turns about 40 times as fast as the crankshaft. That would only be a blur. */
const TURBO_RATIO = 7;

/** Sets every moving piece. Nothing is allocated per frame. */
export function createPose(moving: M47Moving): Pose {
  const seats = SIDES.map((side) => dims.bores.map((z) => [-1, 1].map((s) => valveFrame(side, z + s * dims.valveZ))));
  const poseCylinders = inlinePose(
    { dims, finger: FINGER, spring: SPRING, ringHeights: RING_HEIGHTS, seats },
    {
      onPin: [moving.piston, moving.pins],
      onRod: [moving.rods, moving.rodShells],
      rings: moving.rings,
      onValve: [moving.valves],
      springs: moving.springs,
      fingers: moving.fingers,
    },
  );

  return (phase, explode) => {
    const turn = -phase * RAD;
    const turns = phase / 360;
    turnWheels(moving.wheels, turn);
    moving.turbo.rotation.z = turn * TURBO_RATIO;
    poseChain(moving.lower, LOWER.loop, LOWER.z, turns * TEETH.crank);
    poseChain(moving.upper, UPPER.loop, UPPER.z, turns * HP_RATIO * TEETH.pumpOut);
    poseChain(moving.oil, OIL_DRIVE.loop, OIL_DRIVE.z, turns * OIL_TEETH.crank);
    poseCylinders(phase, explode);
  };
}
