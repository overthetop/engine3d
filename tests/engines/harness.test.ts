/* The wiring of every engine that has a harness: it fits the engine, and everything is explained. */
import { beforeAll, describe, expect, it } from 'vitest';
import { ENGINES } from '../../src/engines/registry';
import type { EngineDefinition, EngineText } from '../../src/engines/types';
import { Assembly } from '../../src/modeling/assembly';
import { HARNESS, UNIT, WIRE_COLORS, type WiringDefinition } from '../../src/modeling/wiring';
import { EXPECTED } from './expected';
import { harnessFaults, Surface } from './clearance';

const loaded = await Promise.all(
  ENGINES.map(async (entry) => ({
    id: entry.id,
    engine: (await entry.load()).default,
    text: (await entry.text.en()).default,
  })),
);

it('an engine has the part, the description and the text of a harness, or none of them', () => {
  for (const { id, engine, text } of loaded) {
    const hasPart = engine.catalog.some((part) => part.id === HARNESS);
    expect([Boolean(engine.wiring), Boolean(text.wiring)], id).toEqual([hasPart, hasPart]);
  }
});

describe.each(loaded.filter(({ engine }) => engine.wiring))('$id', ({ engine, text }) => {
  const { wiring } = engine as EngineDefinition & { wiring: WiringDefinition };
  const { devices } = wiring;
  let surface: Surface;
  beforeAll(() => {
    surface = new Surface(new Assembly(engine));
  });

  it('leads every cable clear of the engine, and seats every sensor on it', () => {
    expect(harnessFaults(surface, wiring)).toEqual([]);
  });

  it('starts at the unit, and names everything once', () => {
    expect(devices).toHaveLength(EXPECTED[engine.id].devices ?? 0);
    expect(devices[0]).toMatchObject({ id: UNIT, kind: 'unit' });
    expect(new Set(devices.map(({ id }) => id)).size).toBe(devices.length);
    expect(devices.filter(({ kind }) => kind === 'sensor').length).toBeGreaterThan(3);
  });

  it('turns only parts of this engine to glass to show a device', () => {
    const parts = engine.catalog.map(({ id }) => id).filter((id) => id !== HARNESS);
    for (const { id, hiddenBy = [] } of devices) expect(parts, id).toEqual(expect.arrayContaining([...hiddenBy]));
  });

  it('gives every wire a known color and every device at least one wire', () => {
    for (const { id, wires, kind } of devices) {
      if (kind !== 'unit') expect(wires.length, id).toBeGreaterThan(0);
      for (const [code] of wires) {
        for (const color of code.split('/')) expect(Object.keys(WIRE_COLORS), id).toContain(color);
      }
    }
  });

  it('explains every device, in the length that fits the panel', () => {
    const texts = (text as Required<EngineText>).wiring;
    expect(Object.keys(texts)).toEqual(devices.map(({ id }) => id));
    for (const [id, { name, what, signal, fault }] of Object.entries(texts)) {
      expect(name.length, id).toBeLessThan(42);
      for (const each of [what, signal, fault]) {
        const words = each.split(/\s+/).length;
        expect(words, `${id}: ${each}`).toBeGreaterThan(5);
        expect(words, `${id}: ${each}`).toBeLessThan(45);
      }
    }
  });
});
