import { describe, expect, it } from 'vitest';
import { Governor, type Quality } from '../../src/scene/governor';

/** Report a window of equal frames, and return the one change made. */
function run(governor: Governor, ms: number, quality: Quality): Partial<Quality> | null {
  let change: Partial<Quality> | null = null;
  for (let i = 0; i < 45; i++) change = governor.report(ms, quality) ?? change;
  return change;
}

const full = { pixelRatio: 2, contactShading: true };
const plain = { pixelRatio: 2, contactShading: false };

describe('Governor', () => {
  it('leaves fast frames alone', () => {
    expect(run(new Governor(), 16, full)).toBeNull();
  });

  it('drops contact shading before sharpness', () => {
    const governor = new Governor();
    expect(run(governor, 40, full)).toEqual({ contactShading: false });
    expect(run(governor, 40, plain)).toEqual({ pixelRatio: 1.6 });
  });

  it('undoes a lower pixel ratio that did not help, and then stops', () => {
    const governor = new Governor();
    run(governor, 40, plain);
    expect(run(governor, 39, { ...plain, pixelRatio: 1.6 })).toEqual({ pixelRatio: 2 });
    expect(governor.locked).toBe(true);
    expect(run(governor, 40, plain)).toBeNull();
  });

  it('goes on lowering while that helps, down to the minimum', () => {
    const governor = new Governor();
    run(governor, 60, plain);
    expect(run(governor, 40, { ...plain, pixelRatio: 0.8 })).toEqual({ pixelRatio: 0.75 });
    expect(run(new Governor(), 40, { ...plain, pixelRatio: 0.75 })).toBeNull();
  });

  it('ignores pauses, and does nothing when locked', () => {
    expect(run(new Governor(), 400, full)).toBeNull();
    expect(run(new Governor(true), 40, full)).toBeNull();
  });
});
