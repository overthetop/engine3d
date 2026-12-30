import { RAD } from '../../math';
import type { Device, Spot, WiringDefinition } from '../../modeling/wiring';
import { dims, PICKUPS } from './dims';
import { runs } from './loom';

/** One for every cylinder. */
const each = (spot: (z: number) => Spot): Device['spots'] => dims.bores.map(spot) as unknown as Device['spots'];

/** Speed pickups on their bracket, square to it and close to the teeth of the turning wheel. */
const pickup = (side: 1 | -1): Spot => {
  const [cos, sin] = [Math.cos(PICKUPS.angle * RAD), Math.sin(PICKUPS.angle * RAD)];
  const aside = side * PICKUPS.apart;
  return {
    at: [cos * PICKUPS.r - sin * aside, sin * PICKUPS.r + cos * aside, PICKUPS.z],
    out: [cos, sin, 0],
    lead: [
      [1.33, 0.42 + side * 0.07, -2.98],
      [1.4, 0.22 + side * 0.04, -2.84],
      [1.37, 0.09, -2.66],
    ],
  };
};

/** Auxiliary blower: from the terminal box of its motor to the riser on the frame. */
const blower = (z: number, side: 1 | -1): Spot => ({
  at: [1.78, 3.625, z + side * 0.02],
  out: [0, 1, 0],
  lead: [
    [1.79, 3.62, z + side * 0.17],
    [1.7, 3.42, z + side * 0.24],
    [1.45, 3.14, -1.15 + side * 0.09],
    [1.2, 3.0, -1.15 + side * 0.03],
  ],
});

/** Platinum temperature probe with three wires. */
const PT100 = [
  ['RD', 'EXC'],
  ['WH', 'SIG'],
  ['WH', 'GND'],
] as const satisfies Device['wires'];
/** Pressure cell that sends 4 to 20 mA over its two supply wires. */
const CURRENT_LOOP = [
  ['RD', '24 V'],
  ['BU', 'SIG'],
] as const satisfies Device['wires'];
/** 440 V from the generators of the ship. */
const THREE_PHASE = [
  ['BN', 'L1'],
  ['BK', 'L2'],
  ['GY', 'L3'],
  ['GN/YE', 'E'],
] as const satisfies Device['wires'];

const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'cabinet',
    symbol: 'plug',
    spots: [{ at: [-0.1, 2.3, 2.27], out: [0, 0, 1], turn: 0 }],
    wires: [],
  },
  {
    id: 'speed',
    kind: 'sensor',
    shape: 'pickup',
    symbol: 'coil',
    spots: [pickup(-1), pickup(1)],
    wires: [
      ['BN', '24 V'],
      ['BK', 'SIG'],
      ['BU', 'GND'],
    ],
    screened: true,
  },
  {
    id: 'turbo',
    kind: 'sensor',
    shape: 'pickup',
    symbol: 'coil',
    spots: [
      {
        at: [1.71, 4.95, 0.1],
        out: [-1, 0, 0],
        lead: [
          [1.3, 4.95, 0.2],
          [0.9, 4.94, 0.24],
          [0.48, 4.92, 0.1],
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
    id: 'exhaust',
    kind: 'sensor',
    shape: 'none',
    symbol: 'thermocouple',
    // In the heads of the thermometers on the exhaust receiver
    spots: each((z) => ({
      at: [0.8, 5.98, z],
      out: [0, 0.3, 1],
      lead: [
        [0.72, 5.98, z + 0.24],
        [0.6, 5.6, z + 0.3],
        [0.5, 5.1, z + 0.3],
        [0.48, 4.92, z + 0.26],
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
      at: [0.285, 5.24, z + 0.165],
      out: [0.87, 0, 0.5],
      lead: [
        [0.5, 5.04, z + 0.24],
        [0.48, 4.92, z + 0.18],
      ],
    })),
    wires: PT100,
  },
  {
    id: 'scavenge',
    kind: 'sensor',
    shape: 'head',
    symbol: 'pressure',
    spots: [
      {
        at: [1.1, 3.8, 1.75],
        out: [0, 1, 0],
        lead: [
          [0.8, 4.12, 1.72],
          [0.62, 4.5, 1.7],
          [0.48, 4.92, 1.64],
        ],
      },
    ],
    wires: CURRENT_LOOP,
    screened: true,
  },
  {
    id: 'airtemp',
    kind: 'sensor',
    shape: 'head',
    symbol: 'thermistor',
    spots: [
      {
        at: [1.1, 3.8, -0.3],
        out: [0, 1, 0],
        lead: [
          [0.8, 4.12, -0.32],
          [0.62, 4.5, -0.34],
          [0.48, 4.92, -0.4],
        ],
      },
    ],
    wires: PT100,
  },
  {
    id: 'fire',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: each((z) => ({
      at: [-0.64, 2.98, z],
      out: [-1, 0, 0],
      lead: [
        [-0.9, 2.98, z + 0.04],
        [-0.95, 2.97, z + 0.1],
      ],
    })),
    wires: [
      ['YE', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'oil',
    kind: 'sensor',
    shape: 'head',
    symbol: 'pressure',
    spots: [
      {
        at: [1.5, -0.42, 1.88],
        out: [1, 0, 0],
        lead: [
          [1.62, -0.15, 1.86],
          [1.5, 0.06, 1.82],
          [1.37, 0.14, 1.72],
        ],
      },
    ],
    wires: CURRENT_LOOP,
    screened: true,
  },
  {
    id: 'oiltemp',
    kind: 'sensor',
    shape: 'head',
    symbol: 'thermistor',
    spots: [
      {
        at: [1.5, -0.42, 1.54],
        out: [1, 0, 0],
        lead: [
          [1.62, -0.15, 1.52],
          [1.5, 0.06, 1.48],
          [1.37, 0.14, 1.38],
        ],
      },
    ],
    wires: PT100,
  },
  {
    id: 'bearing',
    kind: 'sensor',
    shape: 'head',
    symbol: 'thermistor',
    // At the height of the thrust bearing, behind the last main bearing
    spots: [
      {
        at: [1.32, -0.3, -2.55],
        out: [1, 0, 0],
        lead: [
          [1.6, -0.12, -2.53],
          [1.52, 0.05, -2.48],
          [1.37, 0.12, -2.4],
        ],
      },
    ],
    wires: PT100,
  },
  {
    id: 'mist',
    kind: 'sensor',
    shape: 'box',
    symbol: 'optical',
    spots: [
      {
        at: [1.09, 1.42, 1.02],
        out: [1, 0.162, 0],
        lead: [
          [1.28, 1.1, 1.02],
          [1.3, 0.7, 1.02],
          [1.36, 0.3, 0.98],
          [1.37, 0.14, 0.88],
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
    id: 'rack',
    kind: 'sensor',
    shape: 'round',
    symbol: 'slider',
    // On the end of the regulating shaft, where it leaves the governor
    spots: [
      {
        at: [-1.18, 3.8, 2.42],
        out: [0, 0, 1],
        lead: [
          [-1.3, 3.78, 2.6],
          [-1.39, 3.7, 2.45],
          [-1.4, 3.62, 2.34],
        ],
      },
    ],
    wires: CURRENT_LOOP,
    screened: true,
  },
  {
    id: 'governor',
    kind: 'actuator',
    shape: 'round',
    symbol: 'motor',
    spots: [
      {
        at: [-1.24, 3.95, 2.42],
        out: [0, 0, 1],
        lead: [
          [-1.36, 3.94, 2.6],
          [-1.43, 3.88, 2.45],
          [-1.4, 3.76, 2.34],
        ],
      },
    ],
    wires: [
      ['OG', '+'],
      ['OG/BK', '−'],
    ],
    gauge: 2.5,
  },
  {
    id: 'stop',
    kind: 'actuator',
    shape: 'round',
    symbol: 'solenoid',
    spots: [
      {
        at: [-1.2, 4.09, 2.34],
        out: [0, 0, 1],
        lead: [
          [-1.32, 4.09, 2.53],
          [-1.42, 4.0, 2.43],
          [-1.4, 3.86, 2.34],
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
    id: 'startair',
    kind: 'actuator',
    shape: 'round',
    symbol: 'solenoid',
    spots: [
      {
        at: [-0.44, 4.59, 2.36],
        out: [0, -1, 0],
        lead: [
          [-0.43, 4.3, 2.34],
          [-0.4, 4.12, 2.24],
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
    shape: 'none',
    symbol: 'motor',
    spots: [blower(-0.75, -1), blower(-1.55, 1)],
    wires: THREE_PHASE,
    gauge: 10,
  },
  {
    id: 'turning',
    kind: 'actuator',
    shape: 'none',
    symbol: 'motor',
    // Terminal box of the motor beside the turning wheel
    spots: [
      {
        at: [1.44, 0.04, -3.21],
        out: [1, 0, 0],
        lead: [
          [1.54, 0.05, -3.1],
          [1.5, 0.08, -2.9],
          [1.37, 0.07, -2.72],
        ],
      },
    ],
    wires: [...THREE_PHASE, ['WH', 'SIG'], ['WH', 'SIG']],
    gauge: 2.5,
  },
  {
    id: 'power',
    kind: 'supply',
    shape: 'round',
    symbol: 'plug',
    spots: [
      {
        at: [-0.56, 1.05, 2.22],
        out: [0, 0, 1],
        lead: [
          [-0.52, 1.22, 2.44],
          [-0.35, 1.42, 2.4],
          [-0.2, 1.5, 2.35],
        ],
      },
    ],
    wires: THREE_PHASE,
    gauge: 25,
    fuse: '80 A',
  },
  {
    id: 'vehicle',
    kind: 'supply',
    shape: 'round',
    symbol: 'plug',
    spots: [
      {
        at: [-0.38, 0.9, 2.22],
        out: [0, 0, 1],
        lead: [
          [-0.34, 1.05, 2.44],
          [-0.26, 1.2, 2.41],
          [-0.2, 1.32, 2.35],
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

export const wiring: WiringDefinition = {
  scale: 0.4,
  cover: { finish: 'rubber' },
  view: [40, 20],
  runs,
  devices,
};
