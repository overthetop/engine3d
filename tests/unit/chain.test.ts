import { expect, it } from 'vitest';
import { chainLoop } from '../../src/modeling/chain';

const PITCH = 0.0762;
const ends = [
  { x: 0, y: 2, teeth: 16 },
  { x: -1, y: 0, teeth: 16 },
  { x: 1, y: 0, teeth: 16 },
];
const inward = [
  ends[0],
  { x: -0.25, y: 1.1, teeth: 16, outside: true },
  ends[1],
  ends[2],
  { x: 0.25, y: 1.1, teeth: 16, outside: true },
];

const jointsOf = (loop: ReturnType<typeof chainLoop>) =>
  Array.from({ length: loop.links }, (_, i) => {
    const joint = { x: 0, y: 0 };
    loop.joint(i, joint);
    return joint;
  });

it.each([
  ['inside the loop', ends],
  ['on both sides of it', inward],
])('a chain with wheels %s closes with whole links and lies on every wheel', (_, wheels) => {
  const loop = chainLoop(wheels, PITCH);
  const joints = jointsOf(loop);
  expect(loop.links % 2).toBe(0);
  expect(Math.abs(loop.pitch / PITCH - 1)).toBeLessThan(0.02);
  joints.forEach((joint, i) => {
    const next = joints[(i + 1) % joints.length];
    const step = Math.hypot(joint.x - next.x, joint.y - next.y);
    expect(step).toBeLessThan(loop.pitch + 1e-6);
    expect(step).toBeGreaterThan(loop.pitch * 0.96);
  });
  for (const { x, y, r, teeth } of loop.wheels) {
    const nearest = Math.min(...joints.map((joint) => Math.hypot(joint.x - x, joint.y - y)));
    expect(r).toBeCloseTo((teeth * loop.pitch) / (Math.PI * 2), 6);
    // A joint lies on the wheel, and none inside it
    expect(nearest).toBeGreaterThan(r - 1e-4);
    expect(nearest).toBeLessThan(r + 1e-4);
  }
});

it('a wheel outside the loop pushes the chain inward', () => {
  const width = (wheels: typeof inward) => {
    const near = jointsOf(chainLoop(wheels, PITCH)).filter(({ y }) => Math.abs(y - 1.1) < 0.1);
    return Math.min(...near.map(({ x }) => Math.abs(x)));
  };
  expect(width(inward)).toBeLessThan(0.3);
  expect(width(ends as typeof inward)).toBeGreaterThan(0.5);
});
