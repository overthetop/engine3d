/* Frames, gears and hardware that several parts of the submarine engine share. */
import { type BufferGeometry, Matrix4 } from 'three';
import { wrap } from '../../math';
import * as Kit from '../../modeling/kit';
import type { Part } from '../../modeling/part';
import { crankAt } from '../../motion/crank';
import type { Vec2, Vec3 } from '../../types';
import { dims, lower, upper } from './dims';

/** Frame of a cylinder: y runs up its bore from the lower crankshaft. */
export const bore = (cylinder: number): Matrix4 => new Matrix4().makeTranslation(0, 0, dims.cylinders[cylinder]);

/** The same seen from the upper crankshaft: y runs down. */
export const boreFromAbove = (cylinder: number): Matrix4 =>
  new Matrix4().makeRotationX(Math.PI).setPosition(0, dims.top, dims.cylinders[cylinder]);

/** The gas between the two crowns. */
export function ends(phase: number, cylinder: number): readonly [bottom: number, top: number] {
  return [
    crankAt(lower, phase, cylinder).pin + dims.pinToCrown,
    dims.top - crankAt(upper, phase, cylinder).pin - dims.pinToCrown,
  ];
}

/** Do something for the +X side and the -X side, which are banks 0 and 1 of a part with "sides". */
export function onBothSides(build: (side: 1 | -1, bank: 0 | 1) => void): void {
  build(1, 0);
  build(-1, 1);
}

/** Box with four sharp corners and bevelled ends. It costs a quarter of Kit.box(), for pieces that repeat often. */
export const slab = (w: number, h: number, d: number, edge = 0.008): BufferGeometry =>
  Kit.ext(Kit.poly([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]]), d, { bevel: edge }); // prettier-ignore

/** Edge of a thin gasket around an axis along X. Nobody sees its faces. */
export const band = (r: number, width: number, seg: number): BufferGeometry =>
  Kit.lathe([[r, -width / 2], [r, width / 2]], seg, 'x'); // prettier-ignore

/** Head of a bolt without the faces that nobody sees. A washer shows only under the larger ones. */
function head(r: number): BufferGeometry[] {
  const top = (radius: number, height: number, sides: number) => Kit.lathe([[radius, 0], [radius, height], [0, height]], sides); // prettier-ignore
  const hex = Kit.crease(top(r, r * 1.35, 6), 0.2);
  return r < 0.03 ? [hex] : [hex, top(r * 1.5, r * 0.3, 9)];
}

/** Bolts that point in a direction. */
export const bolts = (places: readonly Vec3[], direction: Vec3, r = 0.022): BufferGeometry[] =>
  places.flatMap((place) => head(r).map((g) => Kit.aim(g, place, direction)));

/** Bolts on a circle around an axis along Z. */
export const boltRing = (n: number, r: number, [x, y, z]: Vec3, dir: 1 | -1, size?: number): BufferGeometry[] =>
  bolts(
    Kit.circle(n, r, Math.PI / n).map(([a, b]): Vec3 => [x + a, y + b, z]),
    [0, 0, dir],
    size,
  );

/** Bolts on a circle that lies flat, around an axis along Y. */
export const boltsAround = (n: number, r: number, [x, y, z]: Vec3, dir: 1 | -1, size?: number): BufferGeometry[] =>
  bolts(
    Kit.circle(n, r, Math.PI / n).map(([a, b]): Vec3 => [x + a, y, z + b]),
    [0, dir, 0],
    size,
  );

/** Bolts on a circle in a side wall, around an axis along X. */
export const boltsFacing = (n: number, r: number, [x, y, z]: Vec3, dir: 1 | -1, size?: number): BufferGeometry[] =>
  bolts(
    Kit.circle(n, r, Math.PI / n).map(([a, b]): Vec3 => [x, y + a, z + b]),
    [dir, 0, 0],
    size,
  );

/** Corners of a rounded outline, for bolts along its edge. */
export const edge = (w: number, h: number, r: number, gap: number, cx = 0, cy = 0): Vec2[] =>
  Kit.along(
    Kit.rect(w, h, r, cx, cy)
      .getPoints(4)
      .map(({ x, y }): Vec2 => [x, y]),
    gap,
  );

/** Places of every nth cylinder or bearing, for things that come once for each. */
export const perCylinder = <T>(make: (z: number, i: number) => T[]): T[] => dims.cylinders.flatMap(make);

/**
 * Straight bevel gear for two shafts at right angles that meet at the origin. Its axis is Z, and it faces the origin.
 * "other" is the pitch radius of the gear it meshes with.
 */
export function bevel(r: number, other: number, teeth: number, inner = 0.78): BufferGeometry {
  const pitch = (Math.PI * 2) / teeth;
  const depth = (r / teeth) * 2;
  const outline = Array.from({ length: teeth }, (_, i) =>
    (
      [
        [0.06, -1.1],
        [0.24, 0.9],
        [0.48, 0.9],
        [0.66, -1.1],
      ] as const
    ).map(([f, k]): Vec2 => {
      const at = r + k * depth * (other / Math.hypot(r, other));
      return [Math.cos((i + f) * pitch) * at, Math.sin((i + f) * pitch) * at];
    }),
  ).flat();
  // Tips lean as on the back cone, which stands square on the pitch cone
  const at = ([x, y]: Vec2, k: number): Vec3 => [x * k, y * k, (other + (r - Math.hypot(x, y)) * (r / other)) * k];
  const pos: number[] = [];
  outline.forEach((p, i) => {
    const q = outline[(i + 1) % outline.length];
    const [a, b, c, d] = [at(p, 1), at(q, 1), at(q, inner), at(p, inner)];
    pos.push(...a, ...b, ...c, ...a, ...c, ...d);
    pos.push(...d, ...c, 0, 0, other * inner, ...b, ...a, 0, 0, other * 1.02);
  });
  return Kit.crease(Kit.faceOut(Kit.geo(pos, outwards(pos, other * (1 + inner) * 0.5))), 0.3);
}

/** Rough normals that point away from a middle point on the z axis, for faceOut() to correct the winding. */
function outwards(pos: readonly number[], z: number): number[] {
  const middle = [0, 0, z];
  return pos.map((v, i) => v - middle[i % 3]);
}

/** Outline of one rotor of a blower with three lobes: epicycloid tips and hypocycloid valleys, a hair apart. */
export function rotorOutline(gap = 0.004, points = 60): Vec2[] {
  const pitch = (dims.rotorY[1] - dims.rotorY[0]) / 2;
  const rolling = pitch / 6;
  const outline = Array.from({ length: points }, (_, i): Vec2 => {
    const a = (i / points) * Math.PI * 2;
    // A tip points along +X, so its curve runs from -30° to 30°
    const local = wrap(a + Math.PI / 6, Math.PI / 3);
    const isTip = Math.floor(wrap(a + Math.PI / 6, Math.PI * 2) / (Math.PI / 3)) % 2 === 0;
    const start = a - local;
    const s = isTip ? 1 : -1;
    const big = pitch + s * rolling;
    const roll = (big / rolling) * local;
    return [
      big * Math.cos(start + local) - s * rolling * Math.cos(start + s * roll),
      big * Math.sin(start + local) - s * rolling * Math.sin(start + s * roll),
    ];
  });
  return Kit.inset(outline, gap);
}

/** An outline swept along Z while it turns by "twist" radians. Closed at both ends. */
export function twisted(
  outline: readonly Vec2[],
  z0: number,
  z1: number,
  twist: number,
  steps: number,
): BufferGeometry {
  const pos: number[] = [];
  const at = (i: number, step: number): Vec3 => {
    const [x, y] = outline[i % outline.length];
    const a = twist * (step / steps - 0.5);
    return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z0 + ((z1 - z0) * step) / steps];
  };
  outline.forEach((_, i) => {
    for (let step = 0; step < steps; step++) {
      const [a, b, c, d] = [at(i, step), at(i + 1, step), at(i + 1, step + 1), at(i, step + 1)];
      pos.push(...a, ...b, ...c, ...a, ...c, ...d);
    }
    pos.push(...at(i + 1, 0), ...at(i, 0), 0, 0, z0, ...at(i, steps), ...at(i + 1, steps), 0, 0, z1);
  });
  return Kit.crease(Kit.geo(pos, new Float32Array(pos.length)), 0.6);
}

/** Name or marking plate, facing along Z or X. */
export function plate(p: Part, lines: readonly string[], [w, h]: Vec2, [x, y, z]: Vec3, turn: number): void {
  p.label(lines, w, h, [x, y, z, 0, turn, 0], { color: '#1b1e22', background: '#c9b173', metalness: 0.8 });
}
