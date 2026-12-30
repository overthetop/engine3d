import { synchronousMotor } from '../../motion/synchronous';
import { axleRatio, dims } from './dims';

const { wheel, finalWheel } = dims.gears;

export const motion = synchronousMotor(dims, axleRatio, 360 * wheel.teeth * finalWheel.teeth);
