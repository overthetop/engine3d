import { RAD } from '../../math';
import type { Device, Spot, WiringDefinition } from '../../modeling/wiring';
import type { Vec3 } from '../../types';
import { WHEEL, type Wheel } from './gears';
import { TRAIN_AT } from './parts/gearbox';
import { type Around, byWheel, mm, point, zAt } from './shapes';

const away = (angle: number): Vec3 => [Math.cos(angle * RAD), Math.sin(angle * RAD), 0];
const way = (...points: Around[]): Vec3[] => points.map(point);
/** A sensor that stands on the engine and points outward. */
const on = (place: Around, ...lead: Around[]): Spot => ({ at: point(place), out: away(place[1]), lead: way(...lead) });
/** On an accessory of the gearbox, as in byWheel(). "turn" swings it away from the direction of the gear. */
const under = (wheel: Wheel, [x, y, place]: readonly [number, number, number], turn: number, ...lead: Around[]): Spot => ({
  at: byWheel(wheel, [x, y, place]),
  out: away(wheel.angle + turn),
  lead: way(...lead),
}); // prettier-ignore
/** Radius of the loom on the fan case. */
const CASE = 828;
/** The eight probes in the turbine share one cable; it leaves at the first. */
const probes = Array.from({ length: 8 }, (_, i) => on([1926, 170 - i * 45, 528], ...(i ? [] : ([[1895, 172, 566], [1845, 175, 535]] as Around[])))); // prettier-ignore

const devices = [
  {
    id: 'unit',
    kind: 'unit',
    shape: 'none',
    symbol: 'plug',
    spots: [on([150, 143, 936])],
    wires: [],
  },
  {
    id: 'fanspeed',
    kind: 'sensor',
    shape: 'flange',
    symbol: 'coil',
    spots: [on([752, 240, 810], [752, 237, 876], [752, 231, 864])],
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
    spots: [on([TRAIN_AT, WHEEL.generator.angle, 996], [470, 33, 1000], [492, 36, 910], [512, 37.5, 833])],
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
    spots: [on([-33, 120, 796], [0, 122, 862], [60, 122, 838], [230, 122, 838], [284, 121, CASE])],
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
    spots: [on([1000, 156, 273], [1025, 160, 380], [1040, 170, 345], [1050, 175, 330])],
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
    spots: [on([1480, 180, 410], [1470, 179, 534], [1450, 176, 518], [1445, 175, 494])],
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
    spots: [
      {
        at: point([1200, 121.2, 304]),
        out: away(208),
        lead: way([1185, 145, 335], [1165, 165, 326], [1160, 175, 324]),
      },
      {
        at: point([1200, 294.8, 304]),
        out: away(238),
        lead: way([1150, 290, 345], [1090, 280, 350], [1052, 274, 338]),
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
    spots: [under(WHEEL.lube, [-12, -38, 323], 0, [298, -5.5, 1000], [284, -6, 930], [286, -6, 832])],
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
    spots: [under(WHEEL.lube, [28, -28.5, 371], 45, [345, 0, 985], [315, 0.5, 930], [288, 0.3, 832])],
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
    spots: [on([440, 190, 960], [505, 190, 975], [512, 188, 860], [512, 178, 836], [505, 164.6, 833])],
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
    spots: [on([1010, 196, 275], [1030, 185, 310], [1045, 177, 330])],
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
    spots: [
      under(
        WHEEL.fuel,
        [44, -46, 650],
        0,
        [690, -6, 995],
        [703, -4.5, 900],
        [690, -3.5, 850],
        [600, -3, 840],
        [527, -3, 837],
      ),
    ],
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
    spots: [
      under(
        WHEEL.fuel,
        [-22, -46, 664],
        0,
        [690, -8, 1010],
        [712, -5.5, 920],
        [700, -5, 850],
        [600, -5, 840],
        [527, -5, 837],
      ),
    ],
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
        at: [mm(-127), mm(462), zAt(1108)],
        out: [-1, 0, 0],
        lead: way([1090, 122, 440], [1075, 140, 370], [1070, 160, 345], [1065, 175, 330]),
      },
      {
        at: [mm(88), mm(482), zAt(1345)],
        out: [1, 0.2, 0],
        lead: way([1335, 66, 500], [1290, 68, 440], [1190, 68, 420], [1130, 72, 345], [1085, 100, 335], [1078, 140, 335], [1072, 175, 330]), // prettier-ignore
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
    spots: [214, 232].map((angle) => ({
      at: point([161, angle - 2.25, 858]),
      out: [0, 0, 1],
      lead: way([130, angle - 2.2, 862], [122, angle - 2.2, 844], [140, angle - 2.2, 832]),
    })) as unknown as Device['spots'],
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
    spots: [
      under(WHEEL.starter, [18, -105, 253], 0, [222, 9, 1060], [210, 11.5, 980], [235, 11.5, 880], [284, 11.5, 831]),
    ],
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
    spots: [
      under(
        WHEEL.alternator,
        [0, -37, 556],
        0,
        [596, 24, 1000],
        [606, 24, 930],
        [590, 24, 862],
        [550, 24, 842],
        [527, 24, 838],
      ),
    ],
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
    spots: [on([760, 104, 797], [735, 105, 900], [640, 106, 838], [450, 107, 834], [360, 107, 832], [290, 107, CASE])],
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

/** The loom starts at the computer, follows the fan case to the gearbox, and crosses the bypass to the hot core. */
export const wiring: WiringDefinition = {
  scale: 0.42,
  cover: { finish: 'rubber' },
  view: [-40, 15],
  runs: [
    { r: mm(10), path: way([48, 164.3, 836], [150, 164.3, 836], [262, 164.3, 836], [286, 160, CASE], [286, 150, CASE], [286, 120, CASE], [286, 90, CASE], [286, 60, CASE], [286, 44, CASE], [286, 20, 829], [286, 0, 829], [286, -9, 829]) }, // prettier-ignore
    { r: mm(10), path: way([286, 44, CASE], [310, 42, 832], [400, 40, 832], [500, 38, 833], [522, 35, 836], [524, 20, 836], [524, 0, 836], [524, -6, 836]) }, // prettier-ignore
    { r: mm(11), path: way([262, 164.3, 836], [330, 164, 832], [500, 164, 832], [800, 165, 832], [920, 167, 832], [952, 169, 770], [965, 172, 600], [975, 175, 400], [1010, 175, 330], [1100, 175, 318], [1290, 175, 330], [1370, 175, 480], [1440, 175, 492], [1500, 175, 480], [1600, 175, 435], [1690, 175, 450], [1760, 175, 500], [1850, 175, 535]) }, // prettier-ignore
    { r: mm(9), path: way([262, 164.3, 836], [235, 170, 834], [165, 184, 832], [144, 193, 832], [142, 203, 832], [142, 213, 832], [142, 223, 832], [142, 231, 832]) }, // prettier-ignore
    { r: mm(9), path: way([760, 165, 832], [754, 172, 850], [752, 186, 862], [752, 201, 864], [752, 216, 864], [752, 231, 864]) }, // prettier-ignore
    { r: mm(9), path: way([1060, 175, 326], [1052, 200, 335], [1050, 230, 335], [1050, 260, 335], [1052, 276, 338]) }, // prettier-ignore
  ],
  devices,
};
