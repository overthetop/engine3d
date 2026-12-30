import { RAD } from '../../math';
import type { Pose } from '../types';
import { axleRatio, dims, idlerRatio } from './dims';
import type { RearDriveMoving } from './moving';

/** How fast balls circle between a turning inner and a standing outer race. */
const CAGE_RATIO = 0.4;

const { idler, axle, gears } = dims;
const HALF_TURN = Math.PI;

/** The angles at which a tooth of one gear sits in a gap of the next. Tooth 0 of a gear points along +X. */
const toIdler = Math.atan2(idler[1], idler[0]);
const toAxle = Math.atan2(axle[1] - idler[1], axle[0] - idler[0]);
const idlerStart = toIdler + HALF_TURN - HALF_TURN / gears.wheel.teeth + toIdler * idlerRatio;
/** The small gear on the counter shaft is turned so that its tooth 0 is in line with that of the large one. */
const stage = gears.finalPinion.teeth / gears.finalWheel.teeth;
const axleStart = toAxle + HALF_TURN - HALF_TURN / gears.finalWheel.teeth + (toAxle - idlerStart) * stage;

/** Turns every shaft in proportion to the rotor. */
export function createPose(moving: RearDriveMoving): Pose {
  const { rotor, magnets, shaft, races, cages, sensor, differential, outputs } = moving;
  return (phase) => {
    const turn = phase * RAD;
    for (const group of [rotor, magnets, shaft, races, sensor]) group.rotation.z = turn;
    cages.rotation.z = turn * CAGE_RATIO;
    moving.idler.rotation.z = idlerStart - turn * idlerRatio;
    differential.rotation.z = outputs.rotation.z = axleStart + turn * axleRatio;
  };
}
