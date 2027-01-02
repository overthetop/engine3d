import { RAD } from '../../math';
import { poseChain } from '../../modeling/chain';
import { inlinePose } from '../../motion/four-stroke-inline';
import { turnWheels } from '../../motion/wheels';
import type { Pose } from '../types';
import { CRANK_TEETH, PUMP_DRIVE, PUMP_TEETH, TIMING } from './chain';
import { dims, FINGER } from './dims';
import type { BmwMoving } from './moving';
import { rowOf, SIDES, valveFrame } from './shapes';

/** Above the piston pin. */
export const RING_HEIGHTS = [0.232, 0.187, 0.14];
/** Foot and length of the springs along the stem, with the valve closed. */
export const SPRING = { y: 0.5, length: 0.44 };

/** Sets every moving piece. Nothing is allocated per frame. */
export function createPose(moving: BmwMoving): Pose {
  const seats = SIDES.map((side) => dims.bores.map((z) => [-1, 1].map((s) => valveFrame(side, z + s * rowOf(side).z))));
  const poseCylinders = inlinePose(
    { dims, finger: FINGER, spring: SPRING, ringHeights: RING_HEIGHTS, seats },
    {
      onPin: [moving.piston, moving.pins],
      onRod: [moving.rods, moving.rodShells],
      rings: moving.rings,
      onValve: [[moving.intakeValves, moving.exhaustValves], moving.shims],
      springs: moving.springs,
      fingers: moving.fingers,
    },
  );

  return (phase, explode) => {
    const turn = -phase * RAD;
    turnWheels(moving.wheels, turn);
    poseChain(moving.timingChain, TIMING.loop, TIMING.z, (phase / 360) * CRANK_TEETH);
    poseChain(moving.pumpChain, PUMP_DRIVE.loop, PUMP_DRIVE.z, (phase / 360) * PUMP_TEETH);
    moving.liners.position.y = 0.2 * explode;
    poseCylinders(phase, explode);
  };
}
