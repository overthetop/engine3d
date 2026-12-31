/* Frames, paths and places that several parts share. */
import { Matrix4, Vector3 } from 'three';
import { RAD } from '../../math';
import { valveLift } from '../../motion/four-stroke';
import type { Vec2, Vec3 } from '../../types';
import { CAM, dims, FINGER } from './dims';

/** The intake is on +X, the exhaust on -X. */
export type Side = 1 | -1;
export const SIDES: readonly Side[] = [1, -1];
export const rowOf = (side: Side) => (side > 0 ? dims.intake : dims.exhaust);
const tiltOf = (side: Side) => rowOf(side).tiltDeg * RAD;

/** Half the length of block and head. */
export const HALF = 1.76;
/** Outer faces of the head and of the housing above it. */
export const HEAD_X = { in: 0.93, out: -1.0 } as const;
export const HEAD_MID = (HEAD_X.in + HEAD_X.out) / 2;
export const HEAD_W = HEAD_X.in - HEAD_X.out;
/** Joint of the head and the camshaft housing, and the top of that housing. */
export const JOINT_Y = 3.17;
export const TOP_Y = 3.72;
/** Floor of the space around the valve springs. */
export const FLOOR_Y = 2.78;
/** Joint of the block with the upper oil pan, and of that with the lower one. */
export const SKIRT_Y = -0.5;
export const PAN_Y = -0.98;
/** Bolts of the head. */
export const BOLT_X = 0.44;
/** Middle of the spark plugs. Both halves of the roof meet a little toward the exhaust. */
export const PLUG_X = -0.03;

/** Frame of a cylinder: y runs up its bore. */
export const bore = (cylinder: number): Matrix4 => new Matrix4().makeTranslation(0, 0, dims.bores[cylinder]);

/** Frame of a valve: x points outward from the bore, y up the stem, and the origin is under its head. */
export function valveFrame(side: Side, z: number): Matrix4 {
  const { x } = rowOf(side);
  const frame = new Matrix4().makeRotationZ(-tiltOf(side));
  if (side < 0) frame.premultiply(new Matrix4().makeRotationY(Math.PI));
  return frame.setPosition(side * x, roofY(side, x), z);
}

/** Height of the chamber's roof, which leans as much as the valves in it. */
export const roofY = (side: Side, x: number): number => dims.headY + (dims.boreR - x) * Math.tan(tiltOf(side));
/** x where both halves of the roof meet. */
export const RIDGE_X = (dims.boreR * (Math.tan(tiltOf(1)) - Math.tan(tiltOf(-1)))) / (Math.tan(tiltOf(1)) + Math.tan(tiltOf(-1))); // prettier-ignore

/** A place in the frame of a valve, in engine coordinates. */
export function fromValve(side: Side, [u, v]: Vec2): Vec2 {
  const { x, y } = new Vector3(u, v, 0).applyMatrix4(valveFrame(side, 0));
  return [x, y];
}

export const camCenter = (side: Side): Vec2 => fromValve(side, CAM.center);
/** Middles of the plain bearings. A ball bearing holds each camshaft at the belt. */
export const CAM_BEARINGS = [0.82, 0, -0.92, -1.52];
export const BALL_Z = 1.68;
/** z of the lobes for the high-pressure pump, and of the toothed rings for the sensors. */
export const PUMP_CAM_Z = -0.77;
export const SENSOR_Z = -1.65;

/** How far a finger is turned when its valve is open by "lift". */
export const fingerTurn = (lift: number): number => Math.asin(lift / FINGER.tip);

/**
 * Outline of a cam lobe around its shaft in the frame of the valve, at phase 0. It follows from the motion that the
 * valve should make: the middle of the roller draws a path on the turning cam, and the lobe is that path moved
 * inward by the radius of the roller.
 */
export function lobeOutline(side: Side, cylinder: number, points: number): Vec2[] {
  const pathAt = (phase: number): Vec2 => {
    const down = fingerTurn(valveLift(dims, phase, cylinder, side > 0) * dims.valveLift);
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

/** Where the intake ports meet the manifold, and where the exhaust leaves the head through a single opening. */
export const PORT_IN: Vec2 = [HEAD_X.in, 2.62];
export const PORT_OUT: Vec2 = [-1.24, 2.58];

/** Middle of the plenum, a barrel along the engine. */
export const PLENUM = { x: 1.62, y: 3.08, r: 0.31, rear: -1.6, front: 1.36 } as const;
/** From the plenum down into the head. */
export const runnerPath = (z: number): Vec3[] => [
  [PORT_IN[0] + 0.05, PORT_IN[1], z],
  [1.12, 2.65, z],
  [1.29, 2.75, z],
  [1.45, 2.93, z],
];

/** Injectors lie between the two intake valves of a cylinder, almost flat. */
const TIP: Vec2 = [0.335, 2.135];
const RISE = 0.248;
const REACH = 0.76;
export const INJECTOR_AXIS: Vec3 = [Math.cos(RISE), Math.sin(RISE), 0];
/** A point on an injector's axis, counted from its tip. */
export const onInjector = (up: number, z: number): Vec3 => [TIP[0] + INJECTOR_AXIS[0] * up, TIP[1] + INJECTOR_AXIS[1] * up, z]; // prettier-ignore
export const [RAIL_X, RAIL_Y] = onInjector(REACH, 0);

/** Charge air cooler under the plenum. */
export const COOLER = { x: 1.62, y: 1.88, w: 0.5, h: 0.86, rear: -1.12, front: 1.02 } as const;
/** The throttle sits between the cooler and the plenum, at the belt end. */
export const THROTTLE = { x: 1.62, y: 1.95, z: 1.36 } as const;

/** Shaft of the turbocharger, parallel to the crankshaft, and z of its two wheels. */
export const TURBO = { x: -1.62, y: 3.12, turbine: 0.14, compressor: -0.72 } as const;
/** Where the hot compressed air leaves the turbocharger. */
export const BOOST: Vec3 = [TURBO.x - 0.02, TURBO.y + 0.78, TURBO.compressor - 0.02];
/** Catalytic converter, at the belt end of the exhaust side. */
export const CATALYST = { x: -1.72, z: 1.08, top: 2.5, bottom: 1.34, r: 0.46 } as const;

/** The exhaust stays inside the head until it leaves through one flange. */
export function ductPath(cylinder: number): Vec3[] {
  const z = dims.bores[cylinder];
  return [[-0.42, 2.38, z], [-0.72, 2.5, z * 0.92], [-0.95, 2.56, z * 0.6], [-1.08, 2.58, z * 0.25], [PORT_OUT[0], PORT_OUT[1], 0]]; // prettier-ignore
}

/** Belt that drives the coolant pump, and the pump behind it. */
export const PUMP: Vec2 = [-0.6, 2.62];
export const PUMP_BELT_Z = -1.87;
/** Middle of the high-pressure pump. */
export const HP_PUMP: Vec3 = [camCenter(-1)[0], TOP_Y + 0.24, PUMP_CAM_Z];
/** Coolant leaves the module here. */
export const GX33: Vec3 = [0.86, 2.62, -2.1];
