/* Frames, gears and hardware that several parts of the submarine engine share. */
import { type BufferGeometry, Matrix4 } from 'three';
import { RAD, wrap } from '../../math';
import * as Kit from '../../modeling/kit';
import type { Part } from '../../modeling/part';
import { crankAt } from '../../motion/four-stroke';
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

/** Head of a bolt without the faces that nobody sees. A washer shows only under the larger ones. */
function head(r: number): BufferGeometry[] {
  const top = (radius: number, height: number, sides: number) => Kit.lathe([[radius, 0], [radius, height], [0, height]], sides); // prettier-ignore
  const hex = Kit.crease(top(r, r * 1.35, 6), 0.2);
  return r < 0.0165 ? [hex] : [hex, top(r * 1.5, r * 0.3, 9)];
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

/** Middle of the first tooth of Kit.gear, as a share of the pitch. */
const TOOTH = 0.36;

/**
 * Turn of a gear so that its teeth fit between those of another one that has not been turned.
 * The gears touch in direction "from" as seen from the first gear, and "to" as seen from the second, in degrees.
 */
export function mesh(teeth: number, from: number, other: number, to: number): number {
  const place = (from / 360) * teeth - TOOTH;
  return to * RAD - ((TOOTH - 0.5 - place) / other) * Math.PI * 2;
}

/** Straight bevel gear for two shafts at right angles that meet at the origin. It faces the origin from z = r. */
export function bevel(r: number, teeth: number, boreR: number): BufferGeometry[] {
  const pitch = (Math.PI * 2) / teeth;
  const outline = Array.from({ length: teeth }, (_, i) =>
    (
      [
        [0.06, 0.93],
        [0.24, 1.05],
        [0.48, 1.05],
        [0.66, 0.93],
      ] as const
    ).map(([f, k]): Vec2 => [Math.cos((i + f) * pitch) * r * k, Math.sin((i + f) * pitch) * r * k]),
  ).flat();
  const inner = 0.64;
  // Tips lean toward the apex as on the pitch cone of 45°
  const at = ([x, y]: Vec2, k: number): Vec3 => [x * k, y * k, (2 * r - Math.hypot(x, y)) * k];
  const pos: number[] = [];
  outline.forEach((p, i) => {
    const q = outline[(i + 1) % outline.length];
    const [a, b, c, d] = [at(p, 1), at(q, 1), at(q, inner), at(p, inner)];
    pos.push(...a, ...b, ...c, ...a, ...c, ...d);
    pos.push(...d, ...c, 0, 0, d[2], ...b, ...a, 0, 0, a[2]);
  });
  const crown = Kit.crease(Kit.faceOut(Kit.geo(pos, outwards(pos, r * 0.85))), 0.3);
  return [crown, Kit.at(Kit.ring(boreR, r * 0.62, r * 0.35, 'z', 32), 0, 0, r * 1.12)];
}

/** Rough normals that point away from a middle point on the z axis, for faceOut() to correct the winding. */
function outwards(pos: readonly number[], z: number): number[] {
  const middle = [0, 0, z];
  return pos.map((v, i) => v - middle[i % 3]);
}

/** Outline of one rotor of a blower with three lobes: epicycloid tips and hypocycloid valleys, a hair apart. */
export function rotorOutline(gap = 0.004): Vec2[] {
  const pitch = dims.rotorX;
  const rolling = pitch / 6;
  const points = Array.from({ length: 96 }, (_, i): Vec2 => {
    const a = (i / 96) * Math.PI * 2;
    // A tip points along +X, so its curve runs from -30° to 30°
    const local = wrap(a + Math.PI / 6, Math.PI / 3);
    const isTip = Math.floor(wrap(a + Math.PI / 6, Math.PI * 2) / (Math.PI / 3)) % 2 === 0;
    const start = a - local;
    const s = isTip ? 1 : -1;
    const big = pitch + s * rolling;
    const roll = ((pitch + s * rolling) / rolling) * local;
    return [
      big * Math.cos(start + local) - s * rolling * Math.cos(start + s * roll),
      big * Math.sin(start + local) - s * rolling * Math.sin(start + s * roll),
    ];
  });
  return Kit.inset(points, gap);
}

/** Name or marking plate with a rivet in every corner, facing along Z or X. */
export function plate(p: Part, lines: readonly string[], [w, h]: Vec2, [x, y, z]: Vec3, turn: number): void {
  p.label(lines, w, h, [x, y, z, 0, turn, 0], { color: '#1b1e22', background: '#c9b173', metalness: 0.8 });
}
