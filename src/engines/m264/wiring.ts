import type { Device, Spot, WiringDefinition } from '../../modeling/wiring';
import { dims } from './dims';
import { ALTERNATOR, COMPRESSOR } from './parts/accessory';
import { CRANK_SENSOR, KNOCK_X } from './parts/block';
import { SENSOR_Z } from './parts/cams';
import { CHARGE_SEAT } from './parts/charge';
import { THERMOSTAT } from './parts/cooling';
import { ACTUATOR, CHANNEL_Y, TOP_Y, onPlug } from './parts/cover';
import { PROBES } from './parts/exhaust';
import { RAIL_X, RAIL_Y, onPump } from './parts/fuel';
import { COIL_HEAD } from './parts/ignition';
import { COMPUTER } from './parts/intake';
import { PRESSURE_VALVE } from './parts/oilpump';
import { LEVEL } from './parts/pan';
import { STARTER } from './parts/starter';
import { FILTER, UPPER_Z } from './parts/timingcase';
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
    spots: [{ at: CRANK_SENSOR, out: [0, 0, 1], turn: -90, lead: [[1.07, -0.24, -1.42], [1.11, -0.38, -0.99]] }], // prettier-ignore
    wires: [['RD/WH', '5 V'], ['GN', 'SIG'], ['BN', 'GND']], // prettier-ignore
    hiddenBy: ['separator', 'coolantpipes'],
  },
  {
    id: 'cam',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'hall',
    spots: [{ at: [camCenter(1)[0], TOP_Y + 0.04, SENSOR_Z], out: [0, 1, 0], turn: 90, lead: [[0.63, 4.4, 1.7], [0.36, 4.14, 1.68], [0.12, 4.14, 1.68], [-0.06, 4.08, 1.5], [-0.42, 4.06, 1.42]] }, { at: [camCenter(-1)[0], TOP_Y + 0.04, SENSOR_Z], out: [0, 1, 0], turn: 90, lead: [[-0.63, 4.4, 1.7], [-0.42, 4.06, 1.42]] }], // prettier-ignore
    wires: [['RD/WH', '5 V'], ['YE', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'coolant',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [{ at: [HEAD_W + 0.035, 3.2, -1.72], out: [1, 0, 0], lead: [[1.52, 3.2, -1.72], [1.42, 3.29, -1.58]] }], // prettier-ignore
    wires: [['BU/WH', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'knock',
    kind: 'sensor',
    shape: 'knock',
    symbol: 'piezo',
    spots: [{ at: [KNOCK_X, 1.42, 0.45], out: [1, 0, 0], turn: 90, lead: [[0.88, 1.42, 0.01], [0.91, 1.48, -0.85]] }, { at: [KNOCK_X, 1.42, -1.05], out: [1, 0, 0], turn: 90, lead: [[0.88, 1.42, -1.49], [0.93, 1.43, -0.86]] }], // prettier-ignore
    wires: [['BK', 'SIG'], ['WH', 'SIG'], ['BK', 'SHD']], // prettier-ignore
    screened: true,
  },
  {
    id: 'rail',
    kind: 'sensor',
    shape: 'pressure',
    symbol: 'pressure',
    spots: [{ at: [RAIL_X, RAIL_Y + 0.065, 1.5], out: [0, 1, 0], lead: [[0.2, 4.73, 1.5], [0, 4.5, 1.26], [-0.42, 4.06, 1.42]] }], // prettier-ignore
    wires: [['RD/WH', '5 V'], ['VT', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'lowpressure',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'pressure',
    spots: [{ at: onPump(0.03, -0.215), out: [-0.866, 0.5, 0], lead: [[0.27, 4.39, -2.14], [0.42, 3.95, -1.75]] }], // prettier-ignore
    wires: [['RD/WH', '5 V'], ['VT/WH', 'SIG'], ['BU/YE', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'boost',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'pressure',
    spots: [{ at: CHARGE_SEAT, out: [-0.45, 0.85, 0], turn: 90, lead: [[0.53, 2.28, 3.33], [0.3, 2.28, 3.12], [0.54, 2.28, 2.64], [0.96, 2.22, 2.58], [1.14, 2.22, 2.4], [1.12, 2.3, 1.9]] }], // prettier-ignore
    wires: [['RD/YE', '5 V'], ['GN/BU', 'SIG'], ['BU/GN', 'SIG'], ['BN', 'GND']], // prettier-ignore
    hiddenBy: ['intakepipe'],
  },
  {
    id: 'manifold',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'pressure',
    spots: [{ at: [PLENUM.x + 0.25, PLENUM.y + 0.09, -0.92], out: [1, 0, 0], turn: 90, lead: [[2.27, 2.75, -0.92], [1.92, 2.7, -0.84], [1.92, 2.64, -0.35]] }], // prettier-ignore
    wires: [['RD/YE', '5 V'], ['GN/WH', 'SIG'], ['BU/YE', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'oillevel',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'thermistor',
    spots: [{ at: [LEVEL[0] + 0.08, LEVEL[1], LEVEL[2]], out: [1, 0, 0], turn: 0, lead: [[1.18, -1.78, -1.5], [0.96, -1.5, -1.56], [1.02, -1.2, -1.26], [1.02, -0.96, -1.26], [1.2, -0.66, -1.08], [1.11, -0.38, -0.99]] }], // prettier-ignore
    wires: [['RD/YE', '12 V'], ['GY', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'oilpressure',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'pressure',
    spots: [{ at: [FILTER.x + FILTER.r + 0.1, 1.86, FILTER.z], out: [1, 0, 0], lead: [[0.95, 1.86, 2.8], [0.96, 1.86, 2.64], [1.14, 2.04, 2.46], [1.12, 2.3, 1.9]] }], // prettier-ignore
    wires: [['RD/WH', '5 V'], ['BN/GN', 'SIG'], ['BN', 'GND']], // prettier-ignore
    hiddenBy: ['coldpipe'],
  },
  {
    id: 'lambda',
    kind: 'sensor',
    shape: 'probe',
    symbol: 'lambda',
    spots: [{ at: PROBES[0].at, out: [-0.55, 0.8, 0.1], lead: [[-2.26, 2.49, 0.28], [-1.86, 2.82, 0.42], [-1.56, 3.12, 0.36], [-1.14, 3.12, 0.36], [-1.07, 3.25, 0.37]] }], // prettier-ignore
    wires: [['RD', '12 V'], ['WH/BK', 'CTL'], ['YE', 'SIG'], ['BK', 'GND'], ['GN', 'SIG']], // prettier-ignore
  },
  {
    id: 'lambdacat',
    kind: 'sensor',
    shape: 'probe',
    symbol: 'lambda',
    spots: [{ at: PROBES[1].at, out: [-1, 0.25, 0.1], lead: [[-2.61, 0.76, -0.9], [-2.34, 0.9, -0.78], [-2.34, 1.62, -0.06], [-2.1, 2.1, 0.42], [-1.26, 2.94, 1.44], [-1.08, 3.27, 1.44]] }], // prettier-ignore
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
  },
  {
    id: 'pump',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: onPump(0.02, 0, -0.42), out: [0, 0, -1], lead: [[0.92, 4, -2.93], [0.9, 4.02, -2.76], [1.08, 3.6, -2.28], [1.15, 3.58, -1.78]] }], // prettier-ignore
    wires: [['RD/BK', '+'], ['VT/WH', '−']], // prettier-ignore
    gauge: 1,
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
    spots: [{ at: [THROTTLE[0] + 0.36, THROTTLE[1] - 0.3, THROTTLE[2] + 0.01], out: [1, 0, 0], turn: 90, lead: [[2.49, 2.32, 2.29], [2.28, 2.34, 2.28], [1.92, 2.28, 1.92], [1.08, 2.4, 1.76]] }], // prettier-ignore
    wires: [['WH/GN', '+'], ['WH/RD', '−'], ['RD/WH', '5 V'], ['YE/GN', 'SIG'], ['YE/BU', 'SIG'], ['BN', 'GND']], // prettier-ignore
    gauge: 1.5,
  },
  {
    id: 'camvalves',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [...camCenter(1), UPPER_Z + 0.23], out: [0, 0, 1], turn: 0, lead: [[0.63, 3.5, 3.13], [0.84, 3.54, 3.06], [1.26, 3.24, 2.64], [1.2, 2.52, 1.98], [1.07, 2.39, 1.88]] }, { at: [...camCenter(-1), UPPER_Z + 0.23], out: [0, 0, 1], turn: 0, lead: [[-0.63, 3.5, 3.13], [-0.48, 4.32, 2.52], [-0.48, 4.32, 1.92], [-0.42, 3.97, 1.55]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['GY/BU', 'CTL']], // prettier-ignore
    gauge: 1,
    hiddenBy: ['intakepipe'],
  },
  {
    id: 'lift',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [ACTUATOR[0], ACTUATOR[1] + 0.12, 0], out: [0, 1, 0], turn: 90, lead: [[0.63, 4.5, 0], [0.66, 4.5, -0.06], [0.66, 4.5, -0.6], [0.78, 4.5, -0.72], [0.9, 4.38, -0.84], [0.9, 4.32, -0.9], [0.9, 4.32, -1.14], [0.96, 4.14, -1.32], [0.96, 4.14, -1.38], [0.96, 4.02, -1.5], [0.9, 3.96, -1.56], [0.9, 3.99, -1.75]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['VT/GN', 'CTL'], ['VT/YE', 'CTL']], // prettier-ignore
    gauge: 1,
    hiddenBy: ['enginecover'],
  },
  {
    id: 'wastegate',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [{ at: [WASTEGATE[0], WASTEGATE[1] + 0.15, WASTEGATE[2]], out: [0, 1, 0], turn: 90, lead: [[-1.78, 3.1, 1.72], [-1.62, 3.06, 1.44], [-1.14, 3.12, 1.32], [-1.08, 3.27, 1.38]] }], // prettier-ignore
    wires: [['WH/BU', '+'], ['WH/BN', '−'], ['RD/WH', '5 V'], ['YE/RD', 'SIG'], ['BN', 'GND']], // prettier-ignore
    gauge: 1,
    hiddenBy: ['frontcover'],
  },
  {
    id: 'recirculation',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [BYPASS[0] + 0.05, BYPASS[1] + 0.11, BYPASS[2] - 0.04], out: [-0.25, 1, 0], turn: 90, lead: [[-1.42, 2.35, 1.96], [-1.2, 2.52, 1.92], [-1.08, 3.27, 1.44]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['GN/GY', 'CTL']], // prettier-ignore
    hiddenBy: ['timingcover', 'frontcover'],
  },
  {
    id: 'purge',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [PURGE[0] + 0.12, PURGE[1] + 0.04, PURGE[2]], out: [1, 0, 0], turn: 90, lead: [[1.93, 2.18, 0.45], [1.86, 2.28, 0.06], [1.93, 2.53, -0.38]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['WH/YE', 'CTL']], // prettier-ignore
  },
  {
    id: 'ventvalve',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [VENT_VALVE[0] + 0.06, VENT_VALVE[1], VENT_VALVE[2]], out: [1, 0, 0], turn: 90, lead: [[1.58, 1.8, 1], [1.44, 2.04, 0.9], [1.08, 2.41, 0.99]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['WH/VT', 'CTL']], // prettier-ignore
  },
  {
    id: 'ventheater',
    kind: 'actuator',
    shape: 'none',
    symbol: 'heater',
    spots: [{ at: [VENT_HEATER[0] - 0.085, VENT_HEATER[1] + 0.05, VENT_HEATER[2] + 0.1], out: [-1, 0, 0], lead: [[-0.92, 4.08, 1.54], [-0.78, 3.96, 1.62], [-0.42, 3.97, 1.55]] }], // prettier-ignore
    wires: [['RD/BU', '12 V'], ['BK', 'E']], // prettier-ignore
    gauge: 1,
  },
  {
    id: 'thermostat',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'heater',
    spots: [{ at: [THERMOSTAT[0], THERMOSTAT[1], THERMOSTAT[2] + 0.355], out: [0, 0, 1], turn: 0, lead: [[1.18, 1.72, 0.58], [1.2, 2.22, 0.66], [1.08, 2.41, 0.63]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['GY/RD', 'CTL']], // prettier-ignore
    gauge: 1,
    hiddenBy: ['manifold', 'breather'],
  },
  {
    id: 'oilvalve',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [PRESSURE_VALVE[0] + 0.305, PRESSURE_VALVE[1], PRESSURE_VALVE[2]], out: [1, 0, 0], turn: 90, lead: [[1.65, -0.78, 1.75], [1.62, -0.6, 1.74], [1.26, -0.6, 1.62], [1.15, -0.42, 1.35]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['BU/RD', 'CTL']], // prettier-ignore
  },
  {
    id: 'compressor',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [COMPRESSOR[0], COMPRESSOR[1], 1.675], out: [0, 0, -1], turn: 0, lead: [[1.81, -0.22, 1.3], [1.74, -0.24, 1.56], [1.2, -0.3, 1.62], [1.15, -0.42, 1.35]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['VT/BU', 'CTL']], // prettier-ignore
    gauge: 1,
    hiddenBy: ['mounts'],
  },
  {
    id: 'starter',
    kind: 'actuator',
    shape: 'eyelet',
    symbol: 'motor',
    spots: [{ at: [STARTER.x + 0.03, STARTER.y + 0.325, -1.27], out: [0, 0, 1], turn: 90, lead: [[1.33, 1, -1.22], [1.26, 1.08, -0.84], [1.14, 1.08, -0.78], [1.06, 1.1, -0.9]] }], // prettier-ignore
    wires: [['RD', 'B+'], ['BK/RD', 'CTL'], ['BK', 'E']], // prettier-ignore
    gauge: 35,
  },
  {
    id: 'alternator',
    kind: 'supply',
    shape: 'eyelet',
    symbol: 'generator',
    spots: [{ at: [ALTERNATOR[0] + 0.1, ALTERNATOR[1] + 0.1, 1.79], out: [0, 0, -1], turn: 90, lead: [[2.07, 1.13, 1.74], [1.74, 1.5, 1.68], [1.5, 1.56, 1.92], [1.38, 1.68, 1.92], [1.12, 2.3, 1.9]] }], // prettier-ignore
    wires: [['RD', 'B+'], ['GY/RD', 'LIN'], ['BK', 'E']], // prettier-ignore
    gauge: 25,
  },
  {
    id: 'vehicle',
    kind: 'supply',
    shape: 'plug',
    symbol: 'plug',
    spots: [{ at: [1.3, 3.55, -1.475], out: [0, 0, -1], turn: 0, lead: [[1.3, 3.55, -1.85], [1.17, 3.53, -1.77]] }], // prettier-ignore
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
