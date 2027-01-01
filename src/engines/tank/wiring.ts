import type { Device, WiringDefinition } from '../../modeling/wiring';
import { runs } from './loom';

/*
 * After the diagrams of work package 0056 in the manual. Its wires carry number bands and no colors, so all are black
 * here. The engine has no computer: everything ends at the plug that joins it to the vehicle.
 */
const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'round',
    symbol: 'plug',
    spots: [{ at: [2.62, 3.637, 0.06], out: [0, 1, 0] }], // prettier-ignore
    wires: [], // prettier-ignore
  },
  {
    id: 'oilpressure',
    kind: 'sensor',
    shape: 'pressure',
    symbol: 'pressure',
    spots: [{ at: [1.12, 0.06, 2.6], out: [1, -0.15, 0], lead: [[1.64, -0.02, 2.6], [1.44, -0.18, 2.76], [1.38, -0.48, 2.76]] }], // prettier-ignore
    wires: [['BK', 'SIG'], ['BK', 'E']], // prettier-ignore
  },
  {
    id: 'oillow',
    kind: 'sensor',
    shape: 'pressure',
    symbol: 'switch',
    spots: [{ at: [0.97, -0.3, 3.24], out: [1, -0.2, 0], lead: [[1.48, -0.4, 3.24], [1.26, -0.54, 3.11]] }], // prettier-ignore
    wires: [['BK', 'SIG'], ['BK', 'E']], // prettier-ignore
  },
  {
    id: 'oiltemp',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [{ at: [0.97, -0.05, 3.4], out: [1, -0.5, 0], lead: [[1.36, -0.25, 3.4], [1.14, -0.3, 3.72], [1.08, -0.48, 3.72], [1.2, -0.6, 3.71]] }], // prettier-ignore
    wires: [['BK', 'SIG'], ['BK', 'E']], // prettier-ignore
    hiddenBy: ['primaryfilter'],
  },
  {
    id: 'oilhot',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'switch',
    spots: [{ at: [0.97, -0.42, 3.5], out: [1, -0.1, 0], lead: [[1.4, -0.46, 3.5], [1.2, -0.61, 3.47]] }], // prettier-ignore
    wires: [['BK', 'SIG'], ['BK', 'E']], // prettier-ignore
  },
  {
    id: 'dust',
    kind: 'sensor',
    shape: 'pressure',
    symbol: 'switch',
    spots: [{ at: [4.62, 3.28, -3.55], out: [0, 1, 0], lead: [[4.62, 3.8, -3.55], [4.2, 3.78, -3.48], [4.19, 3.81, 0]] }, { at: [-4.62, 3.28, -3.55], out: [0, 1, 0], lead: [[-4.62, 3.8, -3.55], [-4.68, 3.6, -3.54], [-4.5, 3.42, -3.54], [-4.2, 3.42, -3.48], [-3.96, 3.48, -3.18], [-4, 3.53, -0.05]] }], // prettier-ignore
    wires: [['BK', 'SIG'], ['BK', 'GND']], // prettier-ignore
  },
  {
    id: 'water',
    kind: 'sensor',
    shape: 'box',
    symbol: 'switch',
    spots: [{ at: [-1.85, 0.5, 3.5], out: [-1, 0, 0], turn: 90, lead: [[-1.93, 0.5, 3.05], [-1.86, 0.42, 3.18], [-1.2, -0.24, 3.18], [-1.2, -0.6, 3.17]] }], // prettier-ignore
    wires: [['BK', '24 V'], ['BK', 'GND']], // prettier-ignore
  },
  {
    id: 'fuelstop',
    kind: 'actuator',
    shape: 'round',
    symbol: 'solenoid',
    spots: [{ at: [0.22, 1.87, 0.88], out: [-0.5, 0.9, 1], lead: [[0.08, 2.12, 1.16], [-0.36, 2.1, 1.14], [-0.66, 1.86, 1.44], [-0.72, 1.68, 1.62], [-0.72, 1.62, 2.52], [-0.78, 1.32, 2.82], [-0.9, 0.9, 2.94], [-1.32, 0.48, 3], [-1.31, -0.6, 3.01]] }], // prettier-ignore
    wires: [['BK', 'CTL'], ['BK', 'E']], // prettier-ignore
    hiddenBy: ['fantowers', 'fanvanes', 'fanhousings', 'fans', 'fanclutches', 'topshroud'],
  },
  {
    id: 'heatercoil',
    kind: 'actuator',
    shape: 'round',
    symbol: 'spark',
    spots: [{ at: [2.72, 1.12, 0.3], out: [0, 0, 1], lead: [[2.72, 1.12, 0.69], [3, 0.96, 0.48], [3.03, 0.78, 0.3]] }, { at: [-2.72, 1.12, 0.3], out: [0, 0, 1], lead: [[-2.72, 1.12, 0.69], [-3.02, 1.03, 0.3]] }], // prettier-ignore
    wires: [['BK', 'CTL'], ['BK', 'GND']], // prettier-ignore
    hiddenBy: ['rockercovers', 'endshrouds', 'coolerframes', 'enginecoolers', 'coolerscreens'],
  },
  {
    id: 'heatervalve',
    kind: 'actuator',
    shape: 'round',
    symbol: 'solenoid',
    spots: [{ at: [-0.79, -0.4, 3.97], out: [0, 0, 1], lead: [[-0.79, -0.4, 4.37], [-0.78, -0.6, 3.96]] }], // prettier-ignore
    wires: [['BK', 'CTL'], ['BK', 'GND']], // prettier-ignore
  },
  {
    id: 'hours',
    kind: 'actuator',
    shape: 'box',
    symbol: 'motor',
    spots: [{ at: [2.5, 3.637, -0.42], out: [0, 1, 0], turn: 0, lead: [[2.95, 3.71, -0.42], [3.3, 3.78, -0.12], [3.66, 3.78, -0.12], [3.81, 3.84, 0]] }], // prettier-ignore
    wires: [['BK', '24 V'], ['BK', 'GND']], // prettier-ignore
  },
  {
    id: 'lowvoltage',
    kind: 'actuator',
    shape: 'box',
    symbol: 'switch',
    spots: [{ at: [-2.35, 3.637, 0], out: [0, 1, 0], turn: 180, lead: [[-2.8, 3.71, 0], [-2.89, 3.81, 0.1]] }], // prettier-ignore
    wires: [['BK', 'CTL'], ['BK', '24 V'], ['BK', 'E']], // prettier-ignore
    gauge: 1,
  },
  {
    id: 'starter',
    kind: 'actuator',
    shape: 'eyelet',
    symbol: 'motor',
    spots: [{ at: [-1.962, 0.08, -1.58], out: [0, 0, 1], lead: [[-1.81, 0.31, -1.54], [-1.8, 0.24, -1.62], [-1.56, 0.18, -1.38], [-1.32, -0.06, -1.2], [-1.27, -0.58, -1.1]] }], // prettier-ignore
    wires: [['BK', 'B+'], ['BK', 'E'], ['BK', 'CTL']], // prettier-ignore
    gauge: 70,
    hiddenBy: ['cylinders'],
  },
  {
    id: 'power',
    kind: 'supply',
    shape: 'round',
    symbol: 'battery',
    spots: [{ at: [-2.75, 3.637, -0.1], out: [0, 1, 0], lead: [[-2.75, 4.03, -0.1], [-2.9, 3.92, 0.07]] }], // prettier-ignore
    wires: [['BK', 'B+'], ['BK', 'E']], // prettier-ignore
    gauge: 70,
  },
  {
    id: 'generator',
    kind: 'supply',
    shape: 'eyelet',
    symbol: 'generator',
    spots: [{ at: [2.158, -0.151, -1.7], out: [1, 0, 0], lead: [[2.2, 0.09, -1.57], [1.8, 0, -1.32], [1.2, -0.18, -1.32], [1.27, -0.58, -1.02]] }], // prettier-ignore
    wires: [['BK', 'B+'], ['BK', 'E'], ['BK', 'SIG'], ['BK', 'SIG'], ['BK', 'EXC'], ['BK', 'GND']], // prettier-ignore
    gauge: 70,
  },
  {
    id: 'transmission',
    kind: 'supply',
    shape: 'round',
    symbol: 'plug',
    spots: [{ at: [1.97, -0.24, -3.33], out: [1, 0.2, 0], lead: [[2.36, -0.16, -3.33], [2.1, -0.24, -3.24], [2.04, -0.48, -2.88], [1.74, -0.78, -2.58], [1.44, -0.78, -2.28], [1.26, -0.66, -2.1], [1.27, -0.58, -1.2]] }], // prettier-ignore
    wires: [['BK', 'CTL'], ['BK', 'CTL'], ['BK', 'GND'], ['BK', 'CTL'], ['BK', 'SIG'], ['BK', 'SIG'], ['BK', 'SIG']], // prettier-ignore
  },
] as const satisfies readonly Device[];

export type TankDevice = (typeof devices)[number]['id'];

export const wiring: WiringDefinition = {
  scale: 0.7,
  cover: { finish: 'rubber' },
  view: [38, 24],
  runs,
  devices,
};
