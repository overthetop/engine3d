import { Box3, type BufferGeometry, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { belt } from '../../src/modeling/belt';
import * as Kit from '../../src/modeling/kit';

const sizeOf = (geometry: BufferGeometry) => {
  geometry.computeBoundingBox();
  const size = (geometry.boundingBox ?? new Box3()).getSize(new Vector3());
  return size.toArray().map((n) => Math.round(n * 1000) / 1000);
};
const values = (geometry: BufferGeometry, name: string) => [...geometry.getAttribute(name).array];

/** Volume enclosed by the triangles. Positive only if they all face outward. */
function volume(geometry: BufferGeometry): number {
  const p = values(geometry, 'position');
  let sum = 0;
  for (let i = 0; i < p.length; i += 9) {
    const [ax, ay, az, bx, by, bz, cx, cy, cz] = p.slice(i, i + 9);
    sum += ax * (by * cz - bz * cy) + ay * (bz * cx - bx * cz) + az * (bx * cy - by * cx);
  }
  return sum / 6;
}

const shapes: Record<string, () => BufferGeometry> = {
  box: () => Kit.box(1, 2, 3, 0.05),
  cylinder: () => Kit.cyl(0.5, 2, 'x', 32),
  ring: () => Kit.ring(0.3, 0.5, 1, 'z', 32),
  tube: () => Kit.tube([[0, 0, 0], [1, 0, 0], [1, 1, 0]], 0.1, 20, 8), // prettier-ignore
  gear: () => Kit.gear(0.5, 20, 0.2, { bore: 0.1, holes: 5, holeR: 0.05, holeAt: 0.3 }),
  plate: () => Kit.plan(Kit.rect(2, 1, 0.1), 0, 0.2),
};

describe.each(Object.entries(shapes))('%s', (_name, create) => {
  it('can be merged: not indexed, one unit normal per vertex, no broken numbers', () => {
    const geometry = create();
    expect(geometry.index).toBeNull();
    const position = values(geometry, 'position');
    const normal = values(geometry, 'normal');
    expect(position).toHaveLength(normal.length);
    expect(position.every(Number.isFinite)).toBe(true);
    for (let i = 0; i < normal.length; i += 3) expect(Math.hypot(...normal.slice(i, i + 3))).toBeCloseTo(1, 2);
  });

  it('has its surface facing outward', () => {
    expect(volume(create())).toBeGreaterThan(0);
  });
});

it('makes solids of the size asked for', () => {
  expect(sizeOf(Kit.box(1, 2, 3, 0.05))).toEqual([1, 2, 3]);
  expect(sizeOf(Kit.cyl(0.5, 2, 'x', 32))).toEqual([2, 1, 1]);
  expect(volume(Kit.ring(0.3, 0.5, 1, 'z', 128))).toBeCloseTo(Math.PI * (0.25 - 0.09), 1);
});

it('at() turns, then moves', () => {
  expect(sizeOf(Kit.at(Kit.box(1, 2, 3, 0), 5, 0, 0, 0, 0, Math.PI / 2))).toEqual([2, 1, 3]);
});

describe('crease', () => {
  const normalsAt = (angle: number) =>
    new Set(values(Kit.crease(Kit.cyl(1, 1, 'y', 8, 0), angle), 'normal').map((n) => n.toFixed(3)));

  it('keeps sharp edges flat and smooths shallow ones', () => {
    expect(normalsAt(0.1)).not.toEqual(normalsAt(1));
  });

  it('accepts indexed geometry', () => {
    const indexed = Kit.box(1, 1, 1, 0);
    indexed.setIndex([0, 1, 2]);
    expect(Kit.crease(indexed).index).toBeNull();
  });
});

it('faceOut repairs triangles that face the wrong way', () => {
  const geometry = Kit.box(1, 1, 1, 0);
  const whole = volume(geometry);
  const p = geometry.getAttribute('position').array;
  for (let k = 0; k < 3; k++) [p[3 + k], p[6 + k]] = [p[6 + k], p[3 + k]];
  expect(volume(geometry)).toBeLessThan(whole);
  expect(volume(Kit.faceOut(geometry))).toBeCloseTo(whole);
});

it('merge joins geometry, and boxUV covers it', () => {
  const merged = Kit.boxUV(Kit.merge([Kit.box(1, 1, 1, 0), Kit.at(Kit.box(1, 1, 1, 0), 2, 0, 0)]));
  expect(sizeOf(merged)).toEqual([3, 1, 1]);
  expect(merged.getAttribute('uv').count).toBe(merged.getAttribute('position').count);
});

describe('belt', () => {
  const pulleys = [
    { x: 0, y: 0, r: 0.4 },
    { x: 3, y: 0, r: 0.4 },
  ];

  it('has the length of two straight runs and two half turns', () => {
    const { geometry, scale } = belt(pulleys, 0, 0.2);
    const repeats = Math.max(...values(geometry, 'uv').filter((_, i) => i % 2 === 0));
    expect(repeats / scale).toBeCloseTo(6 + Math.PI * 0.8, 1);
    expect(repeats).toBeCloseTo(Math.round(repeats), 3); // the teeth meet where the belt closes
  });

  it('wraps round the outside of the pulleys', () => {
    const [x, y, z] = sizeOf(belt(pulleys, 0, 0.2).geometry);
    expect(x).toBeCloseTo(3.86, 2); // 0.03 thick all round
    expect([y, z]).toEqual([0.86, 0.2]);
  });
});
