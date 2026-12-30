import { RAD } from '../../math';
import type { Device, WiringDefinition } from '../../modeling/wiring';
import type { Vec3 } from '../../types';

/** A point around the motor: angle from +X toward +Y in degrees, radius, and place along the shaft. */
const around = (angle: number, r: number, z: number): Vec3 => [Math.cos(angle * RAD) * r, Math.sin(angle * RAD) * r, z];

const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'none',
    symbol: 'plug',
    spots: [{ at: [-1.16, 1.36, -2.86], out: [0, 1, 0] }],
    wires: [],
  },
  {
    id: 'resolver',
    kind: 'sensor',
    shape: 'round',
    symbol: 'coil',
    spots: [
      {
        at: [-0.18, 0.22, 1.59],
        out: [0, 0, 1],
        lead: [
          [-0.32, 0.6, 2.0],
          [-0.5, 0.95, 1.72],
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
        at: [0.2, 0.97, -2.05],
        out: [-0.1, 1, 0],
        lead: [
          [-0.1, 1.46, -2.1],
          [-0.6, 1.42, -2.2],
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
        at: [-1.73, 0.1, -2.9],
        out: [-1, 0, 0],
        lead: [
          [-2.02, 0.5, -2.95],
          [-1.95, 1.3, -2.92],
          [-1.6, 1.6, -2.85],
          [-1.18, 1.58, -2.75],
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
    spots: [
      { at: [-0.95, 0.55, -2.64], out: [0, 1, 0] },
      { at: [-0.95, -0.25, -2.64], out: [0, 1, 0] },
    ],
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
        at: [0.56, 1.26, -2.73],
        out: [0, 0.3, 1],
        lead: [
          [0.3, 1.5, -2.45],
          [-0.3, 1.46, -2.38],
          [-0.7, 1.46, -2.36],
          [-1.0, 1.48, -2.3],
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
        at: [0.84, -1.6, -0.37],
        out: [0, 0, 1],
        lead: [
          [0.7, -1.62, 0.1],
          [0.4, -1.52, 0.3],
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
        at: [-0.55, 1.1, -2.86],
        out: [0, 1, 0],
        lead: [
          [-0.62, 1.55, -2.7],
          [-0.9, 1.58, -2.6],
          [-1.12, 1.56, -2.58],
        ],
      },
    ],
    wires: [
      ['RD', '12 V'],
      ['BK', 'GND'],
      ['OG/BK', 'CAN H'],
      ['OG/BN', 'CAN L'],
    ],
    gauge: 1.5,
    fuse: '10 A',
  },
] as const satisfies readonly Device[];

export type ReardriveDevice = (typeof devices)[number]['id'];

/** From the signal plug of the inverter over the gearbox, along the motor, and around it to the oil pump. */
export const wiring: WiringDefinition = {
  scale: 0.8,
  cover: { finish: 'plastic', pitch: 0.04 },
  view: [-40, 25],
  runs: [
    {
      r: 0.045,
      path: [
        [-1.16, 1.43, -2.86],
        [-1.16, 1.55, -2.8],
        [-1.12, 1.56, -2.6],
        [-1.0, 1.48, -2.3],
        [-0.85, 1.42, -1.8],
        [-0.78, 1.42, -1.3],
        around(118, 1.52, -0.7),
        around(118, 1.5, 0.35),
        around(118, 1.66, 1.2),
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
