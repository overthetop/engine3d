/* Frames, outlines and hardware that several V-twin parts share. */
import { type BufferGeometry, Matrix4, Path, type Shape, Vector2 } from 'three';
import { RAD } from '../../math';
import type { Finish } from '../../modeling/finishes';
import * as Kit from '../../modeling/kit';
import type { Part } from '../../modeling/part';
import type { Vec2, Vec3 } from '../../types';
import { dims } from './dims';

const TILT = dims.bankDeg * RAD;

/** +1 for the front cylinder, which leans to +X, and -1 for the rear one. */
export const sideOf = (cylinder: number): 1 | -1 => (cylinder ? -1 : 1);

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

/** Outline of a cooling fin, with its inner edge cut back where the two cylinders meet. */
export function finShape(up: number, halfWidth: number, z0: number, z1: number, side: number, r = 0.16): Shape {
  return Kit.rect(...finBounds(up, halfWidth, z0, z1, side, r));
}

/** A thin bright line along the edge of a fin, as a shape. */
export function finEdge(up: number, halfWidth: number, z0: number, z1: number, side: number): Shape {
  const line = finShape(up, halfWidth + 0.003, z0 - 0.003, z1 + 0.003, side);
  const inner = finShape(up, halfWidth - 0.012, z0 + 0.012, z1 - 0.012, side, 0.15);
  line.holes.push(new Path(inner.getPoints(5).reverse()));
  return line;
}

function finBounds(up: number, halfWidth: number, z0: number, z1: number, side: number, r: number) {
  const inner = Math.min(halfWidth, up * Math.tan(TILT) - 0.022);
  // plan() turns the shape's y into -z
  return [halfWidth + inner, z1 - z0, r, (side * (halfWidth - inner)) / 2, -(z0 + z1) / 2] as const;
}

/** Circle as x, y and radius. */
export type Circle = Vec3;

/** Outline around two circles. */
export function capsule(a: Circle, b: Circle, grow = 0, steps = 26): Vec2[] {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const angle = Math.atan2(dy, dx);
  const k = Math.acos((a[2] - b[2]) / Math.hypot(dx, dy));
  const arc = ([x, y, r]: Circle, from: number, sweep: number): Vec2[] =>
    Array.from({ length: steps + 1 }, (_, i) => {
      const t = from + (sweep * i) / steps;
      return [x + Math.cos(t) * (r + grow), y + Math.sin(t) * (r + grow)];
    });
  return [...arc(a, angle + k, Math.PI * 2 - 2 * k), ...arc(b, angle - k, 2 * k)];
}

/** Open dish around two circles: a side wall from z0, and a rounded face at z1. */
export function dish(a: Circle, b: Circle, z0: number, z1: number, wall = 0.05, face = 0.07): BufferGeometry[] {
  const dir = Math.sign(z1 - z0);
  const ring = Kit.poly(capsule(a, b));
  const inside = capsule(a, b, -wall).reverse();
  ring.holes.push(new Path(inside.map(([x, y]) => new Vector2(x, y))));
  const depth = Math.abs(z1 - z0) - face * 0.6;
  const cap = Kit.ext(Kit.poly(capsule(a, b)), face * 2, { bevel: face * 0.96, round: 5, crease: 0.9 });
  return [
    Kit.at(Kit.ext(ring, depth, { bevel: 0.006 }), 0, 0, (z0 + z1 - dir * face * 0.6) / 2),
    Kit.at(cap, 0, 0, z1 - dir * face),
  ];
}

/** Socket-head bolts standing on the plane z, facing dir. */
export function boltsOn(p: Part, finish: Finish, points: readonly Vec2[], z: number, dir: 1 | -1, r = 0.03): void {
  const profile: Vec2[] = [
    [0, 0],
    [r * 1.25, 0],
    [r * 1.25, r * 1.3],
    [r * 1.05, r * 1.6],
    [r * 0.62, r * 1.6],
    [r * 0.62, r * 0.7],
    [0, r * 0.7],
  ];
  for (const [x, y] of points) p.add(finish, Kit.at(Kit.lathe(profile, 18), x, y, z, (dir * Math.PI) / 2));
}

/** Seat of a pushrod: its rocker cup, the z of its lobe, and its direction from the camshaft. */
export function pushrod(cylinder: number, exhaust: boolean) {
  const [x, y] = inBank(dims.tipY, exhaust ? dims.valveX : -dims.valveX, sideOf(cylinder));
  const length = Math.hypot(x, y - dims.camY);
  const top: Vec3 = [x, y, dims.tipZ];
  const direction: Vec2 = [x / length, (y - dims.camY) / length];
  return { top, z: dims.lobeZ[cylinder][exhaust ? 1 : 0], direction };
}
