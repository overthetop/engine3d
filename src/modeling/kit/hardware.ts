/* Pieces that every engine needs in numbers, and ways to put them in place. */
import { type BufferGeometry, CatmullRomCurve3, Quaternion, TubeGeometry, Vector3 } from 'three';
import type { Vec2, Vec3 } from '../../types';
import { type Axis, crease } from './buffer';
import { boltAt } from './extrude';
import { cyl } from './solids';

/** Plain hexagon for nuts and bolt heads that repeat often. bolt() has a flange, and costs more. */
export function hex(r: number, h: number, axis: Axis = 'y'): BufferGeometry {
  const c = r < 0.04 ? 0 : 0.012; // nobody sees a chamfer on a small one
  return crease(cyl(r, h, axis, 6, c), 0.2);
}

/** Coil spring that stands on y = 0. */
export function coil(r: number, wire: number, height: number, turns: number, segments = 72, sides = 6): BufferGeometry {
  const steps = Math.ceil(turns * 12);
  const points = Array.from({ length: steps + 1 }, (_, i) => {
    const a = (i / steps) * Math.PI * 2 * turns;
    return new Vector3(Math.cos(a) * r, wire + (i / steps) * (height - 2 * wire), Math.sin(a) * r);
  });
  return new TubeGeometry(new CatmullRomCurve3(points), segments, wire, sides).toNonIndexed();
}

/** Turn a piece that stands on y = 0 to point along a direction, and move its foot to a place. */
export function aim(g: BufferGeometry, place: Vec3, direction: Vec3): BufferGeometry {
  const turn = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(...direction).normalize());
  return g.applyQuaternion(turn).translate(...place);
}

/** Points spread evenly on a circle. */
export const circle = (count: number, r: number, from = 0): Vec2[] =>
  Array.from({ length: count }, (_, i) => {
    const a = from + (i / count) * Math.PI * 2;
    return [Math.cos(a) * r, Math.sin(a) * r];
  });

/** A counterclockwise outline moved inward by a distance, corner by corner. Outward if negative. */
export function inset(outline: readonly Vec2[], distance: number): Vec2[] {
  const n = outline.length;
  const normal = (i: number): Vec2 => {
    const [a, b] = [outline[(i + n) % n], outline[(i + 1) % n]];
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [(a[1] - b[1]) / length, (b[0] - a[0]) / length];
  };
  return outline.map(([x, y], i) => {
    const [[ax, ay], [bx, by]] = [normal(i - 1), normal(i)];
    const scale = distance / (1 + ax * bx + ay * by);
    return [x + (ax + bx) * scale, y + (ay + by) * scale];
  });
}

/** Points along a closed outline, about "gap" apart. */
export function along(outline: readonly Vec2[], gap: number): Vec2[] {
  const lengths = outline.map(([x, y], i) => {
    const [u, v] = outline[(i + 1) % outline.length];
    return Math.hypot(u - x, v - y);
  });
  const total = lengths.reduce((sum, length) => sum + length, 0);
  const count = Math.round(total / gap);
  const points: Vec2[] = [];
  let edge = 0;
  let start = 0;
  for (let i = 0; i < count; i++) {
    const at = (i * total) / count;
    while (at > start + lengths[edge]) start += lengths[edge++];
    const [[x, y], [u, v]] = [outline[edge], outline[(edge + 1) % outline.length]];
    const t = (at - start) / lengths[edge];
    points.push([x + (u - x) * t, y + (v - y) * t]);
  }
  return points;
}

/** Bolts standing on the plane z, facing dir. */
export const boltsOn = (points: readonly Vec2[], z: number, dir: 1 | -1, r = 0.034): BufferGeometry[] =>
  points.flatMap(([x, y]) => boltAt(r, r * 1.3, x, y, z, (dir * Math.PI) / 2));

/** Bolts standing on the height y, facing up. */
export const boltsUp = (points: readonly Vec2[], y: number, r = 0.034): BufferGeometry[] =>
  points.flatMap(([x, z]) => boltAt(r, r * 1.3, x, y, z));
