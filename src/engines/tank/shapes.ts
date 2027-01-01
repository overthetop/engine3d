/* Frames and outlines that several parts of the tank engine share. */
import { type BufferGeometry, Matrix4, type Shape } from 'three';
import { RAD } from '../../math';
import * as Kit from '../../modeling/kit';
import type { Vec2, Vec3 } from '../../types';
import { dims, GEARS } from './dims';

const TILT = dims.bankDeg * RAD;
export const CYLINDERS = dims.tdcOffset.map((_, i) => i);
export const BANKS = [0, 1] as const;
/** Intake valves lean away from the V, exhaust valves into it. */
export const SIDES = { intake: 1, exhaust: -1 } as const;

export const bankOf = (cylinder: number): 0 | 1 => (cylinder < 6 ? 0 : 1);
/** +1 for the right bank, which leans to +X, and -1 for the left one. */
export const sideOf = (bank: number): 1 | -1 => (bank ? -1 : 1);
export const zOf = (cylinder: number): number => dims.throws[cylinder % 6] + sideOf(bankOf(cylinder)) * dims.stagger;
/** z of the six cylinders of a bank. */
export const zsOf = (bank: number): number[] => dims.throws.map((z) => z + sideOf(bank) * dims.stagger);

/** Frame of a cylinder for its crank drive: y runs up the bore. "lateral" shifts it sideways when exploded. */
export function bore(cylinder: number, lateral = 0, out = new Matrix4()): Matrix4 {
  const side = sideOf(bankOf(cylinder));
  return out.makeRotationZ(-side * TILT).setPosition(side * lateral, 0, zOf(cylinder));
}

const HALF_TURN = new Matrix4().makeRotationY(Math.PI);
/** Frame of a cylinder for everything on it: x points away from the V on both banks, because the same cylinder fits either. */
export function seatFrame(cylinder: number, lateral = 0, out = new Matrix4()): Matrix4 {
  bore(cylinder, lateral, out);
  return bankOf(cylinder) ? out.multiply(HALF_TURN) : out;
}

/** A point in a bank's frame (up the bore, away from the V), in engine coordinates. */
export const inBank = (up: number, out: number, side = 1): Vec2 => [
  side * (up * Math.sin(TILT) + out * Math.cos(TILT)),
  up * Math.cos(TILT) - out * Math.sin(TILT),
];

/** The same for a point of a cylinder. */
export const onCylinder = (cylinder: number, up: number, out: number, dz = 0): Vec3 => {
  const side = sideOf(bankOf(cylinder));
  return [...inBank(up, out, side), zOf(cylinder) + side * dz];
};

/** An outline of the right half, from the bottom to the top, with its mirror image. */
export const mirrored = (right: readonly Vec2[]): Vec2[] => [
  ...right,
  ...right
    .filter(([x]) => x > 1e-6)
    .map(([x, y]): Vec2 => [-x, y])
    .reverse(),
];

/** An outline on the other side of the engine, still counterclockwise. */
export const flipped = (outline: readonly Vec2[], side: number): Vec2[] =>
  side > 0 ? [...outline] : outline.map(([x, y]): Vec2 => [-x, y]).reverse();

/** A frame between an outline and the same outline moved inward. */
export function frame(outline: readonly Vec2[], wall: number): Shape {
  const shape = Kit.poly(outline);
  shape.holes.push(Kit.holeOf(Kit.inset(outline, wall)));
  return shape;
}

/** A wall along an outline that is open at the bottom: from its first point up and round to the last, at the same height. */
export function arch(outline: readonly Vec2[], thick: number): Shape {
  const inner = Kit.inset(outline, thick);
  inner[0] = [inner[0][0], outline[0][1]];
  inner[inner.length - 1] = [inner[inner.length - 1][0], outline[outline.length - 1][1]];
  return Kit.poly([...outline, ...inner.reverse()]);
}

export const arc = (x: number, y: number, r: number, from: number, to: number, steps: number): Vec2[] =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const a = (from + ((to - from) * i) / steps) * RAD;
    return [x + Math.cos(a) * r, y + Math.sin(a) * r];
  });

/** Up to where the valves and the quill shaft go. Axis of a valve from the middle of its face, in the cylinder's frame. */
export function valveAxis(side: 1 | -1) {
  const a = dims.valveDeg * RAD;
  const face: Vec2 = [side * dims.valveX, dims.headY - dims.domeR + Math.sqrt(dims.domeR ** 2 - dims.valveX ** 2)];
  const way: Vec2 = [side * Math.sin(a), Math.cos(a)];
  return { face, way, along: (s: number): Vec2 => [face[0] + way[0] * s, face[1] + way[1] * s] };
}

/** Turn a piece that stands on y = 0 along a valve, and move it up its stem. */
export const onValve = (side: 1 | -1, s: number, g: BufferGeometry, z = 0): BufferGeometry => {
  const [x, y] = valveAxis(side).along(s);
  return Kit.at(g, x, y, z, 0, 0, -side * dims.valveDeg * RAD);
};

/** Foot and head of the inclined shaft to the camshaft of a bank, and its direction. */
export function quill(bank: number) {
  const foot: Vec3 = [0, GEARS.accessoryY, GEARS.quillZ];
  const head: Vec3 = [...inBank(dims.camY, 0, sideOf(bank)), GEARS.quillZ];
  const length = Math.hypot(head[0], head[1] - foot[1]);
  const way: Vec3 = [head[0] / length, (head[1] - foot[1]) / length, 0];
  return { foot, head, length, way };
}

/** Nut or screw head that stands on y = 0, without its hidden underside. More corners make a washer. */
export const nut = (r: number, h: number, corners = 6): BufferGeometry =>
  Kit.crease(Kit.lathe([[r, 0], [r, h], [0, h]], corners), 0.2); // prettier-ignore

/** Studs, nuts or bolts standing on a plane that faces dir along z. */
export const nutsOn = (points: readonly Vec2[], z: number, dir: 1 | -1, r = 0.034, h = 0.04): BufferGeometry[] =>
  points.flatMap(([x, y]) => [
    Kit.at(nut(r * 1.35, 0.008, 10), x, y, z, (dir * Math.PI) / 2),
    Kit.at(nut(r, h), x, y, z + dir * 0.008, (dir * Math.PI) / 2),
  ]);

/** Flat plate with sharp edges, for thin pieces that repeat very often. */
export const slab = (w: number, h: number, d: number, x = 0, y = 0, z = 0): BufferGeometry =>
  Kit.at(Kit.ext(Kit.poly([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]]), d, { bevel: 0 }), x, y, z); // prettier-ignore
