/* Frames, paths and outlines that several parts share. */
import { type BufferGeometry, Matrix4, Vector3 } from 'three';
import { RAD } from '../../math';
import * as Kit from '../../modeling/kit';
import { valveLift } from '../../motion/four-stroke';
import type { Vec2, Vec3 } from '../../types';
import { CAM, dims, FINGER } from './dims';

/** The intake is on +X, the exhaust on -X. */
export type Side = 1 | -1;
export const SIDES: readonly Side[] = [1, -1];
export const rowOf = (side: Side) => (side > 0 ? dims.intake : dims.exhaust);

const TILT = dims.tiltDeg * RAD;
export const SLOPE = Math.tan(TILT);

/** Half the length of block and head. */
export const HALF = 2.93;
/** Front of the timing case, and of the head's chamber for the chain above it. */
export const CASE_Z = 3.35;
/** Outer half width of the head's upper part and of the cover. */
export const HEAD_W = 0.8;
/** Joint of head and valve cover. */
export const COVER_Y = 3.42;
/** Distance of the head bolts from the middle. */
export const BOLT_X = 0.36;
/** Floor of the space around the camshafts. */
export const FLOOR_Y = 2.66;

/** Frame of a cylinder: y runs up its bore. */
export const bore = (cylinder: number): Matrix4 => new Matrix4().makeTranslation(0, 0, dims.bores[cylinder]);

/** Height of the chamber's roof above the bore, x from its axis. */
export const roofY = (x: number) => dims.headY + (dims.boreR - Math.abs(x)) * SLOPE;

/** Frame of a valve: x points outward from the bore, y up the stem, and the origin is under its head. */
export function valveFrame(side: Side, z: number): Matrix4 {
  const { x } = rowOf(side);
  const frame = new Matrix4().makeRotationZ(-TILT);
  if (side < 0) frame.premultiply(new Matrix4().makeRotationY(Math.PI));
  return frame.setPosition(side * x, roofY(x), z);
}

/** A place in the frame of a valve, in engine coordinates. */
export function fromValve(side: Side, [u, v]: Vec2): Vec2 {
  const { x, y } = new Vector3(u, v, 0).applyMatrix4(valveFrame(side, 0));
  return [x, y];
}

export const camCenter = (side: Side): Vec2 => fromValve(side, CAM.center);
export const fingerShaft = (side: Side): Vec2 => fromValve(side, FINGER.pivot);

/** How far a finger is turned down when its valve is open by "lift". */
export const fingerTurn = (lift: number): number => Math.asin(lift / FINGER.tip);

/**
 * Outline of a cam lobe around its shaft in the frame of the valve, at phase 0. It follows from the motion that the
 * valve should make: the middle of the finger's pad draws a path on the turning cam, and the lobe is that path moved
 * inward by the radius of the pad.
 */
export function lobeOutline(side: Side, cylinder: number, points: number): Vec2[] {
  const pathAt = (phase: number): Vec2 => {
    const down = -fingerTurn(valveLift(dims, phase, cylinder, side > 0) * dims.valveLift);
    const [px, py] = FINGER.pad;
    const x = FINGER.pivot[0] + px * Math.cos(down) - py * Math.sin(down) - CAM.center[0];
    const y = FINGER.pivot[1] + px * Math.sin(down) + py * Math.cos(down) - CAM.center[1];
    // The frame of the exhaust valves looks from the other side, so there the cam turns the other way
    const back = (side * phase * RAD) / 2;
    return [x * Math.cos(back) - y * Math.sin(back), x * Math.sin(back) + y * Math.cos(back)];
  };
  return Array.from({ length: points }, (_, i): Vec2 => {
    const phase = (i / points) * 720;
    const [x, y] = pathAt(phase);
    const [ax, ay] = pathAt(phase - 0.5);
    const [bx, by] = pathAt(phase + 0.5);
    const scale = FINGER.padR / Math.hypot(bx - ax, by - ay);
    const [nx, ny] = [(by - ay) * scale, (ax - bx) * scale];
    const inward = nx * x + ny * y > 0 ? -1 : 1;
    return [x + nx * inward, y + ny * inward];
  });
}

/** The way of the intake air: straight, and rising outward from the head. */
const RISE = 25 * RAD;
export const PORT_IN: Vec2 = [HEAD_W, 2.86];
export const PORT_OUT: Vec2 = [-HEAD_W, 2.6];
/** A point on the axis of the intake, "along" from the head and "up" from the axis. */
export const onIntake = (along: number, up = 0): Vec2 => [
  PORT_IN[0] + Math.cos(RISE) * along - Math.sin(RISE) * up,
  PORT_IN[1] + Math.sin(RISE) * along + Math.cos(RISE) * up,
];
/** Put a piece that stands on y = 0 on the axis of the intake, pointing away from the head. */
export const intakePiece = (g: BufferGeometry, along: number, z: number, up = 0): BufferGeometry =>
  Kit.at(g, ...onIntake(along, up), z, 0, 0, RISE - Math.PI / 2);

/** Two manifolds of three pipes. z of their collectors. */
export const COLLECTORS = [1.3, -1.43] as const;
/** Center line of one exhaust pipe, from the head to its collector. */
export function headerPath(cylinder: number): Vec3[] {
  const z = dims.bores[cylinder];
  const end = COLLECTORS[cylinder < 3 ? 0 : 1];
  const [x, y] = PORT_OUT;
  const place = (cylinder % 3) - 1; // -1 front, 0 middle, 1 rear
  const toward = (share: number, to = end) => z + (to - z) * share;
  return [
    [x, y, z],
    [x - 0.22, y - 0.01, z],
    [x - 0.46, y - 0.17, toward(0.06)],
    [x - 0.6 - (place ? 0 : 0.08), y - 0.55, toward(0.3)],
    [x - 0.62 - (place ? 0 : 0.08), y - 0.95, toward(0.66)],
    [x - 0.6 - (place ? 0 : 0.1), y - 1.3, end - place * 0.15],
    [x - 0.6 - (place ? -0.05 : 0.1), y - 1.5, end - place * 0.11],
  ];
}
