import { RAD } from '../../math';
import type { Part } from '../../modeling/part';
import type { Pose } from '../types';
import { dims } from './dims';
import { RADIAL_RATIO, TRAIN } from './gears';
import type { JetMoving } from './moving';

/** How far each half of the compressor case moves off the rotor. */
const CASE_GAP = 0.62;

/** Turns both shafts and everything they drive. The phase is the angle of the fan. */
export function createPose(moving: JetMoving, parts: ReadonlyMap<string, Part>): Pose {
  const slow = [moving.spinner, moving.fan, moving.booster, moving.shaft, moving.lpt];
  const fast = [moving.hpc, moving.hpt];
  const [upper, lower] = moving.cases;
  return (phase, explode) => {
    const core = phase * dims.coreRatio;
    for (const group of slow) group.rotation.z = phase * RAD;
    for (const group of fast) group.rotation.z = core * RAD;
    moving.radial.rotation.y = core * RADIAL_RATIO * RAD;
    moving.gears.forEach((group, i) => {
      group.rotation.z = (TRAIN[i].phase + core * TRAIN[i].ratio) * RAD;
    });
    upper.position.y = CASE_GAP * (parts.get('hpccase')?.travel(explode) ?? 0);
    lower.position.y = -upper.position.y;
  };
}
