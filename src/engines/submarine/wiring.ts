import type { Device, Spot, WiringDefinition } from '../../modeling/wiring';
import { dims } from './dims';

/** One probe for each cylinder, in the manifold on -X. */
const probe = (z: number): Spot => ({
  at: [-0.565, 1.297, z - 0.17],
  out: [0.15, 1, 0],
  lead: [
    [-0.6, 1.46, z - 0.12],
    [-0.7, 1.4, z - 0.06],
    [-0.735, 1.35, Math.max(z, -1.48)],
  ],
});
const [first, ...others] = dims.cylinders;

const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'cabinet',
    symbol: 'plug',
    spots: [{ at: [-0.6, 1.5, 4.225], out: [0, 0, 1], turn: 0 }],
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
    spots: [
      {
        at: [-0.135, 0.6, 4.36],
        out: [-1, 0, 0],
        lead: [
          [-0.4, 0.62, 4.36],
          [-0.6, 0.66, 4.36],
          [-0.7, 0.72, 4.36],
        ],
      },
    ],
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
    spots: [
      {
        at: [-0.575, -0.42, 4.75],
        out: [-1, 0, 0],
        lead: [
          [-0.78, -0.4, 4.7],
          [-0.76, -0.32, 4.52],
          [-0.7, -0.22, 4.4],
        ],
      },
    ],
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
    spots: [
      {
        at: [-0.56, -0.48, 3.45],
        out: [-1, 0, 0],
        lead: [
          [-0.72, -0.48, 3.75],
          [-0.76, -0.47, 4.0],
          [-0.73, -0.4, 4.25],
          [-0.7, -0.28, 4.39],
        ],
      },
    ],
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
    spots: [
      {
        at: [-0.6, 1.297, -1.62],
        out: [0, 1, 0],
        lead: [
          [-0.64, 1.47, -1.6],
          [-0.72, 1.42, -1.55],
          [-0.735, 1.35, -1.48],
        ],
      },
    ],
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
        at: [-0.45, 0.87, -4.1],
        out: [-1, 0, 0],
        lead: [
          [-0.72, 0.8, -3.9],
          [-0.86, 0.62, -3.86],
          [-0.92, 0.48, -3.88],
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
        at: [-0.2, 0.1, -5.4],
        out: [0, 0, -1],
        lead: [
          [-0.42, 0.18, -5.48],
          [-0.68, 0.28, -5.44],
          [-0.83, 0.34, -5.36],
          [-0.85, 0.35, -5.1],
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
        at: [-1.185, -0.715, -3.86],
        out: [-0.87, 0.5, 0],
        lead: [
          [-1.2, -0.55, -3.72],
          [-1.12, -0.2, -3.68],
          [-1.04, 0.2, -3.7],
          [-0.94, 0.46, -3.74],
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
    spots: [
      {
        at: [0, 0, 4.575],
        out: [0, 0, 1],
        lead: [
          [-0.08, 0.12, 4.72],
          [-0.16, 0.34, 4.62],
          [-0.3, 0.47, 4.5],
          [-0.52, 0.47, 4.42],
          [-0.7, 0.52, 4.38],
        ],
      },
    ],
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
    spots: [{ at: [-0.92, 1.67, 4.28], out: [0, 0, 1] }],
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
    spots: [
      {
        at: [-0.92, 1.4, 4.225],
        out: [0, 0, 1],
        lead: [
          [-0.91, 1.3, 4.37],
          [-0.84, 1.17, 4.34],
          [-0.73, 1.12, 4.3],
        ],
      },
    ],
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
  runs: [
    // From the oil pump up the front
    {
      r: 0.022,
      path: [
        [-0.7, -0.3, 4.4],
        [-0.7, 0.1, 4.38],
        [-0.7, 0.75, 4.35],
        [-0.72, 1.05, 4.31],
        [-0.66, 1.15, 4.3],
        [-0.62, 1.21, 4.29],
      ],
    },
    // Along the exhaust manifold, around its riser and on to the generator
    {
      r: 0.03,
      path: [
        [-0.56, 1.21, 4.29],
        [-0.62, 1.15, 4.3],
        [-0.74, 1.16, 4.24],
        [-0.79, 1.27, 4.1],
        [-0.75, 1.35, 3.95],
        [-0.735, 1.35, 3.7],
        [-0.735, 1.35, 1.05],
        [-0.735, 1.35, -1.5],
      ],
    },
    {
      r: 0.024,
      path: [
        [-0.735, 1.35, -1.45],
        [-0.82, 1.28, -1.75],
        [-0.86, 1.05, -1.95],
        [-0.78, 0.8, -2.15],
        [-0.68, 0.62, -2.5],
        [-0.72, 0.52, -3.0],
        [-0.88, 0.48, -3.4],
        [-0.94, 0.47, -3.8],
        [-0.87, 0.42, -4.4],
        [-0.85, 0.36, -4.8],
        [-0.85, 0.35, -5.2],
      ],
    },
  ],
  devices,
};
