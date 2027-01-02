import type { Device, Spot, WiringDefinition } from '../../modeling/wiring';
import { dims } from './dims';
import { ALTERNATOR, COMPRESSOR } from './parts/accessory';
import { CRANK_SENSOR, KNOCK_X } from './parts/block';
import { SENSOR_Z } from './parts/cams';
import { CHARGE_SEAT } from './parts/charge';
import { PUMP_PLUG, THERMOSTAT } from './parts/cooling';
import { ACTUATOR, CHANNEL_Y, TOP_Y, onPlug } from './parts/cover';
import { PROBES } from './parts/exhaust';
import { FUEL_SEAT, RAIL_X, RAIL_Y, onPump } from './parts/fuel';
import { COIL_HEAD } from './parts/ignition';
import { COMPUTER } from './parts/intake';
import { PRESSURE_VALVE } from './parts/oilpump';
import { LEVEL } from './parts/pan';
import { STARTER } from './parts/starter';
import { PRESSURE_SEAT, UPPER_Z } from './parts/timingcase';
import { BYPASS, WASTEGATE } from './parts/turbo';
import { PURGE, VENT_HEATER, VENT_VALVE } from './parts/venting';
import { HEAD_W, PLENUM, THROTTLE, camCenter } from './shapes';
import { COILS, INJECTORS, runs } from './loom';

/** One spot for each cylinder. */
const each = (place: (z: number, cylinder: number) => Spot): readonly [Spot, ...Spot[]] => {
  const [first, ...rest] = dims.bores;
  return [place(first, 0), ...rest.map((z, i) => place(z, i + 1))];
};

const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'ecu',
    symbol: 'plug',
    spots: [{ at: COMPUTER, out: [1, 0, 0], turn: 90 }], // prettier-ignore
    wires: [], // prettier-ignore
  },
  {
    id: 'crank',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'hall',
    spots: [{ at: CRANK_SENSOR, out: [0, 0, 1], turn: 90, lead: [[-1.05, 0, -1.22], [-1.08, -0.48, -0.72], [-1.14, -0.54, -0.66], [-1.14, -0.54, -0.06], [-1.14, -0.6, 0], [-1.14, -0.6, 1.08], [-1.14, -0.54, 1.14], [-1.14, -0.54, 1.8], [-1.26, -0.42, 1.92], [-1.32, -0.18, 2.04], [-1.4, -0.1, 2.08]] }], // prettier-ignore
    wires: [['RD/WH', '5 V'], ['GN', 'SIG'], ['BN', 'GND']], // prettier-ignore
    hiddenBy: ['mounts'],
  },
  {
    id: 'cam',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'hall',
    spots: [{ at: [camCenter(1)[0], TOP_Y + 0.04, SENSOR_Z], out: [0, 1, 0], turn: 90, lead: [[0.63, 4.4, 1.7], [0.18, 4.32, 1.62], [-0.06, 4.08, 1.62], [-0.46, 4.06, 1.3]] }, { at: [camCenter(-1)[0], TOP_Y + 0.04, SENSOR_Z], out: [0, 1, 0], turn: 90, lead: [[-0.63, 4.4, 1.7], [-0.48, 4.2, 1.62], [-0.48, 4.08, 1.5], [-0.46, 4.06, 1.3]] }], // prettier-ignore
    wires: [['RD/WH', '5 V'], ['YE', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'coolant',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [{ at: [HEAD_W + 0.035, 3.2, -1.72], out: [1, 0, 0], lead: [[1.52, 3.2, -1.72], [1.44, 3.18, -1.68], [1.38, 3.24, -1.62], [1.32, 3.24, -1.62], [1.28, 3.28, -1.61]] }], // prettier-ignore
    wires: [['BU/WH', 'SIG'], ['BN', 'GND']], // prettier-ignore
    hiddenBy: ['breather'],
  },
  {
    id: 'knock',
    kind: 'sensor',
    shape: 'knock',
    symbol: 'piezo',
    spots: [{ at: [KNOCK_X, 1.24, 1.68], out: [1, 0, 0], turn: 90, lead: [[0.88, 1.24, 1.24], [0.96, 1.26, 1.32], [0.96, 1.26, 1.38], [1.02, 1.26, 1.44], [1.14, 1.38, 1.56], [1.26, 1.38, 1.68], [1.32, 1.38, 1.68], [1.58, 1.4, 1.94]] }, { at: [KNOCK_X, 1.42, -1.05], out: [1, 0, 0], turn: 90, lead: [[0.88, 1.42, -1.49], [0.9, 1.45, -1.14]] }], // prettier-ignore
    wires: [['BK', 'SIG'], ['WH', 'SIG'], ['BK', 'SHD']], // prettier-ignore
    screened: true,
  },
  {
    id: 'rail',
    kind: 'sensor',
    shape: 'pressure',
    symbol: 'pressure',
    spots: [{ at: [RAIL_X, RAIL_Y + 0.035, 1.6], out: [0, 0.7, 0.71], lead: [[0.2, 4.51, 2.05], [-0.48, 4.26, 1.8], [-0.48, 4.02, 1.56], [-0.46, 4.06, 1.3]] }], // prettier-ignore
    wires: [['RD/WH', '5 V'], ['VT', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'lowpressure',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'pressure',
    spots: [{ at: [FUEL_SEAT[0], FUEL_SEAT[1] + 0.065, FUEL_SEAT[2]], out: [0, 1, 0], lead: [[1.16, 4.1, 1.1], [1.02, 4.02, 1.02], [1.02, 3.78, 1.02], [1.26, 3.54, 0.96], [1.28, 3.28, 1]] }], // prettier-ignore
    wires: [['RD/WH', '5 V'], ['VT/WH', 'SIG'], ['BU/YE', 'SIG'], ['BN', 'GND']], // prettier-ignore
    hiddenBy: ['airfilterbox'],
  },
  {
    id: 'boost',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'pressure',
    spots: [{ at: [CHARGE_SEAT[0] + 0.03, CHARGE_SEAT[1], CHARGE_SEAT[2]], out: [1, 0.1, 0], turn: 90, lead: [[3.78, 0.77, 3.68], [3.36, 0.84, 3.66], [3.3, 1.2, 3.6], [3.06, 1.56, 3.36], [2.64, 2.16, 3.3], [1.56, 1.98, 2.22], [1.56, 1.99, 1.98]] }], // prettier-ignore
    wires: [['RD/YE', '5 V'], ['GN/BU', 'SIG'], ['BU/GN', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'manifold',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'pressure',
    spots: [{ at: [PLENUM.x + 0.28, PLENUM.y + 0.09, -0.92], out: [1, 0, 0], turn: 90, lead: [[3.02, 2.59, -0.92], [2.7, 2.58, -0.9], [2.64, 2.82, -0.78], [2.04, 3.3, -0.18], [2.03, 3.43, -0.2]] }], // prettier-ignore
    wires: [['RD/YE', '5 V'], ['GN/WH', 'SIG'], ['BU/YE', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'oillevel',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'thermistor',
    spots: [{ at: [LEVEL[0] + 0.08, LEVEL[1], LEVEL[2]], out: [1, 0, 0], turn: 0, lead: [[1.26, -1.78, -1.3], [0.96, -1.5, -1.26], [1.02, -1.08, -1.26], [1.2, -0.9, -1.08], [1.11, -0.34, -0.95]] }], // prettier-ignore
    wires: [['RD/YE', '12 V'], ['GY', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'oilpressure',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'pressure',
    spots: [{ at: PRESSURE_SEAT, out: [1, 0, 0], lead: [[1.13, 2.16, 2.8], [1.32, 2.16, 2.46], [1.33, 2.15, 1.98]] }], // prettier-ignore
    wires: [['RD/WH', '5 V'], ['BN/GN', 'SIG'], ['BN', 'GND']], // prettier-ignore
    hiddenBy: ['throttle', 'coolanthoses'],
  },
  {
    id: 'lambda',
    kind: 'sensor',
    shape: 'probe',
    symbol: 'lambda',
    spots: [{ at: PROBES[0].at, out: [-0.55, 0.8, 0.1], lead: [[-2.82, 2.47, 0.16], [-2.76, 2.52, 0.54], [-1.68, 3.24, 0.54], [-1.1, 3.25, 0.55]] }], // prettier-ignore
    wires: [['RD', '12 V'], ['WH/BK', 'CTL'], ['YE', 'SIG'], ['BK', 'GND'], ['GN', 'SIG']], // prettier-ignore
  },
  {
    id: 'lambdacat',
    kind: 'sensor',
    shape: 'probe',
    symbol: 'lambda',
    spots: [{ at: PROBES[1].at, out: [-1, 0.25, 0.1], lead: [[-3.02, 0.64, -0.95], [-2.76, 0.66, -0.9], [-2.64, 0.72, -0.24], [-2.64, 1.08, 0.18], [-2.28, 1.38, 0.54], [-1.92, 1.32, 1.02], [-1.92, 1.32, 1.32], [-2.04, 1.68, 1.68], [-1.4, 1.75, 2.18]] }], // prettier-ignore
    wires: [['RD', '12 V'], ['WH/BU', 'CTL'], ['YE/GY', 'SIG'], ['BK', 'GND']], // prettier-ignore
  },
  {
    id: 'injectors',
    kind: 'actuator',
    shape: 'none',
    symbol: 'piezo',
    spots: each((z, i) => ({ at: [-0.135, CHANNEL_Y + 0.33, z], out: [-1, 0, 0], lead: INJECTORS[i] })), // prettier-ignore
    wires: [['RD/BK', '+'], ['BU/BK', '−']], // prettier-ignore
    gauge: 1,
    hiddenBy: ['enginecover'],
  },
  {
    id: 'pump',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: onPump(0.02, 0, 0.425), out: [0, 0, 1], lead: [[0.92, 4, -1.34], [1, 3.85, -1.58]] }], // prettier-ignore
    wires: [['RD/BK', '+'], ['VT/WH', '−']], // prettier-ignore
    gauge: 1,
    hiddenBy: ['enginecover'],
  },
  {
    id: 'coils',
    kind: 'actuator',
    shape: 'none',
    symbol: 'spark',
    spots: each((z, i) => ({ at: [onPlug(COIL_HEAD, z)[0], onPlug(COIL_HEAD, z)[1], z + 0.28], out: [0, 0, 1], lead: COILS[i] })), // prettier-ignore
    wires: [['GN/RD', '12 V'], ['BK/VT', 'CTL'], ['BN', 'GND'], ['BN/BK', 'E']], // prettier-ignore
    gauge: 1.5,
    hiddenBy: ['frontcover'],
  },
  {
    id: 'throttle',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [{ at: [THROTTLE[0] + 0.44, THROTTLE[1] + 0.02, THROTTLE[2] + 0.01], out: [1, 0, 0], turn: 90, lead: [[3.53, 2.52, 2.87], [3.36, 2.52, 2.88], [2.88, 2.16, 2.34], [1.92, 2.16, 2.22], [1.57, 1.94, 1.98]] }], // prettier-ignore
    wires: [['WH/GN', '+'], ['WH/RD', '−'], ['RD/WH', '5 V'], ['YE/GN', 'SIG'], ['YE/BU', 'SIG'], ['BN', 'GND']], // prettier-ignore
    gauge: 1.5,
  },
  {
    id: 'camvalves',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [camCenter(1)[0] + 0.46, camCenter(1)[1] + 0.06, UPPER_Z + 0.11], out: [1, 0, 0], turn: 90, lead: [[1.46, 3.56, 2.64], [1.44, 3.42, 2.52], [1.44, 3.36, 1.92], [1.28, 3.28, 1.6]] }, { at: [camCenter(-1)[0] - 0.46, camCenter(-1)[1] + 0.06, UPPER_Z + 0.11], out: [-1, 0, 0], turn: 90, lead: [[-1.46, 3.56, 2.64], [-1.38, 3.6, 2.58], [-1.38, 3.06, 2.04], [-1.18, 2.8, 1.86]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['GY/BU', 'CTL']], // prettier-ignore
    gauge: 1,
    hiddenBy: ['snorkel'],
  },
  {
    id: 'lift',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [ACTUATOR[0] - 0.04, TOP_Y + 0.27, -0.45], out: [0, 0, -1], turn: 0, lead: [[0.59, 4.13, -0.82], [0.6, 4.02, -1.38], [0.58, 4.2, -1.68]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['VT/GN', 'CTL'], ['VT/YE', 'CTL']], // prettier-ignore
    gauge: 1,
    hiddenBy: ['enginecover'],
  },
  {
    id: 'wastegate',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [{ at: [WASTEGATE[0], WASTEGATE[1] + 0.13, WASTEGATE[2] + 0.33], out: [0, 1, 0], turn: 90, lead: [[-2.44, 3.28, 3.25], [-2.4, 3.24, 3.12], [-2.04, 2.88, 3], [-1.8, 2.1, 2.28], [-1.42, 2.1, 2.22]] }], // prettier-ignore
    wires: [['WH/BU', '+'], ['WH/BN', '−'], ['RD/WH', '5 V'], ['YE/RD', 'SIG'], ['BN', 'GND']], // prettier-ignore
    gauge: 1,
  },
  {
    id: 'recirculation',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [BYPASS[0] + 0.08, BYPASS[1] + 0.115, BYPASS[2] - 0.04], out: [0, 1, 0], turn: 90, lead: [[-1.76, 2.57, 2.76], [-1.56, 2.16, 2.58], [-1.42, 2.16, 2.22]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['GN/GY', 'CTL']], // prettier-ignore
    hiddenBy: ['intakepipe'],
  },
  {
    id: 'purge',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [PURGE[0] + 0.26, PURGE[1] - 0.08, PURGE[2]], out: [1, 0, 0], turn: 90, lead: [[2.35, 1.54, -1.9], [2.16, 1.56, -1.92], [1.92, 1.8, -1.68], [1.06, 2.21, -1.45]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['WH/YE', 'CTL']], // prettier-ignore
  },
  {
    id: 'ventvalve',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [VENT_VALVE[0] + 0.06, VENT_VALVE[1], VENT_VALVE[2]], out: [1, 0, 0], turn: 90, lead: [[1.65, 1.66, 1.12], [1.58, 1.7, 1.96]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['WH/VT', 'CTL']], // prettier-ignore
    hiddenBy: ['manifold'],
  },
  {
    id: 'ventheater',
    kind: 'actuator',
    shape: 'none',
    symbol: 'heater',
    spots: [{ at: [VENT_HEATER[0] - 0.085, VENT_HEATER[1] + 0.05, VENT_HEATER[2] + 0.1], out: [-1, 0, 0], lead: [[-0.92, 4.08, 1.6], [-0.72, 4.02, 1.32], [-0.46, 4.06, 1.3]] }], // prettier-ignore
    wires: [['RD/BU', '12 V'], ['BK', 'E']], // prettier-ignore
    gauge: 1,
    hiddenBy: ['liftingeyes'],
  },
  {
    id: 'coolantpump',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [{ at: PUMP_PLUG, out: [-1, 0, 0], turn: 90, lead: [[-2.75, -0.64, 2.3], [-2.52, -0.6, 2.28], [-2.46, -0.24, 2.28], [-2.1, 0.06, 2.1], [-1.8, 0.06, 2.1], [-1.5, -0.2, 1.9]] }], // prettier-ignore
    wires: [['RD', '12 V'], ['GY/RD', 'LIN'], ['BK', 'E']], // prettier-ignore
    gauge: 2.5,
  },
  {
    id: 'thermostat',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [{ at: [THERMOSTAT[0] - 0.4, THERMOSTAT[1] + 0.52, THERMOSTAT[2]], out: [-1, 0, 0], turn: 90, lead: [[-3.05, 0.66, 3.24], [-2.52, 1.2, 2.64], [-2.1, 1.14, 2.28], [-1.48, 0.96, 2.1]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['GY/RD', 'CTL']], // prettier-ignore
    gauge: 1,
  },
  {
    id: 'oilvalve',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [PRESSURE_VALVE[0] + 0.305, PRESSURE_VALVE[1], PRESSURE_VALVE[2]], out: [1, 0, 0], turn: 90, lead: [[1.7, -0.98, 1.75], [1.5, -0.96, 1.74], [1.26, -0.72, 1.92], [1.25, -0.49, 1.66]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['BU/RD', 'CTL']], // prettier-ignore
    hiddenBy: ['compressor'],
  },
  {
    id: 'compressor',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [COMPRESSOR[0], COMPRESSOR[1], 1.675], out: [0, 0, -1], turn: 0, lead: [[2.02, -0.33, 1.3], [2.04, -0.3, 1.5], [1.8, -0.06, 1.62], [1.56, 0, 1.92], [1.27, 0.02, 1.89]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['VT/BU', 'CTL']], // prettier-ignore
    gauge: 1,
  },
  {
    id: 'starter',
    kind: 'actuator',
    shape: 'eyelet',
    symbol: 'motor',
    spots: [{ at: [STARTER.x + 0.03, STARTER.y + 0.325, -1.27], out: [0, 0, 1], turn: 90, lead: [[1.33, 1, -1.22], [1.32, 0.66, -1.08], [1.14, 0.53, -0.9]] }], // prettier-ignore
    wires: [['RD', 'B+'], ['BK/RD', 'CTL'], ['BK', 'E']], // prettier-ignore
    gauge: 35,
    hiddenBy: ['coolanthoses', 'coolantpipes'],
  },
  {
    id: 'alternator',
    kind: 'supply',
    shape: 'eyelet',
    symbol: 'generator',
    spots: [{ at: [ALTERNATOR[0] + 0.1, ALTERNATOR[1] + 0.1, 1.79], out: [0, 0, -1], turn: 90, lead: [[2.18, 1.45, 1.74], [1.86, 1.44, 1.68], [1.58, 1.4, 1.94]] }], // prettier-ignore
    wires: [['RD', 'B+'], ['GY/RD', 'LIN'], ['BK', 'E']], // prettier-ignore
    gauge: 25,
    hiddenBy: ['manifold'],
  },
  {
    id: 'vehicle',
    kind: 'supply',
    shape: 'plug',
    symbol: 'plug',
    spots: [{ at: [2.05, 3.75, -1.465], out: [0, 0, -1], turn: 0, lead: [[2.05, 3.75, -1.84], [1.8, 3.72, -1.86], [1.5, 3.42, -1.56], [1.31, 3.38, -1.5]] }], // prettier-ignore
    wires: [['RD', '12 V'], ['BK', 'GND'], ['OG/BK', 'CAN H'], ['OG/BN', 'CAN L']], // prettier-ignore
    gauge: 2.5,
    fuse: '30 A',
  },
] as const satisfies readonly Device[];

export type M264Device = (typeof devices)[number]['id'];

export const wiring: WiringDefinition = {
  scale: 0.85,
  cover: { finish: 'plastic' },
  view: [52, 26],
  runs,
  devices,
};
