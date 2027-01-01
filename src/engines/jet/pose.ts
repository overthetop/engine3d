import { RAD } from '../../math';
import type { Part } from '../../modeling/part';
import type { Pose } from '../types';
import { dims } from './dims';
import { RADIAL_RATIO, TRAIN } from './gears';
import type { JetMoving } from './moving';

/** How far each half of the compressor case moves off the rotor. */
const CASE_GAP = 0.3;

/** Turns both shafts and everything they drive. The phase is the angle of the fan. */
export function createPose(moving: JetMoving, parts: ReadonlyMap<string, Part>): Pose {
  const { slow, fast, radial, horizontal, gears } = moving;
  const cases = Object.entries(moving.cases);
  const [main] = TRAIN;
  return (phase, explode) => {
    const core = phase * dims.coreRatio;
    for (const group of slow) group.rotation.z = phase * RAD;
    for (const group of fast) group.rotation.z = core * RAD;
    radial.rotation.y = core * RADIAL_RATIO * RAD;
    horizontal.rotation.z = core * main.ratio * RAD;
    for (const [i, group] of gears.entries()) group.rotation.z = (TRAIN[i].phase + core * TRAIN[i].ratio) * RAD;
    for (const [id, [upper, lower]] of cases) {
      upper.position.y = CASE_GAP * (parts.get(id)?.travel(explode) ?? 0);
      lower.position.y = -upper.position.y;
    }
  };
}
