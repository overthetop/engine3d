/* Upright cylinders in a row, each with four valves that are opened by fingers below two camshafts. */
import { Matrix4 } from 'three';
import { RAD } from '../math';
import type { PartInstances } from '../modeling/part';
import type { Vec2 } from '../types';
import { crankAt } from './crank';
import { CYCLE_DEG, type FourStrokeDims, valveLift } from './four-stroke';
import { type PistonRings, poseRings } from './piston';

/** A finger in the frame of its valve: u points outward from the bore's axis, and v runs up the stem, which is at u = 0. */
export interface Finger {
  /** Where it turns, beside the stem. */
  pivot: Vec2;
  /** Middle of the round face that the cam presses on, counted from the pivot, and its radius. */
  roller: Vec2;
  rollerR: number;
}

/** Angle by which a finger turns when its valve is open by "lift". */
const fingerTurn = ({ pivot }: Finger, lift: number): number => Math.asin(lift / pivot[0]);

/**
 * Outline of a cam lobe around its shaft in the frame of the valve, at phase 0. It follows from the motion that the
 * valve should make: the middle of the roller draws a path on the turning cam, and the lobe is that path moved inward
 * by the radius of the roller. "way" is 1 if the camshaft turns clockwise in that frame, and -1 if not.
 */
export function lobeOutline(
  finger: Finger,
  center: Vec2,
  way: 1 | -1,
  points: number,
  liftAt: (phase: number) => number,
): Vec2[] {
  const { pivot, roller, rollerR } = finger;
  const pathAt = (phase: number): Vec2 => {
    const down = fingerTurn(finger, liftAt(phase));
    const x = pivot[0] + roller[0] * Math.cos(down) - roller[1] * Math.sin(down) - center[0];
    const y = pivot[1] + roller[0] * Math.sin(down) + roller[1] * Math.cos(down) - center[1];
    const back = (way * phase * RAD) / 2;
    return [x * Math.cos(back) - y * Math.sin(back), x * Math.sin(back) + y * Math.cos(back)];
  };
  return Array.from({ length: points }, (_, i): Vec2 => {
    const phase = (i / points) * CYCLE_DEG;
    const [x, y] = pathAt(phase);
    const [ax, ay] = pathAt(phase - 0.5);
    const [bx, by] = pathAt(phase + 0.5);
    const scale = rollerR / Math.hypot(bx - ax, by - ay);
    const [nx, ny] = [(by - ay) * scale, (ax - bx) * scale];
    const inward = nx * x + ny * y > 0 ? -1 : 1;
    return [x + nx * inward, y + ny * inward];
  });
}

/** The same piece on every valve: all in one, with the intake first, or one for the intake and one for the exhaust. */
export type OnValves = PartInstances | readonly [intake: PartInstances, exhaust: PartInstances];

export interface InlinePieces {
  onPin: readonly PartInstances[];
  onRod: readonly PartInstances[];
  rings: PistonRings;
  /** What goes up and down with a valve. */
  onValve: readonly OnValves[];
  springs: OnValves;
  fingers: OnValves;
}

export interface InlineLayout {
  dims: FourStrokeDims & { bores: readonly number[]; valveLift: number };
  finger: Finger;
  /** Foot and length of the springs along the stem, with the valve closed. */
  spring: { y: number; length: number };
  /** Above the piston pin. */
  ringHeights: readonly number[];
  /** Frames of the valves: intake and exhaust, then by cylinder, then both of the same kind. */
  seats: readonly (readonly (readonly Matrix4[])[])[];
}

/** Sets the pistons, rods, rings and valves of all cylinders. Nothing is allocated per frame. */
export function inlinePose(
  { dims, finger, spring, ringHeights, seats }: InlineLayout,
  { onPin, onRod, rings, onValve, springs, fingers }: InlinePieces,
): (phase: number, explode: number) => void {
  const m = new Matrix4();
  const count = dims.bores.length;
  const frames = dims.bores.map((z) => new Matrix4().makeTranslation(0, 0, z));
  const instances = [...onPin, ...onRod, rings.compression, rings.oil, ...[...onValve, springs, fingers].flat()];

  const put = (pieces: OnValves, row: number, i: number) => {
    if ('setMatrixAt' in pieces) pieces.setMatrixAt(row * count * 2 + i, m);
    else pieces[row].setMatrixAt(i, m);
  };

  const poseValves = (phase: number, row: number, cylinder: number) => {
    const lift = valveLift(dims, phase, cylinder, row === 0) * dims.valveLift;
    for (let s = 0; s < 2; s++) {
      const frame = seats[row][cylinder][s];
      const i = cylinder * 2 + s;
      m.makeTranslation(0, -lift, 0).premultiply(frame);
      for (const pieces of onValve) put(pieces, row, i);
      m.makeScale(1, (spring.length - lift) / spring.length, 1).setPosition(0, spring.y, 0);
      m.premultiply(frame);
      put(springs, row, i);
      m.makeRotationZ(fingerTurn(finger, lift)).setPosition(finger.pivot[0], finger.pivot[1], 0);
      m.premultiply(frame);
      put(fingers, row, i);
    }
  };

  const poseCylinder = (phase: number, explode: number, i: number) => {
    const { x, y, pin, tilt } = crankAt(dims, phase, i);
    const z = dims.bores[i];
    m.makeTranslation(0, pin, z);
    for (const mesh of onPin) mesh.setMatrixAt(i, m);
    m.makeRotationZ(tilt).setPosition(x, y, z);
    for (const mesh of onRod) mesh.setMatrixAt(i, m);
    poseRings(rings, i, frames[i], pin, ringHeights, explode, 0.2);
    poseValves(phase, 0, i);
    poseValves(phase, 1, i);
  };

  return (phase, explode) => {
    for (let i = 0; i < count; i++) poseCylinder(phase, explode, i);
    for (const mesh of instances) mesh.instanceMatrix.needsUpdate = true;
  };
}
