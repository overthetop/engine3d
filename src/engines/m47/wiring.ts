import type { Device, Spot, WiringDefinition } from '../../modeling/wiring';
import type { Vec3 } from '../../types';
import { dims } from './dims';
import { BELT } from './parts/accessory';
import { CHARGE_TEMP, METER } from './parts/air';
import { SENSOR_Z } from './parts/cams';
import { TOP_Y } from './parts/cover';
import { EGR_VALVE } from './parts/egr';
import { GLOW_UNIT, onPlug, PLUG_LENGTH } from './parts/glow';
import { METERING } from './parts/hpump';
import { FUEL_TEMP, RAIL } from './parts/injectors';
import { SWIRL_VALVE } from './parts/intake';
import { OIL_PORT } from './parts/oilfilter';
import { REAR_SUMP } from './parts/pan';
import { VANE_VALVE } from './parts/turbo';
import { camCenter, HALF, HEAD_W, PLENUM } from './shapes';
import { VALVE_LENGTH } from './vacuum';

/** One spot for each cylinder. */
const each = (place: (z: number) => Spot): readonly [Spot, ...Spot[]] => {
  const [first, ...rest] = dims.bores;
  return [place(first), ...rest.map(place)];
};

/** The plug of a valve beside the plenum, whose cable crosses over to the head. */
const valve = ([x, y, z]: Vec3): Spot => ({ at: [x + VALVE_LENGTH, y, z], out: [1, 0, 0], lead: [[x + 0.56, y + 0.12, z + 0.02], [x + 0.4, 3.2, z + 0.06], [x, 3.36, z + 0.08], [1.1, 3.36, z + 0.1], [0.88, 3.27, z + 0.12]] }); // prettier-ignore

/** From an injector to the loom beside it, over the lid of the oil separator, or over the neck of the filler in front. */
const injectorLead = (z: number): Vec3[] =>
  z > 1
    ? [[0.04, 4.19, z + 0.3], [0.18, 4.37, z + 0.2], [0.45, 4.38, z + 0.14], [0.66, 4.15, z + 0.12], [0.71, 3.98, z + 0.02]] // prettier-ignore
    : [[0.05, 4.18, z + 0.3], [0.26, 4.22, z + 0.28], [0.58, 4.14, z + 0.28], [0.71, 3.98, z + 0.28]]; // prettier-ignore

const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'ecu',
    symbol: 'plug',
    spots: [{ at: [0, 2.72, -HALF], out: [0, 0, -1], turn: 0 }],
    wires: [],
  },
  {
    id: 'crank',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'hall',
    spots: [{ at: [-0.47, 0.17, -2.04], out: [-0.94, 0.34, 0], turn: 90, lead: [[-0.84, 0.32, -2.06], [-0.92, 0.31, -2.0], [-1.02, 0.42, -1.95], [-1.07, 0.54, -1.88]] }], // prettier-ignore
    wires: [
      ['RD/WH', '5 V'],
      ['GN', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'cam',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'hall',
    spots: [{ at: [camCenter(1)[0], TOP_Y + 0.02, SENSOR_Z], out: [0, 1, 0], turn: 0, lead: [[0.42, 4.36, 1.06], [0.56, 4.2, 1.04], [0.7, 3.97, 1.0]] }], // prettier-ignore
    wires: [
      ['RD/WH', '5 V'],
      ['YE', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'airmass',
    kind: 'sensor',
    shape: 'plug',
    symbol: 'flow',
    spots: [{ at: [METER[0] - 0.33, METER[1], METER[2]], out: [-1, 0, 0], lead: [[-1.16, 4.14, 1.86], [-1.22, 3.8, 1.7], [-1.12, 3.56, 1.5], [-0.95, 3.46, 1.36]] }], // prettier-ignore
    wires: [
      ['RD/GN', '12 V'],
      ['WH/GY', 'SIG'],
      ['GN/YE', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'boost',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'pressure',
    spots: [{ at: [PLENUM.x, PLENUM.y + 0.21, -0.72], out: [0, 1, 0], turn: 90, lead: [[1.18, 3.56, -0.76], [1.06, 3.4, -0.76], [0.88, 3.27, -0.76]] }], // prettier-ignore
    wires: [
      ['RD/YE', '5 V'],
      ['GN/BU', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'chargetemp',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [{ at: CHARGE_TEMP, out: [0.1, 1, 0], lead: [[1.66, 3.46, 2.8], [1.4, 3.56, 2.5], [1.14, 3.64, 2.14], [0.96, 3.5, 1.8], [0.88, 3.27, 1.2]] }], // prettier-ignore
    wires: [
      ['GY/WH', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'rail',
    kind: 'sensor',
    shape: 'pressure',
    symbol: 'pressure',
    spots: [{ at: [RAIL.x, RAIL.y, RAIL.to + 0.035], out: [0, 0, 1], lead: [[0.98, 3.62, 1.92], [0.97, 3.44, 1.84], [0.9, 3.3, 1.5], [0.85, 3.25, 1.28]] }], // prettier-ignore
    wires: [
      ['RD/YE', '5 V'],
      ['VT', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'fueltemp',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [{ at: [FUEL_TEMP[0] + 0.06, FUEL_TEMP[1], FUEL_TEMP[2]], out: [1, 0, 0], lead: [[1.6, 1.86, 0.74], [1.5, 2.08, 0.76], [1.1, 2.24, 0.76], [0.81, 2.25, 0.72]] }], // prettier-ignore
    wires: [
      ['GY/YE', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'coolant',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [{ at: [HEAD_W, 3.36, -1.62], out: [1, 0, 0], lead: [[1.12, 3.32, -1.62], [1.02, 3.24, -1.56], [0.87, 3.24, -1.46]] }], // prettier-ignore
    wires: [
      ['BU/WH', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'oilpressure',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'switch',
    spots: [{ at: OIL_PORT, out: [1, 0, 0], lead: [[1.7, 1.4, 0.4], [1.62, 1.8, 0.24], [1.36, 2.14, 0.08], [1.0, 2.28, 0.02], [0.8, 2.25, 0]] }], // prettier-ignore
    wires: [['BN/GN', 'SIG']],
  },
  {
    id: 'oillevel',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'thermistor',
    spots: [{ at: [0.42, REAR_SUMP.y - 0.02, -0.75], out: [0, -1, 0], turn: 0, lead: [[0.7, -2.0, -0.7], [0.98, -1.86, -0.6], [1.12, -1.5, -0.52], [1.15, -1.02, -0.5]] }], // prettier-ignore
    wires: [
      ['RD/YE', '12 V'],
      ['GY', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'injectors',
    kind: 'actuator',
    shape: 'none',
    symbol: 'solenoid',
    spots: each((z) => ({ at: [0, 4.13, z + 0.2], out: [0, 0, 1], lead: injectorLead(z) })), // prettier-ignore
    wires: [
      ['RD/BK', '+'],
      ['BU/BK', '−'],
    ],
    gauge: 1.5,
  },
  {
    id: 'glow',
    kind: 'actuator',
    shape: 'none',
    symbol: 'heater',
    spots: each((z) => ({ at: onPlug(PLUG_LENGTH, z), out: [0.95, 0.32, 0], lead: [[1.2, 2.52, z - 0.1], [1.04, 2.38, z - 0.28], [0.82, 2.27, z - 0.34]] })), // prettier-ignore
    wires: [['BK/YE', '6 V']],
    gauge: 2.5,
  },
  {
    id: 'glowunit',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'switch',
    spots: [{ at: [GLOW_UNIT[0], GLOW_UNIT[1] - 0.01, GLOW_UNIT[2] - 0.3], out: [0, 0, -1], lead: [[1.1, 2.24, -1.6], [0.94, 2.22, -1.62], [0.78, 2.24, -1.56]] }], // prettier-ignore
    wires: [
      ['RD', 'B+'],
      ['WH/BU', 'CTL'],
      ['BK', 'E'],
    ],
    gauge: 6,
  },
  {
    id: 'metering',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [METERING[0], METERING[1], METERING[2] - 0.035], out: [0, 0, -1], lead: [[1.34, 1.3, 0.76], [1.46, 1.6, 0.8], [1.34, 2.0, 0.8], [1.02, 2.24, 0.76], [0.81, 2.25, 0.7]] }], // prettier-ignore
    wires: [
      ['RD/GN', '12 V'],
      ['VT/WH', 'CTL'],
    ],
    gauge: 1,
  },
  {
    id: 'railvalve',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [RAIL.x, RAIL.y, RAIL.from - 0.255], out: [0, 0, -1], lead: [[0.94, 3.56, -2.2], [0.88, 3.36, -2.16], [0.84, 3.25, -1.98]] }], // prettier-ignore
    wires: [
      ['RD/GN', '12 V'],
      ['VT/GN', 'CTL'],
    ],
    gauge: 1,
  },
  {
    id: 'vanes',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [VANE_VALVE[0] - VALVE_LENGTH, VANE_VALVE[1], VANE_VALVE[2]], out: [-1, 0, 0], lead: [[-1.12, 1.94, 1.6], [-0.94, 2.2, 1.78], [-0.86, 2.5, 1.84], [-0.86, 3.2, 1.8], [-0.94, 3.45, 1.6]] }], // prettier-ignore
    wires: [
      ['RD/GN', '12 V'],
      ['BU/GN', 'CTL'],
    ],
  },
  {
    id: 'egrvalve',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [EGR_VALVE[0] + VALVE_LENGTH, EGR_VALVE[1], EGR_VALVE[2]], out: [1, 0, 0], lead: [[1.88, 1.94, 0.3], [1.72, 2.02, 0.06], [1.4, 2.12, 0], [1.0, 2.26, 0.0], [0.8, 2.25, 0]] }], // prettier-ignore
    wires: [
      ['RD/GN', '12 V'],
      ['GY/BU', 'CTL'],
    ],
  },
  {
    id: 'swirl',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [valve(SWIRL_VALVE)],
    wires: [
      ['RD/GN', '12 V'],
      ['GN/GY', 'CTL'],
    ],
  },
  {
    id: 'starter',
    kind: 'actuator',
    shape: 'eyelet',
    symbol: 'motor',
    spots: [{ at: [1.24, 0.04, -1.25], out: [0, 0, 1], lead: [[1.3, 0.1, -0.92], [1.24, 0.36, -0.7], [1.1, 0.48, -0.54]] }], // prettier-ignore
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
    spots: [{ at: [BELT.alternator[0] + 0.06, BELT.alternator[1] - 0.12, 1.81], out: [0, 0, -1], lead: [[1.6, 0.3, 1.44], [1.34, 0.56, 1.2], [1.12, 0.62, 0.8], [1.08, 0.66, 0], [1.05, 0.6, -0.42], [1.05, 0.5, -0.5]] }], // prettier-ignore
    wires: [
      ['RD', 'B+'],
      ['GY/RD', 'LIN'],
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
        at: [-0.56, 3.42, -HALF],
        out: [0, 0, -1],
        lead: [
          [-0.62, 3.36, -2.32],
          [-0.54, 3.2, -2.18],
        ],
      },
    ],
    wires: [
      ['RD', '12 V'],
      ['BK', 'GND'],
      ['GN', 'CAN H'],
      ['YE', 'CAN L'],
      ['WH/VT', 'BUS A'],
    ],
    gauge: 2.5,
    fuse: '30 A',
  },
] as const satisfies readonly Device[];

export type M47Device = (typeof devices)[number]['id'];

const LEFT: Vec3 = [-0.3, 3.26, -2.14];
const RIGHT: Vec3 = [0.3, 3.26, -2.14];

/** From the engine computer at the rear: over the cover, along both sides of the head, and down to the crankshaft. */
export const wiring: WiringDefinition = {
  scale: 0.85,
  cover: { finish: 'plastic' },
  view: [52, 26],
  runs: [
    { r: 0.042, path: [RIGHT, [0.44, 3.62, -2.16], [0.6, 3.84, -2.1], [0.7, 3.95, -1.92], [0.7, 3.95, 1.4]] }, // prettier-ignore
    { r: 0.034, path: [RIGHT, [0.58, 3.2, -2.16], [0.8, 3.2, -2.07], [0.845, 3.24, -1.86], [0.845, 3.24, 1.28]] },
    { r: 0.042, path: [RIGHT, [0.6, 3.08, -2.18], [0.86, 2.88, -2.12], [0.88, 2.5, -2.08], [0.82, 2.27, -1.92], [0.77, 2.24, -1.7], [0.77, 2.24, 1.1]] }, // prettier-ignore
    { r: 0.034, path: [[1.15, -1.02, -0.5], [1.14, -0.5, -0.5], [1.05, -0.1, -0.5], [1.05, 0.5, -0.5], [1.0, 0.74, -0.5], [0.78, 1.1, -0.5], [0.72, 1.4, -0.5], [0.72, 1.95, -0.5], [0.77, 2.24, -0.5]] }, // prettier-ignore
    { r: 0.034, path: [LEFT, [-0.6, 3.14, -2.17], [-0.84, 2.9, -2.1], [-0.86, 2.3, -2.07], [-0.78, 1.7, -2.06], [-0.84, 1.44, -1.97], [-0.88, 1.1, -1.86], [-1.0, 0.76, -1.86], [-1.06, 0.56, -1.88]] }, // prettier-ignore
    { r: 0.034, path: [LEFT, [-0.6, 3.3, -2.17], [-0.86, 3.42, -2.08], [-0.94, 3.45, -1.9], [-0.94, 3.45, 1.6]] },
  ],
  devices,
};
