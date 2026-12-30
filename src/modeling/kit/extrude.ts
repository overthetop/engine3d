/* Flat outlines and the solids raised from them. */
import { type BufferGeometry, ExtrudeGeometry, Path, Shape, Vector2 } from 'three';
import type { Vec2 } from '../../types';
import { at, crease, type Place } from './buffer';
import { lathe } from './solids';

export interface ExtrudeOptions {
  bevel?: number;
  /** Segments per curve of the outline. */
  curve?: number;
  /** Edges flatter than this angle, in radians, are shaded smooth. */
  crease?: number;
  /** Segments across the bevel. */
  round?: number;
}

/** Bevelled extrusion centerd on z = 0; outline and hole sizes stay true. */
export function ext(
  shape: Shape,
  depth: number,
  { bevel = 0.012, curve = 12, crease: angle = 0.6, round = 1 }: ExtrudeOptions = {},
): BufferGeometry {
  const g = new ExtrudeGeometry(shape, {
    depth: depth - 2 * bevel,
    curveSegments: curve,
    steps: 1,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: round,
  });
  return crease(at(g, 0, 0, bevel - depth / 2), angle);
}

/** Plan-view shape (x, z) raised from y0 to y1. */
export function plan(shape: Shape, y0: number, y1: number, opt?: ExtrudeOptions): BufferGeometry {
  return at(ext(shape, y1 - y0, opt), 0, (y0 + y1) / 2, 0, -Math.PI / 2);
}

/** Box with rounded, bevelled edges. */
export function box(w: number, h: number, d: number, b = 0.015): BufferGeometry {
  return ext(rect(w, h, Math.min(w, h) * 0.08), d, { bevel: b, curve: 3 });
}

export function poly(pts: readonly Vec2[]): Shape {
  return new Shape(pts.map(([x, y]) => new Vector2(x, y)));
}

/** Rounded rectangle around (cx, cy). */
export function rect(w: number, h: number, r = 0.05, cx = 0, cy = 0): Shape {
  return trace(new Shape(), w, h, r, cx, cy);
}

/** The same outline as a hole to push onto shape.holes. */
export function rectPath(w: number, h: number, r = 0.05, cx = 0, cy = 0): Path {
  return trace(new Path(), w, h, r, cx, cy);
}

function trace<T extends Path>(s: T, w: number, h: number, r: number, cx: number, cy: number): T {
  const x = cx - w / 2;
  const y = cy - h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** Cut a round hole into a shape. */
export function hole(shape: Shape, x: number, y: number, r: number): Shape {
  const h = new Path();
  h.absarc(x, y, r, 0, Math.PI * 2, true);
  shape.holes.push(h);
  return shape;
}

/** An outline as a hole to push onto shape.holes. */
export const holeOf = (outline: readonly Vec2[]): Path =>
  new Path(outline.map(([x, y]) => new Vector2(x, y)).reverse());

/** Hex-flange bolt head standing on y = 0. */
export function bolt(r = 0.05, h = 0.06): BufferGeometry[] {
  const hex = lathe(
    [
      [0, 0],
      [r, 0],
      [r, h * 0.8],
      [r * 0.8, h],
      [0, h],
    ],
    6,
  );
  return [
    lathe(
      [
        [0, 0],
        [r * 1.35, 0],
        [r * 1.35, h * 0.2],
        [r * 1.05, h * 0.32],
        [0, h * 0.32],
      ],
      12,
    ),
    crease(hex, 0.2),
  ];
}

/** The same bolt, turned and moved as with at(). */
export const boltAt = (r: number, h: number, ...place: Place): BufferGeometry[] =>
  bolt(r, h).map((g) => at(g, ...place));
