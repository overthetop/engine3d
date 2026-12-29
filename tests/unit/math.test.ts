import { describe, expect, it } from 'vitest';
import { damp, smooth, wrap } from '../../src/math';

describe('wrap', () => {
  it.each([
    [370, 10],
    [-10, 350],
    [360, 0],
  ])('%d° is %d°', (value, expected) => expect(wrap(value, 360)).toBe(expected));
});

describe('damp', () => {
  it('approaches the target without passing it', () => {
    const next = damp(0, 1, 5, 0.1);
    expect(next).toBeGreaterThan(0);
    expect(next).toBeLessThan(1);
  });

  it('lands exactly on the target', () => {
    let value = 0.3;
    for (let i = 0; i < 200; i++) value = damp(value, 0.7, 5, 1 / 60);
    expect(value).toBe(0.7);
  });

  it('gives the same result in one step as in two', () => {
    expect(damp(damp(0, 1, 5, 0.05), 1, 5, 0.05)).toBeCloseTo(damp(0, 1, 5, 0.1), 12);
  });
});

it('smooth goes from 0 to 1 between its limits', () => {
  expect([0.1, 0.2, 0.4, 0.6, 0.9].map((x) => smooth(0.2, 0.6, x))).toEqual([0, 0, expect.closeTo(0.5), 1, 1]);
});
