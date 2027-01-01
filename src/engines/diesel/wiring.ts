import type { Device, Spot, WiringDefinition } from '../../modeling/wiring';
import { dims } from './dims';
import { BELT } from './parts/accessory';
import { CAM_VALVE } from './parts/adjuster';
import { BOOST, CHARGE_TEMP, EGR_PLUG, MANIFOLD_TEMP, METER, THROTTLE_PLUG } from './parts/air';
import { OIL_VALVE, RELUCTOR } from './parts/block';
import { GEAR_CASE, SENSOR_Z } from './parts/cams';
import { COOLANT_TEMP, OIL_PORTS, PUMP_VALVE } from './parts/cooling';
import { COVER_TOP, HEATER } from './parts/cover';
import { EGR_LOW_PLUG, EGR_TEMP, FLAP_PLUG, INJECTOR_PLUG, PRESSURE, SENSORS, endOf } from './parts/exhaust';
import { PLUG_LENGTH, onPlug } from './parts/glow';
import { METERING } from './parts/hpump';
import { FUEL_TEMP, RAIL } from './parts/injectors';
import { SUMP } from './parts/pan';
import { STARTER } from './parts/starter';
import { VANE_PLUG, VANE_VALVE } from './parts/turbo';
import { COOLER, HALF, camCenter } from './shapes';
import { GLOW, INJECTORS, runs } from './loom';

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
    spots: [{ at: [-0.42, 3.6, GEAR_CASE - 0.02], out: [0, 0, -1], turn: 90 }], // prettier-ignore
    wires: [], // prettier-ignore
  },
  {
    id: 'crank',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'hall',
    spots: [{ at: [-0.45, 0.163, RELUCTOR.z], out: [-0.94, 0.34, 0], turn: 90, lead: [[-0.88, 0.32, -1.99], [-0.86, 0.62, -2.04]] }], // prettier-ignore
    wires: [['RD/WH', '5 V'], ['GN', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'cam',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'hall',
    spots: [{ at: [camCenter(1)[0], COVER_TOP + 0.035, SENSOR_Z], out: [0, 1, 0], turn: 90, lead: [[0.33, 4.59, -1.02], [0.36, 4.24, -1.08]] }], // prettier-ignore
    wires: [['RD/WH', '5 V'], ['YE', 'SIG'], ['BN', 'GND']], // prettier-ignore
    hiddenBy: ['rail'],
  },
  {
    id: 'airmass',
    kind: 'sensor',
    shape: 'plug',
    symbol: 'flow',
    spots: [{ at: [METER[0] + 0.04, METER[1] + 0.4, METER[2]], out: [0, 1, 0], lead: [[-1.06, 5.24, -2.62], [-1.08, 5.1, -2.64], [-0.72, 4.62, -2.34], [-0.72, 4.38, -2.34], [-0.69, 4.15, -1.97]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['WH/GY', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'boost',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'pressure',
    spots: [{ at: BOOST, out: [0, 1, 0], turn: 0, lead: [[1.72, 3.54, -1.58], [1.62, 3.42, -1.62], [0.9, 3.53, -1.73]] }], // prettier-ignore
    wires: [['RD/YE', '5 V'], ['GN/BU', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'chargetemp',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [{ at: CHARGE_TEMP, out: [1, 0, 0], lead: [[2.61, 2.82, -1.5], [2.34, 2.82, -1.5], [2.16, 2.76, -1.92], [0.9, 2.68, -2]] }], // prettier-ignore
    wires: [['GY/WH', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'manifoldtemp',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [{ at: MANIFOLD_TEMP, out: [0, 1, 0], lead: [[0.94, 3.48, 0.55], [0.9, 3.71, 0.51]] }], // prettier-ignore
    wires: [['GY/GN', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'railpressure',
    kind: 'sensor',
    shape: 'pressure',
    symbol: 'pressure',
    spots: [{ at: [RAIL.x, RAIL.y, RAIL.to + 0.035], out: [0, 0, 1], lead: [[0.52, 4.42, 1.91], [0.42, 4.32, 2.04], [0.36, 4.2, 1.92], [0.33, 4.25, 1.3]] }], // prettier-ignore
    wires: [['RD/YE', '5 V'], ['VT', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'fueltemp',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [{ at: [FUEL_TEMP[0] + 0.065, FUEL_TEMP[1], FUEL_TEMP[2]], out: [1, 0, 0], lead: [[2.27, 3.34, 1.02], [2.16, 3.36, 0.96], [1.8, 3.42, 1.2], [1.5, 3.42, 1.2], [1.38, 3.54, 1.08], [1.14, 3.72, 1.08], [0.9, 3.72, 1.05]] }], // prettier-ignore
    wires: [['GY/YE', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'coolant',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [{ at: COOLANT_TEMP, out: [-0.7, 0.7, 0], lead: [[-0.82, 3.16, -2.07], [-0.78, 3.16, -2.02]] }], // prettier-ignore
    wires: [['BU/WH', 'SIG'], ['BN', 'GND']], // prettier-ignore
    hiddenBy: ['intakepipe'],
  },
  {
    id: 'oilpressure',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'switch',
    spots: [{ at: OIL_PORTS.high, out: [1, 0, 0], lead: [[2.06, 1.3, 0.5], [1.8, 1.32, 0.48], [1.62, 1.2, 0.66], [1.11, 1.26, 0.73]] }, { at: OIL_PORTS.low, out: [1, 0, 0], lead: [[2.1, 1.3, 0.14], [1.8, 1.44, 0.18], [1.68, 1.14, 0.48], [1.12, 1.2, 0.74]] }], // prettier-ignore
    wires: [['BN/GN', 'SIG']], // prettier-ignore
  },
  {
    id: 'oillevel',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'thermistor',
    spots: [{ at: [0.45, SUMP.y, 0.7], out: [0, -1, 0], turn: 0, lead: [[0.45, -2.09, 0.7], [0.48, -1.86, 0.72], [0.9, -1.62, 0.36], [0.9, -1.2, 0.24], [1.14, -0.66, -0.3], [1.1, -0.27, -0.55]] }], // prettier-ignore
    wires: [['RD/YE', '12 V'], ['GY', 'SIG'], ['BN', 'GND']], // prettier-ignore
    hiddenBy: ['pan', 'compressor'],
  },
  {
    id: 'oxygen',
    kind: 'sensor',
    shape: 'none',
    symbol: 'lambda',
    spots: [{ at: endOf(SENSORS.oxygen), out: [-0.75, 0.66, 0], lead: [[-2.32, 3.48, 0.1], [-1.98, 3.78, 0.18], [-1.56, 3.78, 0.18], [-1.38, 3.9, 0.24], [-0.91, 3.87, 0.23]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['WH', 'CTL'], ['BK', 'SIG'], ['GY', 'GND']], // prettier-ignore
  },
  {
    id: 'nox',
    kind: 'sensor',
    shape: 'none',
    symbol: 'lambda',
    spots: [{ at: endOf(SENSORS.nox), out: [-0.5, 0.86, 0], lead: [[-2.18, 3.69, 1.24], [-1.56, 3.54, 1.26], [-1.26, 3.42, 1.14], [-0.9, 3.6, 0.96], [-0.93, 3.85, 0.88]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['GN', 'CAN H'], ['YE', 'CAN L'], ['BK', 'GND']], // prettier-ignore
  },
  {
    id: 'gastemp',
    kind: 'sensor',
    shape: 'none',
    symbol: 'thermistor',
    spots: [{ at: endOf(SENSORS.before), out: [-0.15, 0.98, 0], lead: [[-1.09, 3.37, -0.42], [-0.96, 3.3, -0.42], [-0.84, 3.48, -0.48], [-0.9, 3.89, -0.48]] }, { at: endOf(SENSORS.behind), out: [0.97, 0.24, 0], lead: [[-0.78, 3.07, 1.56], [-0.9, 3.54, 1.02], [-0.93, 3.85, 0.88]] }, { at: endOf(SENSORS.after), out: [-0.8, -0.3, -0.5], lead: [[-2.47, 1.36, -0.38], [-2.4, 1.44, -0.42], [-2.04, 1.44, -0.36], [-1.44, 1.32, -1.08], [-1.32, 1.38, -1.32], [-1.08, 1.2, -1.56], [-0.84, 1.26, -1.8], [-0.78, 1.25, -2.01]] }], // prettier-ignore
    wires: [['WH/RD', 'SIG'], ['BN', 'GND']], // prettier-ignore
    hiddenBy: ['camframe', 'camcover', 'breather'],
  },
  {
    id: 'egrtemp',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [{ at: [EGR_TEMP[0] - 0.05, EGR_TEMP[1], EGR_TEMP[2]], out: [-1, 0, 0], lead: [[-2.41, 2.2, -1.71], [-2.1, 2.22, -1.68], [-1.38, 2.52, -1.98], [-1.14, 2.52, -1.98], [-0.8, 2.28, -1.94]] }], // prettier-ignore
    wires: [['WH/GN', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'filterpressure',
    kind: 'sensor',
    shape: 'plug',
    symbol: 'pressure',
    spots: [{ at: [PRESSURE[0], PRESSURE[1] + 0.08, PRESSURE[2]], out: [0, 1, 0], lead: [[-1.2, 4.14, 0.3], [-0.91, 3.87, 0.41]] }], // prettier-ignore
    wires: [['RD/YE', '5 V'], ['GN/VT', 'SIG'], ['GN/WH', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'vaneposition',
    kind: 'sensor',
    shape: 'plug',
    symbol: 'slider',
    spots: [{ at: VANE_PLUG, out: [-1, 0, 0], lead: [[-2.51, 3.41, -0.74], [-2.16, 3.6, -0.72], [-1.68, 3.6, -0.72], [-1.02, 3.96, -0.72]] }], // prettier-ignore
    wires: [['RD/YE', '5 V'], ['YE/BU', 'SIG'], ['BN', 'GND']], // prettier-ignore
  },
  {
    id: 'throttle',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [{ at: THROTTLE_PLUG, out: [1, 0, 0], lead: [[2.46, 2.04, -1.66], [2.22, 2.1, -1.68], [1.8, 2.52, -1.98], [0.9, 2.56, -1.98]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['BN', 'GND'], ['RD/WH', '5 V'], ['VT', 'SIG'], ['GY/VT', 'CTL']], // prettier-ignore
  },
  {
    id: 'injectors',
    kind: 'actuator',
    shape: 'none',
    symbol: 'solenoid',
    spots: each((z, i) => ({ at: [0, 4.48, z + 0.185], out: [0, 0, 1], lead: INJECTORS[i] })), // prettier-ignore
    wires: [['RD/BK', '+'], ['BU/BK', '−']], // prettier-ignore
    gauge: 1.5,
  },
  {
    id: 'glow',
    kind: 'actuator',
    shape: 'none',
    symbol: 'heater',
    spots: each((z, i) => ({ at: onPlug(PLUG_LENGTH, z), out: [0.99, 0.141, 0], lead: GLOW[i] })), // prettier-ignore
    wires: [['BK/YE', '11 V'], ['RD/YE', '5 V'], ['WH/VT', 'SIG'], ['BN', 'GND']], // prettier-ignore
    gauge: 2.5,
    hiddenBy: ['hpump'],
  },
  {
    id: 'glowunit',
    kind: 'actuator',
    shape: 'box',
    symbol: 'switch',
    spots: [{ at: [1.55, COOLER.y + COOLER.h / 2 + 0.03, -0.62], out: [0, 1, 0], turn: 0, lead: [[2.05, 3.18, -0.62], [1.08, 3.18, -0.66], [0.9, 3.7, -0.8]] }], // prettier-ignore
    wires: [['RD', 'B+'], ['WH/BU', 'CTL'], ['WH/GN', 'SIG'], ['BK', 'E']], // prettier-ignore
    gauge: 6,
  },
  {
    id: 'metering',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [METERING[0] + 0.2, METERING[1], METERING[2]], out: [1, 0, 0], lead: [[2.17, 2.94, 1.42], [1.5, 2.46, 1.38], [0.81, 2.26, 1.23]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['VT/WH', 'CTL']], // prettier-ignore
    gauge: 1,
  },
  {
    id: 'railvalve',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [RAIL.x, RAIL.y, RAIL.from - 0.255], out: [0, 0, -1], lead: [[0.52, 4.42, -2.01], [0.67, 4.21, -1.75]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['VT/GN', 'CTL']], // prettier-ignore
    gauge: 1,
  },
  {
    id: 'oilvalve',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [OIL_VALVE.x + 0.365, OIL_VALVE.y, OIL_VALVE.z], out: [1, 0, 0], lead: [[1.65, -0.16, 0.84], [1.5, -0.18, 0.84], [1.14, 0.31, 0.79]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['BU/YE', 'CTL']], // prettier-ignore
  },
  {
    id: 'camvalve',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: CAM_VALVE, out: [0, 1, 0], lead: [[0.33, 4.39, -2.54], [0.36, 4.26, -2.04], [0.17, 4.21, -1.79]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['BU/RD', 'CTL']], // prettier-ignore
    gauge: 1,
  },
  {
    id: 'pumpvalve',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [PUMP_VALVE[0] + 0.14, PUMP_VALVE[1] - 0.02, PUMP_VALVE[2]], out: [1, 0, 0], lead: [[1.58, 2.1, 1.97], [1.44, 1.98, 1.98], [1.02, 2.04, 1.68], [0.78, 2.16, 1.44], [0.79, 2.18, 1.25]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['BU/GY', 'CTL']], // prettier-ignore
  },
  {
    id: 'vanes',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: [VANE_VALVE[0] - 0.28, VANE_VALVE[1], VANE_VALVE[2]], out: [-1, 0, 0], lead: [[-1.41, 3.62, -0.9], [-1.03, 3.97, -0.84]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['BU/GN', 'CTL']], // prettier-ignore
  },
  {
    id: 'egrhigh',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [{ at: EGR_PLUG, out: [1, 0, 0], lead: [[1.84, 3.3, -1.56], [1.68, 3.24, -1.62], [1.44, 3.48, -1.74], [0.9, 3.45, -1.82]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['BN', 'GND'], ['RD/WH', '5 V'], ['GN', 'SIG'], ['GY/GN', 'CTL']], // prettier-ignore
  },
  {
    id: 'egrlow',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [{ at: EGR_LOW_PLUG, out: [-1, 0, 0], lead: [[-2.3, 1.54, -1.49], [-1.92, 1.5, -1.74], [-1.5, 1.62, -1.86], [-0.77, 2.14, -1.79]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['BN', 'GND'], ['RD/WH', '5 V'], ['YE', 'SIG'], ['GY/YE', 'CTL']], // prettier-ignore
  },
  {
    id: 'reductant',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: INJECTOR_PLUG, out: [-0.25, 0.92, 0.3], lead: [[-1.98, 4.02, 1.89], [-1.92, 3.84, 1.86], [-1.26, 3.42, 1.14], [-0.9, 3.6, 0.78], [-0.93, 3.86, 0.76]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['OG', 'CTL']], // prettier-ignore
    gauge: 1,
  },
  {
    id: 'heater',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'heater',
    spots: [{ at: HEATER, out: [1, 0, 0], lead: [[-0.04, 4.37, -0.82], [0.12, 4.38, -0.84], [0.18, 4.32, -0.84], [0.24, 4.26, -0.9], [0.36, 4.25, -0.9]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['BN', 'GND']], // prettier-ignore
    gauge: 1,
  },
  {
    id: 'flap',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [{ at: FLAP_PLUG, out: [-1, 0, 0], lead: [[-2.44, -0.19, -1.5], [-2.04, 0, -1.68], [-1.38, 0, -1.68], [-1.14, 0.36, -1.98], [-0.86, 0.62, -2.04]] }], // prettier-ignore
    wires: [['RD/GN', '12 V'], ['BN', 'GND'], ['RD/WH', '5 V'], ['BU', 'SIG'], ['GY/BU', 'CTL']], // prettier-ignore
  },
  {
    id: 'starter',
    kind: 'actuator',
    shape: 'eyelet',
    symbol: 'motor',
    spots: [{ at: [STARTER.x - 0.03, STARTER.y - 0.32, -1.26], out: [0, 0, 1], turn: 0, lead: [[1.57, -0.6, -1.21], [1.5, -0.54, -1.26], [1.32, -0.54, -0.96], [1.1, -0.3, -0.6]] }], // prettier-ignore
    wires: [['RD', 'B+'], ['BK/RD', 'CTL'], ['BK', 'E']], // prettier-ignore
    gauge: 35,
    hiddenBy: ['alternator', 'dipstick'],
  },
  {
    id: 'alternator',
    kind: 'supply',
    shape: 'eyelet',
    symbol: 'generator',
    spots: [{ at: [BELT.alternator[0] + 0.06, BELT.alternator[1] - 0.12, 1.75], out: [0, 0, -1], lead: [[1.74, 0.69, 1.7], [1.2, 0.72, 1.56], [1.19, 0.67, 0.81]] }], // prettier-ignore
    wires: [['RD', 'B+'], ['GY/RD', 'LIN'], ['BK', 'E']], // prettier-ignore
    gauge: 25,
    hiddenBy: ['throttle'],
  },
  {
    id: 'vehicle',
    kind: 'supply',
    shape: 'plug',
    symbol: 'plug',
    spots: [{ at: [0.3, 3.16, -HALF], out: [0, 0, -1], lead: [[0.3, 3.16, -2.24], [0.9, 3.15, -2.01]] }], // prettier-ignore
    wires: [['RD', '12 V'], ['BK', 'GND'], ['GN', 'CAN H'], ['YE', 'CAN L']], // prettier-ignore
    gauge: 2.5,
    fuse: '30 A',
  },
] as const satisfies readonly Device[];

export type DieselDevice = (typeof devices)[number]['id'];

export const wiring: WiringDefinition = {
  scale: 0.75,
  cover: { finish: 'plastic' },
  view: [52, 26],
  runs,
  devices,
};
