import { Matrix4, Path, Shape, Vector3 } from 'three';
import { beforeEach, describe, expect, it } from 'vitest';
import type { PartDefinition } from '../../src/modeling/definition';
import { Part } from '../../src/modeling/part';
import { type PistonRings, poseRings, slipper, splitRing } from '../../src/motion/piston';
import { shinesThrough } from '../../src/motion/xray';

const definition: PartDefinition = {
  id: 'rings',
  subsystem: 'topend',
  explode: { direction: [0, 1, 0], distance: 1, stage: 0 },
  pivot: [0, 0, 0],
  view: [0, 0],
  hiddenBy: [],
};

it('a split ring lies flat between its radii, with a gap at +X', () => {
  const p = splitRing(0.5, 0.4, 0.1, 0.02, 24).getAttribute('position');
  for (let i = 0; i < p.count; i++) {
    const r = Math.hypot(p.getX(i), p.getZ(i));
    expect(r).toBeGreaterThan(0.399);
    expect(r).toBeLessThan(0.501);
    expect(Math.abs(p.getY(i))).toBeCloseTo(0.01);
    expect(Math.abs(Math.atan2(p.getZ(i), p.getX(i)))).toBeGreaterThan(0.099);
  }
});

it('a slipper skirt is round toward the walls, and cut back at the ends of the pin', () => {
  const points = slipper(new Shape(), 1, 0.8, [0.4, 0.6]).getPoints(12);
  expect(Math.max(...points.map(({ x }) => x))).toBeCloseTo(1);
  expect(Math.max(...points.filter(({ x }) => Math.abs(x) < 0.5).map(({ y }) => y))).toBeCloseTo(0.6);
  expect(slipper(new Path(), 1, 0.8, [0.4, 0.6])).toBeInstanceOf(Path);
});

describe('poseRings', () => {
  let rings: PistonRings;
  beforeEach(() => {
    const part = new Part(definition, { accent: 0 });
    const ring = () => [splitRing(0.5, 0.4, 0.1, 0.02, 6)];
    rings = { compression: part.instanced('ringA', ring(), 4), oil: part.instanced('ringB', ring(), 2) };
  });
  /** Heights and widths of the three rings of the second piston. */
  const placed = () =>
    [rings.compression, rings.compression, rings.oil].map((mesh, i) => {
      const m = new Matrix4();
      mesh.getMatrixAt(i < 2 ? 2 + i : 1, m);
      const at = new Vector3().setFromMatrixPosition(m);
      return [at.x, at.y, new Vector3().setFromMatrixScale(m).x].map((n) => Math.round(n * 1000) / 1000);
    });

  it('seats the rings in their grooves, and moves with the frame of the bore', () => {
    poseRings(rings, 1, new Matrix4().makeTranslation(3, 0, 0), 2, [0.3, 0.2, 0.1], 0);
    expect(placed()).toEqual([[3, 2.3, 1], [3, 2.2, 1], [3, 2.1, 1]]); // prettier-ignore
  });

  it('opens them and moves them apart when exploded', () => {
    poseRings(rings, 1, new Matrix4(), 2, [0.3, 0.2, 0.1], 1);
    expect(placed()).toEqual([[0, 2.35, 1.3], [0, 2.2, 1.3], [0, 2.05, 1.3]]); // prettier-ignore
  });
});

it('effects show only in a closed, running engine behind glass', () => {
  const housing = new Part(definition, { accent: 0 });
  const state = { phase: 0, explode: 0, running: true };
  expect(shinesThrough(housing, state)).toBe(false);
  housing.setGhost(1);
  expect(shinesThrough(housing, state)).toBe(true);
  expect(shinesThrough(housing, { ...state, running: false })).toBe(false);
  expect(shinesThrough(housing, { ...state, explode: 0.5 })).toBe(false);
  expect(shinesThrough(undefined, state)).toBe(false);
});
