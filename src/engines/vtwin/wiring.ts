import type { Device, WiringDefinition } from '../../modeling/wiring';

const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'ecu',
    symbol: 'plug',
    spots: [{ at: [0, 1.08, -0.7], out: [0, 0, -1], turn: 0 }],
    wires: [],
  },
  {
    id: 'crank',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'coil',
    spots: [
      {
        at: [0.77, 0.31, -0.7],
        out: [0, 0, -1],
        turn: -90,
        lead: [
          [0.9, 0.55, -1.02],
          [0.86, 0.75, -0.85],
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
    id: 'map',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'pressure',
    spots: [
      {
        at: [0, 3.16, 0.42],
        out: [0, 1, 0],
        turn: 90,
        lead: [
          [0.02, 3.6, 0.2],
          [0, 3.42, -0.2],
        ],
      },
    ],
    wires: [
      ['RD/WH', '5 V'],
      ['YE/BU', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'throttle',
    kind: 'sensor',
    shape: 'plug',
    symbol: 'slider',
    spots: [
      {
        at: [0.32, 2.96, 0.7],
        out: [1, 0, 0],
        lead: [
          [0.62, 3.16, 0.62],
          [0.52, 3.52, 0.34],
          [0.15, 3.52, 0],
          [0, 3.38, -0.25],
        ],
      },
    ],
    wires: [
      ['RD/WH', '5 V'],
      ['VT', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'air',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [
      {
        at: [-0.25, 3.33, 0.95],
        out: [-0.2, 0.3, -0.9],
        lead: [
          [-0.3, 3.55, 0.35],
          [-0.1, 3.5, 0],
          [0, 3.38, -0.28],
        ],
      },
    ],
    wires: [
      ['BU/WH', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'engine',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [
      {
        at: [1.5, 2.5, -0.61],
        out: [0, 0, -1],
        lead: [
          [1.4, 2.3, -1.12],
          [1.0, 1.95, -1.05],
          [0.6, 1.78, -1.02],
          [0.25, 1.74, -0.93],
        ],
      },
    ],
    wires: [
      ['GN/YE', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'lambda',
    kind: 'sensor',
    shape: 'probe',
    symbol: 'lambda',
    spots: [
      {
        at: [2.52, 2.24, 0],
        out: [0.43, 0.85, -0.3],
        lead: [
          [2.6, 2.62, -0.5],
          [2.35, 2.2, -0.98],
          [1.9, 1.5, -1.05],
          [1.4, 1.0, -0.98],
          [0.86, 0.78, -0.85],
        ],
      },
      {
        at: [-2.52, 2.2, 0],
        out: [-0.5, 0.8, -0.3],
        lead: [
          [-2.7, 2.6, -0.5],
          [-2.55, 2.1, -1.0],
          [-2.3, 1.4, -1.06],
          [-1.95, 1.06, -1.0],
        ],
      },
    ],
    wires: [
      ['BK', 'SIG'],
      ['GY', 'GND'],
      ['WH', '12 V'],
      ['WH', 'CTL'],
    ],
  },
  {
    id: 'oil',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'switch',
    spots: [
      {
        at: [0.99, -0.03, -0.7],
        out: [0, 0, -1],
        lead: [
          [1.14, 0.2, -1.06],
          [1.14, 0.4, -0.98],
          [0.87, 0.76, -0.86],
        ],
      },
    ],
    wires: [
      ['GY', 'SIG'],
      ['BK', 'E'],
    ],
  },
  {
    id: 'gear',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'slider',
    spots: [
      {
        at: [-2.62, -0.1, 0.12],
        out: [-1, 0, 0],
        turn: 180,
        lead: [
          [-2.94, 0.1, 0.05],
          [-2.78, 0.2, -0.05],
        ],
      },
    ],
    wires: [
      ['RD/WH', '5 V'],
      ['PK', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'speed',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'hall',
    spots: [
      {
        at: [-2.62, 0.4, 0.3],
        out: [-1, 0, 0],
        turn: 180,
        lead: [
          [-2.95, 0.42, 0.1],
          [-2.78, 0.42, -0.2],
        ],
      },
    ],
    wires: [
      ['RD/WH', '5 V'],
      ['YE', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'injectors',
    kind: 'actuator',
    shape: 'none',
    symbol: 'solenoid',
    spots: [
      {
        at: [0.13, 3.28, -0.1],
        out: [0, 0, -1],
        lead: [
          [0.08, 3.32, -0.26],
          [0.02, 3.34, -0.3],
        ],
      },
      {
        at: [-0.13, 3.28, -0.1],
        out: [0, 0, -1],
        lead: [
          [-0.08, 3.32, -0.26],
          [-0.02, 3.34, -0.3],
        ],
      },
    ],
    wires: [
      ['RD/BK', '12 V'],
      ['BU', 'CTL'],
    ],
    gauge: 0.75,
  },
  {
    id: 'coil',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'spark',
    spots: [
      {
        at: [0, 2.49, -0.74],
        out: [0, -1, 0],
        lead: [
          [-0.02, 2.14, -0.92],
          [0.01, 2.0, -0.91],
        ],
      },
    ],
    wires: [
      ['RD', '12 V'],
      ['WH/BK', 'CTL'],
      ['WH/RD', 'CTL'],
    ],
    gauge: 1,
  },
  {
    id: 'idle',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [
      {
        at: [0, 3.34, 0.72],
        out: [0, 1, 0],
        lead: [
          [0.1, 3.62, 0.4],
          [0.08, 3.5, 0],
          [0, 3.36, -0.28],
        ],
      },
    ],
    wires: [
      ['OG', '+'],
      ['OG/BK', '−'],
      ['GN', '+'],
      ['GN/BK', '−'],
    ],
  },
  {
    id: 'starter',
    kind: 'actuator',
    shape: 'eyelet',
    symbol: 'motor',
    spots: [
      {
        at: [-2.35, 0.94, 0.16],
        out: [0, 0, 1],
        lead: [
          [-2.75, 0.95, 0.12],
          [-2.84, 0.9, -0.2],
          [-2.8, 0.88, -0.5],
        ],
      },
    ],
    wires: [
      ['RD', 'B+'],
      ['BK/RD', 'CTL'],
      ['BK', 'E'],
    ],
    gauge: 16,
  },
  {
    id: 'regulator',
    kind: 'supply',
    shape: 'box',
    symbol: 'generator',
    spots: [
      {
        at: [0.76, -0.54, -0.7],
        out: [0, 0, -1],
        turn: -90,
        lead: [
          [0.7, 0.05, -1.0],
          [0.7, 0.4, -1.06],
          [0.84, 0.74, -0.88],
        ],
      },
    ],
    // Its case is bolted to the engine, which is the way back for the current
    wires: [['RD', 'B+']],
    gauge: 4,
    fuse: '40 A',
  },
  {
    id: 'vehicle',
    kind: 'supply',
    shape: 'plug',
    symbol: 'plug',
    spots: [
      {
        at: [-1.1, 0.8, -1.3],
        out: [0, 1, 0],
        lead: [
          [-1.3, 1.12, -1.14],
          [-1.5, 1.05, -1.0],
        ],
      },
    ],
    wires: [
      ['RD', '12 V'],
      ['BK', 'GND'],
      ['OG/BK', 'CAN H'],
      ['OG/BN', 'CAN L'],
    ],
    gauge: 2.5,
    fuse: '20 A',
  },
] as const satisfies readonly Device[];

export type VTwinDevice = (typeof devices)[number]['id'];

/** The engine computer sits below the ignition coil. One arm goes through the V to the throttle body, two along the cases. */
export const wiring: WiringDefinition = {
  scale: 0.75,
  cover: { finish: 'plastic', pitch: 0.04 },
  view: [215, 20],
  runs: [
    {
      r: 0.028,
      path: [
        [0.27, 1.56, -0.82],
        [0.22, 1.7, -0.95],
        [0.03, 1.94, -0.97],
        [0, 2.08, -0.84],
        [0, 2.085, -0.68],
        [0, 2.1, -0.52],
        [0, 2.5, -0.42],
        [0, 3.2, -0.34],
        [0, 3.4, -0.25],
      ],
    },
    {
      r: 0.042,
      path: [
        [-0.27, 1.56, -0.82],
        [-0.32, 1.68, -0.95],
        [-0.62, 1.55, -1.02],
        [-1.0, 1.2, -1.02],
        [-1.5, 1.05, -1.0],
        [-1.95, 1.05, -1.0],
        [-2.45, 1.05, -0.95],
        [-2.75, 0.95, -0.7],
        [-2.8, 0.85, -0.45],
        [-2.78, 0.45, -0.25],
        [-2.78, 0.18, -0.05],
      ],
    },
    {
      r: 0.034,
      path: [
        [0.45, 1.56, -0.82],
        [0.55, 1.62, -0.98],
        [0.76, 1.4, -1.02],
        [0.86, 1.05, -0.92],
        [0.86, 0.72, -0.85],
      ],
    },
  ],
  devices,
};
