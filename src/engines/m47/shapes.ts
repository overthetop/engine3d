/* Frames, paths and outlines that several parts share. */
import { Matrix4 } from 'three';
import { RAD } from '../../math';
import { valveLift } from '../../motion/four-stroke';
import type { Vec2, Vec3 } from '../../types';
import { CAM, dims, FINGER } from './dims';

/** The intake is on +X, the exhaust on -X. */
export type Side = 1 | -1;
export const SIDES: readonly Side[] = [1, -1];

/** Half the length of block and head. */
export const HALF = 1.96;
/** Outer half width of the head and of its cover. */
export const HEAD_W = 0.74;

/** Frame of a cylinder: y runs up its bore. */
export const bore = (cylinder: number): Matrix4 => new Matrix4().makeTranslation(0, 0, dims.bores[cylinder]);

/** Frame of a valve: x points outward from the bore, y up the stem, and the origin is under its head. */
export function valveFrame(side: Side, z: number): Matrix4 {
  const frame = side < 0 ? new Matrix4().makeRotationY(Math.PI) : new Matrix4();
  return frame.setPosition(side * dims.valveX, dims.headY, z);
}

export const camCenter = (side: Side): Vec2 => [side * (dims.valveX + CAM.center[0]), dims.headY + CAM.center[1]];
/** Joint of head and cover, through the middle of both camshafts. */
export const COVER_Y = camCenter(1)[1];
/** Middles of the camshaft bearings: between the cylinders, and one at either end. */
export const CAM_BEARINGS = [1.84, 0.91, 0, -0.91, -1.84];
/** Floor of the space around the camshafts. */
export const FLOOR_Y = 2.82;

/** How far a finger is turned down when its valve is open by "lift". */
export const fingerTurn = (lift: number): number => Math.asin(lift / FINGER.tip);

/**
 * Outline of a cam lobe around its shaft in the frame of the valve, at phase 0. It follows from the motion that the
 * valve should make: the middle of the roller draws a path on the turning cam, and the lobe is that path moved inward
 * by the radius of the roller.
 */
export function lobeOutline(side: Side, cylinder: number, points: number): Vec2[] {
  const pathAt = (phase: number): Vec2 => {
    const down = fingerTurn(valveLift(dims, phase, cylinder, side > 0) * dims.valveLift);
    const [rx, ry] = FINGER.roller;
    const x = FINGER.pivot[0] + rx * Math.cos(down) - ry * Math.sin(down) - CAM.center[0];
    const y = FINGER.pivot[1] + rx * Math.sin(down) + ry * Math.cos(down) - CAM.center[1];
    // The frame of the exhaust valves looks from the other side, and that camshaft turns the other way: both cancel out
    const back = (phase * RAD) / 2;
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

/** Height of the ports on both sides of the head, and half the distance between the two intake ducts of a cylinder. */
export const PORT_Y = 2.67;
export const PORT_Z = 0.14;

/** Joint of the crankcase with the oil pan. */
export const SKIRT_Y = -0.55;

/** Middle of the plenum of the intake manifold, which runs along the engine. */
export const PLENUM = { x: 1.26, y: 3.0, from: -1.62, to: 1.6 } as const;
/** The way of the air from the plenum into the lower port of a cylinder. A flap can shut it. */
export const runnerPath = (z: number): Vec3[] => [
  [HEAD_W + 0.05, PORT_Y, z],
  [0.92, PORT_Y + 0.01, z],
  [1.06, PORT_Y + 0.07, z],
  [1.18, PORT_Y + 0.2, z],
];

/** The upper duct of a cylinder leads from the top of the plenum into the cover. It is always open and makes swirl. */
export const SWIRL_PORT = { x: 0.77, y: 3.67, r: 0.1 } as const;
export const swirlPath = (z: number): Vec3[] => [
  [PLENUM.x - 0.02, PLENUM.y + 0.14, z],
  [1.2, 3.38, z],
  [1.08, 3.57, z],
  [0.93, 3.655, z],
  [SWIRL_PORT.x + 0.03, SWIRL_PORT.y, z],
];

/** Collecting pipe of the exhaust manifold, and where it leads down into the turbocharger. */
export const LOG = { x: -1.0, y: 2.75, down: -0.12 } as const;
/** Shaft of the turbocharger, parallel to the crankshaft, and z of its two wheels. */
export const TURBO = { x: -1.44, y: 2.02, turbine: LOG.down, compressor: 0.72 } as const;
/** From the middle of the turbocharger to where the exhaust flows in, and where the air leaves. */
export const SCROLL = 0.29 + 0.155 * 0.85;
