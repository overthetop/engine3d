/* Lengths in units of 100 mm, stated here on purpose. */
import { Color, InstancedMesh } from 'three';
import { describe, expect, it } from 'vitest';
import electric from '../../src/engines/electric';
import { current, field } from '../../src/motion/synchronous';
import type { Vec2 } from '../../src/types';
import { testGearPair } from './gear-pair';
import { build, cornersOf, fromAxis, movingGroups } from './measure';

/** The gearbox with the code UMF, from the training booklet of Volkswagen. */
const RATIO = 12.976;
const POLE_PAIRS = 4;
const AXLE: Vec2 = [1.7, -0.75];
const COUNTER_SHAFT: Vec2 = [0.369, -0.832];

const assembly = build(electric);
const angleOf = (part: string) => movingGroups(assembly, part)[0].rotation.z;

it('the gears slow the rotor down in two stages, and the last one turns the same way', () => {
  assembly.pose(0, 0);
  const start = ['shaft', 'bigwheel', 'finalwheel', 'leftshaft'].map(angleOf);
  assembly.pose(360, 0);
  const [rotor, counter, axle, wheels] = ['shaft', 'bigwheel', 'finalwheel', 'leftshaft'].map(
    (part, i) => (angleOf(part) - start[i]) / (Math.PI * 2),
  );
  expect(rotor).toBeCloseTo(1);
  expect(1 / counter).toBeCloseTo(-68 / 23);
  expect(1 / axle).toBeCloseTo(RATIO, 2);
  expect(wheels).toBe(axle);
});

it('the gears are back in the same place after the period', () => {
  const { period } = electric.motion;
  assembly.pose(0, 0);
  const start = [angleOf('shaft'), angleOf('countershaft'), angleOf('differential')];
  assembly.pose(period, 0);
  const turns = [angleOf('shaft'), angleOf('countershaft'), angleOf('differential')].map(
    (angle, i) => (angle - start[i]) / (Math.PI * 2),
  );
  for (const n of turns) expect(Math.abs(n - Math.round(n))).toBeLessThan(1e-6);
});

testGearPair(assembly, {
  small: { part: 'inputshaft', center: [0, 0], teeth: 23, root: 0.2 },
  large: { part: 'bigwheel', center: COUNTER_SHAFT, teeth: 68, root: 0.65 },
  z: -1.56,
  width: 0.34,
});
testGearPair(assembly, {
  small: { part: 'countershaft', center: COUNTER_SHAFT, teeth: 18, root: 0.21 },
  large: { part: 'finalwheel', center: AXLE, teeth: 79, root: 1.04 },
  z: -2.16,
  width: 0.42,
});

it('the rotor turns in the stator with an air gap of 0.8 mm', () => {
  const rotor = Math.max(...cornersOf(assembly, 'rotor').map((p) => fromAxis(p)));
  const magnets = Math.max(...cornersOf(assembly, 'magnets').map((p) => fromAxis(p)));
  const stator = Math.min(...cornersOf(assembly, 'stator').map((p) => fromAxis(p)));
  expect(stator - rotor).toBeCloseTo(0.008, 3);
  expect(magnets).toBeLessThan(rotor);
});

it('the windings stay clear of rotor, housing and bearing shield', () => {
  const copper = cornersOf(assembly, 'windings');
  expect(Math.min(...copper.map((p) => fromAxis(p)))).toBeGreaterThan(0.75);
  expect(Math.max(...copper.map((p) => fromAxis(p)))).toBeLessThan(1.1);
  expect(Math.max(...copper.map(({ z }) => z))).toBeCloseTo(0.7 + 0.49, 2); // welded ends of 49 mm
  expect(Math.min(...copper.map(({ z }) => z))).toBeGreaterThan(-1.21);
});

it('the magnets and bolts turn inside the steel of the rotor', () => {
  for (const part of ['magnets', 'topmagnets', 'rotorbolts'])
    expect(Math.max(...cornersOf(assembly, part).map((p) => fromAxis(p))), part).toBeLessThan(0.725);
});

it('the input shaft reaches into the rotor shaft, and three bearings carry both', () => {
  const reach = (part: string) => cornersOf(assembly, part).map(({ z }) => z);
  expect(Math.max(...reach('inputshaft'))).toBeGreaterThan(Math.min(...reach('shaft')) + 0.2);
  for (const [bearing, shaft] of [
    ['frontbearing', 'shaft'],
    ['middlebearing', 'shaft'],
    ['inputbearing', 'inputshaft'],
  ]) {
    const inside = Math.min(...cornersOf(assembly, bearing).map((p) => fromAxis(p)));
    const middle = Math.max(...reach(bearing)) / 2 + Math.min(...reach(bearing)) / 2;
    const ends = [Math.min(...reach(shaft)), Math.max(...reach(shaft))];
    expect(middle, bearing).toBeGreaterThan(ends[0]);
    expect(middle, bearing).toBeLessThan(ends[1]);
    const radii = cornersOf(assembly, shaft).map((p) => fromAxis(p));
    expect(Math.min(...radii.map((r) => Math.abs(r - inside))), bearing).toBeLessThan(0.002);
  }
});

it('the bars of the inverter lie on the leads of the windings at all three terminals', () => {
  const screws: Vec2[] = [[-0.74, 0.34], [-0.54, 0.62], [-0.34, 0.88]]; // prettier-ignore
  for (const [x, y] of screws) {
    const near = (part: string) =>
      cornersOf(assembly, part)
        .filter((p) => Math.abs(p.x - x) < 0.085 && Math.abs(p.y - y) < 0.1 && p.z > 1.35)
        .map(({ z }) => z);
    const lead = Math.max(...near('leads'));
    const bar = Math.min(...near('busbars'));
    expect(Math.abs(bar - lead)).toBeLessThan(0.02);
  }
});

it('the large gears clear the walls of the gear housing', () => {
  for (const [part, center, z, housing] of [
    ['bigwheel', COUNTER_SHAFT, -1.56, 'midcase'],
    ['finalwheel', AXLE, -2.16, 'gearcase'],
  ] as const) {
    const gear = cornersOf(assembly, part).filter((p) => Math.abs(p.z - z) < 0.2);
    // The walls run straight along Z, so their inside shows where the two halves meet
    const wall = cornersOf(assembly, housing).filter((p) => Math.abs(p.z + 1.9) < 0.015);
    const reach = Math.max(...gear.map((p) => fromAxis(p, center)));
    const room = Math.min(...wall.map((p) => fromAxis(p, center)).filter((r) => r > 0.65));
    expect(room - reach, part).toBeGreaterThan(0.02);
  }
});

describe('field', () => {
  it('the three currents add up to nothing', () => {
    for (let angle = 0; angle < 90; angle += 7) {
      expect(current(POLE_PAIRS, angle, 0) + current(POLE_PAIRS, angle, 1) + current(POLE_PAIRS, angle, 2)).toBeCloseTo(
        0,
      );
    }
  });

  it('turns with the rotor, a quarter of a magnetic cycle ahead of it, always equally strong', () => {
    for (let angle = 0; angle < 360; angle += 13) {
      expect(field(POLE_PAIRS, angle, angle + 90 / POLE_PAIRS)).toBeCloseTo(1);
      expect(field(POLE_PAIRS, angle, angle + 90 / POLE_PAIRS + 180 / POLE_PAIRS)).toBeCloseTo(-1);
    }
  });

  it('shows in the teeth of a glass stator while the motor runs', () => {
    const stator = assembly.part('stator');
    const effect = electric.motion.createEffect?.(assembly);
    if (!stator || !effect) throw new Error('nothing to see');
    effect.update({ phase: 0, explode: 0, running: true });
    expect(effect.object.visible).toBe(false);
    stator.setGhost(1);
    effect.update({ phase: 0, explode: 0, running: true });
    expect(effect.object.visible).toBe(true);
    const [teeth, poles] = effect.object.children.filter((child) => child instanceof InstancedMesh);
    const colorOf = (tooth: number) => {
      const color = new Color();
      teeth.getColorAt(tooth, color);
      return color;
    };
    expect([teeth.count, poles.count]).toEqual([48, 8]);
    expect(colorOf(3).r).toBeGreaterThan(colorOf(3).b); // 22.5° ahead of the north pole
    expect(colorOf(9).b).toBeGreaterThan(colorOf(9).r);
    expect(colorOf(0).r + colorOf(0).b).toBeLessThan(0.01);
    effect.update({ phase: 0, explode: 0.5, running: true });
    expect(effect.object.visible).toBe(false);
    effect.dispose();
    stator.setGhost(0);
  });
});
