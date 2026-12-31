import { expect, it } from 'vitest';
import { BELT, beltLoop, beltWheel, type BeltPlace } from '../../src/modeling/toothed-belt';

const PITCH = 0.08;
const loop = beltLoop(
  [
    { x: 0, y: 0, teeth: 20 },
    { x: 0.5, y: 1.2, roller: 0.15 },
    { x: 0.6, y: 3, teeth: 40 },
    { x: -0.6, y: 3, teeth: 40 },
  ],
  PITCH,
);
const at = (tooth: number): BeltPlace => {
  const place = { x: 0, y: 0, angle: 0 };
  loop.at(tooth * loop.pitch, place);
  return place;
};
const places = Array.from({ length: loop.teeth }, (_, i) => at(i));

it('closes with whole teeth, close to the pitch asked for', () => {
  expect(Number.isInteger(loop.teeth)).toBe(true);
  expect(Math.abs(loop.pitch / PITCH - 1)).toBeLessThan(0.01);
  const [first, again] = [at(0), at(loop.teeth)];
  expect(Math.hypot(first.x - again.x, first.y - again.y)).toBeLessThan(1e-6);
  places.forEach((place, i) => {
    const next = places[(i + 1) % places.length];
    const step = Math.hypot(place.x - next.x, place.y - next.y);
    expect(step).toBeLessThan(loop.pitch + 1e-6);
    expect(step).toBeGreaterThan(loop.pitch * 0.97);
  });
});

it('runs on its wheels, and lies with its back on the roller', () => {
  const [crank, roller] = loop.wheels;
  const nearest = ({ x, y }: { x: number; y: number }) => Math.min(...places.map((p) => Math.hypot(p.x - x, p.y - y)));
  expect(crank.r).toBeCloseTo((20 * loop.pitch) / (2 * Math.PI), 3);
  expect(nearest(crank)).toBeCloseTo(crank.r, 2);
  expect(nearest(roller)).toBeCloseTo(0.15 + BELT, 2);
});

it('gives each wheel as many gaps as it has teeth', () => {
  for (const [index, teeth] of [
    [0, 20],
    [2, 40],
    [3, 40],
  ])
    // prettier-ignore
    expect(beltWheel(loop, index).getPoints()).toHaveLength(teeth * 4);
});
