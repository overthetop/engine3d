/* Outlines wrapped around circles, walls along them, and bent bars. */
import { type BufferGeometry, Vector3 } from 'three';
import type { Vec2, Vec3 } from '../../types';
import { at, faceOut, geo } from './buffer';
import { ext, holeOf, poly } from './extrude';
import { circle } from './hardware';

/** Tight outline around circles given as x, y and radius, counterclockwise. Small pieces need fewer steps per circle. */
export function hull(circles: readonly Vec3[], grow = 0, steps = 64): Vec2[] {
  const points = circles
    .flatMap(([x, y, r]) => circle(steps, r + grow).map(([dx, dy]): Vec2 => [x + dx, y + dy]))
    .toSorted((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list: readonly Vec2[]) => {
    const chain: Vec2[] = [];
    for (const point of list) {
      while (chain.length > 1 && !turnsLeft(chain[chain.length - 2], chain[chain.length - 1], point)) chain.pop();
      chain.push(point);
    }
    return chain.slice(0, -1);
  };
  return [...half(points), ...half(points.toReversed())];
}

const turnsLeft = (a: Vec2, b: Vec2, c: Vec2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 1e-9;

/** A wall that follows an outline, from z0 to z1. */
export function wall(outer: readonly Vec2[], inner: readonly Vec2[], z0: number, z1: number, bevel = 0.008) {
  const shape = poly(outer);
  shape.holes.push(holeOf(inner));
  return at(ext(shape, Math.abs(z1 - z0), { bevel }), 0, 0, (z0 + z1) / 2);
}

/** A flat bar bent along points. "face" gives the direction its thickness points to at each of them. */
export function bar(points: readonly Vec3[], width: number, thick: number, face: (i: number) => Vec3): BufferGeometry {
  const P = points.map((point) => new Vector3(...point));
  const last = P.length - 1;
  const frames = P.map((point, i) => {
    const along = P[Math.min(last, i + 1)]
      .clone()
      .sub(P[Math.max(0, i - 1)])
      .normalize();
    const n = new Vector3(...face(i));
    n.addScaledVector(along, -n.dot(along)).normalize();
    const w = along.clone().cross(n);
    const corner = (a: number, b: number) =>
      point
        .clone()
        .addScaledVector(w, (a * width) / 2)
        .addScaledVector(n, (b * thick) / 2);
    return { along, n, w, corners: [corner(1, 1), corner(-1, 1), corner(-1, -1), corner(1, -1)] };
  });
  const pos: number[] = [];
  const nrm: number[] = [];
  const quad = (corners: readonly Vector3[], normals: readonly Vector3[]) => {
    for (const k of [0, 1, 2, 0, 2, 3]) {
      pos.push(...corners[k].toArray());
      nrm.push(...normals[k].toArray());
    }
  };
  for (let i = 0; i < last; i++) {
    const [a, b] = [frames[i], frames[i + 1]];
    const sides = [a, b].map(({ n, w }) => [n, w.clone().negate(), n.clone().negate(), w]);
    for (let k = 0; k < 4; k++) {
      const next = (k + 1) % 4;
      const normals = [sides[0][k], sides[0][k], sides[1][k], sides[1][k]];
      quad([a.corners[k], a.corners[next], b.corners[next], b.corners[k]], normals);
    }
  }
  const back = frames[0].along.clone().negate();
  quad(frames[0].corners, [back, back, back, back]);
  const ahead = frames[last].along;
  quad(frames[last].corners, [ahead, ahead, ahead, ahead]);
  return faceOut(geo(pos, nrm));
}
