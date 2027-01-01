import { RAD } from '../../math';
import type { Device, Spot, WiringDefinition } from '../../modeling/wiring';
import type { Vec3 } from '../../types';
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

/** A device, the way it points, and the way of its cable to the loom. */
const spot = (at: Vec3, out: Vec3, ...lead: Vec3[]): Spot => ({ at, out, lead });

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
    spots: [{ at: [-0.42, 1.62, 2.195], out: [0, 0, 1], turn: 0 }],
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
      spot(
        [1.965, 4.43, 0.2],
        [-1, 0, 0],
        [1.68, 4.42, 0.34],
        [1.3, 4.5, 0.5],
        [0.95, 4.55, 0.5],
        [0.74, 4.66, 0.48],
        [0.62, 4.76, 0.4],
      ),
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
    shape: 'probe',
    symbol: 'thermocouple',
    // In the insulation of the receiver, behind the exhaust valve of each cylinder
    spots: each((z) =>
      spot(
        [1.251, 5.648, z + 0.1],
        [0.5, 0.87, 0],
        [1.2, 5.94, z + 0.12],
        [0.9, 5.95, z + 0.16],
        [0.64, 5.88, z + 0.2],
        [0.48, 5.72, z + 0.22],
        [0.44, 5.6, z + 0.24],
      ),
    ),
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
      at: [0.25, 5.757, z + 0.03],
      out: [0, 1, 0],
      turn: 0,
      lead: [
        [0.47, 5.92, z + 0.12],
        [0.46, 5.72, z + 0.16],
        [0.44, 5.6, z + 0.18],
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
      spot(
        [0.988, 3.557, 0.85],
        [0, 1, 0],
        [0.82, 3.98, 0.88],
        [0.72, 4.3, 0.88],
        [0.68, 4.6, 0.84],
        [0.62, 4.76, 0.74],
      ),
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
      spot(
        [0.988, 3.557, -0.75],
        [0, 1, 0],
        [0.82, 3.98, -0.72],
        [0.72, 4.3, -0.72],
        [0.68, 4.6, -0.74],
        [0.62, 4.76, -0.82],
      ),
    ],
    wires: PT100,
  },
  {
    id: 'fire',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: each((z) => spot([-0.475, 2.98, z + 0.24], [-1, 0, 0], [-0.7, 2.97, z + 0.16])),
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
    spots: [spot([1.33, 0.375, 1.25], [0, 1, 0], [1.52, 0.45, 1.2], [1.5, 0.2, 1.16], [1.39, 0.08, 1.06])],
    wires: CURRENT_LOOP,
    screened: true,
  },
  {
    id: 'oiltemp',
    kind: 'sensor',
    shape: 'head',
    symbol: 'thermistor',
    spots: [spot([1.33, 0.375, 0.85], [0, 1, 0], [1.52, 0.45, 0.8], [1.5, 0.2, 0.76], [1.39, 0.08, 0.66])],
    wires: PT100,
  },
  {
    id: 'bearing',
    kind: 'sensor',
    shape: 'head',
    symbol: 'thermistor',
    // At the height of the thrust bearing, behind the last main bearing
    spots: [spot([1.16, -0.06, -2.58], [1, -0.16, 0], [1.5, -0.05, -2.5], [1.48, 0.06, -2.42], [1.39, 0.07, -2.32])],
    wires: PT100,
  },
  {
    id: 'mist',
    kind: 'sensor',
    shape: 'box',
    symbol: 'optical',
    spots: [spot([0.866, 1.6, -1.02], [1, 0.22, 0], [1.14, 1.5, -1.24], [1.12, 1.42, -1.36])],
    wires: [
      ['BN', '24 V'],
      ['GN', 'SIG'],
      ['BU', 'GND'],
    ],
  },
  {
    id: 'axial',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'coil',
    // On the front casing, at the height of the collar of the damper
    spots: [spot([0.48, 0.46, 2.418], [0, 0, 1], [0.5, 0.7, 2.62], [0.52, 0.98, 2.48], [0.56, 1.05, 2.28])],
    wires: CURRENT_LOOP,
    screened: true,
  },
  {
    id: 'leak',
    kind: 'sensor',
    shape: 'round',
    symbol: 'switch',
    // On the box that collects fuel from the jackets of the high-pressure pipes
    spots: [spot([-0.41, 5.05, 2.17], [0, 0, 1], [-0.25, 5.06, 2.38], [0.05, 5.06, 2.32], [0.2, 5.1, 2.16])],
    wires: [
      ['BN', '24 V'],
      ['BK', 'SIG'],
    ],
  },
  {
    id: 'level',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'switch',
    // Low on the chamber under the air cooler, where the water from the mist catcher collects
    spots: [
      spot([1.6, 1.48, 1.336], [0, 0, 1], [1.58, 1.3, 1.52], [1.52, 0.9, 1.52], [1.5, 0.35, 1.5], [1.39, 0.08, 1.44]),
    ],
    wires: [
      ['BN', '24 V'],
      ['BK', 'SIG'],
    ],
  },
  {
    id: 'rack',
    kind: 'sensor',
    shape: 'round',
    symbol: 'slider',
    // On the end of the regulating shaft, in the governor
    spots: [
      spot(
        [-1.21, 4.47, 2.41],
        [0, 0, 1],
        [-1.08, 4.4, 2.6],
        [-0.97, 4.2, 2.55],
        [-0.95, 4.02, 2.42],
        [-0.99, 3.9, 2.28],
      ),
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
      spot(
        [-1.15, 4.31, 2.41],
        [0, 0, 1],
        [-1.08, 4.26, 2.6],
        [-0.99, 4.1, 2.56],
        [-0.97, 3.95, 2.42],
        [-0.99, 3.82, 2.28],
      ),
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
      spot(
        [-1.12, 4.59, 2.345],
        [0, 0, 1],
        [-0.95, 4.5, 2.55],
        [-0.9, 4.25, 2.5],
        [-0.92, 4.05, 2.4],
        [-0.98, 3.95, 2.28],
      ),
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
    spots: [spot([0.47, 4.77, 2.402], [0, 0, 1], [0.33, 4.74, 2.56], [0.2, 4.68, 2.42], [0.17, 4.6, 2.25])],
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
    // Terminal boxes on top of the motors
    spots: [
      spot(
        [1.28, 2.44, 2.16],
        [0, 1, 0],
        [1.42, 2.5, 2.24],
        [1.48, 2.2, 2.4],
        [1.38, 1.6, 2.44],
        [1.22, 1.15, 2.36],
        [1.15, 0.96, 2.28],
      ),
      spot(
        [1.28, 2.44, -0.8],
        [0, 1, 0],
        [1.28, 2.54, -1.0],
        [1.18, 2.4, -1.25],
        [1.05, 2.15, -1.34],
        [1.0, 2.0, -1.34],
      ),
    ],
    wires: THREE_PHASE,
    gauge: 16,
  },
  {
    id: 'turning',
    kind: 'actuator',
    shape: 'none',
    symbol: 'motor',
    // Terminal box of the motor beside the turning wheel
    spots: [spot([1.47, -0.3, -3.12], [1, 0, 0], [1.58, -0.22, -3.06], [1.56, -0.02, -2.9], [1.38, 0.05, -2.72])],
    wires: [...THREE_PHASE, ['WH', 'SIG'], ['WH', 'SIG']],
    gauge: 2.5,
  },
  {
    id: 'power',
    kind: 'supply',
    shape: 'round',
    symbol: 'plug',
    spots: [spot([-0.66, 1.06, 2.2], [0, 0, 1], [-0.6, 1.14, 2.42], [-0.5, 1.19, 2.34], [-0.46, 1.12, 2.3])],
    wires: THREE_PHASE,
    gauge: 70,
    fuse: '160 A',
  },
  {
    id: 'vehicle',
    kind: 'supply',
    shape: 'round',
    symbol: 'plug',
    spots: [spot([0.5, 1.3, 2.2], [0, 0, 1], [0.44, 1.24, 2.42], [0.34, 1.12, 2.36], [0.26, 1.06, 2.28])],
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
