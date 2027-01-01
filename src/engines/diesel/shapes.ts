/* Frames, outlines and places that several parts share. */
import { Matrix4 } from 'three';
import { RAD } from '../../math';
import { valveLift } from '../../motion/four-stroke';
import type { Vec2, Vec3 } from '../../types';
import { CAM, dims, FINGER } from './dims';

/** The intake is on +X, the exhaust on -X. */
export type Side = 1 | -1;
export const SIDES: readonly Side[] = [1, -1];

/** Half the length of block and head. */
export const HALF = 1.9;
/** Outer half width of the head and of the frame above it. */
export const HEAD_W = 0.74;

/** Frame of a cylinder: y runs up its bore. */
export const bore = (cylinder: number): Matrix4 => new Matrix4().makeTranslation(0, 0, dims.bores[cylinder]);

/** Frame of a valve: x points outward from the bore, y up the stem, and the origin is under its head. */
export function valveFrame(side: Side, z: number): Matrix4 {
  const frame = side < 0 ? new Matrix4().makeRotationY(Math.PI) : new Matrix4();
  return frame.setPosition(side * dims.valveX, dims.headY, z);
}

/**
 * The valve star of this engine is turned: both intake valves of a cylinder stand toward the belts, both exhaust valves
 * toward the flywheel. So each camshaft opens one of either kind.
 */
export const KINDS = [1, -1] as const;
export type Kind = (typeof KINDS)[number];
export const valveAt = (side: Side, z: number, kind: Kind): Matrix4 => valveFrame(side, z + kind * dims.valveZ);

export const camCenter = (side: Side): Vec2 => [side * (dims.valveX + CAM.center[0]), dims.headY + CAM.center[1]];
/** Middle height of both camshafts. */
export const CAM_Y = camCenter(1)[1];
/** Middles of the camshaft bearings: between the cylinders, and one at either end. */
export const CAM_BEARINGS = [1.8, 0.88, 0, -0.88, -1.8];
/** Floor of the space around the valve springs, joint of head and bearing frame, and top of that frame. */
export const FLOOR_Y = 2.925;
export const FRAME_Y = 3.42;
export const TOP_Y = 3.93;

/** How far a finger is turned down when its valve is open by "lift". */
export const fingerTurn = (lift: number): number => Math.asin(lift / FINGER.tip);

/**
 * Outline of a cam lobe around its shaft in the frame of the valve, at phase 0. It follows from the motion that the
 * valve should make: the middle of the roller draws a path on the turning cam, and the lobe is that path moved inward
 * by the radius of the roller.
 */
export function lobeOutline(kind: Kind, cylinder: number, points: number): Vec2[] {
  const pathAt = (phase: number): Vec2 => {
    const down = fingerTurn(valveLift(dims, phase, cylinder, kind > 0) * dims.valveLift);
    const [rx, ry] = FINGER.roller;
    const x = FINGER.pivot[0] + rx * Math.cos(down) - ry * Math.sin(down) - CAM.center[0];
    const y = FINGER.pivot[1] + rx * Math.sin(down) + ry * Math.cos(down) - CAM.center[1];
    // The camshafts turn against each other. Their valves are seen from opposite sides, which cancels that out
    const back = (-phase * RAD) / 2;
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

/** Height of the ports on both sides of the head. The intake enters in front of the middle of a cylinder. */
export const PORT_Y = 2.76;
export const PORT_Z = 0.16;

/** Joint of the crankcase with the oil pan. */
export const SKIRT_Y = -0.52;

/** Collecting pipe of the exhaust manifold. */
export const LOG = { x: -0.97, y: PORT_Y } as const;
/** Shaft of the turbocharger, parallel to the crankshaft, and z of its two wheels. */
export const TURBO = { x: -1.74, y: 2.62, turbine: -0.42, compressor: -1.24 } as const;
/** From the middle of the turbocharger to where the exhaust flows in, and where the air leaves. */
export const SCROLL = 0.29 + 0.155 * 0.85;
/** Oxidation converter above, particulate filter below, and the housing at the front that joins them. */
export const DOC = { x: -1.7, y: 2.92, r: 0.46, from: 0.22, to: 1.32 } as const;
export const DPF = { x: -1.72, y: 1.72, r: 0.57, from: 0.0, to: 1.32 } as const;
export const FUNNEL = { from: 1.32, to: 1.84 } as const;
/** Cooler for the exhaust that goes back to the compressor, below the turbocharger. */
export const EGR = { x: -1.52, y: 1.72, from: -0.55, to: -1.35, r: 0.25 } as const;

/** Box of the charge air cooler beside the head, and the rail that shares the air out to the ports. */
export const COOLER = { x: 1.55, y: 2.84, w: 0.78, h: 0.46, from: -1.3, to: 0.72 } as const;
export const RAIL_X = { from: 0.8, to: 1.08 } as const;
/** Flap that throttles the air in front of the cooler. */
export const THROTTLE: Vec3 = [1.62, 2.06, -1.72];
/** Filter module on the side of the block. */
export const FILTER = { x: 1.38, z: 0.3, from: 0.28, to: 1.5 } as const;
