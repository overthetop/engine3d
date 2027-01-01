import { Matrix4 } from 'three';
import { describe, expect, it } from 'vitest';
import type { EngineText } from '../../src/engines/types';
import type { Translate } from '../../src/i18n/types';
import { crankAt } from '../../src/motion/crank';
import { type FourStrokeDims, lift, sinceFiring, strokeOf, valveLift } from '../../src/motion/four-stroke';
import { fourStroke } from '../../src/motion/four-stroke-motion';

const dims: FourStrokeDims = {
  crankR: 0.5,
  rodL: 1.5,
  boreR: 0.4,
  headY: 2.5,
  pinToCrown: 0.4,
  tdcOffset: [0, 180],
  evoDeg: 140,
  evcDeg: 360,
  ivoDeg: 350,
  ivcDeg: 580,
};

it('counts degrees since the last firing', () => {
  expect(sinceFiring(dims, 200, 1)).toBe(20);
  expect(sinceFiring(dims, 100, 1)).toBe(640);
});

it('goes through the strokes in order', () => {
  const strokes = [10, 190, 370, 550, 730].map((phase) => strokeOf(dims, phase, 0));
  expect(strokes).toEqual(['power', 'exhaust', 'intake', 'compression', 'power']);
});

describe('crank and piston', () => {
  it('are at the top when firing and one stroke lower half a turn later', () => {
    expect(crankAt(dims, 0, 0).pin).toBeCloseTo(2);
    expect(crankAt(dims, 180, 0).pin).toBeCloseTo(1);
  });

  it('stay one rod length apart', () => {
    for (let phase = 0; phase < 720; phase += 7) {
      const { x, y, pin, tilt } = crankAt(dims, phase, 0);
      expect(Math.hypot(x, pin - y)).toBeCloseTo(dims.rodL);
      expect(x - Math.sin(tilt) * dims.rodL).toBeCloseTo(0);
    }
  });
});

describe('valves', () => {
  it('are closed outside their timing and fully open in the middle', () => {
    expect(lift(100, 140, 360)).toBe(0);
    expect(lift(250, 140, 360)).toBe(1);
  });

  it('may stay open past the end of the cycle', () => {
    expect(lift(10, 700, 760)).toBeGreaterThan(0);
  });

  it('open for exhaust first, then for intake', () => {
    expect(valveLift(dims, 250, 0, false)).toBe(1);
    expect(valveLift(dims, 250, 0, true)).toBe(0);
    expect(valveLift(dims, 465, 0, true)).toBe(1);
  });
});

describe('read-out', () => {
  const t = ((key: string, values?: { n: number }) => (values ? `${key} ${values.n}` : key)) as Translate;
  const rows = (tdcOffset: number[], phase: number, cylinderNames?: string[]) => {
    const text = { cylinderNames } as EngineText;
    const motion = fourStroke({ ...dims, tdcOffset }, () => new Matrix4());
    return motion.channels(t, text).map((name, i) => `${name}: ${motion.read(phase, i, t, text).text}`);
  };

  it('shows the stroke of each cylinder', () => {
    expect(rows([0, 360], 10)).toEqual(['crank: 10°', 'cylinder 1: power', 'cylinder 2: intake']);
  });

  it('lists the cylinders of each stroke when there are many of them', () => {
    const six = [0, 480, 240, 600, 120, 360]; // fires 1-5-3-6-2-4
    expect(rows(six, 130)).toEqual(['crank: 130°', 'power: 1 · 5', 'exhaust: 4', 'intake: 2 · 6', 'compression: 3']);
    const names = ['1R', '2R', '3R', '1L', '2L', '3L'];
    expect(rows(six, 130, names)[1]).toBe('power: 1R · 2L');
  });
});
