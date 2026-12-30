import type { Device, WiringDefinition } from '../../modeling/wiring';

const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'box',
    symbol: 'plug',
    spots: [{ at: [0, 1.4, 3.87], out: [0, 0, 1], turn: 0 }],
    wires: [],
  },
  {
    id: 'tacho',
    kind: 'sensor',
    shape: 'round',
    symbol: 'generator',
    spots: [
      {
        at: [1.05, 1.62, 3.87],
        out: [0, 0, 1],
        lead: [
          [1.0, 1.5, 4.28],
          [0.85, 1.38, 4.05],
        ],
      },
    ],
    wires: [
      ['GN', '24 V AC'],
      ['WH', '24 V AC'],
      ['BN', '24 V AC'],
    ],
  },
  {
    id: 'coolant',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [
      {
        at: [1.7, 2.45, 2.5],
        out: [-0.71, 0.71, 0],
        lead: [
          [1.35, 3.0, 2.6],
          [0.95, 2.95, 2.6],
          [0.6, 2.75, 2.45],
          [0.42, 2.7, 2.3],
        ],
      },
      {
        at: [-1.7, 2.45, 2.5],
        out: [0.71, 0.71, 0],
        lead: [
          [-1.35, 3.0, 2.6],
          [-0.95, 2.95, 2.6],
          [-0.4, 2.8, 2.35],
          [0.1, 2.72, 2.2],
          [0.42, 2.7, 2.15],
        ],
      },
    ],
    wires: [
      ['BU', 'SIG'],
      ['BK', 'GND'],
    ],
  },
  {
    id: 'oil',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'pressure',
    spots: [
      {
        at: [-1.66, 0.6, 0],
        out: [-0.4, 1, 0],
        lead: [
          [-1.95, 0.9, 0.2],
          [-1.82, 0.5, 0.4],
          [-1.36, 0.32, 0.5],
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
    shape: 'thread',
    symbol: 'thermistor',
    spots: [
      {
        at: [-1.02, -0.9, 1.2],
        out: [-0.83, -0.55, 0],
        lead: [
          [-1.5, -0.85, 1.25],
          [-1.42, -0.3, 1.3],
          [-1.34, 0.32, 1.3],
        ],
      },
    ],
    wires: [
      ['YE', 'SIG'],
      ['BK', 'GND'],
    ],
  },
  {
    id: 'oillevel',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'switch',
    spots: [
      {
        at: [1.02, -0.9, 1.2],
        out: [0.83, -0.55, 0],
        lead: [
          [1.5, -0.85, 1.25],
          [1.42, -0.3, 1.3],
          [1.34, 0.32, 1.3],
        ],
      },
    ],
    wires: [
      ['WH', 'SIG'],
      ['BK', 'GND'],
    ],
  },
  {
    id: 'exhaust',
    kind: 'sensor',
    shape: 'probe',
    symbol: 'thermocouple',
    spots: [
      {
        at: [2.68, 1.25, -2.9],
        out: [0.8, 0.1, 0.6],
        lead: [
          [3.0, 0.9, -2.6],
          [2.3, 0.55, -2.75],
          [1.7, 0.36, -2.75],
          [1.34, 0.32, -2.7],
        ],
      },
      {
        at: [-2.74, 1.25, -2.9],
        out: [-0.8, 0.1, 0.6],
        lead: [
          [-3.0, 0.9, -2.6],
          [-2.3, 0.55, -2.75],
          [-1.7, 0.36, -2.75],
          [-1.34, 0.32, -2.7],
        ],
      },
    ],
    wires: [
      ['GN', '+'],
      ['WH', '−'],
    ],
  },
  {
    id: 'stop',
    kind: 'actuator',
    shape: 'round',
    symbol: 'solenoid',
    spots: [
      {
        at: [0, 1.61, -1.81],
        out: [0, 1, 0],
        lead: [
          [0.4, 2.02, -1.86],
          [0.6, 2.3, -1.95],
          [0.58, 2.68, -2.0],
          [0.42, 2.74, -1.95],
        ],
      },
    ],
    wires: [
      ['RD', '24 V'],
      ['BK', 'GND'],
    ],
    gauge: 1.5,
  },
  {
    id: 'heater',
    kind: 'actuator',
    shape: 'eyelet',
    symbol: 'heater',
    spots: [
      {
        at: [1.05, 2.79, 1.6],
        out: [-0.67, 0.74, 0],
        lead: [
          [0.82, 2.95, 1.55],
          [0.6, 2.78, 1.45],
          [0.42, 2.7, 1.35],
        ],
      },
      {
        at: [-1.05, 2.79, 1.6],
        out: [0.67, 0.74, 0],
        lead: [
          [-0.82, 2.95, 1.55],
          [-0.35, 2.78, 1.45],
          [0.1, 2.7, 1.4],
          [0.42, 2.7, 1.3],
        ],
      },
    ],
    wires: [
      ['OG', 'CTL'],
      ['BK', 'E'],
    ],
    gauge: 6,
  },
  {
    id: 'starter',
    kind: 'actuator',
    shape: 'eyelet',
    symbol: 'motor',
    spots: [
      {
        at: [1.875, -0.52, -2.26],
        out: [0, 0, 1],
        lead: [
          [1.92, -0.3, -2.0],
          [1.75, 0.05, -1.8],
          [1.45, 0.28, -1.6],
          [1.34, 0.32, -1.5],
        ],
      },
    ],
    wires: [
      ['RD', 'B+'],
      ['BK/RD', 'CTL'],
      ['BK', 'E'],
    ],
    gauge: 70,
  },
  {
    id: 'vehicle',
    kind: 'supply',
    shape: 'round',
    symbol: 'plug',
    spots: [
      {
        at: [-1.05, 1.62, 3.87],
        out: [0, 0, 1],
        lead: [
          [-1.0, 1.5, 4.28],
          [-0.85, 1.38, 4.05],
        ],
      },
    ],
    wires: [
      ['RD', '24 V'],
      ['BK', 'GND'],
      ['GY', 'SIG'],
      ['BU', 'SIG'],
      ['YE', 'SIG'],
      ['WH', 'SIG'],
      ['GN', 'SIG'],
    ],
    gauge: 4,
    fuse: '50 A',
  },
] as const satisfies readonly Device[];

export type TankDevice = (typeof devices)[number]['id'];

const side = (x: number) =>
  [[0.3, 1.38, 3.97], [0.8, 1.36, 4.0], [1.35, 1.36, 4.0], [1.9, 1.3, 3.97], [2.14, 1.1, 3.8], [1.98, 0.85, 3.4], [1.94, 0.82, 3.05], [1.86, 0.7, 2.75], [1.78, 0.48, 2.45], [1.5, 0.31, 2.2], [1.37, 0.31, 1.9], [1.37, 0.31, -2.8]].map(([a, y, z]) => [a * x, y, z] as const); // prettier-ignore

/** All wires end in a junction box at the front, because nothing on this engine is controlled by a computer. */
export const wiring: WiringDefinition = {
  scale: 0.7,
  cover: { finish: 'rubber' },
  view: [35, 17],
  runs: [
    { r: 0.045, path: side(1) },
    { r: 0.04, path: side(-1) },
    {
      r: 0.036,
      path: [
        [0.08, 1.56, 4.03],
        [0.1, 1.74, 3.99],
        [0.14, 1.97, 3.7],
        [0.2, 2.5, 3.5],
        [0.3, 2.85, 3.1],
        [0.42, 2.76, 2.5],
        [0.42, 2.76, 2.2],
        [0.42, 2.76, -2.1],
      ],
    },
  ],
  devices,
};
