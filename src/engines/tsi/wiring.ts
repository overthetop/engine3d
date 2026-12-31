/*
 * Sensors, actuators and their cables. The names of the sensors come from Volkswagen's training manual. Colors, pins,
 * the way of the cables and the place of the engine computer are examples.
 */
import type { Device, WiringDefinition } from '../../modeling/wiring';

// prettier-ignore
const devices = [
  {
    id: 'unit', kind: 'unit', shape: 'ecu', symbol: 'plug',
    spots: [
      { at: [0.25, 1.93, -3.45], out: [0, 1, 0], turn: 0 },
    ],
    wires: [],
  },
  {
    id: 'crank', kind: 'sensor', shape: 'flange', symbol: 'hall',
    spots: [
      { at: [0.732, 0.368, -1.84], out: [0.86, 0.51, 0], turn: 0, lead: [[1.02, 0.72, -1.81], [0.71, 1.46, -1.3]] },
    ],
    wires: [['RD/WH', '5 V'], ['GN', 'SIG'], ['BN', 'GND']],
    hiddenBy: ['hybridmodule', 'flywheel'],
  },
  {
    id: 'cam', kind: 'sensor', shape: 'flange', symbol: 'hall',
    spots: [
      { at: [0.6, 3.75, -1.65], out: [0, 1, 0], turn: 180, lead: [[-0.29, 3.86, -1.39]] },
      { at: [-0.74, 3.75, -1.65], out: [0, 1, 0], turn: 0, lead: [[-0.64, 3.83, -1.79]] },
    ],
    wires: [['RD/WH', '5 V'], ['YE', 'SIG'], ['BN', 'GND']],
  },
  {
    id: 'coolant', kind: 'sensor', shape: 'thread', symbol: 'thermistor',
    spots: [
      { at: [-0.3, 3, -2.1], out: [0, 1, 0], lead: [[-0.58, 3.84, -1.78]] },
      { at: [0.3, 1.7, -1.76], out: [0, 0, -1], lead: [[0.5, 2.03, -2.29]] },
    ],
    wires: [['BU/WH', 'SIG'], ['BN', 'GND']],
  },
  {
    id: 'knock', kind: 'sensor', shape: 'knock', symbol: 'piezo',
    spots: [
      { at: [0.49, 1.55, -0.9], out: [1, 0, 0], turn: -90, lead: [[0.72, 1.4, -0.49]] },
    ],
    wires: [['BK', 'SIG'], ['WH', 'SIG'], ['BK', 'SHD']],
    screened: true,
    hiddenBy: ['aircooler'],
  },
  {
    id: 'rail', kind: 'sensor', shape: 'pressure', symbol: 'pressure',
    spots: [
      { at: [1.0717, 2.24, 0], out: [0, -1, 0], lead: [[0.72, 1.4, 0.01]] },
    ],
    wires: [['RD/YE', '5 V'], ['VT', 'SIG'], ['BN', 'GND']],
    hiddenBy: ['aircooler'],
  },
  {
    id: 'boost', kind: 'sensor', shape: 'flange', symbol: 'pressure',
    spots: [
      { at: [1.881, 1.95, 1.08], out: [1, 0, 0], turn: 0, lead: [[1.8, 1.38, 1.05], [0.72, 1.4, 0.91]] },
    ],
    wires: [['RD/YE', '5 V'], ['GN/BU', 'SIG'], ['BU/YE', 'SIG'], ['BN', 'GND']],
  },
  {
    id: 'manifold', kind: 'sensor', shape: 'flange', symbol: 'pressure',
    spots: [
      { at: [1.62, 3.39, 0.1], out: [0, 1, 0], turn: 90, lead: [[1.47, 3.81, 0.09], [1.12, 3.8, 0.14], [0.72, 3.91, 0.26], [0, 3.91, 0.27], [-0.26, 3.84, 0.28]] },
    ],
    wires: [['RD/YE', '5 V'], ['GN/WH', 'SIG'], ['BU/BK', 'SIG'], ['BN', 'GND']],
  },
  {
    id: 'oilpressure', kind: 'sensor', shape: 'pressure', symbol: 'pressure',
    spots: [
      { at: [0.8, 0.2, 1.4], out: [1, 0, 0], lead: [[0.88, 0.68, 1.28], [0.72, 1.4, 0.94]] },
    ],
    wires: [['RD/YE', '5 V'], ['GY', 'SIG'], ['BN', 'GND']],
  },
  {
    id: 'lambda', kind: 'sensor', shape: 'probe', symbol: 'lambda',
    spots: [
      { at: [-1.72, 3.331, 0.8], out: [-0.36, 0.93, 0], lead: [[-1.26, 3.52, 0.32], [-0.81, 3.74, 0.27], [-0.26, 3.84, 0.28]] },
    ],
    wires: [['RD', '12 V'], ['WH/BK', 'CTL'], ['YE', 'SIG'], ['BK', 'GND'], ['GN', 'SIG']],
  },
  {
    id: 'lambdacat', kind: 'sensor', shape: 'probe', symbol: 'lambda',
    spots: [
      { at: [-1.72, 1.42, 0.695], out: [0, -0.5, -1], lead: [[-1.21, 1.21, -0.18], [-0.76, 0.97, -0.26]] },
    ],
    wires: [['RD', '12 V'], ['WH/BU', 'CTL'], ['YE/GY', 'SIG'], ['BK', 'GND']],
  },
  {
    id: 'injectors', kind: 'actuator', shape: 'none', symbol: 'solenoid',
    spots: [
      { at: [0.862, 2.067, 1.23], out: [0.3, -0.95, 0], lead: [[0.72, 1.4, 0.94]] },
      { at: [0.862, 2.067, 0.41], out: [0.3, -0.95, 0], lead: [[0.72, 1.4, 0.4]] },
      { at: [0.862, 2.067, -0.41], out: [0.3, -0.95, 0], lead: [[0.72, 1.4, -0.4]] },
      { at: [0.862, 2.067, -1.23], out: [0.3, -0.95, 0], lead: [[0.68, 1.74, -1.57]] },
    ],
    wires: [['RD/BK', '+'], ['BU/BK', '−']],
    gauge: 1,
  },
  {
    id: 'pump', kind: 'actuator', shape: 'none', symbol: 'solenoid',
    spots: [
      { at: [-1.14, 3.97, -0.77], out: [-1, 0, 0], lead: [[-1.13, 3.9, -0.69], [-0.81, 3.84, -0.53], [-0.25, 3.85, -0.5]] },
    ],
    wires: [['RD/BK', '+'], ['VT/WH', '−']],
    gauge: 1,
    hiddenBy: ['pressurepipe'],
  },
  {
    id: 'coils', kind: 'actuator', shape: 'none', symbol: 'spark',
    spots: [
      { at: [-0.03, 3.72, 0.965], out: [0, 0, -1], lead: [[-0.27, 3.83, 0.64]] },
      { at: [-0.03, 3.72, 0.145], out: [0, 0, -1], lead: [[-0.26, 3.84, 0.01]] },
      { at: [-0.03, 3.72, -0.675], out: [0, 0, -1], lead: [[-0.26, 3.86, -0.82]] },
      { at: [-0.03, 3.72, -1.495], out: [0, 0, -1], lead: [[-0.11, 3.78, -1.51], [-0.29, 3.86, -1.39]] },
    ],
    wires: [['GN/RD', '12 V'], ['BK/VT', 'CTL'], ['BN', 'GND'], ['BN/BK', 'E']],
    gauge: 1.5,
  },
  {
    id: 'throttle', kind: 'actuator', shape: 'plug', symbol: 'motor',
    spots: [
      { at: [1.9, 1.54, 1.36], out: [0, -1, 0], lead: [[1.26, 1.31, 0.94], [0.72, 1.4, 0.91]] },
    ],
    wires: [['WH/GN', '+'], ['WH/RD', '−'], ['RD/WH', '5 V'], ['YE/GN', 'SIG'], ['BN', 'GND']],
    gauge: 1.5,
  },
  {
    id: 'camvalves', kind: 'actuator', shape: 'none', symbol: 'solenoid',
    spots: [
      { at: [0.6, 3.99, 1.345], out: [0, 0, -1], lead: [[0.36, 3.88, 1.22], [-0.05, 3.9, 1.21], [-0.27, 3.82, 1.21]] },
      { at: [-0.74, 3.99, 1.345], out: [0, 0, -1], lead: [[-0.27, 3.82, 1.21]] },
    ],
    wires: [['RD/GN', '12 V'], ['GY/BU', 'CTL']],
    gauge: 1,
  },
  {
    id: 'oilvalve', kind: 'actuator', shape: 'none', symbol: 'solenoid',
    spots: [
      { at: [-1.087, -0.447, 1.42], out: [-0.34, 0.94, 0], lead: [[-0.93, 0.5, 1.38], [-0.77, 0.99, 1.08]] },
    ],
    wires: [['RD/GN', '12 V'], ['BU/GN', 'CTL']],
  },
  {
    id: 'vanes', kind: 'actuator', shape: 'none', symbol: 'motor',
    spots: [
      { at: [-2.1, 3.88, -0.58], out: [0, 1, 0], lead: [[-2.03, 3.92, -0.66], [-1.75, 3.8, -0.91], [-1.22, 3.77, -1.22], [-0.84, 3.72, -1.86]] },
    ],
    wires: [['WH/BU', '+'], ['WH/BN', '−'], ['RD/WH', '5 V'], ['YE/RD', 'SIG'], ['BN', 'GND']],
    gauge: 1,
  },
  {
    id: 'coolantvalves', kind: 'actuator', shape: 'none', symbol: 'motor',
    spots: [
      { at: [0.96, 2.93, -2.08], out: [0, 1, 0], lead: [[0.95, 2.99, -2.18], [0.95, 2.87, -2.31], [0.94, 2.52, -2.38], [0.8, 2.25, -2.37], [0.57, 2, -2.23]] },
    ],
    wires: [['WH/YE', '+'], ['WH/GY', '−'], ['RD/WH', '5 V'], ['YE/BK', 'SIG'], ['BN', 'GND']],
  },
  {
    id: 'purge', kind: 'actuator', shape: 'none', symbol: 'solenoid',
    spots: [
      { at: [1.2, 3.68, 0.62], out: [0, 1, 0], lead: [[1.14, 3.79, 0.49], [0.9, 3.82, 0.37], [-0.04, 3.9, 0.36], [-0.26, 3.84, 0.37]] },
    ],
    wires: [['RD/GN', '12 V'], ['GN/GY', 'CTL']],
  },
  {
    id: 'separator', kind: 'actuator', shape: 'none', symbol: 'motor',
    spots: [
      { at: [1.52, 1.14, -0.28], out: [1, 0, 0], lead: [[1.39, 1.32, -0.27], [0.72, 1.4, -0.26]] },
    ],
    wires: [['RD', '12 V'], ['GY/RD', 'LIN'], ['BN', 'GND']],
    gauge: 1.5,
  },
  {
    id: 'hybrid', kind: 'actuator', shape: 'none', symbol: 'plug',
    spots: [
      { at: [-0.81, 1.56, -2.88], out: [-1, 0, 0], lead: [[-0.85, 1.5, -2.81], [-0.79, 1.42, -2.73], [-0.33, 1.32, -2.47]] },
    ],
    wires: [['OG/BK', 'CAN H'], ['OG/BN', 'CAN L'], ['RD', '12 V'], ['BK', 'GND']],
  },
  {
    id: 'vehicle', kind: 'supply', shape: 'plug', symbol: 'plug',
    spots: [
      { at: [-0.692, 1.54, -3.14], out: [-1, 0, 0], lead: [[-0.8, 1.37, -2.84], [-0.33, 1.32, -2.47]] },
    ],
    wires: [['RD', '12 V'], ['BK', 'GND'], ['OG/BK', 'CAN H'], ['OG/BN', 'CAN L']],
    gauge: 2.5,
    fuse: '30 A',
  },
] as const satisfies readonly Device[];

export type TsiDevice = (typeof devices)[number]['id'];

/** From the computer on top of the power electronics: over the coils, and along both sides of the block. */
// prettier-ignore
export const wiring: WiringDefinition = {
  scale: 0.8,
  cover: { finish: 'plastic' },
  view: [52, 26],
  runs: [
    { r: 0.045, path: [[0.25, 2.07, -2.9], [0.02, 2.21, -2.53], [-0.45, 2.92, -2.51], [-1.2, 3.33, -1.97], [-0.72, 3.79, -1.82], [-0.29, 3.86, -1.38], [-0.27, 3.82, 1.3]] },
    { r: 0.045, path: [[0.25, 2.07, -2.9], [0.38, 2.08, -2.43], [0.87, 1.84, -1.91], [0.68, 1.74, -1.57], [0.71, 1.43, -1.17], [0.72, 1.4, 0.94]] },
    { r: 0.036, path: [[0.25, 2.07, -2.9], [0, 1.88, -2.65], [-0.28, 1.34, -2.5], [-0.8, 1.31, -2.06], [-0.82, 1.39, -1.88], [-0.76, 1, -1.26], [-0.77, 0.99, 1.08]] },
  ],
  devices,
};
