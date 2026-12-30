import type { Device, Spot, WiringDefinition } from '../../modeling/wiring';
import { dims } from './dims';

/** One for every cylinder. */
const each = (spot: (z: number) => Spot): Device['spots'] => dims.bores.map(spot) as unknown as Device['spots'];

const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'cabinet',
    symbol: 'plug',
    spots: [{ at: [-0.35, 1.3, 2.22], out: [0, 0, 1], turn: 180 }],
    wires: [],
  },
  {
    id: 'speed',
    kind: 'sensor',
    shape: 'pickup',
    symbol: 'coil',
    spots: [
      {
        at: [1.44, 0.1, -3.17],
        out: [1, 0.1, 0],
        lead: [
          [1.62, 0.12, -2.95],
          [1.5, 0.12, -2.7],
          [1.42, 0.14, -2.4],
          [1.37, 0.14, -2.1],
        ],
      },
      {
        at: [1.41, 0.34, -3.17],
        out: [1, 0.25, 0],
        lead: [
          [1.62, 0.38, -2.95],
          [1.5, 0.26, -2.7],
          [1.42, 0.17, -2.4],
          [1.37, 0.14, -2.0],
        ],
      },
    ],
    wires: [
      ['BN', '24 V'],
      ['BK', 'SIG'],
      ['BU', 'GND'],
    ],
    screened: true,
  },
  {
    id: 'exhaust',
    kind: 'sensor',
    shape: 'none',
    symbol: 'thermocouple',
    spots: each((z) => ({
      at: [0.8, 5.98, z],
      out: [0, 0.3, 1],
      lead: [
        [0.72, 5.98, z + 0.24],
        [0.6, 5.6, z + 0.28],
        [0.5, 5.1, z + 0.26],
        [0.48, 4.92, z + 0.24],
      ],
    })),
    wires: [
      ['GN', '+'],
      ['WH', '−'],
    ],
  },
  {
    id: 'water',
    kind: 'sensor',
    shape: 'head',
    symbol: 'thermistor',
    spots: each((z) => ({
      at: [0.31, 5.2, z],
      out: [1, 0, 0],
      lead: [
        [0.5, 5.0, z + 0.12],
        [0.48, 4.92, z + 0.16],
      ],
    })),
    wires: [
      ['RD', 'EXC'],
      ['WH', 'SIG'],
      ['WH', 'GND'],
    ],
  },
  {
    id: 'bearing',
    kind: 'sensor',
    shape: 'head',
    symbol: 'thermistor',
    spots: [
      {
        at: [1.32, -0.62, -1.7],
        out: [1, 0, 0],
        lead: [
          [1.6, -0.3, -1.68],
          [1.45, 0.05, -1.66],
          [1.37, 0.14, -1.6],
        ],
      },
    ],
    wires: [
      ['RD', 'EXC'],
      ['WH', 'SIG'],
      ['WH', 'GND'],
    ],
  },
  {
    id: 'oil',
    kind: 'sensor',
    shape: 'head',
    symbol: 'pressure',
    spots: [
      {
        at: [1.5, -0.4, 1.3],
        out: [1, 0, 0],
        lead: [
          [1.62, -0.12, 1.3],
          [1.45, 0.08, 1.28],
          [1.37, 0.14, 1.2],
        ],
      },
    ],
    wires: [
      ['RD', '24 V'],
      ['BU', 'SIG'],
    ],
    screened: true,
  },
  {
    id: 'mist',
    kind: 'sensor',
    shape: 'box',
    symbol: 'optical',
    spots: [
      {
        at: [1.16, 1.12, 1.02],
        out: [1, 0.16, 0],
        turn: 90,
        lead: [
          [1.3, 0.7, 1.0],
          [1.36, 0.3, 0.95],
          [1.37, 0.14, 0.85],
        ],
      },
    ],
    wires: [
      ['BN', '24 V'],
      ['GN', 'SIG'],
      ['BU', 'GND'],
    ],
  },
  {
    id: 'scavenge',
    kind: 'sensor',
    shape: 'head',
    symbol: 'pressure',
    spots: [
      {
        at: [1.1, 3.95, 1.62],
        out: [0, 1, 0],
        lead: [
          [0.8, 4.2, 1.6],
          [0.6, 4.5, 1.5],
          [0.5, 4.88, 1.4],
        ],
      },
    ],
    wires: [
      ['RD', '24 V'],
      ['BU', 'SIG'],
    ],
    screened: true,
  },
  {
    id: 'fire',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: each((z) => ({
      at: [-1.2, 3.12, z],
      out: [-0.94, 0.33, 0],
      lead: [
        [-1.42, 3.36, z + 0.06],
        [-1.36, 3.44, z + 0.1],
      ],
    })),
    wires: [
      ['YE', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'turbo',
    kind: 'sensor',
    shape: 'pickup',
    symbol: 'coil',
    spots: [
      {
        at: [2.36, 5, 0.1],
        out: [1, 0, 0],
        lead: [
          [2.6, 4.7, 0.3],
          [2.4, 4.2, 0.95],
          [1.9, 4.0, 1.2],
          [1.2, 4.0, 1.3],
          [0.7, 4.4, 1.25],
          [0.5, 4.88, 1.15],
        ],
      },
    ],
    wires: [
      ['GN', 'SIG'],
      ['WH', 'SIG'],
      ['BK', 'SHD'],
    ],
    screened: true,
  },
  {
    id: 'rack',
    kind: 'sensor',
    shape: 'round',
    symbol: 'slider',
    spots: [
      {
        at: [-0.9, 4.15, 1.97],
        out: [0, 0, 1],
        lead: [
          [-0.9, 3.95, 2.3],
          [-0.7, 3.6, 2.3],
          [-0.42, 3.4, 2.27],
        ],
      },
    ],
    wires: [
      ['RD', '24 V'],
      ['BU', 'SIG'],
    ],
    screened: true,
  },
  {
    id: 'startair',
    kind: 'actuator',
    shape: 'round',
    symbol: 'solenoid',
    spots: [
      {
        at: [-0.4, 4.8, 2.6],
        out: [-0.2, -0.33, 0.92],
        lead: [
          [-0.42, 4.4, 2.78],
          [-0.4, 4.2, 2.5],
          [-0.4, 4.0, 2.28],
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
    id: 'blowers',
    kind: 'actuator',
    shape: 'round',
    symbol: 'motor',
    spots: [
      {
        at: [1.84, 3.6, -0.75],
        out: [1, 0, 0],
        lead: [
          [2.05, 3.3, -0.9],
          [1.7, 2.9, -1.05],
          [1.2, 2.72, -1.1],
          [1.02, 2.4, -1.12],
          [1.14, 1.9, -1.15],
          [1.2, 1.2, -1.15],
          [1.3, 0.6, -1.15],
          [1.37, 0.14, -1.1],
        ],
      },
      {
        at: [1.84, 3.6, -1.55],
        out: [1, 0, 0],
        lead: [
          [2.05, 3.3, -1.4],
          [1.7, 2.9, -1.25],
          [1.2, 2.72, -1.2],
          [1.02, 2.4, -1.2],
          [1.14, 1.9, -1.21],
          [1.2, 1.2, -1.21],
          [1.3, 0.6, -1.21],
          [1.37, 0.14, -1.16],
        ],
      },
    ],
    wires: [
      ['BN', '440 V AC'],
      ['BK', '440 V AC'],
      ['GY', '440 V AC'],
      ['GN/YE', 'E'],
    ],
    gauge: 10,
  },
  {
    id: 'turning',
    kind: 'actuator',
    shape: 'round',
    symbol: 'motor',
    spots: [
      {
        at: [1.7, 0.4, -3.1],
        out: [1, 0, 0],
        lead: [
          [1.8, 0.3, -2.8],
          [1.55, 0.2, -2.5],
          [1.37, 0.14, -2.1],
        ],
      },
    ],
    wires: [
      ['BN', '440 V AC'],
      ['BK', '440 V AC'],
      ['GY', '440 V AC'],
      ['GN/YE', 'E'],
      ['WH', 'SIG'],
      ['WH', 'SIG'],
    ],
    gauge: 2.5,
  },
  {
    id: 'vehicle',
    kind: 'supply',
    shape: 'round',
    symbol: 'plug',
    spots: [
      {
        at: [0.35, 1.3, 2.22],
        out: [0, 0, 1],
        lead: [
          [0.35, 1.0, 2.55],
          [0.15, 0.7, 2.42],
          [-0.1, 0.62, 2.36],
        ],
      },
    ],
    wires: [
      ['RD', '24 V'],
      ['BK', 'GND'],
      ['OG/BK', 'CAN H'],
      ['OG/BN', 'CAN L'],
    ],
    gauge: 2.5,
    fuse: '16 A',
  },
] as const satisfies readonly Device[];

export type ShipDevice = (typeof devices)[number]['id'];

/** Cable trays from the monitoring cabinet: up the front to the cylinder covers, and low along the exhaust side. */
export const wiring: WiringDefinition = {
  scale: 0.4,
  cover: { finish: 'rubber' },
  view: [40, 20],
  runs: [
    {
      r: 0.034,
      path: [
        [-0.35, 0.88, 2.33],
        [-0.2, 0.66, 2.36],
        [0.2, 0.62, 2.36],
        [0.9, 0.55, 2.36],
        [1.25, 0.4, 2.32],
        [1.36, 0.2, 2.15],
        [1.37, 0.14, 1.8],
        [1.37, 0.14, -2.2],
      ],
    },
    {
      r: 0.034,
      path: [
        [-0.35, 0.88, 2.33],
        [-0.45, 0.66, 2.38],
        [-0.75, 0.75, 2.36],
        [-0.84, 1.1, 2.3],
        [-0.82, 1.7, 2.28],
        [-0.6, 2.05, 2.28],
        [-0.42, 2.4, 2.28],
        [-0.4, 3.0, 2.24],
        [-0.4, 4.05, 2.24],
        [-0.34, 4.35, 2.16],
        [0.1, 4.55, 2.12],
        [0.42, 4.75, 2.05],
        [0.48, 4.9, 1.9],
        [0.48, 4.92, -1.5],
      ],
    },
    {
      r: 0.028,
      path: [
        [-0.41, 3.3, 2.25],
        [-0.8, 3.38, 2.27],
        [-1.2, 3.44, 2.24],
        [-1.36, 3.46, 2.1],
        [-1.36, 3.46, 1.8],
        [-1.36, 3.46, -1.62],
      ],
    },
  ],
  devices,
};
