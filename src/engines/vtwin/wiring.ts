import type { Device, WiringDefinition } from '../../modeling/wiring';
import { COIL, onAxis } from './parts/ignition';
import { injectorPlug } from './parts/intake';
import { RELEASE_X, SIDE_SEAT, THROTTLE_Y, inBank } from './shapes';
import { runs } from './loom';

const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'ecu',
    symbol: 'plug',
    spots: [{ at: [-3.2, 0.58, 0], out: [0, 1, 0], turn: -90 }], // prettier-ignore
    wires: [], // prettier-ignore
    hiddenBy: ['headers'],
  },
  {
    id: 'crank',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'coil',
    spots: [{ at: [0.93, -0.727, -0.33], out: [0.788, -0.616, 0], turn: 0, lead: [[1.29, -1.01, -0.33], [1.32, -0.54, -0.36], [1.32, -0.18, -0.72], [1.32, 0.72, -0.74]] }], // prettier-ignore
    wires: [['RD', 'SIG'], ['BK', 'SIG']], // prettier-ignore
    hiddenBy: ['oilfilter'],
    screened: true,
  },
  {
    id: 'map',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'pressure',
    spots: [{ at: [0, 3.07, -0.165], out: [0, 0, -1], turn: 90, lead: [[0, 3.07, -0.62], [-0.15, 3.27, -0.72]] }], // prettier-ignore
    wires: [['BK/WH', 'GND'], ['VT/WH', 'SIG'], ['RD/WH', '5 V']], // prettier-ignore
  },
  {
    id: 'throttle',
    kind: 'sensor',
    shape: 'plug',
    symbol: 'slider',
    spots: [{ at: [0.385, THROTTLE_Y, 0.92], out: [1, 0, 0], lead: [[0.72, 3.07, 0.92], [-0.05, 3.58, 0.43]] }], // prettier-ignore
    wires: [['BK/WH', 'GND'], ['RD/WH', '5 V'], ['GY/VT', 'SIG']], // prettier-ignore
    hiddenBy: [
      'heads',
      'rockerbase',
      'rockergaskets',
      'rockercovers',
      'pushrodcovers',
      'rockersupports',
      'rockerarms',
      'rockershafts',
      'retainers',
      'springs',
      'pushrods',
    ],
  },
  {
    id: 'air',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [{ at: [-0.62, 2.95, 1.38], out: [0, 0, -1], lead: [[-0.62, 2.95, 0.9], [-0.42, 3.3, 0.78], [-0.05, 3.58, 0.43]] }], // prettier-ignore
    wires: [['GN/YE', 'SIG'], ['BK/WH', 'GND']], // prettier-ignore
    hiddenBy: ['heads'],
  },
  {
    id: 'headtemp',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [{ at: [...inBank(3.05, -0.7), -0.62], out: [-0.924, 0.383, 0], lead: [[0.07, 3.27, -0.62], [-0.08, 3.43, -0.56]] }], // prettier-ignore
    wires: [['PK/YE', 'SIG'], ['BK/WH', 'GND']], // prettier-ignore
    hiddenBy: ['heads'],
  },
  {
    id: 'knock',
    kind: 'sensor',
    shape: 'knock',
    symbol: 'piezo',
    spots: [{ at: [...inBank(3.05, -0.7, -1), -0.62], out: [0.924, 0.383, 0], turn: 90, lead: [[-0.45, 3.12, -1.02], [-0.28, 2.8, -0.95]] }], // prettier-ignore
    wires: [['WH/BU', 'SIG'], ['WH', 'SIG']], // prettier-ignore
    hiddenBy: ['heads'],
    screened: true,
  },
  {
    id: 'lambdafront',
    kind: 'sensor',
    shape: 'probe',
    symbol: 'lambda',
    spots: [{ at: [2.66, 2.06, 0.07], out: [0.6, 0.35, -0.7], lead: [[2.97, 2.24, -0.29], [2.04, 2.1, -0.24], [1.16, 0.97, -0.93]] }], // prettier-ignore
    wires: [['YE/GN', '12 V'], ['BK', 'GND'], ['WH/OG', 'SIG'], ['BK/WH', 'GND']], // prettier-ignore
  },
  {
    id: 'lambdarear',
    kind: 'sensor',
    shape: 'probe',
    symbol: 'lambda',
    spots: [{ at: [-2.61, 2.06, 0.11], out: [-0.6, 0.35, -0.7], lead: [[-2.92, 2.24, -0.25], [-2.94, 1.98, -0.24], [-2.94, 1.42, -0.66]] }], // prettier-ignore
    wires: [['YE/GN', '12 V'], ['BK', 'GND'], ['WH/BU', 'SIG'], ['BK/WH', 'GND']], // prettier-ignore
  },
  {
    id: 'speed',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'hall',
    spots: [{ at: [-3.64, -0.4, 0.2], out: [-1, 0, 0], turn: 180, lead: [[-4.09, -0.4, 0.2], [-3.92, -0.2, 0.14]] }], // prettier-ignore
    wires: [['RD', '+'], ['WH', 'SIG'], ['BK', 'GND']], // prettier-ignore
  },
  {
    id: 'bank',
    kind: 'sensor',
    shape: 'box',
    symbol: 'switch',
    spots: [{ at: [-3.64, 0.14, -0.3], out: [-1, 0, 0], turn: 0, lead: [[-3.72, 0.64, -0.3], [-3.74, 0.72, -0.26]] }], // prettier-ignore
    wires: [['GN/GY', 'SIG'], ['BK', 'GND'], ['GY', '12 V']], // prettier-ignore
  },
  {
    id: 'injectorfront',
    kind: 'actuator',
    shape: 'none',
    symbol: 'solenoid',
    spots: [{ at: injectorPlug(1), out: [0, -0.3, -1], lead: [[0.24, 3.44, -0.39], [-0.05, 3.49, -0.22]] }], // prettier-ignore
    wires: [['YE/GN', '12 V'], ['WH/YE', 'CTL']], // prettier-ignore
    gauge: 0.75,
  },
  {
    id: 'injectorrear',
    kind: 'actuator',
    shape: 'none',
    symbol: 'solenoid',
    spots: [{ at: injectorPlug(-1), out: [0, -0.3, -1], lead: [[-0.24, 3.44, -0.39], [-0.05, 3.49, -0.22]] }], // prettier-ignore
    wires: [['YE/GN', '12 V'], ['GN/GY', 'CTL']], // prettier-ignore
    gauge: 0.75,
  },
  {
    id: 'coil',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'spark',
    spots: [{ at: [0, COIL.y - 0.18, COIL.z], out: [0, -1, 0], lead: [[0, 1.82, -1.24], [-0.01, 1.72, -1.12]] }], // prettier-ignore
    wires: [['YE/BU', 'CTL'], ['YE/GN', '12 V'], ['BU/OG', 'CTL']], // prettier-ignore
    hiddenBy: ['cylinders', 'heads', 'rockerbase', 'rockergaskets', 'rockercovers'],
    gauge: 1,
  },
  {
    id: 'idle',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [{ at: [0.06, THROTTLE_Y + 0.395, 0.84], out: [0, 1, 0], lead: [[0.06, 3.8, 0.84], [-0.05, 3.62, 0.6]] }], // prettier-ignore
    wires: [['BU/GN', '+'], ['BN/RD', '+'], ['BK/PK', '−'], ['BK/OG', '−']], // prettier-ignore
  },
  {
    id: 'releases',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'solenoid',
    spots: [{ at: onAxis(0, RELEASE_X, SIDE_SEAT + 0.33), out: [0.17, 0.41, -0.89], lead: [[1.21, 3.41, -1.51], [0.36, 3.12, -1.38], [0, 2.76, -1.2], [-0.32, 2.7, -0.99]] }, { at: onAxis(1, RELEASE_X, SIDE_SEAT + 0.33), out: [-0.17, 0.41, -0.89], lead: [[-1.21, 3.41, -1.51], [-0.78, 3.06, -1.08], [-0.6, 3.06, -1.08], [-0.28, 2.8, -0.95]] }], // prettier-ignore
    wires: [['RD', 'B+'], ['BK', 'E']], // prettier-ignore
    gauge: 1,
  },
  {
    id: 'starter',
    kind: 'actuator',
    shape: 'eyelet',
    symbol: 'motor',
    spots: [{ at: [-2.57, 1.183, 0.165], out: [0, 0, 1], turn: 90, lead: [[-2.57, 1.49, 0.21], [-2.58, 1.38, -0.42], [-2.78, 1.42, -0.74]] }], // prettier-ignore
    wires: [['RD', 'B+'], ['BK', 'E']], // prettier-ignore
    hiddenBy: ['headers'],
    gauge: 16,
  },
  {
    id: 'regulator',
    kind: 'supply',
    shape: 'box',
    symbol: 'generator',
    spots: [{ at: [0.85, -0.6, -0.74], out: [0, 0, -1], turn: -55, lead: [[1.14, -0.19, -0.82], [1.27, 0.8, -0.81]] }], // prettier-ignore
    wires: [['RD', 'B+']], // prettier-ignore
    gauge: 4,
  },
  {
    id: 'vehicle',
    kind: 'supply',
    shape: 'plug',
    symbol: 'plug',
    spots: [{ at: [-3.64, 0.32, 0.4], out: [-1, 0, 0], lead: [[-3.98, 0.32, 0.4], [-3.91, 0.31, 0.16]] }], // prettier-ignore
    wires: [['BU/GY', '12 V'], ['WH/BK', '12 V'], ['BK', 'GND'], ['GN/OG', 'CTL'], ['BK/YE', 'CTL'], ['PK', 'SIG']], // prettier-ignore
    gauge: 1,
    fuse: '15 A',
  },
] as const satisfies readonly Device[];

export type VTwinDevice = (typeof devices)[number]['id'];

export const wiring: WiringDefinition = {
  scale: 0.75,
  cover: { finish: 'plastic' },
  view: [215, 20],
  runs,
  devices,
};
