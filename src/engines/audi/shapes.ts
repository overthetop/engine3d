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
export const HALF = 1.9;
/** Outer half width of the head and of its cover. */
export const HEAD_W = 0.82;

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
export const CAM_BEARINGS = [1.78, ...dims.bores];
/** Floor of the space around the camshafts. */
export const FLOOR_Y = 2.95;

/** How far a finger is turned down when its valve is open by "lift". */
export const fingerTurn = (lift: number): number => Math.asin(lift / FINGER.tip);

/**
 * Outline of a cam lobe around its shaft in the frame of the valve, at phase 0, for a share of the full lift. It
 * follows from the motion that the valve should make: the middle of the roller draws a path on the turning cam, and
 * the lobe is that path moved inward by the radius of the roller.
 */
export function lobeOutline(side: Side, cylinder: number, points: number, share = 1): Vec2[] {
  const pathAt = (phase: number): Vec2 => {
    const down = -fingerTurn(valveLift(dims, phase, cylinder, side > 0) * dims.valveLift * share);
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
export const PORT_IN: Vec2 = [HEAD_W, 2.93];
export const PORT_OUT: Vec2 = [-1.1, 2.72];

/** The way of the air from the plenum over the fuel rail and down into the head. */
export const runnerPath = (z: number): Vec3[] => [
  [HEAD_W + 0.04, 2.945, z],
  [1.08, 3.06, z],
  [1.36, 3.16, z],
  [1.66, 3.1, z],
  [1.87, 2.88, z],
  [1.9, 2.62, z],
];

/** Shaft of the turbocharger, parallel to the crankshaft, and z of its two wheels. */
export const TURBO = { x: -1.68, y: 2.3, turbine: -0.02, compressor: 0.8 } as const;

/**
 * The exhaust stays inside the head: the ducts of cylinders 1 and 4 meet in the lower opening of one flange, and
 * those of 2 and 3 in the upper one.
 */
export function ductPath(cylinder: number): Vec3[] {
  const z = dims.bores[cylinder];
  const outer = Math.abs(z) > 1;
  const y = PORT_OUT[1] + (outer ? -0.13 : 0.13);
  return outer
    ? [[-0.5, 2.6, z], [-0.78, 2.6, z * 0.92], [-0.95, 2.58, z * 0.6], [-1.0, y, z * 0.22], [PORT_OUT[0], y, 0]] // prettier-ignore
    : [[-0.5, 2.6, z], [-0.72, 2.72, z * 0.9], [-0.92, y, z * 0.5], [PORT_OUT[0], y, 0]]; // prettier-ignore
}
