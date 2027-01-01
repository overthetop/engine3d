/* What every engine on the page has to fulfill. A new engine is checked as soon as it is in the registry. */
import { InstancedMesh, Vector3 } from 'three';
import { beforeAll, describe, expect, it } from 'vitest';
import { ENGINES } from '../../src/engines/registry';
import type { EngineDefinition } from '../../src/engines/types';
import { Assembly } from '../../src/modeling/assembly';
import { SUBSYSTEMS } from '../../src/modeling/definition';
import motor from '../fixtures/motor';
import { motor as motorEntry } from '../fixtures/motor/entry';
import { BUDGET, EXPECTED } from './expected';

it('every engine is listed in expected.ts, and the ids are unique', () => {
  expect(ENGINES.map(({ id }) => id)).toEqual(Object.keys(EXPECTED));
});

describe.each([...ENGINES, motorEntry])('$id', (entry) => {
  let engine: EngineDefinition;
  let assembly: Assembly;
  beforeAll(async () => {
    ({ default: engine } = await entry.load());
    assembly = new Assembly(engine);
  });
  const triangles = () =>
    assembly.parts
      .flatMap((part) => part.meshes)
      .reduce(
        (sum, mesh) =>
          sum +
          ((mesh.geometry.index ?? mesh.geometry.getAttribute('position')).count / 3) *
            (mesh instanceof InstancedMesh ? mesh.count : 1),
        0,
      );

  it('has a lower-case id, the same one everywhere', () => {
    expect(entry.id).toMatch(/^[a-z][a-z0-9-]*$/);
    expect(engine.id).toBe(entry.id);
  });

  it('has a sound catalog', () => {
    const ids = engine.catalog.map(({ id }) => id);
    const known = expect.toSatisfy((id: string) => ids.includes(id), 'is a part of this engine');
    expect(new Set(ids).size).toBe(ids.length);
    expect(engine.catalog.filter(({ explode }) => explode.distance === 0)).toHaveLength(1);
    expect(engine.catalog.filter(({ shell }) => shell).length).toBeGreaterThan(2);
    for (const { id, subsystem, hiddenBy, clear = [], removeFirst = [], explode, boreShell, shell } of engine.catalog) {
      expect(SUBSYSTEMS).toContain(subsystem);
      const others = [...hiddenBy, ...clear, ...removeFirst];
      expect(others).toEqual(others.map(() => known));
      expect(others).not.toContain(id);
      expect(Math.hypot(...explode.direction)).toBeGreaterThan(0);
      expect(explode.stage).toBeGreaterThanOrEqual(0);
      expect(explode.stage).toBeLessThan(1);
      if (boreShell) expect(shell).toBe(true);
    }
    expect(engine.heroes).toEqual(engine.heroes.map(() => known));
    // The browser tests select the second hero together with the filter of the rotating parts.
    expect(engine.catalog.find(({ id }) => id === engine.heroes[1])?.subsystem).toBe('rotating');
    expect(new Set(engine.catalog.map(({ subsystem }) => subsystem)).size).toBe(SUBSYSTEMS.length);
  });

  it('can be taken apart: no part has to come off before itself', () => {
    const before = new Map(engine.catalog.map(({ id, removeFirst = [] }) => [id, removeFirst]));
    /** Everything on the way to a part, through all steps. */
    const all = (id: string, seen = new Set<string>()): Set<string> => {
      for (const next of before.get(id) ?? []) if (!seen.has(next)) all(next, seen.add(next));
      return seen;
    };
    for (const id of before.keys()) expect(all(id).has(id), id).toBe(false);
  });

  it('builds every part with visible geometry inside the space the tools can handle', () => {
    expect(assembly.parts.map(({ id }) => id)).toEqual(engine.catalog.map(({ id }) => id));
    for (const part of assembly.parts) {
      expect(part.meshes.length, part.id).toBeGreaterThan(0);
      expect(part.anchors.length, `anchors of ${part.id}`).toBeGreaterThan(0);
      expect(part.box.isEmpty(), part.id).toBe(false);
      const { min, max } = part.box;
      for (const edge of [...min.toArray(), ...max.toArray()]) expect(Math.abs(edge), part.id).toBeLessThan(8);
      for (const mesh of part.meshes) {
        expect(mesh.geometry.getAttribute('position').array.every(Number.isFinite), part.id).toBe(true);
      }
    }
  });

  it('can be drawn within the budget', () => {
    expect(assembly.parts.flatMap((part) => part.meshes).length).toBeLessThanOrEqual(BUDGET.calls);
    expect(triangles()).toBeLessThanOrEqual(BUDGET.triangles);
  });

  it('is exactly in its seats at 0%, and spreads out at 100%', () => {
    const offset = new Vector3();
    for (const part of assembly.parts) expect(part.offset(0, offset, 1).length(), part.id).toBe(0);
    const moved = assembly.parts.filter((part) => part.offset(1, offset, 1).length() > 0.3);
    expect(moved).toHaveLength(assembly.parts.length - 1);
  });

  it('moves without a break, and repeats after its period', () => {
    const { period } = engine.motion;
    const state = () => assembly.parts.flatMap((part) => part.meshes).map(placement);
    assembly.pose(0, 0);
    const start = state();
    assembly.pose(period / 3, 0.5);
    expect(state()).not.toEqual(start);
    expect(state().flat().every(Number.isFinite)).toBe(true);
    assembly.pose(0, 0);
    expect(state()).toEqual(start);
  });

  it('names every channel of its motion, and reads each one at any time', async () => {
    const { default: text } = await entry.text.en();
    const { motion } = engine;
    const t = (key: string) => key;
    const names = motion.channels(t, text);
    expect(names.length).toBeGreaterThan(1);
    for (let phase = 0; phase < motion.period; phase += motion.period / 48) {
      for (const [i] of names.entries()) expect(motion.read(phase, i, t, text).text).not.toBe('');
    }
  });
});

function placement(mesh: Assembly['parts'][number]['meshes'][number]): number[] {
  mesh.updateWorldMatrix(true, false);
  return [...mesh.matrixWorld.elements, ...(mesh instanceof InstancedMesh ? mesh.instanceMatrix.array : [])];
}

it('an engine needs no cylinders: the motor of the tests has none', () => {
  expect(motor.bankDeg).toBeUndefined();
  expect(motor.motion.createEffect).toBeUndefined();
});
