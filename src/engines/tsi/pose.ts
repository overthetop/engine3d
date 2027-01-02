import { RAD } from '../../math';
import { poseChain } from '../../modeling/chain';
import { poseBelt } from '../../modeling/toothed-belt';
import { inlinePose } from '../../motion/four-stroke-inline';
import { turnWheels } from '../../motion/wheels';
import type { Pose } from '../types';
import { dims, FINGER } from './dims';
import { OIL_DRIVE, OIL_TEETH, PUMP_BELT, PUMP_TEETH, TEETH, TIMING } from './drives';
import type { TsiMoving } from './moving';
import { rowOf, SIDES, valveFrame } from './shapes';

/** Above the piston pin. */
export const RING_HEIGHTS = [0.21, 0.17, 0.128];
/** Foot and length of the springs along the stem, with the valve closed. */
export const SPRING = { y: 0.6, length: 0.36 };
/** The real one turns about 40 times as fast as the crankshaft. That would only be a blur. */
const TURBO_RATIO = 7;

/** Sets every moving piece. Nothing is allocated per frame. */
export function createPose(moving: TsiMoving): Pose {
  const seats = SIDES.map((side) => dims.bores.map((z) => [-1, 1].map((s) => valveFrame(side, z + s * rowOf(side).z))));
  const poseCylinders = inlinePose(
    { dims, finger: FINGER, spring: SPRING, ringHeights: RING_HEIGHTS, seats },
    {
      onPin: [moving.piston, moving.pins],
      onRod: [moving.rods, moving.rodShells],
      rings: moving.rings,
      onValve: [[moving.valves.intake, moving.valves.exhaust]],
      springs: moving.springs,
      fingers: moving.fingers,
    },
  );

  return (phase, explode) => {
    const turn = -phase * RAD;
    const turns = phase / 360;
    turnWheels(moving.wheels, turn);
    moving.rotor.rotation.z = turn * TURBO_RATIO;
    poseBelt(moving.timingTeeth, TIMING.loop, TIMING.z, turns * TEETH.crank);
    poseBelt(moving.pumpTeeth, PUMP_BELT.loop, PUMP_BELT.z, (turns / 2) * PUMP_TEETH.cam);
    poseChain(moving.chain, OIL_DRIVE.loop, OIL_DRIVE.z, turns * OIL_TEETH.crank);
    poseCylinders(phase, explode);
  };
}
