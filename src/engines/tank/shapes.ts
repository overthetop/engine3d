/* Frames and outlines that several parts of the tank engine share. */
import { type BufferGeometry, Matrix4, Path, type Shape, Vector2 } from 'three';
import { RAD } from '../../math';
import * as Kit from '../../modeling/kit';
import type { Vec2 } from '../../types';
import { dims, GEARS } from './dims';

const TILT = dims.bankDeg * RAD;
export const CYLINDERS = dims.tdcOffset.map((_, i) => i);
export const BANKS = [0, 1] as const;

export const bankOf = (cylinder: number): 0 | 1 => (cylinder < 6 ? 0 : 1);
/** +1 for the right bank, which leans to +X, and -1 for the left one. */
export const sideOf = (bank: number): 1 | -1 => (bank ? -1 : 1);
export const zOf = (cylinder: number): number => dims.throws[cylinder % 6] + sideOf(bankOf(cylinder)) * dims.stagger;
/** z of the six cylinders of a bank. */
export const zsOf = (bank: number): number[] => dims.throws.map((z) => z + sideOf(bank) * dims.stagger);

/** Frame of a cylinder: y runs up its bore. "lateral" shifts it sideways when exploded. */
export function bore(cylinder: number, lateral = 0, out = new Matrix4()): Matrix4 {
  const side = sideOf(bankOf(cylinder));
  return out.makeRotationZ(-side * TILT).setPosition(side * lateral, 0, zOf(cylinder));
}

/** A point in a bank's frame (up the bore, away from the V), in engine coordinates. */
export const inBank = (up: number, out: number, side = 1): Vec2 => [
  side * (up * Math.sin(TILT) + out * Math.cos(TILT)),
  up * Math.cos(TILT) - out * Math.sin(TILT),
];

/** Turn geometry that was written in engine coordinates into the frame of a bank. */
export const upright = (bank: number, g: BufferGeometry): BufferGeometry => g.rotateZ(sideOf(bank) * TILT);

/** An outline of the right half, from the bottom to the top, with its mirror image. */
export const mirrored = (right: readonly Vec2[]): Vec2[] => [
  ...right,
  ...right
    .filter(([x]) => x > 1e-6)
    .map(([x, y]): Vec2 => [-x, y])
    .reverse(),
];

/** A frame between an outline and the same outline moved inward. */
export function frame(outline: readonly Vec2[], wall: number): Shape {
  const shape = Kit.poly(outline);
  shape.holes.push(new Path(Kit.inset(outline, wall).map(([x, y]) => new Vector2(x, y)).reverse())); // prettier-ignore
  return shape;
}

const arc = (r: number, from: number, to: number, steps: number): Vec2[] =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const a = (from + ((to - from) * i) / steps) * RAD;
    return [Math.cos(a) * r, Math.sin(a) * r];
  });

/** Outline of the timing case: round the crank gear at the bottom, then up both banks. */
export const TIMING_CASE: readonly Vec2[] = mirrored([
  ...arc(0.66, -90, -20, 7),
  inBank(0.72, 0.8),
  inBank(1.1, 0.86),
  inBank(1.5, 0.78),
  inBank(2.1, 0.62),
  inBank(3.35, 0.6),
  inBank(3.6, 0.46),
  inBank(3.6, -0.46),
  inBank(3.35, -0.58),
  inBank(2.05, -0.6),
  [0, 1.62],
]);

/** Outline of a camshaft cover in its bank's frame: a dome over each shaft. */
export function coverOutline(grow = 0): Vec2[] {
  const r = 0.25 + grow;
  const dip = Math.acos(dims.valveX / r) / RAD;
  const dome = (x: number, from: number, to: number) =>
    arc(r, from, to, 12).map(([a, b]): Vec2 => [x + a, dims.camY + b]);
  const foot = dims.headTopY;
  const half = dims.valveX + r;
  return [[half, foot], ...dome(dims.valveX, 0, 180 - dip), ...dome(-dims.valveX, dip, 180).slice(1), [-half, foot]];
}

/** Angle by which to turn a gear at the end of a train, so that its teeth fall into the gaps of the one before. */
export function mesh(before: { teeth: number; turn: number }, teeth: number, direction: number): number {
  const CREST = 0.36; // middle of a tooth of Kit.gear, in pitches
  const pitch = (n: number) => (Math.PI * 2) / n;
  // Where the point of contact lies between two teeth of the driving gear, 0 to 1
  const passed = (direction - before.turn) / pitch(before.teeth) - CREST;
  // The driven gear sees the same place from the other side, and turns the other way
  return direction + Math.PI - (CREST + 0.5 - passed) * pitch(teeth);
}

/** Kit.gear with the pitch circle and tooth form of the timing gears. */
export const timingGear = (r: number, teeth: number, width: number, shaft: number, holes = 0): BufferGeometry =>
  Kit.gear(r + 0.018, teeth, width, { bore: shaft, depth: 0.04, holes, holeR: r * 0.17, holeAt: r * 0.58 });

/** Turns of the gears that mesh when the engine stands at phase 0, by bank. */
export function gearTurns(bank: number): Record<'large' | 'small' | 'lower' | 'upper' | 'intake' | 'exhaust', number> {
  const side = sideOf(bank);
  const up = Math.PI / 2 - side * TILT; // direction of the bore
  const large = mesh({ teeth: GEARS.crank.teeth, turn: 0 }, GEARS.large.teeth, up);
  const small = 0;
  const lower = mesh({ teeth: GEARS.small.teeth, turn: small }, GEARS.lower.teeth, up);
  const upper = mesh({ teeth: GEARS.lower.teeth, turn: lower }, GEARS.upper.teeth, up);
  const toCam = Math.atan2(GEARS.cam.up - GEARS.upper.up, dims.valveX) - side * TILT; // to the cam at +x
  const fromLeft = Math.PI - Math.atan2(GEARS.cam.up - GEARS.upper.up, dims.valveX) - side * TILT;
  const cam = (direction: number) => mesh({ teeth: GEARS.upper.teeth, turn: upper }, GEARS.cam.teeth, direction);
  const [plus, minus] = [cam(toCam), cam(fromLeft)];
  return { large, small, lower, upper, intake: side > 0 ? minus : plus, exhaust: side > 0 ? plus : minus };
}
