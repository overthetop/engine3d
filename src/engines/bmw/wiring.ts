import type { Device, Spot, WiringDefinition } from '../../modeling/wiring';
import type { Vec3 } from '../../types';
import { dims } from './dims';
import { CAT } from './parts/exhaust';
import { onInjector } from './parts/fuel';
import { COLLECTORS } from './shapes';

/** One spot for every item of a list that is not empty. */
const spots = <T>(items: readonly T[], place: (item: T) => Spot): readonly [Spot, ...Spot[]] => {
  const [first, ...rest] = items;
  return [place(first), ...rest.map(place)];
};

const INJECTOR = onInjector(0.29, 0);

/** Oxygen sensors above and below each converter. Their cables keep away from the hot pipes. */
const lambda = (y: number, r: number, drop: number, way: readonly Vec3[]) =>
  spots(COLLECTORS, (z) => ({
    at: [CAT.x - 0.33 * r, y, z + 0.944 * r],
    out: [-0.35, drop, 1],
    lead: way.map(([x, height, dz]): Vec3 => [x, height, z + dz]),
  }));

const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'ecu',
    symbol: 'plug',
    spots: [{ at: [0, 2.6, -2.96], out: [0, 0, -1], turn: 0 }],
    wires: [],
  },
  {
    id: 'crank',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'coil',
    spots: [{ at: [0.94, 0.12, -2.602], out: [1, 0, 0], turn: -90, lead: [[1.34, 0.1, -2.3], [1.18, 0.05, -1.6], [1.08, 0.1, -1.33]] }], // prettier-ignore
    wires: [
      ['GN', 'SIG'],
      ['WH', 'SIG'],
      ['BK', 'SHD'],
    ],
    screened: true,
  },
  {
    id: 'cam',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'hall',
    spots: [
      { at: [0.466, 3.486, -2.92], out: [0, 0, -1], turn: 90, lead: [[0.36, 3.5, -3.34], [0.14, 3.46, -3.16], [0.06, 3.5, -3.12]] }, // prettier-ignore
      { at: [-0.486, 3.486, -2.92], out: [0, 0, -1], turn: 90, lead: [[-0.36, 3.5, -3.34], [-0.1, 3.46, -3.16], [0.04, 3.52, -3.12]] }, // prettier-ignore
    ],
    wires: [
      ['RD/WH', '12 V'],
      ['YE', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'coolant',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [
      {
        at: [1.09, 2.45, 2.42],
        out: [0, -1, 0],
        lead: [
          [1.02, 1.98, 2.4],
          [0.92, 2.0, 2.36],
          [0.84, 2.1, 2.3],
        ],
      },
    ],
    wires: [
      ['BU/WH', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'air',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'flow',
    spots: [{ at: [2.252, 4.005, 3.7], out: [0, 1, 0], turn: 90, lead: [[2.1, 4.38, 3.45], [1.75, 4.2, 3.0], [1.4, 3.86, 2.6], [1.22, 3.68, 2.35]] }], // prettier-ignore
    wires: [
      ['RD', '12 V'],
      ['GN/YE', 'SIG'],
      ['BU/YE', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'position',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'slider',
    spots: [{ at: [1.489, 2.707, 2.55], out: [0, 0, 1], turn: 90, lead: [[1.42, 2.55, 2.98], [1.26, 2.3, 2.76], [1.0, 2.22, 2.3], [0.87, 2.3, 2.1]] }], // prettier-ignore
    wires: [
      ['RD/WH', '5 V'],
      ['YE/BU', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'oillevel',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'thermistor',
    spots: [{ at: [0.72, -1.42, -2.3], out: [1, 0, 0], turn: 0, lead: [[1.15, -1.38, -1.9], [1.12, -1.15, -1.5], [1.08, -0.85, -1.35]] }], // prettier-ignore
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
    spots: [
      {
        at: [1.13, 1.62, 1.395],
        out: [0, 0, -1],
        lead: [
          [1.08, 1.75, 1.14],
          [0.96, 2.1, 1.1],
          [0.87, 2.34, 1.14],
        ],
      },
    ],
    hiddenBy: ['throttles', 'head', 'coolantpipe'],
    wires: [['BN/GN', 'SIG']],
  },
  {
    id: 'knock',
    kind: 'sensor',
    shape: 'knock',
    symbol: 'piezo',
    spots: [
      {
        at: [0.57, 1.73, 1.22],
        out: [1, 0, 0],
        turn: 90,
        lead: [
          [0.72, 2.1, 1.22],
          [0.87, 2.35, 1.24],
        ],
      },
      {
        at: [0.62, 1.73, 0],
        out: [1, 0, 0],
        turn: 90,
        lead: [
          [0.74, 2.1, 0],
          [0.87, 2.35, 0.02],
        ],
      },
      {
        at: [0.62, 1.73, -1.82],
        out: [1, 0, 0],
        turn: 90,
        lead: [
          [0.74, 2.1, -1.82],
          [0.87, 2.35, -1.8],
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
    id: 'lambda',
    kind: 'sensor',
    shape: 'probe',
    symbol: 'lambda',
    spots: lambda(1.02, 0.32, 0.25, [
      [-1.04, 1.17, 0.74],
      [-0.86, 1.2, 0.68],
      [-0.74, 1.32, 0.6],
    ]),
    wires: [
      ['RD', '12 V'],
      ['WH/BK', 'CTL'],
      ['YE', 'SIG'],
      ['BK', 'GND'],
    ],
  },
  {
    id: 'lambdacat',
    kind: 'sensor',
    shape: 'probe',
    symbol: 'lambda',
    spots: lambda(-0.04, 0.29, -0.3, [[-1.2, -0.28, 0.6], [-1.08, 0.3, 0.41], [-1.06, 0.8, 0.4], [-0.84, 1.18, 0.4], [-0.74, 1.32, 0.36]]), // prettier-ignore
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
    spots: spots(dims.bores, (z) => ({
      at: [INJECTOR[0] + 0.165, INJECTOR[1], z],
      out: [1, 0, 0],
      lead: [
        [INJECTOR[0] + 0.24, INJECTOR[1] + 0.06, z + 0.06],
        [1.2, 3.68, z + 0.22],
      ],
    })),
    hiddenBy: ['plenum', 'airpipe', 'boots'],
    wires: [
      ['RD/BK', '12 V'],
      ['BU/BK', 'CTL'],
    ],
    gauge: 1,
  },
  {
    id: 'coils',
    kind: 'actuator',
    shape: 'none',
    symbol: 'spark',
    spots: spots(dims.bores, (z) => ({
      at: [0, 3.885, z + 0.25],
      out: [0, 0, 1],
      lead: [
        [0.08, 3.93, z + 0.4],
        [0.22, 3.95, z + 0.5],
      ],
    })),
    wires: [
      ['GN/RD', '12 V'],
      ['BK/VT', 'CTL'],
      ['BN', 'E'],
    ],
    gauge: 1.5,
  },
  {
    id: 'vanos',
    kind: 'actuator',
    shape: 'none',
    symbol: 'solenoid',
    spots: [
      {
        at: [0.392, 2.97, 3.58],
        out: [0, 0, 1],
        lead: [
          [0.48, 2.97, 3.59],
          [0.6, 2.96, 3.6],
        ],
      },
    ],
    wires: [
      ['RD/GN', '12 V'],
      ['GY/BU', 'CTL'],
      ['GY/RD', 'CTL'],
      ['GY/GN', 'CTL'],
      ['GY/YE', 'CTL'],
    ],
    gauge: 1,
  },
  {
    id: 'throttle',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [{ at: [1.703, 2.531, -1.305], out: [0, 0, -1], lead: [[1.6, 2.36, -1.62], [1.25, 2.24, -1.66], [0.87, 2.34, -1.68]] }], // prettier-ignore
    hiddenBy: ['plenum', 'funnels', 'boots', 'linkage', 'throttles'],
    wires: [
      ['WH/GN', '+'],
      ['WH/RD', '−'],
      ['RD/WH', '5 V'],
      ['YE/GN', 'SIG'],
      ['BN', 'GND'],
    ],
    gauge: 1.5,
  },
  {
    id: 'idle',
    kind: 'actuator',
    shape: 'plug',
    symbol: 'motor',
    spots: [
      {
        at: [1.66, 2.4, 0.55],
        out: [0, 0, -1],
        lead: [
          [1.62, 2.3, 0.3],
          [1.3, 2.2, 0.24],
          [0.87, 2.35, 0.2],
        ],
      },
    ],
    hiddenBy: ['plenum', 'funnels', 'boots', 'throttles', 'throttlemotor', 'linkage'],
    wires: [
      ['RD/BU', '12 V'],
      ['WH/VT', 'CTL'],
      ['WH/OG', 'CTL'],
    ],
    gauge: 1,
  },
  {
    id: 'starter',
    kind: 'actuator',
    shape: 'eyelet',
    symbol: 'motor',
    spots: [
      {
        at: [1.24, 0.85, -2.19],
        out: [0, 0, 1],
        lead: [
          [1.22, 1.15, -2.05],
          [1.02, 1.8, -2.1],
          [0.87, 2.28, -2.1],
        ],
      },
    ],
    hiddenBy: ['dipstick'],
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
    spots: [
      {
        at: [2.02, 1.83, 2.59],
        out: [0, 0, -1],
        lead: [
          [1.8, 2.1, 2.4],
          [1.2, 2.2, 2.36],
          [0.84, 2.1, 2.3],
        ],
      },
    ],
    hiddenBy: ['plenum', 'funnels', 'idlevalve'],
    wires: [
      ['RD', 'B+'],
      ['BU', 'SIG'],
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
        at: [-0.8, 3.1, -2.3],
        out: [-1, 0, 0],
        lead: [
          [-1.02, 2.98, -2.6],
          [-0.93, 2.95, -3.02],
        ],
      },
    ],
    wires: [
      ['RD', '12 V'],
      ['BK', 'GND'],
      ['OG/BK', 'CAN H'],
      ['OG/BN', 'CAN L'],
    ],
    gauge: 2.5,
    fuse: '30 A',
  },
] as const satisfies readonly Device[];

export type BmwDevice = (typeof devices)[number]['id'];

/** From the engine computer at the rear: over the coils to the VANOS unit, along the injectors, and down both sides. */
export const wiring: WiringDefinition = {
  scale: 0.9,
  cover: { finish: 'plastic' },
  view: [52, 26],
  runs: [
    { r: 0.05, path: [[0.32, 3.17, -3.09], [0.26, 3.32, -3.12], [0.08, 3.46, -3.12], [0.03, 3.75, -3.1], [0.1, 3.93, -2.94], [0.22, 3.95, -2.7], [0.22, 3.96, 2.75]] }, // prettier-ignore
    { r: 0.04, path: [[0.32, 3.17, -3.09], [0.6, 3.3, -3.14], [0.88, 3.45, -3.14], [1.12, 3.62, -3.0], [1.2, 3.68, -2.7], [1.2, 3.68, 2.5], [1.2, 3.56, 2.85], [1.14, 3.28, 3.2], [1.06, 3.02, 3.44], [0.84, 2.94, 3.6], [0.6, 2.96, 3.6]] }, // prettier-ignore
    { r: 0.045, path: [[0.32, 3.17, -3.09], [0.62, 3.24, -3.1], [0.86, 3.1, -3.04], [0.89, 2.8, -3.0], [0.88, 2.45, -2.95], [0.87, 2.34, -2.6], [0.87, 2.36, 2.0], [0.84, 2.1, 2.3]] }, // prettier-ignore
    { r: 0.036, path: [[1.08, -0.85, -1.35], [1.08, 0.1, -1.33], [1.06, 0.6, -1.32], [0.82, 1.2, -1.32], [0.82, 1.8, -1.32], [0.87, 2.32, -1.32]] }, // prettier-ignore
    { r: 0.042, path: [[-0.32, 3.17, -3.09], [-0.62, 3.26, -3.1], [-0.9, 3.1, -3.04], [-0.93, 2.6, -3.02], [-0.82, 1.9, -2.96], [-0.74, 1.4, -2.7], [-0.74, 1.32, -2.3], [-0.74, 1.32, 1.95]] }, // prettier-ignore
  ],
  devices,
};
