/* Where the joints of a chain are, for any number of wheels that it runs around. */
import type { Vec2 } from '../../types';
import { camCenter } from './shapes';

interface Wheel {
  x: number;
  y: number;
  teeth: number;
}

/** A straight run or an arc of the chain, with the length before it. */
interface Stretch {
  start: number;
  length: number;
  at: (distance: number, out: { x: number; y: number }) => void;
}

export interface ChainLoop {
  links: number;
  pitch: number;
  /** Radius on which the joints lie, and the turn that puts a gap of the wheel under one of them. */
  wheels: readonly { x: number; y: number; r: number; teeth: number; turn: number }[];
  /** Place of a joint, counted in links along the loop. */
  joint: (index: number, out: { x: number; y: number }) => void;
}

/**
 * A chain around wheels listed counterclockwise. It moves clockwise, as the crankshaft does. The pitch gives way by
 * a fraction of a percent, so that a whole and even number of links closes the loop.
 */
export function chainLoop(wheels: readonly Wheel[], nominal: number): ChainLoop {
  const radius = (teeth: number) => (nominal * teeth) / (Math.PI * 2);
  const list = wheels.toReversed().map((wheel) => ({ ...wheel, r: radius(wheel.teeth) }));
  const next = (i: number) => list[(i + 1) % list.length];
  /** Direction from the centers to where the chain leaves wheel i and meets the next one. */
  const leaves = list.map((a, i) => {
    const b = next(i);
    const [dx, dy] = [b.x - a.x, b.y - a.y];
    return Math.atan2(dy, dx) + Math.PI / 2 + Math.asin((b.r - a.r) / Math.hypot(dx, dy));
  });
  const stretches: Stretch[] = [];
  const meets: { angle: number; start: number }[] = [];
  let total = 0;
  const push = (length: number, at: Stretch['at']) => {
    stretches.push({ start: total, length, at });
    total += length;
  };
  list.forEach((wheel, i) => {
    const { x, y, r } = wheel;
    const angle = leaves[(i + list.length - 1) % list.length];
    const wrapped = (angle - leaves[i] + Math.PI * 4) % (Math.PI * 2);
    meets.push({ angle, start: total });
    push(wrapped * r, (distance, out) => {
      out.x = x + Math.cos(angle - distance / r) * r;
      out.y = y + Math.sin(angle - distance / r) * r;
    });
    const b = next(i);
    const [c, s] = [Math.cos(leaves[i]), Math.sin(leaves[i])];
    const from: Vec2 = [x + c * r, y + s * r];
    const to: Vec2 = [b.x + c * b.r, b.y + s * b.r];
    const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
    push(length, (distance, out) => {
      out.x = from[0] + ((to[0] - from[0]) * distance) / length;
      out.y = from[1] + ((to[1] - from[1]) * distance) / length;
    });
  });
  const links = Math.round(total / nominal / 2) * 2;
  const pitch = total / links;
  return {
    links,
    pitch,
    wheels: list
      .map(({ x, y, r, teeth }, i) => {
        const { angle, start } = meets[i];
        // The first joint that lies on this wheel at phase 0
        const joint = Math.ceil(start / pitch) * pitch - start;
        return { x, y, r, teeth, turn: angle - joint / r };
      })
      .toReversed(),
    joint: (index, out) => {
      const distance = (((index * pitch) % total) + total) % total;
      let i = stretches.length - 1;
      while (stretches[i].start > distance) i--;
      stretches[i].at(distance - stretches[i].start, out);
    },
  };
}

const [intakeX, intakeY] = camCenter(1);
const [exhaustX, exhaustY] = camCenter(-1);
export const CRANK_TEETH = 14;
export const PUMP_TEETH = 16;

/** Double roller chain from the crankshaft to both camshafts: 8 mm from joint to joint. */
export const TIMING = {
  z: 3.13,
  loop: chainLoop(
    [
      { x: 0, y: 0, teeth: CRANK_TEETH },
      { x: intakeX, y: intakeY, teeth: CRANK_TEETH * 2 },
      { x: exhaustX, y: exhaustY, teeth: CRANK_TEETH * 2 },
    ],
    0.08,
  ),
};

/** Middle of the oil pump's shaft. */
export const PUMP: Vec2 = [0, -1.04];
/** Single chain from the crankshaft to the oil pump. */
export const PUMP_DRIVE = {
  z: 2.985,
  loop: chainLoop(
    [
      { x: 0, y: 0, teeth: PUMP_TEETH },
      { x: PUMP[0], y: PUMP[1], teeth: PUMP_TEETH },
    ].toReversed(),
    0.08,
  ),
};
