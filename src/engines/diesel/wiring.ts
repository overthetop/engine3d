import type { Device, Spot, WiringDefinition } from '../../modeling/wiring';
import type { Vec3 } from '../../types';
import { dims } from './dims';

/** Tips of the glow plugs, on their slanted axes. */
const GLOW: Vec3 = [-0.72, 0.58, 0.38];
const glowSpot = (z: number): Spot => ({
  at: [-0.27 + GLOW[0] * 0.68, 2.42 + GLOW[1] * 0.68, z + GLOW[2] * 0.68],
  out: GLOW,
  lead: [
    [-0.92, 2.8, z + 0.24],
    [-0.84, 2.62, z + 0.05],
  ],
});

const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'ecu',
    symbol: 'plug',
    spots: [{ at: [0.53, 1.76, 0.15], out: [1, 0, 0], turn: -90 }],
    wires: [],
  },
  {
    id: 'crank',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'coil',
    spots: [
      {
        at: [-0.505, 1.62, -2.05],
        out: [-1, 0, 0],
        turn: 90,
        lead: [
          [-0.94, 1.7, -1.92],
          [-0.72, 1.7, -1.74],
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
    id: 'cam',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'hall',
    spots: [
      {
        at: [0.3, 3.73, 1.83],
        out: [0, 1, 0],
        turn: 180,
        lead: [
          [0.12, 4.27, 1.9],
          [-0.18, 4.14, 1.9],
          [-0.3, 4.02, 1.8],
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
    id: 'coolant',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [
      {
        at: [-0.72, 2.87, 1.98],
        out: [0, 1, 0],
        lead: [
          [-0.74, 3.5, 1.93],
          [-0.72, 3.62, 1.82],
        ],
      },
    ],
    wires: [
      ['BU/WH', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'boost',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'pressure',
    spots: [
      {
        at: [1.22, 2.92, 1.12],
        out: [0, 1, 0],
        lead: [
          [1.08, 3.42, 1.14],
          [0.92, 3.3, 1.14],
          [0.83, 3.12, 1.08],
        ],
      },
    ],
    wires: [
      ['RD/WH', '5 V'],
      ['GN/YE', 'SIG'],
      ['BU/YE', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'rail',
    kind: 'sensor',
    shape: 'pressure',
    symbol: 'pressure',
    spots: [
      {
        at: [0.66, 3.91, 1.89],
        out: [0, 0, 1],
        lead: [
          [0.78, 3.86, 2.6],
          [0.88, 3.66, 2.4],
          [0.84, 3.52, 2.0],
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
    id: 'oil',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'pressure',
    spots: [
      {
        at: [0.68, 1.22, 1.25],
        out: [1, 0, 0],
        lead: [
          [1.12, 1.5, 1.32],
          [0.96, 2.1, 1.2],
          [0.83, 2.46, 0.72],
        ],
      },
    ],
    wires: [
      ['RD/WH', '5 V'],
      ['GY', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'knock',
    kind: 'sensor',
    shape: 'knock',
    symbol: 'piezo',
    spots: [
      {
        at: [-0.65, 1.72, 0],
        out: [-1, 0, 0],
        turn: 180,
        lead: [
          [-0.74, 1.46, 0.04],
          [-0.67, 1.42, 0.14],
        ],
      },
    ],
    wires: [
      ['BK', 'SIG'],
      ['WH', 'SIG'],
      ['BK', 'SHD'],
    ],
    screened: true,
  },
  {
    id: 'exhaust',
    kind: 'sensor',
    shape: 'probe',
    symbol: 'thermocouple',
    spots: [
      {
        at: [-1.18, 3.0, -1.3],
        out: [-1, 0, 0],
        lead: [
          [-1.82, 2.9, -1.34],
          [-1.72, 2.66, -1.44],
          [-1.2, 2.62, -1.5],
          [-0.84, 2.61, -1.42],
        ],
      },
    ],
    wires: [
      ['GN', '+'],
      ['WH', '−'],
    ],
  },
  {
    id: 'injectors',
    kind: 'actuator',
    shape: 'none',
    symbol: 'solenoid',
    spots: dims.bores.map((z) => ({
      at: [-0.2, 4.06, z],
      out: [-1, 0, 0],
      lead: [
        [-0.27, 4.05, z + 0.08],
        [-0.3, 4.03, z + 0.2],
      ],
    })) as unknown as Device['spots'],
    wires: [
      ['RD/BK', '+'],
      ['BU/BK', '−'],
    ],
    gauge: 1.5,
  },
  {
    id: 'glow',
    kind: 'actuator',
    shape: 'eyelet',
    symbol: 'heater',
    spots: dims.bores.map(glowSpot) as unknown as Device['spots'],
    wires: [
      ['OG', 'CTL'],
      ['BK', 'E'],
    ],
    gauge: 2.5,
  },
  {
    id: 'metering',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [
      {
        at: [-0.65, 3.78, -2.4],
        out: [0, 1, 0],
        lead: [
          [-0.6, 4.16, -2.24],
          [-0.4, 4.06, -1.98],
          [-0.32, 4.01, -1.8],
        ],
      },
    ],
    wires: [
      ['RD/YE', '12 V'],
      ['GN/BK', 'CTL'],
    ],
    gauge: 1,
  },
  {
    id: 'egrvalve',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [
      {
        at: [-1.28, 2.45, -0.98],
        out: [-1, 0, 0],
        lead: [
          [-1.6, 2.6, -1.1],
          [-1.3, 2.66, -1.2],
          [-0.84, 2.62, -1.12],
        ],
      },
    ],
    wires: [
      ['WH/BU', '+'],
      ['WH/BK', '−'],
      ['RD/WH', '5 V'],
      ['YE/GN', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'throttle',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [
      {
        at: [1.5, 2.9, -1.8],
        out: [0, 1, 0],
        lead: [
          [1.42, 3.32, -1.7],
          [1.2, 3.34, -1.5],
        ],
      },
    ],
    wires: [
      ['WH/GN', '+'],
      ['WH/RD', '−'],
      ['RD/WH', '5 V'],
      ['YE/BU', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'starter',
    kind: 'actuator',
    shape: 'eyelet',
    symbol: 'motor',
    spots: [
      {
        at: [-1.28, 0.95, -1.49],
        out: [0, 0, 1],
        lead: [
          [-1.26, 1.1, -1.2],
          [-0.95, 1.4, -1.2],
          [-0.67, 1.42, -1.1],
        ],
      },
    ],
    wires: [
      ['RD', 'B+'],
      ['BK/RD', 'CTL'],
      ['BK', 'E'],
    ],
    gauge: 35,
  },
  {
    id: 'alternator',
    kind: 'supply',
    shape: 'eyelet',
    symbol: 'generator',
    spots: [
      {
        at: [-1.54, 1.02, 1.75],
        out: [0, 0, -1],
        lead: [
          [-1.52, 1.05, 1.45],
          [-1.2, 1.36, 1.25],
          [-0.67, 1.42, 1.1],
        ],
      },
    ],
    wires: [
      ['RD', 'B+'],
      ['BU', 'LIN'],
      ['BK', 'E'],
    ],
    gauge: 25,
  },
  {
    id: 'vehicle',
    kind: 'supply',
    shape: 'plug',
    symbol: 'plug',
    spots: [
      {
        at: [0.61, 2.05, 1.7],
        out: [1, 0, 0],
        lead: [
          [1.0, 2.2, 1.5],
          [0.92, 2.42, 1.1],
          [0.83, 2.52, 0.78],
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
    fuse: '30 A',
  },
] as const satisfies readonly Device[];

export type DieselDevice = (typeof devices)[number]['id'];

/** The loom starts at the engine computer. One arm goes over the top, one down the exhaust side, one to the front. */
export const wiring: WiringDefinition = {
  scale: 1,
  cover: { finish: 'plastic', pitch: 0.045 },
  view: [52, 24],
  runs: [
    { r: 0.055, path: [[0.82, 2.38, -0.21], [0.82, 2.6, -0.1], [0.82, 3.0, 0], [0.88, 3.5, 0], [0.88, 3.95, 0], [0.68, 4.2, 0], [0.35, 4.32, 0], [0, 4.33, 0], [-0.2, 4.18, 0.02], [-0.3, 4.05, 0.05]] }, // prettier-ignore
    { r: 0.042, path: [[-0.3, 4.0, -1.85], [-0.3, 4.03, -1.2], [-0.3, 4.03, 1.2], [-0.31, 4.0, 1.75], [-0.5, 3.92, 1.92], [-0.7, 3.66, 1.84], [-0.76, 3.3, 1.78], [-0.88, 3.05, 1.8], [-0.9, 2.8, 1.84], [-0.86, 2.62, 1.6], [-0.84, 2.62, 1.0], [-0.84, 2.62, -1.3], [-0.76, 2.5, -1.7], [-0.72, 2.1, -1.78], [-0.72, 1.7, -1.74], [-0.67, 1.45, -1.5], [-0.67, 1.42, -1.1], [-0.67, 1.42, 1.15]] }, // prettier-ignore
    { r: 0.042, path: [[0.82, 2.38, 0.51], [0.83, 2.55, 0.8], [0.83, 3.0, 1.0], [0.84, 3.35, 1.3], [0.84, 3.52, 1.8], [0.84, 3.52, 2.0]] }, // prettier-ignore
    { r: 0.034, path: [[0.88, 3.45, 0], [0.92, 3.4, -0.3], [0.96, 3.36, -0.9], [1.2, 3.34, -1.5]] }, // prettier-ignore
  ],
  devices,
};
