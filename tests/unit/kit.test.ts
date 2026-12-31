import { Box3, BoxGeometry, type BufferGeometry, ShapeUtils, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { belt } from '../../src/modeling/belt';
import * as Kit from '../../src/modeling/kit';
import type { Vec2 } from '../../src/types';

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

describe('weld', () => {
  it('gives corners in the same place the same number', () => {
    const { ids, count } = Kit.weld([0, 0, 0, 1, 0, 0, 0, 0, 0, -8, 7.5, 3, 1, 0, 0]);
    expect([...ids]).toEqual([0, 1, 0, 2, 1]);
    expect(count).toBe(3);
  });

  it('finds the corners of a box', () => {
    expect(Kit.weld(new BoxGeometry(1, 2, 3).toNonIndexed().getAttribute('position').array).count).toBe(8);
  });
});

it('holeOf() runs the other way round, so that the hole is cut out', () => {
  const shape = Kit.rect(2, 2, 0);
  shape.holes.push(Kit.holeOf([[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]])); // prettier-ignore
  expect(ShapeUtils.isClockWise(shape.holes[0].getPoints())).toBe(true);
  expect(volume(Kit.ext(shape, 1, { bevel: 0 }))).toBeCloseTo(3);
});

it('boltAt() is a bolt in its place', () => {
  const all = Kit.merge(Kit.boltAt(0.1, 0.2, 5, 0, 0, 0, 0, -Math.PI / 2));
  all.computeBoundingBox();
  expect(all.boundingBox?.min.x).toBeCloseTo(5);
  expect(all.boundingBox?.max.x).toBeCloseTo(5.2);
});

describe('meshed', () => {
  /** Whether a gear has a tooth in a direction, measured on its outline. */
  const isTooth = (teeth: number, turn: number, direction: number) => {
    const p = values(Kit.at(Kit.gear(1, teeth, 0.1, { bevel: 0 }), 0, 0, 0, 0, 0, turn), 'position');
    let nearest = { apart: Infinity, r: 0 };
    for (let i = 0; i < p.length; i += 3) {
      const off = Math.atan2(p[i + 1], p[i]) - direction;
      const apart = Math.abs(Math.atan2(Math.sin(off), Math.cos(off)));
      if (Math.hypot(p[i], p[i + 1]) > 0.5 && apart < nearest.apart) nearest = { apart, r: Math.hypot(p[i], p[i + 1]) };
    }
    return nearest.r > 0.98;
  };
  const TOOTH = 0.36; // middle of the first tooth, in pitches

  it.each([0, 0.7, 2.5, -1.9])('puts a gap of the driven gear at a tooth of the driver, in direction %f', (contact) => {
    const turn = contact - (TOOTH / 20) * Math.PI * 2; // the driver's first tooth points at the driven gear
    expect(isTooth(20, turn, contact)).toBe(true);
    expect(isTooth(33, Kit.meshed({ teeth: 20, turn }, 33, contact), contact + Math.PI)).toBe(false);
    const halfway = turn + Math.PI / 20;
    expect(isTooth(20, halfway, contact)).toBe(false);
    expect(isTooth(33, Kit.meshed({ teeth: 20, turn: halfway }, 33, contact), contact + Math.PI)).toBe(true);
  });
});

describe('small hardware', () => {
  it('hexagons have flat sides, and a chamfer only where one can see it', () => {
    expect(sizeOf(Kit.hex(0.5, 1))[1]).toBe(1);
    const triangles = (r: number) => values(Kit.hex(r, 0.05), 'position').length / 9;
    expect(triangles(0.02)).toBe(24);
    expect(triangles(0.06)).toBeGreaterThan(24);
  });

  it('springs are as wide and as long as asked for', () => {
    const [x, y, z] = sizeOf(Kit.coil(0.5, 0.05, 2, 6, 200, 8));
    expect(x).toBeCloseTo(1.1, 1);
    expect(y).toBeCloseTo(2, 1);
    expect(z).toBeCloseTo(1.1, 1);
  });

  it('aim() turns a piece from +Y to a direction, with its foot in place', () => {
    const rod = Kit.aim(Kit.at(Kit.cyl(0.1, 2), 0, 1, 0), [5, 1, 0], [3, 0, 0]);
    rod.computeBoundingBox();
    expect(rod.boundingBox?.min.toArray().map((n) => Math.round(n * 10) / 10)).toEqual([5, 0.9, -0.1]);
    expect(rod.boundingBox?.max.x).toBeCloseTo(7);
  });

  it('circle() spreads points evenly', () => {
    const points = Kit.circle(4, 2, Math.PI / 2);
    expect(points[0][1]).toBeCloseTo(2);
    expect(points[1][0]).toBeCloseTo(-2);
    expect(points.map(([x, y]) => Math.round(Math.hypot(x, y)))).toEqual([2, 2, 2, 2]);
  });

  const square: Vec2[] = [[0, 0], [4, 0], [4, 4], [0, 4]]; // prettier-ignore

  it('inset() keeps the same distance on every side', () => {
    expect(Kit.inset(square, 0.5)).toEqual([[0.5, 0.5], [3.5, 0.5], [3.5, 3.5], [0.5, 3.5]]); // prettier-ignore
    expect(Kit.inset(square, -1)[0]).toEqual([-1, -1]);
  });

  it('along() walks the whole outline in equal steps', () => {
    const points = Kit.along(square, 2);
    expect(points).toEqual([[0, 0], [2, 0], [4, 0], [4, 2], [4, 4], [2, 4], [0, 4], [0, 2]]); // prettier-ignore
  });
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

describe('marks of a lathe', () => {
  const at = (g: BufferGeometry, corner: number) => {
    const { array } = g.getAttribute('uv');
    return Math.hypot(array[corner * 2], array[corner * 2 + 1]);
  };

  it('finds the axis and the middle of round pieces, wherever they are', () => {
    for (const [axis, name] of (['x', 'y', 'z'] as const).entries()) {
      const spin = Kit.turnedAround(Kit.at(Kit.cyl(0.5, 0.2, name), 1, 2, 3));
      expect(spin?.axis).toBe(axis);
      [1, 2, 3].forEach((middle, k) => expect(spin?.center[k]).toBeCloseTo(middle));
    }
  });

  it('leaves square and hexagonal pieces alone', () => {
    expect(Kit.turnedAround(Kit.box(1, 1, 1, 0))).toBeNull();
    expect(Kit.turnedAround(Kit.hex(0.5, 0.2))).toBeNull();
  });

  it('lays circles around the axis on faces, and lines on the outside', () => {
    const disc = Kit.at(Kit.cyl(0.5, 0.2, 'z'), 1, 2, 3);
    const spin = Kit.turnedAround(disc);
    if (!spin) throw new Error('A disc is round');
    const corners = disc.getAttribute('position').count;
    const faces = Kit.turnedUV(Kit.boxUV(disc), spin, 0, corners);
    expect(faces.length).toBeGreaterThan(0);
    expect(faces.length).toBeLessThan(corners);
    const { array } = disc.getAttribute('position');
    const ratios = faces
      .map((c) => ({ r: Math.hypot(array[c * 3] - 1, array[c * 3 + 1] - 2), uv: at(disc, c) }))
      .filter(({ r }) => r > 0.1)
      .map(({ r, uv }) => uv / r);
    for (const ratio of ratios) expect(ratio).toBeCloseTo(ratios[0]);
  });
});
