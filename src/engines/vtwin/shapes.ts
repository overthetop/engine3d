/* Frames, outlines and hardware that several V-twin parts share. */
import { type BufferGeometry, Matrix4, Path, Quaternion, type Shape, Vector3 } from 'three';
import { RAD } from '../../math';
import * as Kit from '../../modeling/kit';
import type { Vec2, Vec3 } from '../../types';
import { dims } from './dims';

const TILT = dims.bankDeg * RAD;

/** +1 for the front cylinder, which leans to +X, and -1 for the rear one. */
export const sideOf = (cylinder: number): 1 | -1 => (cylinder ? -1 : 1);
export const CYLINDERS = [0, 1] as const;

/** Frame of a cylinder: y runs up its bore. "lateral" shifts it sideways when exploded. */
export function bore(cylinder: number, lateral = 0, out = new Matrix4()): Matrix4 {
  const side = sideOf(cylinder);
  return out.makeRotationZ(-side * TILT).setPosition(side * lateral, 0, 0);
}

/** A point in a cylinder's frame (up the bore, away from the V), in engine coordinates. */
export const inBank = (up: number, out: number, side = 1): Vec2 => [
  side * (up * Math.sin(TILT) + out * Math.cos(TILT)),
  up * Math.cos(TILT) - out * Math.sin(TILT),
];

/** x of a valve in the frame of its cylinder. */
export const valveX = (cylinder: number, exhaust: 0 | 1) =>
  sideOf(cylinder) * (exhaust ? dims.exhaustX : -dims.intakeX);

/** Outline of a cooling fin, with its inner edge cut back where the two cylinders meet. */
export function finShape(up: number, halfWidth: number, z0: number, z1: number, side: number, r = 0.16): Shape {
  return Kit.rect(...finBounds(up, halfWidth, z0, z1, side, r));
}

/** A thin bright line along the edge of a fin, as a shape. */
export function finEdge(up: number, halfWidth: number, z0: number, z1: number, side: number): Shape {
  const [w, d, r, x, y] = finBounds(up, halfWidth, z0, z1, side, 0.16);
  const line = Kit.rect(w + 0.006, d + 0.006, r, x, y);
  const inner = Kit.rect(w - 0.024, d - 0.024, r - 0.01, x, y);
  line.holes.push(new Path(inner.getPoints(3).reverse()));
  return line;
}

function finBounds(up: number, halfWidth: number, z0: number, z1: number, side: number, r: number) {
  // Towards the V, leave room for the other cylinder, and for the manifold and throttle between the heads
  const room = up > 2.9 ? 0.7 : (2.755 - up * Math.cos(TILT)) / Math.sin(TILT);
  const inner = Math.min(halfWidth, up * Math.tan(TILT) - 0.022, room);
  // plan() turns the shape's y into -z
  return [halfWidth + inner, z1 - z0, r, (side * (halfWidth - inner)) / 2, -(z0 + z1) / 2] as const;
}

/** Points on a circle around the crankshaft. */
export const arc = (r: number, from: number, to: number, steps: number): Vec2[] =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const q = from + ((to - from) * i) / steps;
    return [Math.cos(q) * r, Math.sin(q) * r];
  });

/** Height of the cylinder decks along the bore, and the through-bolts of the crankcase in the order they are tightened. */
export const DECK = 1.4;
export const CASE_R = 1.18;
export const CASE_BOLTS: readonly Vec2[] = [
  [1.12, -0.35],
  [-1.1, 0.93],
  [-0.636, -0.98],
  [0.62, -0.98],
  [1.03, 0.53],
  [-1.14, -0.3],
  [-1.4, 0.6],
  [0, 1.5],
];

/** Joint between the gear chest and its cover: two slopes for the tappet guides, and the pump's face at the rear. */
const CHEST_CIRCLES: readonly Vec3[] = [
  [0, 1.106, 0.12],
  [-0.63, 0.922, 0.1],
  [0.83, 0.857, 0.1],
  [-0.6, -0.28, 0.13],
  [-0.15, -0.33, 0.3],
  [0.05, -0.42, 0.2],
];
export const chest = (grow = 0): Vec2[] => Kit.hull(CHEST_CIRCLES, grow);
/** Screws of the gear cover. */
export const CHEST_SCREWS: readonly Vec2[] = [
  [-0.62, 0.9],
  [0.81, 0.83],
  [-0.62, -0.05],
  [-0.6, -0.33],
  [-0.3, -0.5],
  [0.14, -0.42],
];
/** Distance of those slopes from the camshaft. */
export const SLOPE = 0.706;
/** The pump's drive shaft runs along X, below the pinion shaft. */
export const PUMP = { y: -0.31, idlerY: -0.545, z: 1.05, face: -0.735, joint: -1.07, back: -1.24 };
/** Center of the breather gear, which the cam gear drives. */
export const BREATHER: Vec2 = [-0.463, 0.33];
export const BREATHER_R = 0.145;

/** Bolts that hold a head: their place around the bore, the same on all four corners. */
export const HEAD_BOLT = 0.475;
/** Ports in the frame of a cylinder: how far up, and how far out their flange lies. */
export const PORT = { up: 3.1, inlet: 0.66, exhaustUp: 3.04, outlet: 0.9 };
/** Middle of the throttle bore, which runs along Z. */
export const THROTTLE_Y = 3.07;
/** Seat and length of the valve springs, closed. */
export const SPRING = { y: 3.35, length: 0.44 };
/** Joints of the rocker box along the bore: on the head, and below its top cover. */
export const BOX = { base: 3.72, cover: 3.97, top: 4.27, half: 1.0, z0: -0.37, z1: 1.25 };

/** Holes on the drive side of each head: for the spark plug, and for the compression release towards the V. */
export const PLUG_X = 0.17;
export const RELEASE_X = -0.19;
/** Frame of such a hole: y runs outward, and y = 0 lies in the combustion chamber. */
export function sideHole(x: number): Matrix4 {
  const out = new Vector3(0, 0.45, -0.893).normalize();
  const turn = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), out);
  return new Matrix4().compose(new Vector3(x, 2.95, -0.2), turn, new Vector3(1, 1, 1));
}
/** Distance along it at which plug and release seat. */
export const SIDE_SEAT = 0.8;

/** Frame of the tappets of a cylinder: y runs away from the camshaft. */
export function tappetFrame(cylinder: number, z = 0, out = new Matrix4()): Matrix4 {
  return out.makeRotationZ(-sideOf(cylinder) * dims.tappetDeg * RAD).setPosition(0, dims.camY, z);
}

/** Ends of a pushrod, for a lift from 0 to 1: the cup of its tappet, and the cup of its rocker arm. */
export function pushrodEnds(cylinder: number, exhaust: 0 | 1, lift: number): readonly [Vec3, Vec3] {
  const rise = lift * dims.camLift;
  const a = sideOf(cylinder) * dims.tappetDeg * RAD;
  const length = dims.camBase + rise + dims.tappetLength;
  const [x, y] = inBank(dims.tipY + rise, exhaust ? dims.exhaustX : -dims.intakeX, sideOf(cylinder));
  return [
    [Math.sin(a) * length, dims.camY + Math.cos(a) * length, dims.lobeZ[cylinder][exhaust]],
    [x, y, dims.tipZ],
  ];
}

/** Circle as x, y and radius. */
export type Circle = Vec3;

/** Socket-head screws standing on the plane z, facing dir. */
export const screwsOn = (points: readonly Vec2[], z: number, dir: 1 | -1, r = 0.03): BufferGeometry[] =>
  points.map(([x, y]) => Kit.at(socketHead(r), x, y, z, (dir * Math.PI) / 2));

/** Head of a socket screw, standing on y = 0. */
export const socketHead = (r: number, sides = 14): BufferGeometry =>
  Kit.lathe([[0, 0], [r * 1.25, 0], [r * 1.25, r * 1.3], [r * 1.05, r * 1.6], [r * 0.62, r * 1.6], [r * 0.62, r * 0.7], [0, r * 0.7]], sides); // prettier-ignore

/** A shape in the plane across X, with z and y as its two axes, raised from x0 to x1. */
export const across = (shape: Shape, x0: number, x1: number, options?: Kit.ExtrudeOptions): BufferGeometry =>
  Kit.at(Kit.at(Kit.ext(shape, Math.abs(x1 - x0), options), 0, 0, 0, 0, -Math.PI / 2), (x0 + x1) / 2);

/** Outline around two circles. */
export function capsule(a: Circle, b: Circle, grow = 0, steps = 26): Vec2[] {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const angle = Math.atan2(dy, dx);
  const k = Math.acos((a[2] - b[2]) / Math.hypot(dx, dy));
  const around = ([x, y, r]: Circle, from: number, sweep: number) =>
    Array.from({ length: steps + 1 }, (_, i): Vec2 => {
      const t = from + (sweep * i) / steps;
      return [x + Math.cos(t) * (r + grow), y + Math.sin(t) * (r + grow)];
    });
  return [...around(a, angle + k, Math.PI * 2 - 2 * k), ...around(b, angle - k, 2 * k)];
}

/** Open dish around two circles: a side wall from z0, and a rounded face at z1. */
export function dish(a: Circle, b: Circle, z0: number, z1: number, wall = 0.05, face = 0.07): BufferGeometry[] {
  const dir = Math.sign(z1 - z0);
  const cap = Kit.ext(Kit.poly(capsule(a, b)), face * 2, { bevel: face * 0.96, round: 5, crease: 0.9 });
  return [
    Kit.wall(capsule(a, b), capsule(a, b, -wall), z0, z1 - dir * face * 0.6, 0.006),
    Kit.at(cap, 0, 0, z1 - dir * face),
  ];
}
