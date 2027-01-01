import { InstancedMesh, Matrix4 } from 'three';
import { expect, it } from 'vitest';
import type { EngineText } from '../../src/engines/types';
import { Assembly } from '../../src/modeling/assembly';
import { dwell, sinceFired, stageOf, type TwoStrokeCycle } from '../../src/motion/two-stroke';
import { twoStroke } from '../../src/motion/two-stroke-motion';
import engine from '../fixtures/motor';

const cycle: TwoStrokeCycle = { tdcOffset: [0, 120, 240], exhaustOpens: 115, scavengeOpens: 140, closed: 250 };
const chamber = { boreR: 1, bore: () => new Matrix4(), ends: (phase: number) => [phase / 100, 5] as const };

it('fires every cylinder once per turn', () => {
  expect(sinceFired(cycle, 130, 1)).toBe(10);
  expect(sinceFired(cycle, 10, 2)).toBe(130);
});

it('goes through all four stages in one turn', () => {
  expect([10, 120, 200, 300, 370].map((phase) => stageOf(cycle, phase, 0))).toEqual([
    'power',
    'exhaust',
    'scavenge',
    'compression',
    'power',
  ]);
});

it('a valve snaps open, stays open and snaps shut', () => {
  expect([100, 130, 180, 220, 250].map((local) => dwell(local, 110, 250, 20))).toEqual([0, 1, 1, 1, 0]);
  expect(dwell(120, 110, 250, 20)).toBeCloseTo(0.5);
});

it('the read-out names the stage of each cylinder, and lists the stages of a longer engine', () => {
  const rows = (tdcOffset: number[], phase: number) => {
    const motion = twoStroke({ ...cycle, tdcOffset }, chamber);
    const t = (key: string) => key;
    return motion.channels(t, {} as EngineText).map((_, i) => motion.read(phase, i, t, {} as EngineText));
  };
  expect(rows([0, 180], 370)[0].text).toBe('10°');
  expect(rows([0, 180], 10)[2]).toEqual({ text: 'scavenge', tone: 'scavenge' });
  expect(rows([0, 60, 120, 180, 240, 300], 30).map(({ text }) => text)).toEqual([
    '30°',
    '1 · 6',
    '–',
    '4 · 5',
    '2 · 3',
  ]);
});

it('the gas fills the space between the ends, and only shows while the engine runs behind glass', () => {
  const assembly = new Assembly({
    ...engine,
    catalog: engine.catalog.map((d) => ({ ...d, boreShell: d.id === 'stator' })),
  });
  const effect = twoStroke(cycle, chamber).createEffect?.(assembly);
  if (!(effect?.object instanceof InstancedMesh)) throw new Error('No gas');
  const gas = effect.object;
  effect.update({ phase: 100, explode: 0, running: true });
  expect(gas.visible).toBe(false);
  assembly.part('stator')?.setGhost(1);
  const matrix = new Matrix4();
  for (const phase of [0, 100, 200, 300]) {
    effect.update({ phase, explode: 0, running: true });
    gas.getMatrixAt(0, matrix);
    expect(gas.visible).toBe(true);
    expect(matrix.elements[5]).toBeCloseTo(5 - phase / 100);
    expect(matrix.elements[13] + matrix.elements[5] / 2).toBeCloseTo(5);
  }
  effect.dispose();
});
