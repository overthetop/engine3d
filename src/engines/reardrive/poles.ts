/* Where the magnets sit. Pole 0, a north pole, points along +X when the rotor is at 0°. */
import { RAD } from '../../math';
import type { Vec2 } from '../../types';
import { dims } from './dims';

const POLES = dims.polePairs * 2;
/** Four stacks, each turned further than the last by a quarter of a slot. */
const COUNT = 4;
const STEP = 360 / dims.slots / COUNT;
const LENGTH = (dims.stackZ * 2) / COUNT;

export const SEGMENTS = Array.from({ length: COUNT }, (_, i) => ({
  z: (i - (COUNT - 1) / 2) * LENGTH,
  length: LENGTH,
  skew: (i - (COUNT - 1) / 2) * STEP * RAD,
}));

/** One magnet is 33 × 21 × 6.5 mm. The two of a pole form a wide V of 140°. */
const MAGNET = { length: 0.21, thick: 0.065 };
const LEAN = 70 * RAD;
const MIDDLE: Vec2 = [0.611, 0.1285];

export const magnetSeats = Array.from({ length: POLES * 2 }, (_, i) => {
  const pole = ((i >> 1) / POLES) * Math.PI * 2;
  const side = i % 2 ? 1 : -1;
  const [cos, sin] = [Math.cos(pole), Math.sin(pole)];
  const [x, y] = [MIDDLE[0], MIDDLE[1] * side];
  return { x: x * cos - y * sin, y: x * sin + y * cos, tilt: pole + side * LEAN, ...MAGNET };
});
