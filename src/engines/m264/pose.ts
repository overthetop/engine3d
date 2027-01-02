import { RAD } from '../../math';
import { poseChain } from '../../modeling/chain';
import { inlinePose } from '../../motion/four-stroke-inline';
import { turnWheels } from '../../motion/wheels';
import type { Pose } from '../types';
import { CRANK_TEETH, PUMP_DRIVE, PUMP_TEETH, TIMING } from './chain';
import { dims, FINGER } from './dims';
import type { M264Moving } from './moving';
import { rowOf, SIDES, valveFrame } from './shapes';

/** Above the piston pin. */
export const RING_HEIGHTS = [0.232, 0.187, 0.142];
/** Foot and length of the springs along the stem, with the valve closed. */
export const SPRING = { y: 0.58, length: 0.4 };
/** The real one turns about 30 times as fast as the crankshaft. That would only be a blur. */
const TURBO_RATIO = 7;

/** Sets every moving piece. Nothing is allocated per frame. */
export function createPose(moving: M264Moving): Pose {
  const seats = SIDES.map((side) => dims.bores.map((z) => [-1, 1].map((s) => valveFrame(side, z + s * rowOf(side).z))));
  const poseCylinders = inlinePose(
    { dims, finger: FINGER, spring: SPRING, ringHeights: RING_HEIGHTS, seats },
    {
      onPin: [moving.piston, moving.pins],
      onRod: [moving.rods, moving.rodShells],
      rings: moving.rings,
      onValve: [[moving.intakeValves, moving.exhaustValves]],
      springs: moving.springs,
      fingers: [moving.intakeFingers, moving.exhaustFingers],
    },
  );

  return (phase, explode) => {
    const turn = -phase * RAD;
    const turns = phase / 360;
    turnWheels(moving.wheels, turn);
    moving.turbo.rotation.z = turn * TURBO_RATIO;
    poseChain(moving.timing, TIMING.loop, TIMING.z, turns * CRANK_TEETH);
    poseChain(moving.pump, PUMP_DRIVE.loop, PUMP_DRIVE.z, turns * PUMP_TEETH.crank);
    poseCylinders(phase, explode);
  };
}
