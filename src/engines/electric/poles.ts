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

/** Ends of one magnet, as distance from the axis and from the middle of its pole. */
const NEAR: Vec2 = [0.545, 0.045];
const FAR: Vec2 = [0.655, 0.195];

/** The two magnets of every pole, which open like a V toward the air gap. */
export const magnetSeats = Array.from({ length: POLES * 2 }, (_, i) => {
  const pole = ((i >> 1) / POLES) * Math.PI * 2;
  const side = i % 2 ? 1 : -1;
  const [cos, sin] = [Math.cos(pole), Math.sin(pole)];
  const middle: Vec2 = [(NEAR[0] + FAR[0]) / 2, (side * (NEAR[1] + FAR[1])) / 2];
  return {
    x: middle[0] * cos - middle[1] * sin,
    y: middle[0] * sin + middle[1] * cos,
    tilt: pole + side * Math.atan2(FAR[1] - NEAR[1], FAR[0] - NEAR[0]),
    length: 0.17,
    thick: 0.048,
  };
});
