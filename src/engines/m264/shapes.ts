/* Frames, paths and outlines that several parts share. */
import { Matrix4, Vector3, type BufferGeometry } from 'three';
import * as Kit from '../../modeling/kit';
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

/** Bolt head with a flange, without the faces that lie on the part below: there are more than 500 of them. */
export const boltAt = (r: number, h: number, ...place: Kit.Place): BufferGeometry[] =>
  [
    Kit.lathe([[r * 1.35, 0], [r * 1.35, h * 0.2], [r * 0.86, h * 0.34]], 10), // prettier-ignore
    Kit.crease(Kit.lathe([[r, h * 0.2], [r, h * 0.8], [r * 0.8, h], [0, h]], 6), 0.2), // prettier-ignore
  ].map((g) => Kit.at(g, ...place));

/** Box with chamfered edges. It has half the triangles of Kit.box, and the engine has more than 500. */
export const box = (w: number, h: number, d: number, bevel = 0.015): BufferGeometry =>
  Kit.ext(Kit.rect(w, h, Math.min(w, h) * 0.08), d, { bevel, curve: 1 });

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

/** Middle of the plenum. It hangs beside the head, and the runners rise over the joint to reach it. */
export const PLENUM = { x: 2.24, y: 2.5, rear: -1.7, front: 1.72 };
/** Middle of the throttle housing, which faces forward in front of the plenum. */
export const THROTTLE: Vec3 = [2.72, 2.5, 2.86];

export const runnerPath = (z: number): Vec3[] => [
  [HEAD_W + 0.05, PORT_IN[1] + 0.01, z],
  [1.3, 2.84, z],
  [1.66, 3.0, z],
  [2.0, 2.94, z],
  [PLENUM.x - 0.02, PLENUM.y + 0.12, z],
];

/** Shaft of the turbocharger, parallel to the crankshaft, and z of its two wheels. */
export const TURBO = { x: -2.34, y: 1.78, turbine: 1.14, compressor: 2.5 } as const;
/** The two scrolls of the turbine lie side by side. Cylinders 1 and 4 feed the front one, 2 and 3 the other. */
export const SCROLL = { x: TURBO.x + 0.42, y: TURBO.y + 0.46, front: 0.1, rear: -0.1 } as const;

/** The way of the exhaust from a port to its scroll. */
export function ductPath(cylinder: number): Vec3[] {
  const z = dims.bores[cylinder];
  const [x, y] = PORT_OUT;
  const end = (dz: number): Vec3[] => [[SCROLL.x + 0.02, 2.52, TURBO.turbine + dz], [SCROLL.x, SCROLL.y, TURBO.turbine + dz]]; // prettier-ignore
  const { front, rear } = SCROLL;
  const ways: Vec3[][] = [
    [[x, y, z], [-1.2, 2.55, 1.35], [-1.55, 2.62, 1.3], ...end(front)],
    [[x, y, z], [-1.16, 2.5, 0.49], [-1.42, 2.5, 0.68], [-1.68, 2.53, 0.93], ...end(rear)],
    [[x, y, z], [-1.13, 2.46, -0.42], [-1.28, 2.43, -0.16], [-1.44, 2.45, 0.4], [-1.68, 2.53, 0.84], ...end(rear)],
    [[x, y, z], [-1.14, 2.58, -1.32], [-1.34, 2.72, -1.04], [-1.44, 2.77, -0.4], [-1.52, 2.77, 0.5], [-1.72, 2.74, 1.06], ...end(front)],
  ]; // prettier-ignore
  return ways[cylinder];
}
