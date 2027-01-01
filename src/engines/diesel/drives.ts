/* The timing belt, the belt of the oil pump, the gears of the camshafts and those of the balancer shafts. */
import { RAD } from '../../math';
import { beltLoop } from '../../modeling/toothed-belt';
import type { Vec2 } from '../../types';
import { camCenter } from './shapes';

const [camX, camY] = camCenter(-1);

/** Shafts of the high-pressure pump and the coolant pump. */
export const HP_PUMP: Vec2 = [1.36, 2.8];
export const COOLANT_PUMP = { x: 0.9, y: 1.62, r: 0.27 } as const;
/** Smooth rollers that press on the back of the belt: one sets its tension, the others guide it. */
export const TENSIONER = { x: -0.27, y: 2.72, r: 0.27 } as const;
export const IDLERS = [
  { x: -0.35, y: 0.95, r: 0.17 },
  { x: 0.62, y: 3.68, r: 0.17 },
] as const;
/** The maker does not publish the teeth. Two to one is what a four-stroke engine needs. */
export const TEETH = { crank: 24, cam: 48, pump: 24 } as const;
export const TIMING = {
  z: 2.27,
  width: 0.24,
  loop: beltLoop(
    [
      { x: 0, y: 0, teeth: TEETH.crank },
      { x: COOLANT_PUMP.x, y: COOLANT_PUMP.y, roller: COOLANT_PUMP.r },
      { x: HP_PUMP[0], y: HP_PUMP[1], teeth: TEETH.pump },
      { x: IDLERS[1].x, y: IDLERS[1].y, roller: IDLERS[1].r },
      { x: camX, y: camY, teeth: TEETH.cam },
      { x: TENSIONER.x, y: TENSIONER.y, roller: TENSIONER.r },
      { x: IDLERS[0].x, y: IDLERS[0].y, roller: IDLERS[0].r },
    ],
    0.08,
  ),
};
/** Places in the list of wheels above. */
export const WHEEL = { crank: 0, coolant: 1, pump: 2, idlerHigh: 3, cam: 4, tensioner: 5, idlerLow: 6 } as const;
/** Speed of a smooth wheel on the back of the belt compared with the crankshaft. It turns the other way. */
export const rollerRatio = (r: number): number => -TIMING.loop.wheels[WHEEL.crank].r / r;

/** Shaft of the oil pump. Its belt runs in oil, and nothing tensions it. */
export const OIL_PUMP: Vec2 = [0.3, -1.1];
export const OIL_TEETH = { crank: 30, pump: 36 } as const;
export const OIL_DRIVE = {
  z: 2.0,
  width: 0.13,
  loop: beltLoop(
    [
      { x: 0, y: 0, teeth: OIL_TEETH.crank },
      { x: OIL_PUMP[0], y: OIL_PUMP[1], teeth: OIL_TEETH.pump },
    ],
    0.05,
  ),
};

/** Two equal spur gears join the camshafts at the flywheel end. */
export const CAM_GEAR = { teeth: 44, r: -camX, z: -2.0 };

const CRANK_GEAR = { teeth: 72, r: 0.66 };
const IDLER_GEAR = { teeth: 22, r: (0.66 * 22) / 72 };
const SHAFT_GEAR = { teeth: 36, r: 0.33 };
const beside = ([x, y]: Vec2, distance: number, deg: number): Vec2 => [x + Math.cos(deg * RAD) * distance, y + Math.sin(deg * RAD) * distance]; // prettier-ignore
const idlerAt = beside([0, 0], CRANK_GEAR.r + IDLER_GEAR.r, 168);

/**
 * Helical gears at the flywheel end of the crankshaft. Both balancer shafts turn twice as fast as it, against each
 * other: an idler gear turns the first one around, on the exhaust side.
 */
export const BALANCE = {
  z: -1.68,
  width: 0.075,
  crank: CRANK_GEAR,
  idler: IDLER_GEAR,
  shaft: SHAFT_GEAR,
  idlerAt,
  first: beside(idlerAt, IDLER_GEAR.r + SHAFT_GEAR.r, 92),
  second: beside([0, 0], CRANK_GEAR.r + SHAFT_GEAR.r, 34),
};

interface Gear {
  teeth: number;
  /** In radians. Zero has the middle of a tooth on +X. */
  turn?: number;
}

/** Turn of a gear whose teeth fall into the gaps of the one that drives it. "contact" points from the driver to it. */
export function meshTurn(driver: Gear, { teeth }: Gear, contact: number): number {
  const passed = ((contact - (driver.turn ?? 0)) * driver.teeth) / (Math.PI * 2);
  const part = passed - Math.floor(passed);
  return contact + Math.PI - ((0.5 - part) * Math.PI * 2) / teeth;
}
