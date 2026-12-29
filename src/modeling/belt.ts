import { type BufferGeometry, Float32BufferAttribute } from 'three';
import type { Vec2, Vec3 } from '../types';
import { faceOut, geo } from './kit';

export interface Pulley {
  x: number;
  y: number;
  r: number;
}

const THICKNESS = 0.03;
const MAX_STEP = 0.12;
/** Length of one tooth on the texture, for a 20-tooth pulley of radius 0.2. */
const TOOTH_PITCH = (Math.PI * 2 * 0.2) / 20;

/** A point on the belt's path, with the direction that faces away from the pulley. */
interface PathPoint {
  center: Vec2;
  r: number;
  normal: Vec2;
}

/**
 * Belt around a convex set of pulleys, listed counterclockwise: outer tangents plus wrap arcs.
 * "scale" is texture repeats per unit of length, rounded so that the pattern closes on itself.
 */
export function belt(
  pulleys: readonly Pulley[],
  z: number,
  width: number,
): { geometry: BufferGeometry; scale: number } {
  const path = pathAround(pulleys);
  const next = (i: number) => path[(i + 1) % path.length];
  const lengths = path.map((point, i) => {
    const [ax, ay] = offset(point, 0);
    const [bx, by] = offset(next(i), 0);
    return Math.hypot(bx - ax, by - ay);
  });
  const total = lengths.reduce((sum, length) => sum + length, 0);
  const scale = Math.round(total / TOOTH_PITCH) / total;
  const pos: number[] = [];
  const nrm: number[] = [];
  const uv: number[] = [];
  const z0 = z - width / 2;
  const z1 = z + width / 2;
  let along = 0;
  path.forEach((from, i) => {
    const to = next(i);
    const u0 = along * scale;
    const u1 = (along += lengths[i]) * scale;
    /** One face of the segment, between two heights above the pulley and two z. */
    const quad = (
      h0: number,
      za: number,
      h1: number,
      zb: number,
      normal: (p: PathPoint) => Vec3,
      v0: number,
      v1: number,
    ) => {
      const a = [offset(from, h0), za, normal(from), u0, v0] as const;
      const b = [offset(to, h0), za, normal(to), u1, v0] as const;
      const c = [offset(to, h1), zb, normal(to), u1, v1] as const;
      const d = [offset(from, h1), zb, normal(from), u0, v1] as const;
      for (const [point, height, n, u, v] of [a, b, c, a, c, d]) {
        pos.push(point[0], point[1], height);
        nrm.push(...n);
        uv.push(u, v);
      }
    };
    quad(THICKNESS, z0, THICKNESS, z1, ({ normal: [x, y] }) => [x, y, 0], 0.05, 0.95);
    quad(0, z0, 0, z1, ({ normal: [x, y] }) => [-x, -y, 0], 0.05, 0.95);
    quad(0, z1, THICKNESS, z1, () => [0, 0, 1], 0.4, 0.6);
    quad(0, z0, THICKNESS, z0, () => [0, 0, -1], 0.4, 0.6);
  });
  const geometry = geo(pos, nrm);
  geometry.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  return { geometry: faceOut(geometry), scale };
}

const offset = ({ center: [x, y], r, normal: [nx, ny] }: PathPoint, height: number): Vec2 => [
  x + nx * (r + height),
  y + ny * (r + height),
];

function pathAround(pulleys: readonly Pulley[]): PathPoint[] {
  const full = Math.PI * 2;
  return pulleys.flatMap((pulley, i) => {
    const before = pulleys[(i + pulleys.length - 1) % pulleys.length];
    const after = pulleys[(i + 1) % pulleys.length];
    const start = tangent(before, pulley);
    const wrapped = (((tangent(pulley, after) - start) % full) + full) % full;
    const steps = Math.max(2, Math.ceil(wrapped / MAX_STEP));
    return Array.from({ length: steps + 1 }, (_, j): PathPoint => {
      const a = start + (wrapped * j) / steps;
      return { center: [pulley.x, pulley.y], r: pulley.r, normal: [Math.cos(a), Math.sin(a)] };
    });
  });
}

/** Direction from the pulleys' centers to where the belt leaves one and meets the next. */
function tangent(a: Pulley, b: Pulley): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return Math.atan2(dy, dx) - Math.PI / 2 - Math.asin((b.r - a.r) / Math.hypot(dx, dy));
}
