import type { Device, WiringDefinition } from '../../modeling/wiring';

/** Around everything that sits inside the inverter. */
const INSIDE = ['invertercover', 'invertercase', 'controlboard'];

const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'none',
    symbol: 'plug',
    spots: [{ at: [0.55, 1.77, 1.48], out: [0, 0, 1] }],
    wires: [],
  },
  {
    id: 'resolver',
    kind: 'sensor',
    shape: 'round',
    symbol: 'coil',
    spots: [
      {
        at: [0.18, 0.24, 1.57],
        out: [0, 0, 1],
        lead: [
          [0.32, 0.6, 1.98],
          [0.5, 1.0, 1.78],
          [0.58, 1.48, 1.7],
        ],
      },
    ],
    wires: [
      ['RD', 'EXC'],
      ['RD/WH', 'EXC'],
      ['YE', 'SIG'],
      ['BU', 'SIG'],
      ['BK', 'SIG'],
      ['GN', 'SIG'],
    ],
    screened: true,
  },
  {
    id: 'winding',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'thermistor',
    spots: [
      {
        at: [0.8, 0.7, 1.3],
        out: [0, 0, 1],
        turn: -45,
        lead: [
          [0.88, 1.05, 1.74],
          [0.82, 1.38, 1.62],
        ],
      },
    ],
    wires: [
      ['WH/BU', 'SIG'],
      ['WH/BN', 'GND'],
    ],
  },
  {
    id: 'oil',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [
      {
        at: [0.45, 1.25, -2.2],
        out: [0.2, 1, 0],
        lead: [
          [0.5, 1.76, -1.9],
          [0.75, 1.8, -1.4],
          [1.28, 1.7, -1.26],
          [1.27, 1.4, -0.98],
        ],
      },
    ],
    wires: [
      ['GY', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'coolant',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [
      {
        at: [0.08, 1.57, 1.2],
        out: [0, 0, 1],
        lead: [
          [0.24, 1.56, 1.74],
          [0.56, 1.56, 1.71],
        ],
      },
    ],
    wires: [
      ['BU/WH', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'current',
    kind: 'sensor',
    shape: 'none',
    symbol: 'hall',
    hiddenBy: INSIDE,
    spots: [
      { at: [-0.5, 1.5, 0.65], out: [0, 1, 0] },
      { at: [0, 1.5, 0.65], out: [0, 1, 0] },
      { at: [0.5, 1.5, 0.65], out: [0, 1, 0] },
    ],
    wires: [
      ['RD/WH', '5 V'],
      ['GN', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'module',
    kind: 'sensor',
    shape: 'none',
    symbol: 'thermistor',
    hiddenBy: INSIDE,
    spots: [
      { at: [-0.6, 1.68, 0.04], out: [0, 1, 0] },
      { at: [0, 1.68, 0.04], out: [0, 1, 0] },
      { at: [0.6, 1.68, 0.04], out: [0, 1, 0] },
    ],
    wires: [
      ['GY', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'voltage',
    kind: 'sensor',
    shape: 'none',
    symbol: 'divider',
    hiddenBy: INSIDE,
    spots: [{ at: [0.66, 1.81, -0.75], out: [0, 1, 0] }],
    wires: [
      ['RD/WH', '5 V'],
      ['GN', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'interlock',
    kind: 'sensor',
    shape: 'plug',
    symbol: 'switch',
    spots: [
      {
        at: [1.18, 1.76, -0.45],
        out: [0, 0, 1],
        lead: [
          [1.22, 1.62, 0.0],
          [1.24, 1.42, 0.1],
        ],
      },
    ],
    wires: [
      ['OG', 'SIG'],
      ['OG/BK', 'SIG'],
    ],
  },
  {
    id: 'park',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [
      {
        at: [1.05, 1.44, -1.97],
        out: [0, 0, -1],
        lead: [
          [1.06, 1.7, -2.12],
          [1.1, 1.78, -1.6],
          [1.32, 1.62, -1.26],
          [1.27, 1.4, -0.98],
        ],
      },
    ],
    wires: [
      ['WH/GN', '+'],
      ['WH/RD', '−'],
      ['RD/WH', '5 V'],
      ['YE', 'SIG'],
      ['BN', 'GND'],
    ],
    gauge: 1.5,
  },
  {
    id: 'oilpump',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [
      {
        at: [0.8, -1.52, -0.42],
        out: [1, 0, 0],
        lead: [
          [1.22, -1.45, -0.3],
          [1.18, -1.3, 0.1],
          [1.02, -1.1, 0.35],
        ],
      },
    ],
    wires: [
      ['RD', '12 V'],
      ['BK', 'GND'],
      ['VT', 'LIN'],
    ],
    gauge: 1.5,
  },
  {
    id: 'vehicle',
    kind: 'supply',
    shape: 'plug',
    symbol: 'plug',
    spots: [
      {
        at: [1.0, 1.72, 0.75],
        out: [1, 0, 0],
        lead: [
          [1.36, 1.62, 0.7],
          [1.3, 1.45, 0.55],
          [1.24, 1.4, 0.45],
        ],
      },
    ],
    wires: [
      ['RD', '12 V'],
      ['BK', 'GND'],
      ['OG/BK', 'CAN H'],
      ['OG/BN', 'CAN L'],
      ['YE', 'CTL'],
    ],
    gauge: 1.5,
    fuse: '15 A',
  },
  {
    id: 'motor',
    kind: 'actuator',
    shape: 'none',
    symbol: 'motor',
    hiddenBy: INSIDE,
    spots: [{ at: [0, 1.7, 0.86], out: [0, 1, 0] }],
    // Copper bars of 17 × 3.4 mm
    wires: [
      ['OG', 'U'],
      ['OG', 'V'],
      ['OG', 'W'],
    ],
    gauge: 58,
    highVoltage: true,
  },
  {
    id: 'traction',
    kind: 'supply',
    shape: 'none',
    symbol: 'battery',
    spots: [{ at: [1.31, 1.75, -0.75], out: [1, 0, 0] }],
    wires: [
      ['OG', 'DC+'],
      ['OG', 'DC−'],
    ],
    gauge: 50,
    fuse: '500 A',
    highVoltage: true,
  },
] as const satisfies readonly Device[];

export type ElectricDevice = (typeof devices)[number]['id'];

/** All small cables end at the signal plug of the inverter. Other parts show the high-voltage cables and bars. */
export const wiring: WiringDefinition = {
  scale: 0.8,
  cover: { finish: 'plastic', pitch: 0.04 },
  view: [40, 20],
  runs: [
    {
      r: 0.045,
      path: [
        [0.55, 1.76, 1.55],
        [0.55, 1.7, 1.68],
        [0.6, 1.5, 1.7],
        [0.8, 1.4, 1.62],
        [1.05, 1.38, 1.42],
        [1.24, 1.38, 1.15],
        [1.24, 1.4, 0.6],
        [1.24, 1.4, -0.2],
        [1.25, 1.4, -1.0],
      ],
    },
    {
      r: 0.038,
      path: [
        [1.24, 1.4, 0.45],
        [1.24, 1.15, 0.4],
        [1.28, 0.85, 0.4],
        [1.42, 0.4, 0.4],
        [1.45, 0, 0.4],
        [1.4, -0.45, 0.4],
        [1.22, -0.85, 0.4],
        [1.02, -1.1, 0.35],
      ],
    },
  ],
  devices,
};
