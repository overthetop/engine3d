import type { Device, Spot, WiringDefinition } from '../../modeling/wiring';
import type { Vec3 } from '../../types';
import { dims } from './dims';
import { SENSOR_Z } from './parts/cams';
import { ACTUATORS, onActuator, TOP_Y } from './parts/cover';
import { VALVE_MOTOR } from './parts/cooling';
import { PROBES } from './parts/exhaust';
import { HP_PUMP, onInjector, RAIL_X, RAIL_Y } from './parts/fuel';
import { COIL_Y } from './parts/ignition';
import { FLAP_SENSOR, FLAP_VALVE, PLENUM, THROTTLE_Z } from './parts/intake';
import { OIL_PORT, OIL_PORTS } from './parts/oilfilter';
import { PRESSURE_VALVE } from './parts/oilpump';
import { UPPER_Z } from './parts/timingcase';
import { RECIRCULATION, WASTEGATE } from './parts/turbo';
import { camCenter, SIDES } from './shapes';

/** One spot for every item of a list that is not empty. */
const spots = <T>(items: readonly T[], place: (item: T) => Spot): readonly [Spot, ...Spot[]] => {
  const [first, ...rest] = items;
  return [place(first), ...rest.map(place)];
};

/** The plug of an injector hangs below its body. */
const [INJECTOR_X, INJECTOR_Y] = onInjector(0.62, 0);
const [ACT_X, ACT_Y] = onActuator(0.585, 0);

const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'ecu',
    symbol: 'plug',
    spots: [{ at: [0, 2.72, -1.9], out: [0, 0, -1], turn: 0 }],
    wires: [],
  },
  {
    id: 'crank',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'hall',
    spots: [{ at: [0.94, 0.05, -1.79], out: [1, 0, 0], turn: -90, lead: [[1.32, 0.06, -1.5], [1.12, 0.16, -0.9], [1.08, 0.2, -0.4], [1.08, 0.25, -0.24]] }], // prettier-ignore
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
    spots: spots(SIDES, (side) => ({
      at: [camCenter(side)[0], TOP_Y + 0.02, SENSOR_Z - 0.02],
      out: [0, 1, 0],
      turn: 90,
      lead: side > 0 ? [[0.36, 4.36, 1.74], [0.1, 4.2, 1.78], [-0.22, 4.02, 1.78]] : [[-0.4, 4.34, 1.76], [-0.25, 4.03, 1.78]], // prettier-ignore
    })),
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
    spots: [{ at: [0.855, 3.46, -1.55], out: [1, 0, 0], lead: [[1.22, 3.42, -1.42], [1.08, 3.32, -1.2], [0.94, 3.29, -1.1]] }], // prettier-ignore
    wires: [
      ['BU/WH', 'SIG'],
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
        at: [0.61, 1.74, 0],
        out: [1, 0, 0],
        turn: 90,
        lead: [
          [0.74, 2.02, 0],
          [0.98, 2.12, 0.02],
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
    id: 'rail',
    kind: 'sensor',
    shape: 'pressure',
    symbol: 'pressure',
    spots: [
      {
        at: [RAIL_X, RAIL_Y - 0.085, 0.08],
        out: [0, -1, 0],
        lead: [
          [1.18, 1.98, 0.12],
          [1.01, 2.1, 0.16],
        ],
      },
    ],
    wires: [
      ['RD/YE', '5 V'],
      ['VT', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'boost',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'pressure',
    spots: [{ at: [PLENUM.x, PLENUM.y + 0.265, THROTTLE_Z + 0.01], out: [0, 1, 0], turn: 180, lead: [[1.68, 3.06, 1.66], [1.5, 2.92, 1.67], [1.475, 2.6, 1.62], [1.46, 2.2, 1.44], [1.28, 2.1, 1.3], [1.02, 2.12, 1.24]] }], // prettier-ignore
    wires: [
      ['RD/YE', '5 V'],
      ['GN/BU', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'manifold',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'pressure',
    spots: [{ at: [PLENUM.x, PLENUM.y + 0.33, 0], out: [0, 1, 0], turn: 90, lead: [[1.66, 3.1, 0], [1.48, 2.92, 0], [1.42, 2.6, 0.02], [1.4, 2.3, 0.04], [1.24, 2.12, 0.2], [1.02, 2.12, 0.26]] }], // prettier-ignore
    wires: [
      ['RD/YE', '5 V'],
      ['GN/WH', 'SIG'],
      ['BU/YE', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'oillevel',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'thermistor',
    spots: [{ at: [0.69, -1.44, -0.2], out: [1, -0.1, 0], turn: 0, lead: [[1.12, -1.44, -0.2], [1.15, -1.2, -0.2], [1.13, -0.96, -0.2]] }], // prettier-ignore
    wires: [
      ['RD/YE', '12 V'],
      ['GY', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'oilpressure',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'switch',
    spots: spots(OIL_PORTS.slice(0, 2), (z) => ({ at: [OIL_PORT.x, OIL_PORT.y, z], out: [1, 0, 0], lead: [[1.22, 1.92, z - 0.02], [1.01, 2.11, z - 0.06]] })), // prettier-ignore
    wires: [['BN/GN', 'SIG']],
  },
  {
    id: 'jetswitch',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'switch',
    spots: [{ at: [0.58, 1.4, -1.88], out: [0, 0, -1], lead: [[0.66, 1.5, -2.08], [0.82, 1.85, -2.0], [0.87, 2.1, -1.8]] }], // prettier-ignore
    wires: [['BN/YE', 'SIG']],
  },
  {
    id: 'flapsensor',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'hall',
    spots: [{ at: FLAP_SENSOR, out: [0, 0, 1], turn: 0, lead: [[0.98, 2.5, 2.06], [0.86, 2.24, 1.86], [0.92, 2.14, 1.4], [1.0, 2.12, 1.2]] }], // prettier-ignore
    wires: [
      ['RD/YE', '5 V'],
      ['GN/YE', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'lambda',
    kind: 'sensor',
    shape: 'probe',
    symbol: 'lambda',
    spots: [{ ...PROBES[0], lead: [[-2.24, 2.92, -0.84], [-1.8, 3.22, -0.82], [-1.3, 3.42, -0.8], [-0.96, 3.47, -0.74]] }], // prettier-ignore
    wires: [
      ['RD', '12 V'],
      ['WH/BK', 'CTL'],
      ['YE', 'SIG'],
      ['BK', 'GND'],
      ['GN', 'SIG'],
    ],
  },
  {
    id: 'lambdacat',
    kind: 'sensor',
    shape: 'probe',
    symbol: 'lambda',
    spots: [{ ...PROBES[1], lead: [[-2.62, 0.95, -1.3], [-2.6, 1.8, -1.5], [-2.3, 2.7, -1.5], [-1.7, 3.3, -1.44], [-1.2, 3.44, -1.36], [-1.0, 3.46, -1.3]] }], // prettier-ignore
    wires: [
      ['RD', '12 V'],
      ['WH/BU', 'CTL'],
      ['YE/GY', 'SIG'],
      ['BK', 'GND'],
    ],
  },
  {
    id: 'injectors',
    kind: 'actuator',
    shape: 'none',
    symbol: 'solenoid',
    spots: spots(dims.bores, (z) => ({ at: [INJECTOR_X + 0.03, INJECTOR_Y - 0.19, z], out: [0, -1, 0], lead: [[INJECTOR_X + 0.01, 2.13, z - 0.03]] })), // prettier-ignore
    wires: [
      ['RD/BK', '+'],
      ['BU/BK', '−'],
    ],
    gauge: 1,
  },
  {
    id: 'pump',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [HP_PUMP[0], HP_PUMP[1] + 0.02, HP_PUMP[2] - 0.42], out: [0, 0, -1], lead: [[-0.4, 4.08, -2.46], [-0.22, 3.88, -2.36], [-0.13, 3.7, -2.16]] }], // prettier-ignore
    wires: [
      ['RD/BK', '+'],
      ['VT/WH', '−'],
    ],
    gauge: 1,
  },
  {
    id: 'coils',
    kind: 'actuator',
    shape: 'none',
    symbol: 'spark',
    spots: spots(dims.bores, (z) => ({ at: [0, COIL_Y - 0.05, z + 0.285], out: [0, 0, 1], lead: [[-0.08, 3.93, z + 0.38], [-0.2, 3.99, z + 0.45]] })), // prettier-ignore
    wires: [
      ['GN/RD', '12 V'],
      ['BK/VT', 'CTL'],
      ['BN', 'GND'],
      ['BN/BK', 'E'],
    ],
    gauge: 1.5,
  },
  {
    id: 'throttle',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [{ at: [PLENUM.x + 0.32, 1.9, THROTTLE_Z + 0.01], out: [0, -1, 0], lead: [[2.1, 1.62, 1.44], [1.86, 1.76, 1.24], [1.5, 1.92, 1.14], [1.2, 2.06, 1.1], [1.02, 2.12, 1.06]] }], // prettier-ignore
    wires: [
      ['WH/GN', '+'],
      ['WH/RD', '−'],
      ['RD/WH', '5 V'],
      ['YE/GN', 'SIG'],
      ['YE/BU', 'SIG'],
      ['BN', 'GND'],
    ],
    gauge: 1.5,
  },
  {
    id: 'camvalves',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: spots(SIDES, (side) => ({ at: [camCenter(side)[0], camCenter(side)[1], UPPER_Z + 0.225], out: [0, 0, 1], lead: [[side * 0.46, 3.72, UPPER_Z + 0.6], [side * 0.36, 4.1, UPPER_Z + 0.42], [side * 0.24, 4.29, UPPER_Z + 0.08], [side * 0.1 - 0.12, 4.27, 2.05], [-0.23, 4.06, 1.86]] })), // prettier-ignore
    wires: [
      ['RD/GN', '12 V'],
      ['GY/BU', 'CTL'],
    ],
    gauge: 1,
  },
  {
    id: 'lift',
    kind: 'actuator',
    shape: 'none',
    symbol: 'solenoid',
    spots: spots(ACTUATORS, (z) => ({ at: [ACT_X, ACT_Y, z], out: [-1, 1, 0], lead: [[ACT_X + 0.03, ACT_Y + 0.1, z], [-0.62, 4.07, Math.max(z, -1.46)], [-0.24, 4.0, Math.max(z, -1.42) + 0.02]] })), // prettier-ignore
    wires: [
      ['RD/GN', '12 V'],
      ['VT/GN', 'CTL'],
    ],
  },
  {
    id: 'wastegate',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [{ at: [WASTEGATE[0], WASTEGATE[1] - 0.02, WASTEGATE[2] + 0.17], out: [0, 0, 1], lead: [[-1.42, 3.12, 1.12], [-1.16, 3.36, 1.0], [-1.0, 3.46, 0.9]] }], // prettier-ignore
    wires: [
      ['WH/BU', '+'],
      ['WH/BN', '−'],
      ['RD/WH', '5 V'],
      ['YE/RD', 'SIG'],
      ['BN', 'GND'],
    ],
    gauge: 1,
  },
  {
    id: 'recirculation',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [RECIRCULATION[0], RECIRCULATION[1], RECIRCULATION[2] + 0.175], out: [0, 0, 1], lead: [[-1.2, 2.66, 1.63], [-1.08, 2.9, 1.5], [-1.0, 3.28, 1.26], [-0.96, 3.44, 1.12]] }], // prettier-ignore
    wires: [
      ['RD/GN', '12 V'],
      ['GN/GY', 'CTL'],
    ],
  },
  {
    id: 'coolantvalve',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [{ at: [VALVE_MOTOR[0] + 0.02, VALVE_MOTOR[1] + 0.05, VALVE_MOTOR[2] + 0.25], out: [0, 0, 1], lead: [[1.72, 1.84, -0.52], [1.44, 1.96, -0.56], [1.2, 2.08, -0.62], [1.04, 2.12, -0.66]] }], // prettier-ignore
    wires: [
      ['RD/GN', '12 V'],
      ['GY/RD', 'LIN'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'jets',
    kind: 'actuator',
    shape: 'flange',
    symbol: 'solenoid',
    spots: [{ at: [OIL_PORT.x, OIL_PORT.y, OIL_PORTS[2]], out: [1, 0, 0], turn: -90, lead: [[1.2, 1.94, 0.64], [1.01, 2.11, 0.6]] }], // prettier-ignore
    wires: [
      ['RD/GN', '12 V'],
      ['BU/GN', 'CTL'],
    ],
  },
  {
    id: 'oilvalve',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [PRESSURE_VALVE[0] + 0.1, PRESSURE_VALVE[1], PRESSURE_VALVE[2]], out: [1, 0, 0], lead: [[1.46, -0.78, 1.9], [1.24, -0.93, 1.6], [1.16, -0.96, 0.8], [1.13, -0.94, -0.19]] }], // prettier-ignore
    wires: [
      ['RD/GN', '12 V'],
      ['BU/RD', 'CTL'],
    ],
  },
  {
    id: 'flapvalve',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: FLAP_VALVE, out: [0, 1, 0], lead: [[1.66, 3.12, 0.88], [1.48, 2.92, 0.88], [1.42, 2.6, 0.9], [1.4, 2.3, 0.92], [1.24, 2.12, 0.96], [1.02, 2.12, 1.0]] }], // prettier-ignore
    wires: [
      ['RD/GN', '12 V'],
      ['WH/YE', 'CTL'],
    ],
  },
  {
    id: 'starter',
    kind: 'actuator',
    shape: 'eyelet',
    symbol: 'motor',
    spots: [{ at: [-1.3, 0.04, -1.25], out: [0, 0, 1], lead: [[-1.36, 0.08, -0.9], [-1.1, 0.5, -0.74], [-1.2, 1.06, -0.66], [-1.02, 1.42, -0.58], [-0.76, 1.9, -0.56], [-1.12, 2.24, -0.56], [-1.26, 2.7, -0.56], [-1.12, 3.28, -0.56], [-0.97, 3.46, -0.6]] }], // prettier-ignore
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
    spots: [{ at: [1.42, 1.42, 1.74], out: [0, 0, -1], lead: [[1.56, 1.5, 1.42], [1.54, 1.82, 1.22], [1.28, 2.02, 1.18], [1.04, 2.12, 1.14]] }], // prettier-ignore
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
        at: [0.68, 3.44, -1.9],
        out: [0, 0, -1],
        lead: [
          [0.72, 3.38, -2.24],
          [0.62, 3.2, -2.1],
        ],
      },
    ],
    wires: [
      ['RD', '12 V'],
      ['BK', 'GND'],
      ['PK', 'BUS A'],
      ['GN', 'BUS B'],
      ['OG/BK', 'CAN H'],
      ['OG/BN', 'CAN L'],
    ],
    gauge: 2.5,
    fuse: '30 A',
  },
] as const satisfies readonly Device[];

export type AudiDevice = (typeof devices)[number]['id'];

const LEFT: Vec3 = [-0.3, 3.26, -2.08];
const RIGHT: Vec3 = [0.3, 3.26, -2.08];

/** From the engine computer at the rear: over the coils, along the turbocharger, and above and below the intake ports. */
export const wiring: WiringDefinition = {
  scale: 0.85,
  cover: { finish: 'plastic' },
  view: [52, 26],
  runs: [
    { r: 0.045, path: [LEFT, [-0.18, 3.6, -2.13], [-0.08, 3.86, -2.06], [0, 3.99, -1.9], [0, 3.99, -1.62], [-0.22, 4.0, -1.36], [-0.24, 4.0, 1.4], [-0.24, 4.01, 1.86]] }, // prettier-ignore
    { r: 0.042, path: [LEFT, [-0.6, 3.2, -2.1], [-0.88, 3.24, -2.02], [-0.96, 3.4, -1.82], [-0.95, 3.47, -1.5], [-0.95, 3.47, 1.14]] }, // prettier-ignore
    { r: 0.036, path: [RIGHT, [0.6, 3.2, -2.1], [0.86, 3.22, -1.98], [0.9, 3.28, -1.7], [0.9, 3.28, -1.06]] },
    { r: 0.045, path: [RIGHT, [0.58, 3.14, -2.1], [0.88, 2.96, -2.04], [0.92, 2.6, -2.02], [0.9, 2.3, -1.96], [0.86, 2.12, -1.76], [0.9, 2.1, -1.5], [1.0, 2.12, -1.2], [1.0, 2.12, 1.26]] }, // prettier-ignore
    { r: 0.034, path: [[1.13, -0.94, -0.2], [1.12, -0.5, -0.22], [1.06, 0.1, -0.22], [1.08, 0.45, -0.22], [1.17, 0.74, -0.22], [1.0, 1.08, -0.22], [0.76, 1.42, -0.22], [0.78, 1.9, -0.22], [0.98, 2.1, -0.22]] }, // prettier-ignore
  ],
  devices,
};
