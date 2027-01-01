import { RAD } from '../../math';
import type { Device, WiringDefinition } from '../../modeling/wiring';
import type { Vec3 } from '../../types';

/** A point around the motor: angle from +X toward +Y in degrees, radius, and place along the shaft. */
const around = (angle: number, r: number, z: number): Vec3 => [Math.cos(angle * RAD) * r, Math.sin(angle * RAD) * r, z];

/** Around everything that sits inside the inverter. */
const INSIDE = ['gearcase', 'gearcover', 'invertercase', 'controlboard'];

const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'none',
    symbol: 'plug',
    spots: [{ at: [-1.16, 1.36, -2.74], out: [0, 1, 0] }],
    wires: [],
  },
  {
    id: 'resolver',
    kind: 'sensor',
    shape: 'plug',
    symbol: 'coil',
    spots: [
      {
        at: [-0.1, 0.12, 1.74],
        out: [0, 0, 1],
        lead: [
          [-0.25, 0.5, 2.1],
          [-0.5, 0.95, 1.75],
          [-0.66, 1.24, 1.48],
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
        at: [0.32, 0.98, 1.36],
        out: [0, 0, 1],
        turn: -90,
        lead: [
          [0.1, 1.2, 1.72],
          [-0.3, 1.3, 1.62],
          [-0.64, 1.28, 1.42],
        ],
      },
      {
        at: [-0.62, 0.72, 1.36],
        out: [0, 0, 1],
        turn: 90,
        lead: [
          [-0.72, 0.95, 1.72],
          [-0.66, 1.24, 1.46],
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
        at: [-0.5, 0.82, -2.05],
        out: [-0.1, 1, 0],
        lead: [
          [-0.6, 1.3, -2.1],
          [-0.75, 1.42, -2.15],
          [-0.96, 1.46, -2.2],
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
        at: [-1.73, 0.1, -2.7],
        out: [-1, 0, 0],
        lead: [
          [-1.95, 0.35, -2.6],
          [-1.87, 1, -2.55],
          [-1.66, 1.34, -2.55],
          [-1.35, 1.52, -2.58],
          [-1.14, 1.56, -2.58],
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
    hiddenBy: [...INSIDE, 'busbars'],
    spots: [
      { at: [-0.98, 0.4, -2.53], out: [0, 0, 1] },
      { at: [-0.98, -0.4, -2.53], out: [0, 0, 1] },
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
    hiddenBy: [...INSIDE, 'busbars'],
    spots: [
      { at: [-0.1, -0.54, -2.93], out: [0, 0, 1] },
      { at: [-0.1, 0.08, -2.93], out: [0, 0, 1] },
      { at: [-0.1, 0.7, -2.93], out: [0, 0, 1] },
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
    spots: [{ at: [0.73, 0.855, -2.65], out: [0, 0, 1] }],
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
        at: [0.56, 1.3, -2.61],
        out: [0, 0.3, 1],
        lead: [
          [0.54, 1.42, -2.3],
          [0.62, 1.36, -1.9],
          [0.2, 1.32, -1.58],
          [-0.4, 1.36, -1.58],
          [-0.83, 1.42, -1.75],
        ],
      },
    ],
    wires: [
      ['OG', 'SIG'],
      ['OG/BK', 'SIG'],
    ],
  },
  {
    id: 'oilpump',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [
      {
        at: [-0.03, -1.75, -0.82],
        out: [-1, 0, 0],
        lead: [
          [-0.25, -1.76, -0.6],
          [-0.3, -1.72, -0.2],
          [-0.12, -1.56, 0.25],
          [0.02, -1.46, 0.35],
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
        at: [-0.55, 1.1, -2.74],
        out: [0, 1, 0],
        lead: [
          [-0.62, 1.55, -2.6],
          [-0.9, 1.58, -2.5],
          [-1.12, 1.56, -2.48],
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
    fuse: '10 A',
  },
  {
    id: 'motor',
    kind: 'actuator',
    shape: 'none',
    symbol: 'motor',
    hiddenBy: INSIDE,
    spots: [{ at: [-0.98, 0, -2.6], out: [0, 0, 1] }],
    // Copper bars of 15 × 3.2 mm
    wires: [
      ['OG', 'U'],
      ['OG', 'V'],
      ['OG', 'W'],
    ],
    gauge: 48,
    highVoltage: true,
  },
  {
    id: 'traction',
    kind: 'supply',
    shape: 'none',
    symbol: 'battery',
    spots: [{ at: [1.5, 1.76, -2.668], out: [0, 0, 1] }],
    wires: [
      ['OG', 'DC+'],
      ['OG', 'DC−'],
    ],
    gauge: 50,
    fuse: '630 A',
    highVoltage: true,
  },
] as const satisfies readonly Device[];

export type RearDriveDevice = (typeof devices)[number]['id'];

/** Small cables only: other parts show the high-voltage cables and bars. The loom runs from the signal plug of the inverter over the gearbox, along the motor, and around it to the oil pump. */
export const wiring: WiringDefinition = {
  scale: 0.8,
  cover: { finish: 'plastic', pitch: 0.04 },
  view: [-40, 25],
  runs: [
    {
      r: 0.045,
      path: [
        [-1.16, 1.43, -2.74],
        [-1.16, 1.55, -2.68],
        [-1.12, 1.56, -2.48],
        [-1.0, 1.48, -2.3],
        [-0.85, 1.42, -1.8],
        [-0.78, 1.42, -1.3],
        around(118, 1.52, -0.7),
        around(118, 1.5, 0.35),
        around(110, 1.62, 1.12),
        [-0.56, 1.47, 1.42],
        [-0.66, 1.24, 1.48],
      ],
    },
    {
      r: 0.036,
      path: [
        around(118, 1.5, 0.3),
        around(130, 1.47, 0.35),
        around(150, 1.48, 0.35),
        around(180, 1.47, 0.35),
        around(210, 1.44, 0.35),
        around(240, 1.44, 0.35),
        around(270, 1.46, 0.35),
      ],
    },
  ],
  devices,
};
