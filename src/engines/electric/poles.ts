/* Where the magnets sit. Pole 0, a north pole, points along +X when the rotor is at 0°. */
import { RAD } from '../../math';
import type { Vec2 } from '../../types';
import { dims } from './dims';

const POLES = dims.polePairs * 2;
/** Each stack is turned 1.25° further than the last: 7.5° in all, the pitch of the stator's slots. */
const COUNT = 6;
const STEP = 360 / dims.slots / COUNT;
const LENGTH = (dims.stackZ * 2) / COUNT;

export const SEGMENTS = Array.from({ length: COUNT }, (_, i) => ({
  z: (i - (COUNT - 1) / 2) * LENGTH,
  length: LENGTH,
  skew: (i - (COUNT - 1) / 2) * STEP * RAD,
}));

/** Ends of a slanted magnet, as distance from the axis and from the middle of its pole. */
const NEAR: Vec2 = [0.505, 0.045];
const FAR: Vec2 = [0.65, 0.2];
const around = ([x, y]: Vec2, a: number) => ({
  x: x * Math.cos(a) - y * Math.sin(a),
  y: x * Math.sin(a) + y * Math.cos(a),
});
const angleOf = (pole: number) => (pole / POLES) * Math.PI * 2;

/** The two magnets of every pole that open like a V toward the air gap. */
export const magnetSeats = Array.from({ length: POLES * 2 }, (_, i) => {
  const pole = angleOf(i >> 1);
  const side = i % 2 ? 1 : -1;
  return {
    ...around([(NEAR[0] + FAR[0]) / 2, (side * (NEAR[1] + FAR[1])) / 2], pole),
    tilt: pole + side * Math.atan2(FAR[1] - NEAR[1], FAR[0] - NEAR[0]),
    length: 0.18,
    thick: 0.046,
  };
});

/** The flat magnet that closes each V to a triangle, just below the surface. */
export const topSeats = Array.from({ length: POLES }, (_, i) => ({
  ...around([0.688, 0], angleOf(i)),
  tilt: angleOf(i) + Math.PI / 2,
  length: 0.2,
  thick: 0.034,
}));
