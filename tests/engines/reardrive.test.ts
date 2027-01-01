/* Lengths in units of 100 mm, stated here on purpose. */
import { Color, InstancedMesh, Matrix4, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import reardrive from '../../src/engines/reardrive';
import { axleRatio } from '../../src/engines/reardrive/dims';
import type { Vec2 } from '../../src/types';
import { testGearPair } from './gear-pair';
import { build, cornersOf, fromAxis, movingGroups } from './measure';

const AXLE: Vec2 = [1.85, -0.35];
const COUNTER_SHAFT: Vec2 = [0.7366, 0.3417];

const assembly = build(reardrive);
const angleOf = (part: string) => movingGroups(assembly, part)[0].rotation.z;
const TRAIN = ['shaft', 'bigwheel', 'finalwheel', 'rightshaft'];

function turnsAfter(degrees: number): number[] {
  assembly.pose(0, 0);
  const start = TRAIN.map(angleOf);
  assembly.pose(degrees, 0);
  const turns = TRAIN.map((part, i) => (angleOf(part) - start[i]) / (Math.PI * 2));
  assembly.pose(0, 0);
  return turns;
}

it('the gears slow the rotor down 9.036 times, and the wheels turn the same way as the rotor', () => {
  const [rotor, counter, axle, wheels] = turnsAfter(360);
  expect(rotor).toBeCloseTo(1);
  expect(1 / counter).toBeCloseTo(-81 / 31);
  expect(1 / axle).toBeCloseTo(9.036, 3);
  expect(axle).toBeCloseTo(axleRatio);
  expect(wheels).toBe(axle);
});

it('the gears are back in the same place after the period', () => {
  for (const n of turnsAfter(reardrive.motion.period)) expect(Math.abs(n - Math.round(n))).toBeLessThan(1e-6);
});

testGearPair(assembly, {
  small: { part: 'shaft', center: [0, 0], teeth: 31, root: 0.204 },
  large: { part: 'bigwheel', center: COUNTER_SHAFT, teeth: 81, root: 0.556 },
  z: -1.5,
  width: 0.32,
});
testGearPair(assembly, {
  small: { part: 'countershaft', center: COUNTER_SHAFT, teeth: 24, root: 0.25 },
  large: { part: 'finalwheel', center: AXLE, teeth: 83, root: 0.95 },
  z: -1.93,
  width: 0.42,
});

it('the rotor turns in the stator with an air gap of 0.7 mm, and the magnets sit inside it', () => {
  const farthest = (part: string) => Math.max(...cornersOf(assembly, part).map((p) => fromAxis(p)));
  const stator = Math.min(...cornersOf(assembly, 'stator').map((p) => fromAxis(p)));
  expect(stator - farthest('rotor')).toBeCloseTo(0.007, 3);
  expect(farthest('magnets')).toBeLessThan(farthest('rotor'));
  expect(farthest('shaft')).toBeLessThan(farthest('rotor'));
});

it('the ends of the windings clear the rotor and stay inside the oil rings', () => {
  const ends = cornersOf(assembly, 'windings').filter((p) => Math.abs(p.z) > 0.72);
  expect(Math.min(...ends.map((p) => fromAxis(p)))).toBeGreaterThan(0.7495);
  const rings = Math.min(...cornersOf(assembly, 'oilrings').map((p) => fromAxis(p)));
  expect(Math.max(...ends.map((p) => fromAxis(p)))).toBeLessThan(rings);
});

it('the gears clear the walls of their housing, and the final gear clears its shroud', () => {
  // The walls run straight along Z, so their inside shows where the two halves meet
  const wall = cornersOf(assembly, 'gearcase').filter((p) => Math.abs(p.z + 1.72) < 1e-3);
  for (const [part, center, z, root] of [
    ['bigwheel', COUNTER_SHAFT, -1.5, 0.556],
    ['finalwheel', AXLE, -1.93, 0.95],
  ] as const) {
    const teeth = cornersOf(assembly, part).filter((p) => Math.abs(p.z - z) < 0.22 && fromAxis(p, center) > root);
    const reach = Math.max(...teeth.map((p) => fromAxis(p, center)));
    const room = Math.min(...wall.map((p) => fromAxis(p, center)).filter((r) => r > root - 0.05));
    expect(room - reach, part).toBeGreaterThan(0.02);
    if (part !== 'finalwheel') continue;
    const shell = cornersOf(assembly, 'baffle').filter((p) => Math.abs(p.z - z) < 0.2);
    expect(Math.min(...shell.map((p) => fromAxis(p, center))) - reach).toBeGreaterThan(0.01);
  }
});

it('the phase bars pass the gears without touching them', () => {
  const bars = cornersOf(assembly, 'phasebars').filter(({ z }) => z < -1.3 && z > -2.2);
  const right = Math.max(...bars.map(({ x }) => x));
  const gears = ['shaft', 'bigwheel', 'countershaft', 'finalwheel', 'differential'].flatMap((part) =>
    cornersOf(assembly, part),
  );
  const left = gears.filter(({ z }) => z < -1.3).reduce((least, { x }) => Math.min(least, x), Infinity);
  expect(left - right).toBeGreaterThan(0.05);
});

describe('joint between motor and inverter', () => {
  const HOLES = [-0.4, 0, 0.4];
  const Z = -2.08;
  const reach = (part: string, axis: 'x' | 'y' | 'z', keep: (p: Vector3) => boolean = () => true): Vec2 => {
    const values = cornersOf(assembly, part).filter(keep).map((p) => p[axis]); // prettier-ignore
    return [Math.min(...values), Math.max(...values)];
  };

  it.each(HOLES)('bar, lug and bolt meet behind the cover at y = %s', (y) => {
    const here = (p: Vector3) => Math.abs(p.y - y) < 0.09 && p.z < -1.95;
    const [bar] = reach('phasebars', 'x', here);
    const lug = reach('phaselugs', 'x', (p) => here(p) && p.z > -2.3);
    const bolt = reach('phasebolts', 'x', here);
    // The lug lies flat on the bar, and the bolt passes both
    expect(Math.abs(bar - lug[1])).toBeLessThan(0.01);
    expect(bolt[0]).toBeLessThan(lug[0]);
    expect(bolt[1]).toBeGreaterThan(bar);
    expect(reach('phaselugs', 'z', here)[1]).toBeGreaterThan(Z);
    // The cover stays clear of the bolt, which carries high voltage
    expect(bolt[0] - reach('phasecover', 'x')[1]).toBeGreaterThan(0.03);
  });

  /** How many pieces lie apart from each other along an axis. */
  const pieces = (values: number[], gap: number) =>
    values.toSorted((a, b) => a - b).filter((value, i, all) => i === 0 || value - all[i - 1] > gap).length;

  it('has six rings on the cover, and three on the oil pump', () => {
    for (const y of HOLES) {
      const rings = cornersOf(assembly, 'phaseseals').filter((p) => Math.abs(p.y - y) < 0.1);
      expect(pieces(rings.map(({ x }) => x), 0.02)).toBe(2); // prettier-ignore
    }
    expect(pieces(cornersOf(assembly, 'pumpseals').map(({ z }) => z), 0.02)).toBe(3); // prettier-ignore
  });

  it('holds the inverter with 12 bolts that reach into the gear housing', () => {
    const bolts = cornersOf(assembly, 'inverterbolts');
    // Counted from a direction where there is no bolt
    const around = bolts.map(({ x, y }) => (Math.atan2(y - 0.08, x + 0.3) + 6.5) % (Math.PI * 2));
    expect(pieces(around, 0.1)).toBe(12);
    expect(reach('inverterbolts', 'z')[1]).toBeGreaterThan(reach('inverterseal', 'z')[1] + 0.1);
  });

  it('the pad fills the gap between the resistors and the gear housing', () => {
    const pad = reach('gappad', 'z');
    const over = (p: Vector3) => Math.abs(p.x + 0.64) < 0.2 && Math.abs(p.y - 0.12) < 0.3 && p.z < -2.45;
    expect(Math.abs(reach('gearcover', 'z', over)[0] - pad[1])).toBeLessThan(0.01);
    expect(Math.abs(pad[0] - reach('bleeder', 'z')[1])).toBeLessThan(0.01);
  });
});

it('filter, pump and heat exchanger clear the motor and the turning wheel shaft', () => {
  const shaft = Math.max(
    ...cornersOf(assembly, 'rightshaft').filter(({ z }) => z > -0.95).map((p) => fromAxis(p, AXLE)), // prettier-ignore
  );
  for (const part of ['oilfilter', 'oilpump', 'heatexchanger', 'linkhose', 'outlethose']) {
    const corners = cornersOf(assembly, part).filter(({ z }) => z > -1);
    expect(Math.min(...corners.map((p) => fromAxis(p, AXLE))), part).toBeGreaterThan(shaft + 0.02);
    const beside = corners.filter(({ z }) => z < 1.3).map((p) => fromAxis(p));
    expect(Math.min(...beside), part).toBeGreaterThan(1.315);
  }
});

describe('X-ray while it runs', () => {
  const effect = reardrive.motion.createEffect?.(assembly);
  if (!effect) throw new Error('nothing to see');
  const layers = effect.object.children.filter((child) => child instanceof InstancedMesh);
  const [oil, bars] = layers;
  const showAt = (phase: number, explode = 0) => effect.update({ phase, explode, running: true });
  const placeOf = (drop: number) => {
    const matrix = new Matrix4();
    oil.getMatrixAt(drop, matrix);
    return new Vector3().setFromMatrixPosition(matrix);
  };

  it('shows only through a glass stator, and not when taken apart', () => {
    showAt(0);
    expect(effect.object.visible).toBe(false);
    assembly.part('stator')?.setGhost(1);
    showAt(0);
    expect(effect.object.visible).toBe(true);
    showAt(0, 0.5);
    expect(effect.object.visible).toBe(false);
  });

  it('oil runs from the middle of the stator to both ends, and stays out of the air gap', () => {
    const start = Array.from({ length: oil.count }, (_, i) => i);
    showAt(0);
    const before = start.map(placeOf);
    showAt(5);
    const after = start.map(placeOf);
    expect(before.some(({ z }) => z > 0.8) && before.some(({ z }) => z < -0.8)).toBe(true);
    for (const [i, place] of after.entries()) {
      expect(fromAxis(place)).toBeGreaterThan(0.7565);
      if (Math.abs(before[i].z) < 0.6) expect(Math.abs(place.z)).toBeGreaterThan(Math.abs(before[i].z));
    }
  });

  it('the phase bars glow in the color of their current', () => {
    showAt(60);
    const [u, v, w] = [0, 1, 2].map((i) => {
      const color = new Color();
      bars.getColorAt(i, color);
      return color;
    });
    expect(u.r + u.b).toBeLessThan(0.01);
    expect(v.b).toBeGreaterThan(v.r);
    expect(w.r).toBeGreaterThan(w.b);
  });

  it('frees everything it made', () => {
    let freed = 0;
    for (const { geometry } of layers) geometry.addEventListener('dispose', () => freed++);
    effect.dispose();
    expect(freed).toBe(2);
    assembly.part('stator')?.setGhost(0);
  });
});
