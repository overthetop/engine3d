import type { Device, Spot, WiringDefinition } from '../../modeling/wiring';
import type { Vec3 } from '../../types';
import { dims } from './dims';
import { ALTERNATOR } from './parts/accessory';
import { SENSOR_Z } from './parts/cams';
import { TOP_Y } from './parts/cover';
import { MIXER } from './parts/egr';
import { onPlug, PLUG_LENGTH } from './parts/glow';
import { METERING } from './parts/hpump';
import { RAIL } from './parts/injectors';
import { EGR_VALVE, SWIRL_VALVE } from './parts/intake';
import { OIL_PORT } from './parts/oilfilter';
import { AIR_METER, VANE_VALVE } from './parts/turbo';
import { camCenter, HALF, HEAD_W, PLENUM } from './shapes';
import { VALVE_LENGTH } from './vacuum';

/** One spot for each cylinder. */
const each = (place: (z: number) => Spot): readonly [Spot, ...Spot[]] => {
  const [first, ...rest] = dims.bores;
  return [place(first), ...rest.map(place)];
};

/** The plug of a valve beside the plenum, whose cable crosses over to the head. */
const valve = ([x, y, z]: Vec3): Spot => ({ at: [x + VALVE_LENGTH, y, z], out: [1, 0, 0], lead: [[x + 0.56, y + 0.12, z + 0.02], [x + 0.4, 3.2, z + 0.06], [x, 3.36, z + 0.08], [1.1, 3.36, z + 0.1], [0.88, 3.27, z + 0.12]] }); // prettier-ignore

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
    spots: [{ at: [-0.95, -0.16, -1.86], out: [-1, 0, 0], turn: 90, lead: [[-1.3, -0.12, -1.86], [-1.16, 0.2, -1.88], [-1.06, 0.5, -1.92]] }], // prettier-ignore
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
    spots: [{ at: [camCenter(1)[0], TOP_Y + 0.02, SENSOR_Z], out: [0, 1, 0], turn: 180, lead: [[0.38, 4.34, -1.6], [0.48, 4.14, -1.46], [0.52, 4.0, -1.3]] }], // prettier-ignore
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
    spots: [{ at: [AIR_METER[0] - 0.32, AIR_METER[1], AIR_METER[2]], out: [-1, 0, 0], lead: [[-2.06, 3.56, 1.12], [-1.96, 3.86, 1.3], [-1.4, 3.98, 1.56], [-0.98, 3.86, 1.64], [-0.8, 3.86, 1.67]] }], // prettier-ignore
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
    spots: [{ at: [PLENUM.x, PLENUM.y + 0.21, -0.44], out: [0, 1, 0], turn: 90, lead: [[1.18, 3.56, -0.5], [1.06, 3.4, -0.56], [0.88, 3.27, -0.6]] }], // prettier-ignore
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
    spots: [{ at: [MIXER.x + 0.245, MIXER.y, 1.9], out: [1, 0, 0], lead: [[1.86, 3.06, 1.86], [1.76, 3.32, 1.62], [1.44, 3.36, 1.3], [1.12, 3.35, 1.22], [0.88, 3.27, 1.16]] }], // prettier-ignore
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
    id: 'coolant',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [{ at: [HEAD_W, 3.42, -1.46], out: [1, 0, 0], lead: [[1.1, 3.38, -1.44], [1.02, 3.28, -1.34], [0.87, 3.25, -1.24]] }], // prettier-ignore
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
    spots: [{ at: [0.67, -1.48, -0.5], out: [1, -0.1, 0], turn: 0, lead: [[1.12, -1.48, -0.5], [1.18, -1.26, -0.5], [1.15, -1.02, -0.5]] }], // prettier-ignore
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
    spots: each((z) => ({ at: [0, 4.13, z + 0.2], out: [0, 0, 1], lead: [[0.06, 4.14, z + 0.32], [0.26, 4.04, z + 0.33], [0.5, 4.0, z + 0.34]] })), // prettier-ignore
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
    wires: [['BK/YE', '12 V']],
    gauge: 2.5,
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
    spots: [{ at: [VANE_VALVE[0] - VALVE_LENGTH, VANE_VALVE[1], VANE_VALVE[2]], out: [-1, 0, 0], lead: [[-1.1, 1.94, 1.6], [-0.92, 2.2, 1.78], [-0.86, 2.6, 1.8], [-0.86, 3.2, 1.78], [-0.88, 3.6, 1.7], [-0.86, 3.77, 1.64]] }], // prettier-ignore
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
    spots: [valve(EGR_VALVE)],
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
    spots: [{ at: [ALTERNATOR[0] + 0.06, ALTERNATOR[1] - 0.12, 1.85], out: [0, 0, -1], lead: [[1.46, 0.4, 1.48], [1.28, 0.56, 1.2], [1.12, 0.62, 0.8], [1.08, 0.62, 0], [1.05, 0.55, -0.42], [1.05, 0.5, -0.5]] }], // prettier-ignore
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

/** From the engine computer at the rear: over the cover, along both sides of the intake ports, and down to the crankshaft. */
export const wiring: WiringDefinition = {
  scale: 0.85,
  cover: { finish: 'plastic' },
  view: [52, 26],
  runs: [
    { r: 0.042, path: [RIGHT, [0.42, 3.62, -2.16], [0.5, 3.88, -2.08], [0.52, 3.995, -1.88], [0.52, 3.995, 1.46], [0.44, 4.0, 1.68], [0.2, 3.96, 1.76], [-0.2, 3.96, 1.76], [-0.5, 3.99, 1.74], [-0.72, 3.93, 1.7], [-0.86, 3.78, 1.64]] }, // prettier-ignore
    { r: 0.034, path: [RIGHT, [0.58, 3.2, -2.16], [0.8, 3.2, -2.07], [0.845, 3.24, -1.86], [0.845, 3.24, 1.28]] },
    { r: 0.042, path: [RIGHT, [0.6, 3.08, -2.18], [0.86, 2.88, -2.12], [0.88, 2.5, -2.08], [0.82, 2.27, -1.92], [0.77, 2.24, -1.7], [0.77, 2.24, 1.1]] }, // prettier-ignore
    { r: 0.034, path: [[1.15, -1.02, -0.5], [1.14, -0.5, -0.5], [1.05, -0.1, -0.5], [1.05, 0.5, -0.5], [1.0, 0.74, -0.5], [0.78, 1.1, -0.5], [0.72, 1.4, -0.5], [0.72, 1.95, -0.5], [0.77, 2.24, -0.5]] }, // prettier-ignore
    { r: 0.034, path: [LEFT, [-0.6, 3.14, -2.17], [-0.84, 2.9, -2.1], [-0.86, 2.3, -2.07], [-0.78, 1.7, -2.06], [-0.86, 1.1, -2.04], [-1.02, 0.7, -1.96], [-1.06, 0.46, -1.92]] }, // prettier-ignore
  ],
  devices,
};
