import type { Device, Spot, WiringDefinition } from '../../modeling/wiring';
import { dims } from './dims';

/** One probe for each cylinder, in the wall of the manifold on -X. */
const probe = (z: number): Spot => ({
  at: [-0.863, 1.56, z + 0.14],
  out: [-1, 0.5, 0],
  lead: [[-1, 1.67, z + 0.12], [-0.93, 1.71, z + 0.06], [-0.9, 1.7, Math.max(z, -1.68)]], // prettier-ignore
});
const [first, ...others] = dims.cylinders;

const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'cabinet',
    symbol: 'plug',
    spots: [{ at: [-0.43, 2.84, 4.795], out: [0, 0, 1], turn: -90 }], // prettier-ignore
    wires: [],
  },
  {
    id: 'exhaust',
    kind: 'sensor',
    shape: 'probe',
    symbol: 'thermocouple',
    spots: [probe(first), ...others.map(probe)],
    wires: [
      ['YE', '+'],
      ['BN', '−'],
    ],
  },
  {
    id: 'overspeed',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'switch',
    spots: [{ at: [0.56, 3.165, 4.79], out: [0, -1, 0], lead: [[0.5, 3.02, 4.83], [0.3, 3.08, 4.83], [0.1, 3.11, 4.82], [-0.4, 3.11, 4.82], [-0.68, 3.08, 4.85], [-0.8, 2.84, 4.87]] }], // prettier-ignore
    wires: [
      ['OG', 'SIG'],
      ['BK', 'GND'],
    ],
  },
  {
    id: 'oil',
    kind: 'sensor',
    shape: 'pressure',
    symbol: 'pressure',
    spots: [{ at: [-1.23, -0.1, 5.04], out: [-1, 0, 0], lead: [[-1.4, -0.06, 4.94], [-1.26, -0.01, 4.82], [-1.05, 0, 4.76], [-0.9, 0.02, 4.8]] }], // prettier-ignore
    wires: [
      ['GY', 'SIG'],
      ['BK', 'GND'],
    ],
  },
  {
    id: 'oiltemp',
    kind: 'sensor',
    shape: 'head',
    symbol: 'thermistor',
    spots: [{ at: [-0.94, -0.28, 4.2], out: [-1, 0, 0], lead: [[-1.08, -0.27, 4.5], [-1.06, -0.2, 4.68], [-0.98, 0, 4.76], [-0.9, 0.22, 4.8]] }], // prettier-ignore
    wires: [
      ['BU', 'SIG'],
      ['BK', 'GND'],
    ],
  },
  {
    id: 'water',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'switch',
    spots: [{ at: [-0.865, 1.845, 4.84], out: [0, 1, 0], lead: [[-0.87, 2.02, 4.82], [-0.885, 2.1, 4.72], [-0.885, 2.14, 4.66]] }], // prettier-ignore
    wires: [
      ['VT', 'SIG'],
      ['BK', 'GND'],
    ],
  },
  {
    id: 'genair',
    kind: 'sensor',
    shape: 'head',
    symbol: 'thermistor',
    spots: [
      {
        at: [-0.45, 0.87, -4.2],
        out: [-1, 0, 0],
        lead: [
          [-0.72, 0.8, -4],
          [-0.86, 0.62, -3.96],
          [-0.92, 0.48, -3.98],
        ],
      },
    ],
    wires: [
      ['WH/BU', 'SIG'],
      ['BK', 'GND'],
    ],
  },
  {
    id: 'genbearing',
    kind: 'sensor',
    shape: 'head',
    symbol: 'thermistor',
    spots: [
      {
        at: [-0.2, 0.1, -5.5],
        out: [0, 0, -1],
        lead: [
          [-0.42, 0.18, -5.58],
          [-0.68, 0.28, -5.54],
          [-0.83, 0.34, -5.46],
          [-0.85, 0.35, -5.2],
        ],
      },
    ],
    wires: [
      ['WH/GN', 'SIG'],
      ['BK', 'GND'],
    ],
  },
  {
    id: 'shunt',
    kind: 'sensor',
    shape: 'eyelet',
    symbol: 'divider',
    spots: [
      {
        at: [-1.185, -0.715, -3.96],
        out: [-0.87, 0.5, 0],
        lead: [
          [-1.2, -0.55, -3.82],
          [-1.12, -0.2, -3.78],
          [-1.04, 0.2, -3.8],
          [-0.94, 0.46, -3.84],
        ],
      },
    ],
    wires: [
      ['RD/WH', '+'],
      ['BU/WH', '−'],
    ],
  },
  {
    id: 'tacho',
    kind: 'sensor',
    shape: 'round',
    symbol: 'generator',
    spots: [{ at: [0, 0, 5.088], out: [0, 0, 1], lead: [[-0.04, 0.05, 5.22], [-0.14, 0.14, 5.2], [-0.3, 0.2, 5.13], [-0.6, 0.25, 5.08], [-0.84, 0.26, 5.06], [-0.9, 0.26, 4.96], [-0.9, 0.28, 4.8]] }], // prettier-ignore
    wires: [
      ['GN', '20 V AC'],
      ['WH', '20 V AC'],
    ],
  },
  {
    id: 'horn',
    kind: 'actuator',
    shape: 'none',
    symbol: 'coil',
    spots: [{ at: [0.05, 2.92, 4.79], out: [0, 0, 1] }], // prettier-ignore
    wires: [
      ['RD/BK', 'CTL'],
      ['BK', 'GND'],
    ],
    gauge: 1.5,
  },
  {
    id: 'boat',
    kind: 'supply',
    shape: 'round',
    symbol: 'plug',
    spots: [{ at: [0.05, 2.74, 4.795], out: [0, 0, 1], lead: [[0.0, 2.68, 4.92], [-0.12, 2.62, 4.86], [-0.5, 2.612, 4.84], [-0.76, 2.66, 4.86], [-0.82, 2.82, 4.86]] }], // prettier-ignore
    wires: [
      ['RD', '24 V'],
      ['BK', 'GND'],
      ['GN', '20 V AC'],
      ['WH', '20 V AC'],
      ['RD/WH', '+'],
      ['BU/WH', '−'],
      ['OG/BK', 'CTL'],
    ],
    gauge: 1.5,
    fuse: '10 A',
  },
] as const satisfies readonly Device[];

export type SubmarineDevice = (typeof devices)[number]['id'];

/** All wires end in an alarm panel beside the gauges. It warns the crew, but nothing in it controls the engine. */
export const wiring: WiringDefinition = {
  scale: 0.28,
  cover: { finish: 'rubber' },
  view: [-48, 14],
  // prettier-ignore
  runs: [
    // From the panel around the corner and along the side, above the exhaust manifold, to the generator
    { r: 0.03, path: [[-0.74, 2.84, 4.865], [-0.84, 2.82, 4.85], [-0.9, 2.7, 4.76], [-0.9, 2.5, 4.68], [-0.9, 2.2, 4.6], [-0.9, 1.9, 4.4], [-0.9, 1.73, 4.1], [-0.9, 1.7, 3.8], [-0.9, 1.7, 1], [-0.9, 1.7, -1.7]] },
    { r: 0.024, path: [[-0.9, 1.7, -1.7], [-0.905, 1.67, -1.95], [-0.93, 1.64, -2.15], [-0.93, 1.45, -2.65], [-0.9, 1.2, -2.85], [-0.9, 0.9, -3.1], [-0.92, 0.6, -3.4], [-0.96, 0.48, -3.8], [-0.94, 0.47, -3.95], [-0.87, 0.42, -4.5], [-0.85, 0.36, -4.9], [-0.85, 0.35, -5.3]] },
    // Down the corner to the oil strainer and the pumps
    { r: 0.022, path: [[-0.9, 2.5, 4.69], [-0.885, 2.2, 4.66], [-0.885, 1.4, 4.66], [-0.9, 1.05, 4.72], [-0.9, 0.7, 4.8], [-0.9, 0.2, 4.8], [-0.9, 0, 4.8]] },
  ],
  devices,
};
