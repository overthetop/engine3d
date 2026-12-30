/* Pieces of a piston that every four-stroke engine shapes and moves alike. */
import { type BufferGeometry, Matrix4, type Path, Shape } from 'three';
import * as Kit from '../modeling/kit';
import type { PartInstances } from '../modeling/part';
import type { Vec2 } from '../types';

/** Two compression rings and one oil ring for each piston. */
export interface PistonRings {
  compression: PartInstances;
  oil: PartInstances;
}

/** Piston ring with a gap, given as half its angle in radians. It lies flat, with its middle at the origin. */
export function splitRing(outer: number, inner: number, gap: number, height: number, curve: number): BufferGeometry {
  const s = new Shape();
  s.absarc(0, 0, outer, gap, Math.PI * 2 - gap, false);
  s.absarc(0, 0, inner, Math.PI * 2 - gap, gap, true);
  return Kit.plan(s, -height / 2, height / 2, { bevel: 0, curve, crease: 0.5 });
}

/**
 * Trace a slipper skirt, seen along the bore: round where it pushes on the cylinder at +X and -X, up to "open"
 * radians to either side, and flat beside the ends of the pin, with corners at (x, z).
 */
export function slipper<T extends Path>(path: T, r: number, open: number, [x, z]: Vec2): T {
  path.absarc(0, 0, r, -open, open, false);
  path.lineTo(x, z);
  path.lineTo(-x, z);
  path.absarc(0, 0, r, Math.PI - open, Math.PI + open, false);
  path.lineTo(-x, -z);
  path.lineTo(x, -z);
  return path;
}

const m = new Matrix4();

/** Place the rings of one piston, "heights" above its pin. When exploded they open by "spread" and move apart. */
export function poseRings(
  { compression, oil }: PistonRings,
  cylinder: number,
  frame: Matrix4,
  pin: number,
  heights: readonly number[],
  explode: number,
  spread = 0.3,
): void {
  const wide = 1 + spread * explode;
  for (let i = 0; i < 3; i++) {
    const height = pin + heights[i] + (1 - i) * 0.05 * explode;
    m.makeScale(wide, 1, wide).setPosition(0, height, 0).premultiply(frame);
    if (i < 2) compression.setMatrixAt(cylinder * 2 + i, m);
    else oil.setMatrixAt(cylinder, m);
  }
}
