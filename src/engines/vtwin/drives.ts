/* Wheels that drive each other: the timing gears, and the primary chain. */
import { chainLoop } from '../../modeling/chain';
import * as Kit from '../../modeling/kit';
import { CLUTCH, dims } from './dims';
import { BREATHER } from './shapes';

const MODULE = (2 * dims.camY) / (24 + 48);

/** Gears in the gear chest. The pinion turns the cam gear, and the cam gear turns the breather. */
export const PINION_GEAR = { teeth: 24, r: (24 * MODULE) / 2 };
export const CAM_GEAR = { teeth: 48, r: (48 * MODULE) / 2 };

const toCam = Math.PI / 2;
const toBreather = Math.atan2(BREATHER[1] - dims.camY, BREATHER[0]);
export const CAM_TURN = Kit.meshed(PINION_GEAR, CAM_GEAR.teeth, toCam);
export const BREATHER_TURN = Kit.meshed({ teeth: CAM_GEAR.teeth, turn: CAM_TURN }, PINION_GEAR.teeth, toBreather);

/** The primary chain, from the engine sprocket to the clutch. Counterclockwise, as chainLoop() wants them. */
export const PRIMARY = chainLoop(
  [
    { x: 0, y: 0, teeth: 24 },
    { x: CLUTCH[0], y: CLUTCH[1], teeth: 37 },
  ],
  0.127,
);
export const CLUTCH_RATIO = 24 / 37;
