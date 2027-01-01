import type { Device, WiringDefinition } from '../../modeling/wiring';

/** Around everything that sits inside the inverter. */
const INSIDE = ['invertercover', 'invertercase', 'controlboard', 'screen', 'driverboard', 'lidseal'];
/** Around the chamber of the bearing shield. */
const CHAMBER = ['shieldcover', 'shield'];

const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'none',
    symbol: 'plug',
    spots: [{ at: [0.1, 1.86, 2.18], out: [0, 0, 1] }],
    wires: [],
  },
  {
    id: 'resolver',
    kind: 'sensor',
    shape: 'plug',
    symbol: 'coil',
    hiddenBy: CHAMBER,
    spots: [
      {
        at: [0.28, 1.13, 1.55],
        out: [0.3, 1, 0],
        lead: [
          [0.26, 1.36, 1.7],
          [0.34, 1.37, 1.94],
          [0.42, 1.36, 2.1],
        ],
      },
    ],
    wires: [
      ['RD', '5 V'],
      ['BN', 'GND'],
      ['YE', 'SIG'],
      ['GN', 'SIG'],
      ['WH/RD', 'SIG'],
      ['WH/GN', 'SIG'],
    ],
    screened: true,
  },
  {
    id: 'winding',
    kind: 'sensor',
    shape: 'none',
    symbol: 'thermistor',
    hiddenBy: CHAMBER,
    spots: [{ at: [-0.408, -0.33, 1.43], out: [0, 0, 1] }],
    wires: [
      ['WH/BU', 'SIG'],
      ['WH/BN', 'GND'],
    ],
  },
  {
    id: 'current',
    kind: 'sensor',
    shape: 'none',
    symbol: 'hall',
    hiddenBy: INSIDE,
    spots: [
      { at: [-0.66, 2.1, 0.43], out: [0, 1, 0] },
      { at: [-0.3, 2.1, 0.43], out: [0, 1, 0] },
      { at: [0.06, 2.1, 0.43], out: [0, 1, 0] },
    ],
    wires: [
      ['RD/WH', '5 V'],
      ['GN', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'module',
    kind: 'sensor',
    shape: 'none',
    symbol: 'thermistor',
    hiddenBy: INSIDE,
    spots: [
      { at: [-0.66, 2.0, -0.15], out: [0, 1, 0] },
      { at: [-0.3, 2.0, -0.15], out: [0, 1, 0] },
      { at: [0.06, 2.0, -0.15], out: [0, 1, 0] },
    ],
    wires: [
      ['GY', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'voltage',
    kind: 'sensor',
    shape: 'none',
    symbol: 'divider',
    hiddenBy: [...INSIDE, 'powermodules', 'cooler', 'moduleseal'],
    spots: [{ at: [-0.3, 1.75, -0.15], out: [0, 1, 0] }],
    wires: [
      ['RD/WH', '5 V'],
      ['GN', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'vehicle',
    kind: 'supply',
    shape: 'plug',
    symbol: 'plug',
    spots: [
      {
        at: [-1.08, 1.8, 1.62],
        out: [-1, 0, 0],
        lead: [
          [-1.4, 1.72, 1.85],
          [-1.2, 1.66, 2.16],
        ],
      },
    ],
    wires: [
      ['RD', '12 V'],
      ['BK', 'GND'],
      ['OG/BK', 'CAN H'],
      ['OG/BN', 'CAN L'],
      ['YE', 'CTL'],
    ],
    gauge: 1.5,
    fuse: '15 A',
  },
  {
    id: 'motor',
    kind: 'actuator',
    shape: 'none',
    symbol: 'motor',
    hiddenBy: [...CHAMBER, ...INSIDE],
    spots: [{ at: [-0.54, 0.62, 1.54], out: [0, 0, 1] }],
    // Copper bars of 15 × 3 mm
    wires: [
      ['OG', 'U'],
      ['OG', 'V'],
      ['OG', 'W'],
    ],
    gauge: 45,
    highVoltage: true,
  },
  {
    id: 'traction',
    kind: 'supply',
    shape: 'none',
    symbol: 'battery',
    spots: [{ at: [1.42, 1.88, -0.7], out: [1, 0, 0] }],
    wires: [
      ['OG', 'DC+'],
      ['OG', 'DC−'],
    ],
    gauge: 50,
    fuse: '500 A',
    highVoltage: true,
  },
] as const satisfies readonly Device[];

export type ElectricDevice = (typeof devices)[number]['id'];

/** All small cables end at the signal plug of the inverter. Other parts show the high-voltage cables and bars. */
export const wiring: WiringDefinition = {
  scale: 0.8,
  cover: { finish: 'plastic', pitch: 0.04 },
  view: [30, 20],
  runs: [
    {
      r: 0.045,
      path: [
        [0.1, 1.86, 2.23],
        [0.1, 1.8, 2.34],
        [-0.05, 1.68, 2.36],
        [-0.4, 1.66, 2.3],
        [-0.8, 1.66, 2.22],
        [-1.2, 1.66, 2.16],
      ],
    },
    {
      r: 0.036,
      path: [
        [0.06, 1.74, 2.36],
        [0.16, 1.56, 2.32],
        [0.28, 1.42, 2.2],
        [0.42, 1.36, 2.1],
      ],
    },
  ],
  devices,
};
