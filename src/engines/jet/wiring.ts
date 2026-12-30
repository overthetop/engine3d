import { RAD } from '../../math';
import type { Device, Spot, WiringDefinition } from '../../modeling/wiring';
import type { Vec3 } from '../../types';
import { TRAIN } from './gears';
import { TRAIN_AT } from './parts/drive';
import { type Around, mm, point, zAt } from './shapes';

const [, , oilPumps, generator, alternator, pump] = TRAIN;
const starter = oilPumps; // they share a shaft, one in front of the gearbox and one behind it
const away = (angle: number): Vec3 => [Math.cos(angle * RAD), Math.sin(angle * RAD), 0];
const angleOf = ({ x, y }: { x: number; y: number }) => Math.atan2(y, x) / RAD;
const way = (...points: Around[]): Vec3[] => points.map(point);
/** A sensor that stands on the engine and points outward. */
const on = (place: Around, ...lead: Around[]): Spot => ({ at: point(place), out: away(place[1]), lead: way(...lead) });
/** Something that hangs under an accessory of the gearbox, "x" and "y" millimeters from the middle of its gear. */
const under = (gear: { x: number; y: number }, x: number, y: number, place: number, ...lead: Around[]): Spot => ({
  at: [mm(gear.x + x), mm(gear.y + y), zAt(place)],
  out: [0, -1, 0],
  lead: way(...lead),
});
/** Radius of the loom on the fan case, and on the core. */
const CASE = 824;
/** The nine probes in the turbine share one cable; it leaves at the first. */
const probes = Array.from({ length: 9 }, (_, i) => on([1912, 10 + i * 40, 518], ...(i ? [] : ([[1890, 8, 560], [1840, 5, 535]] as Around[])))); // prettier-ignore

const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'none',
    symbol: 'plug',
    spots: [on([180, 34, 912])],
    wires: [],
  },
  {
    id: 'fanspeed',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'coil',
    // Between two ribs of the case, right over the tips of the blades
    spots: [{ ...on([107, 142, 812], [160, 142, 905], [240, 142, 842], [327, 140, CASE]), turn: 0 }],
    wires: [
      ['GN', 'SIG'],
      ['WH', 'SIG'],
      ['BK', 'SHD'],
    ],
    screened: true,
  },
  {
    id: 'corespeed',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'coil',
    spots: [on([TRAIN_AT, angleOf(generator), 972], [890, -58, 1000], [880, -56.5, 895])],
    wires: [
      ['BU', 'SIG'],
      ['WH', 'SIG'],
      ['BK', 'SHD'],
    ],
    screened: true,
  },
  {
    id: 'inlet',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [on([-48, 60, 796], [20, 62, 860], [80, 64, 828], [250, 64, 828], [327, 62, CASE])],
    wires: [
      ['RD', 'EXC'],
      ['WH', 'SIG'],
      ['WH', 'GND'],
    ],
  },
  {
    id: 'corein',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    spots: [on([1000, 24, 273], [1025, 20, 380], [1040, 10, 345], [1050, 5, 330])],
    wires: [
      ['RD', 'EXC'],
      ['WH', 'SIG'],
      ['WH', 'GND'],
    ],
  },
  {
    id: 'coreout',
    kind: 'sensor',
    shape: 'probe',
    symbol: 'thermocouple',
    spots: [on([1480, 0, 410], [1470, 1, 534], [1450, 4, 518], [1445, 5, 494])],
    wires: [
      ['GN', '+'],
      ['WH', '−'],
    ],
  },
  {
    id: 'turbine',
    kind: 'sensor',
    shape: 'none',
    symbol: 'thermocouple',
    spots: probes as unknown as Device['spots'],
    wires: [
      ['GN', '+'],
      ['WH', '−'],
    ],
  },
  {
    id: 'vanes',
    kind: 'sensor',
    shape: 'round',
    symbol: 'slider',
    // Beside the two cylinders that turn the vanes
    spots: [
      { at: point([1200, 28.8, 304]), out: away(-58), lead: way([1190, 9, 325], [1165, 5, 324]) },
      {
        at: point([1200, 215.2, 304]),
        out: away(302),
        lead: way([1150, 236, 345], [1090, 238, 350], [1056, 240, 345]),
      },
    ],
    wires: [
      ['RD', 'EXC'],
      ['YE', 'SIG'],
      ['BU', 'SIG'],
      ['BK', 'GND'],
    ],
  },
  {
    id: 'oiltemp',
    kind: 'sensor',
    shape: 'thread',
    symbol: 'thermistor',
    // On the pumps that bring the oil back from the bearings
    spots: [on([992, angleOf(oilPumps), 950], [975, -78, 1080], [962, -80, 1046])],
    wires: [
      ['RD', 'EXC'],
      ['WH', 'SIG'],
      ['WH', 'GND'],
    ],
  },
  {
    id: 'oilpressure',
    kind: 'sensor',
    shape: 'pressure',
    symbol: 'pressure',
    spots: [on([855, -74, 972], [880, -66, 1040], [900, -58, 930])],
    wires: [
      ['RD/WH', '5 V'],
      ['GY', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'oillevel',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'slider',
    spots: [on([400, -33, 948], [310, -34, 1030], [276, -34, 930], [274, -32, CASE])],
    wires: [
      ['RD/WH', '5 V'],
      ['YE', 'SIG'],
      ['BN', 'GND'],
    ],
  },
  {
    id: 'vibration',
    kind: 'sensor',
    shape: 'knock',
    symbol: 'piezo',
    spots: [on([1010, -16, 275], [1030, -5, 310], [1045, 3, 330])],
    wires: [
      ['BK', 'SIG'],
      ['WH', 'SIG'],
      ['BK', 'SHD'],
    ],
    screened: true,
  },
  {
    id: 'fuelflow',
    kind: 'sensor',
    shape: 'round',
    symbol: 'flow',
    spots: [under(pump, 34, -48, 1062, [1050, -95, 1040], [1035, -93, 1010])],
    wires: [
      ['GN', 'SIG'],
      ['WH', 'SIG'],
      ['BK', 'SHD'],
    ],
    screened: true,
  },
  {
    id: 'metering',
    kind: 'actuator',
    shape: 'round',
    symbol: 'motor',
    spots: [under(pump, -30, -48, 1062, [1050, -99, 1040], [1032, -96, 1015])],
    wires: [
      ['OG', '+'],
      ['OG/BK', '−'],
      ['RD', 'EXC'],
      ['YE', 'SIG'],
      ['BU', 'SIG'],
    ],
    gauge: 1,
  },
  {
    id: 'bleed',
    kind: 'actuator',
    shape: 'round',
    symbol: 'solenoid',
    spots: [
      {
        at: [mm(127), mm(462), zAt(1108)],
        out: [1, 0, 0],
        lead: way([1090, 58, 440], [1075, 40, 370], [1070, 20, 345], [1065, 5, 330]),
      },
      {
        at: [mm(-88), mm(482), zAt(1345)],
        out: [-1, 0.2, 0],
        lead: way(
          [1335, 114, 500],
          [1290, 112, 440],
          [1190, 112, 420],
          [1130, 108, 345],
          [1085, 80, 335],
          [1078, 40, 335],
          [1072, 5, 330],
        ),
      },
    ],
    wires: [
      ['RD', '28 V'],
      ['WH', 'CTL'],
    ],
    gauge: 1,
  },
  {
    id: 'igniters',
    kind: 'actuator',
    shape: 'round',
    symbol: 'spark',
    spots: [
      { at: point([1125, -36, 432]), out: [0, 0, 1], lead: way([1055, -30, 420], [1060, -12, 350], [1070, 5, 330]) },
      {
        at: point([1125, 216, 432]),
        out: [0, 0, 1],
        lead: way([1070, 219, 420], [1056, 226, 372]),
      },
    ],
    wires: [
      ['RD', '115 V AC'],
      ['BK', 'GND'],
    ],
    gauge: 1,
  },
  {
    id: 'starter',
    kind: 'actuator',
    shape: 'round',
    symbol: 'solenoid',
    spots: [under(starter, 0, -109, 633, [605, -73, 1030], [600, -66, 940], [606, -63, 868])],
    wires: [
      ['RD', '28 V'],
      ['BK', 'GND'],
      ['YE', 'SIG'],
    ],
    gauge: 1,
  },
  {
    id: 'alternator',
    kind: 'supply',
    shape: 'round',
    symbol: 'generator',
    spots: [under(alternator, 0, -42, 794, [830, -97, 1046], [900, -96, 1046], [980, -89, 1030])],
    wires: [
      ['BN', '28 V AC'],
      ['OG', '28 V AC'],
      ['VT', '28 V AC'],
    ],
    gauge: 1.5,
  },
  {
    id: 'aircraft',
    kind: 'supply',
    shape: 'round',
    symbol: 'plug',
    // On top of the frame, where the pylon of the aircraft begins
    spots: [on([760, 76, 797], [735, 75, 900], [640, 74, 838], [450, 73, 832], [360, 73, 828], [290, 73, CASE])],
    wires: [
      ['RD', '28 V'],
      ['YE', '115 V AC'],
      ['BK', 'GND'],
      ['BU', 'BUS A'],
      ['WH', 'BUS B'],
    ],
    gauge: 1,
    fuse: '10 A',
  },
] as const satisfies readonly Device[];

export type JetDevice = (typeof devices)[number]['id'];

/** The loom follows the fan case, crosses the air of the bypass behind a strut, and runs along the hot core. */
export const wiring: WiringDefinition = {
  scale: 0.42,
  cover: { finish: 'rubber' },
  view: [40, 15],
  runs: [
    { r: mm(10), path: way([330, 16, 848], [330, 40, 832], [330, 60, CASE], [286, 73, CASE], [284, 90, CASE], [286, 107, CASE], [330, 120, CASE], [330, 142, CASE]) }, // prettier-ignore
    { r: mm(11), path: way([330, 16, 848], [300, 8, CASE], [275, -8, CASE], [274, -30, CASE], [274, -45, CASE], [276, -60, CASE], [300, -68, 826], [400, -70, 828], [490, -70, 828], [540, -69, 838], [580, -65.5, 864], [630, -61, 870], [680, -58, 872], [730, -56, 880], [800, -55.5, 880], [900, -57, 900], [920, -64, 1005], [960, -80, 1035], [1030, -96, 1015]) }, // prettier-ignore
    { r: mm(11), path: way([330, 16, 848], [362, 8, 832], [420, 5, 828], [800, 5, 828], [920, 5, 828], [950, 5, 770], [965, 5, 600], [975, 5, 400], [1010, 5, 330], [1100, 5, 318], [1290, 5, 330], [1370, 5, 480], [1440, 5, 492], [1500, 5, 480], [1600, 5, 435], [1690, 5, 450], [1760, 5, 500], [1850, 5, 535]) }, // prettier-ignore
    { r: mm(9), path: way([1060, 365, 326], [1052, 340, 335], [1050, 310, 335], [1050, 280, 335], [1054, 245, 340], [1056, 226, 372]) }, // prettier-ignore
  ],
  devices,
};
