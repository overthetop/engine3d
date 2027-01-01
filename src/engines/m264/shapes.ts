/* Frames, paths and outlines that several parts share. */
import { Matrix4, Vector3 } from 'three';
import { RAD } from '../../math';
import { valveLift } from '../../motion/four-stroke';
import type { Vec2, Vec3 } from '../../types';
import { CAM, dims, FINGER } from './dims';

/** The intake is on +X, the exhaust on -X. */
export type Side = 1 | -1;
export const SIDES: readonly Side[] = [1, -1];
export const rowOf = (side: Side) => (side > 0 ? dims.intake : dims.exhaust);

const TILT = dims.tiltDeg * RAD;
const SLOPE = Math.tan(TILT);

/** Half the length of block and head. */
export const HALF = 1.95;
/** Outer half width of the head and of its cover. */
export const HEAD_W = 0.95;

/** Frame of a cylinder: y runs up its bore. */
export const bore = (cylinder: number): Matrix4 => new Matrix4().makeTranslation(0, 0, dims.bores[cylinder]);

/** Frame of a valve: x points outward from the bore, y up the stem, and the origin is under its head. */
export function valveFrame(side: Side, z: number): Matrix4 {
  const { x } = rowOf(side);
  const frame = new Matrix4().makeRotationZ(-TILT);
  if (side < 0) frame.premultiply(new Matrix4().makeRotationY(Math.PI));
  return frame.setPosition(side * x, dims.headY + (dims.boreR - x) * SLOPE, z);
}

/** A place in the frame of a valve, in engine coordinates. */
export function fromValve(side: Side, [u, v]: Vec2): Vec2 {
  const { x, y } = new Vector3(u, v, 0).applyMatrix4(valveFrame(side, 0));
  return [x, y];
}

export const camCenter = (side: Side): Vec2 => fromValve(side, CAM.center);
/** Joint of head and cover, through the middle of both camshafts. */
export const COVER_Y = camCenter(1)[1];
/** Middles of the camshaft bearings: one above each bore, and one at the front. */
export const CAM_BEARINGS = [1.8, ...dims.bores];
/** Floor of the space around the camshafts. */
export const FLOOR_Y = 2.9;

/** How far a finger is turned when its valve is open by "lift": its tip, which lies inside of the pivot, goes down. */
export const fingerTurn = (lift: number): number => Math.asin(lift / FINGER.tip);

/**
 * Outline of a cam lobe around its shaft in the frame of the valve, at phase 0, for a share of the full lift. It
 * follows from the motion that the valve should make: the middle of the roller draws a path on the turning cam, and
 * the lobe is that path moved inward by the radius of the roller.
 */
export function lobeOutline(side: Side, cylinder: number, points: number, share = 1): Vec2[] {
  const pathAt = (phase: number): Vec2 => {
    const down = fingerTurn(valveLift(dims, phase, cylinder, side > 0) * dims.valveLift * share);
    const [rx, ry] = FINGER.roller;
    const x = FINGER.pivot[0] + rx * Math.cos(down) - ry * Math.sin(down) - CAM.center[0];
    const y = FINGER.pivot[1] + rx * Math.sin(down) + ry * Math.cos(down) - CAM.center[1];
    // The frame of the exhaust valves looks from the other side, so there the cam turns the other way
    const back = (side * phase * RAD) / 2;
    return [x * Math.cos(back) - y * Math.sin(back), x * Math.sin(back) + y * Math.cos(back)];
  };
  return Array.from({ length: points }, (_, i): Vec2 => {
    const phase = (i / points) * 720;
    const [x, y] = pathAt(phase);
    const [ax, ay] = pathAt(phase - 0.5);
    const [bx, by] = pathAt(phase + 0.5);
    const scale = FINGER.rollerR / Math.hypot(bx - ax, by - ay);
    const [nx, ny] = [(by - ay) * scale, (ax - bx) * scale];
    const inward = nx * x + ny * y > 0 ? -1 : 1;
    return [x + nx * inward, y + ny * inward];
  });
}

/** Where the intake ports meet the manifold, and where the exhaust leaves the head. */
export const PORT_IN: Vec2 = [HEAD_W, 2.74];
export const PORT_OUT: Vec2 = [-HEAD_W, 2.5];

/** Middle of the plenum, close to the head: the way of the air is short. */
export const PLENUM = { x: 1.52, y: 2.66, rear: -1.66, front: 1.72 };
/** Middle of the throttle housing, which stands a little further out. */
export const THROTTLE: Vec3 = [1.76, 2.62, 2.28];

export const runnerPath = (z: number): Vec3[] => [
  [HEAD_W + 0.05, PORT_IN[1] + 0.01, z],
  [1.12, 2.8, z],
  [1.3, 2.82, z],
  [PLENUM.x - 0.04, PLENUM.y + 0.04, z],
];

/** Shaft of the turbocharger, parallel to the crankshaft, and z of its two wheels. */
export const TURBO = { x: -1.8, y: 1.86, turbine: 1.0, compressor: 1.84 } as const;
/** The two scrolls of the turbine lie side by side. Cylinders 1 and 4 feed the front one, 2 and 3 the other. */
export const SCROLL = { x: TURBO.x + 0.38, y: TURBO.y + 0.46, front: 0.085, rear: -0.085 } as const;

/** The way of the exhaust from a port to its scroll. */
export function ductPath(cylinder: number): Vec3[] {
  const z = dims.bores[cylinder];
  const [x, y] = PORT_OUT;
  const end = (dz: number): Vec3[] => [[SCROLL.x, 2.5, TURBO.turbine + dz], [SCROLL.x, SCROLL.y, TURBO.turbine + dz]]; // prettier-ignore
  const { front, rear } = SCROLL;
  const ways: Vec3[][] = [
    [[x, y, z], [-1.14, 2.56, 1.34], [-1.32, 2.59, 1.22], ...end(front)],
    [[x, y, z], [-1.12, 2.5, 0.49], [-1.3, 2.51, 0.66], ...end(rear)],
    [[x, y, z], [-1.1, 2.48, -0.4], [-1.22, 2.46, -0.08], [-1.3, 2.48, 0.45], ...end(rear)],
    [[x, y, z], [-1.13, 2.58, -1.3], [-1.33, 2.72, -0.98], [-1.4, 2.77, -0.3], [-1.43, 2.77, 0.5], [-1.43, 2.68, 0.92], ...end(front)],
  ]; // prettier-ignore
  return ways[cylinder];
}
