/* The three chains at the front, and the gears that turn the balance shafts and the second camshaft. */
import { chainLoop } from '../../modeling/chain';
import type { Vec2 } from '../../types';
import { camCenter } from './shapes';

const [camX, camY] = camCenter(1);

/** Middle of the high-pressure pump, whose shaft lies between crankshaft and camshaft in the chain drive. */
export const HP_PUMP: Vec2 = [0.95, 1.38];
/** 22 to 33 and then 24 to 32 makes 2 : 1 from the crankshaft to the camshaft. */
export const TEETH = { crank: 22, pumpIn: 33, pumpOut: 24, cam: 32 };
/** Speed of the high-pressure pump compared with the crankshaft. */
export const HP_RATIO = TEETH.crank / TEETH.pumpIn;

/** Lower chain, from the crankshaft to the high-pressure pump. */
export const LOWER = {
  z: 2.17,
  loop: chainLoop(
    [
      { x: 0, y: 0, teeth: TEETH.crank },
      { x: HP_PUMP[0], y: HP_PUMP[1], teeth: TEETH.pumpIn },
    ],
    0.08,
  ),
};
/** Upper chain, from the high-pressure pump to the intake camshaft. */
export const UPPER = {
  z: 2.29,
  loop: chainLoop(
    [
      { x: HP_PUMP[0], y: HP_PUMP[1], teeth: TEETH.pumpOut },
      { x: camX, y: camY, teeth: TEETH.cam },
    ],
    0.08,
  ),
};

/** Middle of the oil pump's shaft. */
export const OIL_PUMP: Vec2 = [0.1, -1.02];
export const OIL_TEETH = { crank: 23, pump: 24 };
export const OIL_DRIVE = {
  z: 2.06,
  loop: chainLoop(
    [
      { x: OIL_PUMP[0], y: OIL_PUMP[1], teeth: OIL_TEETH.pump },
      { x: 0, y: 0, teeth: OIL_TEETH.crank },
    ],
    0.0635,
  ),
};

/** Two equal gears join the camshafts, in front of the head. */
export const CAM_GEAR = { teeth: 44, r: camX, z: 2.05 };

/**
 * A toothed ring on a web of the crankshaft turns the first balance shaft at twice the speed. Two equal gears turn the
 * second one against it. Both hang below the crankshaft.
 */
export const RING = { teeth: 96, r: 0.7, z: 1.14 };
export const DRIVEN = { teeth: 48, r: 0.35 };
export const PAIR = { teeth: 32, r: 0.2, z: 0.99 };
const DROP = Math.sqrt((RING.r + DRIVEN.r) ** 2 - PAIR.r ** 2);
export const BALANCER = { first: [PAIR.r, -DROP] as Vec2, second: [-PAIR.r, -DROP] as Vec2, r: 0.165 };

/**
 * Turn of an involute gear whose teeth fall into the gaps of the one that drives it. "contact" is the direction from
 * the driver to it, in radians. A gear without a turn has the middle of a tooth on +X.
 */
export function meshTurn(driver: { teeth: number }, { teeth }: { teeth: number }, contact: number): number {
  const passed = (contact * driver.teeth) / (Math.PI * 2);
  return contact + Math.PI - ((0.5 - (passed % 1)) * Math.PI * 2) / teeth;
}
