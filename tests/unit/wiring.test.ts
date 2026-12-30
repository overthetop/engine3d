/* The description of a harness, and the drawings made from it. */
import { describe, expect, it } from 'vitest';
import * as Kit from '../../src/modeling/kit';
import { bodyOf } from '../../src/modeling/harness/shapes';
import { type Device, pinsOf, type WiringDefinition } from '../../src/modeling/wiring';
import { deviceAt, spotOf } from '../../src/scene/devices';
import type { Viewer } from '../../src/scene/viewer';
import { placeBalloons, ROW } from '../../src/ui/wiring/balloons';
import { colorsOf, deviceText } from '../../src/ui/wiring/device-panel';
import { drawDiagram, layoutDiagram } from '../../src/ui/wiring/diagram';
import { text } from '../fixtures/motor';

const at = (x: number) => ({ at: [x, 0, 0], out: [0, 2, 0] }) as const;
const devices: readonly Device[] = [
  { id: 'unit', kind: 'unit', shape: 'ecu', symbol: 'plug', spots: [at(0)], wires: [] },
  {
    id: 'speed',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'coil',
    spots: [at(-2)],
    wires: [
      ['GN', 'SIG'],
      ['WH/BU', 'GND'],
    ],
    screened: true,
  },
  {
    id: 'starter',
    kind: 'actuator',
    shape: 'eyelet',
    symbol: 'motor',
    spots: [at(1), at(3)],
    wires: [
      ['RD', 'B+'],
      ['BK/RD', 'CTL'],
      ['BK', 'E'],
    ],
    gauge: 35,
  },
  { id: 'feed', kind: 'supply', shape: 'plug', symbol: 'plug', spots: [at(5)], wires: [['RD', '12 V']], fuse: '30 A' },
];
const cables: Device = { ...devices[3], id: 'cables', wires: [['OG', 'DC+'], ['OG', 'DC−']], gauge: 50, highVoltage: true }; // prettier-ignore

describe('pinsOf', () => {
  const pins = pinsOf(devices);

  it('puts sensors on the first plug of the unit, and the rest on the second', () => {
    expect(pins.get('speed')?.map(({ unitPin }) => unitPin)).toEqual(['X1.1', 'X1.2']);
    expect(pins.get('feed')?.map(({ unitPin }) => unitPin)).toEqual(['X2.2']);
  });

  it('ends high voltage on screws of its own, apart from the plugs', () => {
    const both = pinsOf([...devices, cables]);
    expect(both.get('cables')?.map(({ unitPin }) => unitPin)).toEqual(['X3.1', 'X3.2']);
    expect(both.get('feed')?.map(({ unitPin }) => unitPin)).toEqual(['X2.2']);
  });

  it('leads battery cables and engine metal past the unit, and keeps the wires beside a cable thin', () => {
    expect(pins.get('starter')).toMatchObject([
      { pin: 1, unitPin: null, gauge: 35 },
      { pin: 2, unitPin: 'X2.1', gauge: 0.5 },
      { pin: 3, unitPin: null, gauge: 0.5 },
    ]);
  });
});

describe('the wiring diagram', () => {
  const layout = layoutDiagram(devices, 900);
  const boxOf = (id: string) => layout.boxes.find(({ device }) => device.id === id) ?? layout.boxes[0];

  it('has the sensors on the left, the unit in the middle and the rest on the right', () => {
    expect(layout.width).toBe(900);
    expect(boxOf('unit').x + boxOf('unit').width / 2).toBe(450);
    expect(boxOf('speed').x).toBeLessThan(100);
    expect(boxOf('starter').x).toBeGreaterThan(600);
  });

  it('keeps the boxes apart, and every wire at the height of its box', () => {
    expect(boxOf('feed').y).toBeGreaterThan(boxOf('starter').y + boxOf('starter').height);
    for (const { device, y } of layout.lines) {
      const box = boxOf(device.id);
      expect(y).toBeGreaterThan(box.y);
      expect(y).toBeLessThan(box.y + box.height);
    }
  });

  it('never gets too narrow to read', () => expect(layoutDiagram(devices, 300).width).toBeGreaterThan(700));

  it('draws wires in their colors, with fuse, screen, battery and engine metal', () => {
    const drawing = drawDiagram(layout);
    const texts = [...drawing.querySelectorAll('text')].map(({ textContent }) => textContent);
    expect(texts).toEqual(expect.arrayContaining(['X1', 'X2', 'WH/BU 0.5', 'RD 35', '30 A', 'B+', '2  GND', 'CTL  1']));
    expect(drawing.querySelectorAll('[data-device=speed] .dashed')).toHaveLength(1);
    expect(drawing.querySelectorAll('[data-device=starter] circle')).toHaveLength(1);
    const [main, stripe] = colorsOf('WH/BU');
    expect(drawing.querySelector(`[data-device=speed] [stroke="${stripe}"]`)).not.toBeNull();
    expect(main).not.toBe(stripe);
  });

  it('marks the screws for high voltage above their first cable', () => {
    const high = layoutDiagram([...devices, cables], 900);
    const mark = [...drawDiagram(high).querySelectorAll('.plug')].find(({ textContent }) => textContent === 'X3');
    const above = Number(mark?.getAttribute('y'));
    const heights = high.lines.filter(({ device }) => device.kind !== 'sensor').map(({ y }) => y);
    expect(above).toBeGreaterThan(heights[heights.length - 3]);
    expect(above).toBeLessThan(heights[heights.length - 2]);
    expect(drawDiagram(layout).textContent).not.toContain('X3');
  });

  it('shows no battery if nothing is joined to it', () => {
    const sensors = layoutDiagram(devices.slice(0, 2), 900);
    expect(sensors.battery).toBeNull();
    expect(drawDiagram(sensors).querySelectorAll('circle')).toHaveLength(0);
  });
});

describe('placeBalloons', () => {
  it('splits the numbers over two columns, in reach of a finger and on the sheet', () => {
    const many = Array.from({ length: 9 }, (_, i) => ({ ...devices[1], id: `s${i}`, spots: [at(i)] as const }));
    const balloons = placeBalloons(many, (spot) => ({ x: spot.at[0] * 10, y: 95 }), 260);
    for (const side of [-1, 1]) {
      const column = balloons.filter((balloon) => balloon.side === side);
      expect(column.length).toBeGreaterThan(3);
      expect(column[0].y).toBeGreaterThanOrEqual(ROW / 2);
      expect(column[column.length - 1].y).toBeLessThanOrEqual(260 - ROW / 2);
      column.slice(1).forEach(({ y }, i) => expect(y - column[i].y).toBeGreaterThanOrEqual(ROW));
    }
    expect(balloons.filter(({ side }) => side < 0).map(({ number }) => number)).toEqual([1, 2, 3, 4, 5]);
  });
});

describe('devices in 3D', () => {
  const wiring = { scale: 1, devices } as unknown as WiringDefinition;
  const assembly = { engine: { wiring }, part: () => ({}) } as unknown as Viewer['assembly'];
  /** Ten pixels for one unit. */
  const project: Viewer['project'] = (_part, [x, y]) => ({ x: x * 100, y: -y * 100 });

  it('finds the one under a finger, or none', () => {
    expect(deviceAt({ assembly, project }, 310, 0)).toBe('starter');
    expect(deviceAt({ assembly, project }, 400, 0)).toBeNull();
  });

  it('knows where each one is, a little above its foot', () => {
    expect(spotOf(assembly, 'feed')).toEqual({ middle: [5, 0.12, 0], out: [0, 2, 0], hiddenBy: [] });
    expect(spotOf(assembly, 'nothing')).toBeNull();
  });

  it('works on an engine without a harness', () => {
    const plain = { engine: {}, part: () => undefined } as unknown as Viewer['assembly'];
    expect(deviceAt({ assembly: plain, project }, 0, 0)).toBeNull();
    expect(spotOf(plain, 'feed')).toBeNull();
    expect(() => deviceText(text, 'feed')).toThrow('No text');
  });
});

describe('geometry of a harness', () => {
  it('ribs a conduit between two radii', () => {
    const p = Kit.conduit([[0, 0, 0], [0, 0, 1]], 0.1, 0.05).getAttribute('position').array; // prettier-ignore
    const radii = Array.from({ length: p.length / 3 }, (_, i) => Math.hypot(p[i * 3], p[i * 3 + 1]));
    expect(Math.max(...radii)).toBeCloseTo(0.1);
    expect(Math.min(...radii)).toBeCloseTo(0.08);
  });

  it('stands every body on its foot', () => {
    for (const shape of [
      'thread',
      'pressure',
      'flange',
      'knock',
      'plug',
      'round',
      'box',
      'ecu',
      'cabinet',
      'head',
      'eyelet',
      'pickup',
      'probe',
    ] as const) {
      // prettier-ignore
      const pieces = bodyOf(shape).pieces.flatMap(([, ...each]) => each.flat());
      const highest = Math.max(
        ...pieces.map((piece) => {
          piece.computeBoundingBox();
          return piece.boundingBox?.max.y ?? 0;
        }),
      );
      expect(pieces.length, shape).toBeGreaterThan(1);
      expect(highest, shape).toBeGreaterThan(0.05);
    }
  });
});
