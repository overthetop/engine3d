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
        at: [2.488, 2.184, 3.895],
        out: [0, 0, 1],
        lead: [
          [2.47, 1.98, 4.22],
          [2.36, 1.72, 4.06],
          [2.12, 1.42, 3.99],
          [1.92, 1.3, 3.97],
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
          [0.66, 2.78, 2.45],
          [0.52, 2.7, 2.3],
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
          [0.52, 2.68, 2.15],
        ],
      },
    ],
    wires: [
      ['BU', 'SIG'],
      ['BK', 'GND'],
    ],
  },
  {
    id: 'boost',
    kind: 'sensor',
    shape: 'pressure',
    symbol: 'pressure',
    spots: [
      {
        at: [1.188, 2.849, -0.35],
        out: [0, 1, 0],
        lead: [
          [1.08, 3.3, -0.33],
          [0.82, 3.12, -0.3],
          [0.6, 2.82, -0.25],
          [0.52, 2.68, -0.15],
        ],
      },
    ],
    wires: [
      ['VT', 'SIG'],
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
        at: [-1.7, 0.46, 0],
        out: [-0.35, 1, 0],
        lead: [
          [-1.96, 0.88, 0.1],
          [-1.94, 0.62, 0.17],
          [-1.82, 0.51, 0.26],
        ],
      },
    ],
    wires: [
      ['GY', 'SIG'],
      ['BK', 'GND'],
    ],
  },
  {
    id: 'clogging',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'switch',
    spots: [
      {
        at: [-1.7, 0.46, -0.52],
        out: [-0.35, 1, 0],
        lead: [
          [-1.95, 0.8, -0.42],
          [-1.93, 0.6, -0.36],
          [-1.82, 0.51, -0.28],
        ],
      },
    ],
    wires: [
      ['OG', 'SIG'],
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
          [2.92, 1.02, -2.56],
          [2.5, 0.72, -2.56],
          [1.8, 0.4, -2.62],
          [1.36, 0.32, -2.6],
        ],
      },
      {
        at: [-2.74, 1.25, -2.9],
        out: [-0.8, 0.1, 0.6],
        lead: [
          [-2.92, 1.02, -2.56],
          [-2.5, 0.72, -2.56],
          [-1.8, 0.4, -2.62],
          [-1.36, 0.32, -2.6],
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
        at: [0, 1.36, -2.065],
        out: [0, 0, -1],
        lead: [
          [0.25, 1.48, -2.46],
          [0.6, 1.6, -2.5],
          [0.7, 1.95, -2.3],
          [0.66, 2.5, -2.05],
          [0.52, 2.68, -1.95],
        ],
      },
    ],
    wires: [
      ['RD', 'CTL'],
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
          [0.64, 2.8, 1.45],
          [0.52, 2.68, 1.35],
        ],
      },
      {
        at: [-1.05, 2.79, 1.6],
        out: [0.67, 0.74, 0],
        lead: [
          [-0.82, 2.95, 1.55],
          [-0.35, 2.78, 1.45],
          [0.1, 2.7, 1.4],
          [0.52, 2.68, 1.3],
        ],
      },
    ],
    wires: [
      ['OG', 'CTL'],
      ['BK', 'E'],
    ],
    gauge: 4,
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
    id: 'instruments',
    kind: 'supply',
    shape: 'round',
    symbol: 'plug',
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
      ['BU', 'SIG'],
      ['BU/WH', 'SIG'],
      ['VT', 'SIG'],
      ['GY', 'SIG'],
      ['OG', 'SIG'],
      ['YE', 'SIG'],
      ['WH/BK', 'SIG'],
      ['GN/YE', '+'],
      ['WH/GN', '−'],
      ['GN/BU', '+'],
      ['WH/BU', '−'],
      ['BK', 'GND'],
    ],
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
      ['BK/RD', 'CTL'],
      ['OG', 'CTL'],
      ['RD/BK', 'CTL'],
    ],
    gauge: 6,
    fuse: '50 A',
  },
] as const satisfies readonly Device[];

export type TankDevice = (typeof devices)[number]['id'];

const side = (x: number) =>
  [[0.3, 1.38, 3.97], [0.8, 1.36, 4.0], [1.35, 1.36, 4.0], [1.9, 1.3, 3.97], [2.14, 1.1, 3.8], [1.98, 0.85, 3.4], [1.94, 0.82, 3.05], [1.86, 0.7, 2.75], [1.78, 0.48, 2.45], [1.5, 0.31, 2.2], [1.37, 0.31, 1.9], [1.37, 0.31, -2.8]].map(([a, y, z]) => [a * x, y, z] as const); // prettier-ignore

/** All wires end in a junction box at the front, because no computer controls this engine. */
export const wiring: WiringDefinition = {
  scale: 0.7,
  cover: { finish: 'rubber' },
  view: [35, 17],
  runs: [
    {
      r: 0.03,
      path: [
        [-1.86, 0.7, 2.75],
        [-1.92, 0.6, 2.3],
        [-1.88, 0.53, 1.6],
        [-1.82, 0.5, 1.0],
        [-1.82, 0.5, -0.3],
      ],
    },
    { r: 0.045, path: side(1) },
    { r: 0.04, path: side(-1) },
    {
      r: 0.036,
      path: [
        [0.08, 1.56, 4.03],
        [0.1, 1.74, 3.99],
        [0.14, 1.97, 3.7],
        [0.2, 2.5, 3.5],
        [0.34, 2.85, 3.1],
        [0.5, 2.74, 2.6],
        [0.52, 2.68, 2.2],
        [0.52, 2.67, 1.5],
        [0.52, 2.67, -2.1],
      ],
    },
  ],
  devices,
};
