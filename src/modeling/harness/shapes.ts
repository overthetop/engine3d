/*
 * Sensors, plugs and boxes of a wiring harness. Each stands on y = 0 and points along +Y, away from the engine,
 * in units of 100 mm. The harness scales, turns and places it.
 */
import type { BufferGeometry } from 'three';
import type { Vec2, Vec3 } from '../../types';
import type { Finish } from '../finishes';
import * as Kit from '../kit';
import type { DeviceShape } from '../wiring';

export interface Body {
  pieces: readonly (readonly [Finish, ...BufferGeometry[]])[];
  /** Where the cable leaves, and in which direction. */
  exit: { at: Vec3; out: Vec3 };
}

const SEG = 14;
const turned = (points: readonly Vec2[], seg = SEG) => Kit.lathe(points, seg);
const step = (r: number, from: number, to: number, seg = SEG) =>
  Kit.at(Kit.cyl(r, to - from, 'y', seg, 0.008), 0, (from + to) / 2, 0);

/** Molded plug on top of a sensor: body with ribs, latch, colored lock and the seal around the wires. */
function socket(y: number, lock: Finish = 'yellow'): Body['pieces'] {
  return [
    ['black', Kit.at(Kit.box(0.19, 0.2, 0.15, 0.012), 0, y + 0.1, 0), Kit.at(Kit.box(0.215, 0.05, 0.175, 0.01), 0, y + 0.045, 0)], // prettier-ignore
    [lock, Kit.at(Kit.box(0.07, 0.11, 0.03, 0.006), 0, y + 0.11, 0.085)],
    ['rubber', turned([[0, y + 0.19], [0.06, y + 0.19], [0.055, y + 0.24], [0, y + 0.25]], 10)], // prettier-ignore
  ];
}
const above = (y: number): Body['exit'] => ({ at: [0, y, 0], out: [0, 1, 0] });

const bodies = {
  /** Temperature sensor or switch, screwed into the metal. */
  thread: () => ({
    pieces: [
      ['brass', Kit.at(Kit.hex(0.11, 0.07), 0, 0.035, 0), step(0.075, 0.07, 0.12)],
      [
        'black',
        turned([
          [0, 0.11],
          [0.085, 0.11],
          [0.09, 0.13],
          [0.08, 0.2],
          [0, 0.2],
        ]),
      ],
      ...socket(0.19, 'filter'),
    ],
    exit: above(0.42),
  }),
  /** Pressure sensor: a steel can with a crimped rim. */
  pressure: () => ({
    pieces: [
      ['zinc', Kit.at(Kit.hex(0.13, 0.08), 0, 0.04, 0)],
      ['satin', turned([[0, 0.08], [0.115, 0.08], [0.125, 0.1], [0.125, 0.21], [0.138, 0.22], [0.138, 0.25], [0.12, 0.265], [0, 0.265]])], // prettier-ignore
      [
        'black',
        turned([
          [0, 0.26],
          [0.1, 0.26],
          [0.08, 0.32],
          [0, 0.32],
        ]),
      ],
      ...socket(0.31, 'red'),
    ],
    exit: above(0.54),
  }),
  /** Sensor in a bore, held by one bolt beside it. */
  flange: () => {
    const ear = Kit.poly(Kit.hull([[0, 0, 0.115], [0.19, 0, 0.07]]).filter((_, i) => i % 5 === 0)); // prettier-ignore
    return {
      pieces: [
        ['plastic', Kit.plan(ear, 0, 0.055, { bevel: 0.008, curve: 1 }), step(0.095, 0.05, 0.16)],
        ['zinc', Kit.at(Kit.ring(0.03, 0.055, 0.02, 'y', 12), 0.19, 0.065, 0), Kit.at(Kit.hex(0.045, 0.05), 0.19, 0.1, 0)], // prettier-ignore
        ...socket(0.15),
      ],
      exit: above(0.38),
    };
  },
  /** Knock or vibration sensor: a ring under one bolt, with a stub for the cable. */
  knock: () => ({
    pieces: [
      ['black', turned([[0.05, 0.01], [0.13, 0.01], [0.14, 0.03], [0.14, 0.11], [0.12, 0.13], [0.05, 0.13], [0.05, 0.01]], 18)], // prettier-ignore
      ['satin', Kit.at(Kit.ring(0.045, 0.07, 0.15, 'y', 14), 0, 0.075, 0)],
      ['zinc', Kit.at(Kit.hex(0.075, 0.07), 0, 0.185, 0)],
      ['plastic', Kit.at(Kit.box(0.16, 0.09, 0.13, 0.012), 0.19, 0.07, 0)],
      ['rubber', Kit.at(Kit.cyl(0.045, 0.06, 'x', 10), 0.29, 0.07, 0)],
    ],
    exit: { at: [0.31, 0.07, 0], out: [1, 0.15, 0] },
  }),
  /** Probe in hot gas: steel tube and nut, and a cable that starts well away from the heat. */
  probe: () => ({
    pieces: [
      ['steel', Kit.at(Kit.hex(0.1, 0.09), 0, 0.045, 0), step(0.075, 0.09, 0.15), step(0.045, 0.15, 0.36, 10)],
      [
        'satin',
        turned(
          [
            [0, 0.35],
            [0.06, 0.35],
            [0.06, 0.45],
            [0.045, 0.47],
            [0, 0.47],
          ],
          12,
        ),
      ],
    ],
    exit: above(0.46),
  }),
  /** Plug on a socket that belongs to another part. */
  plug: () => ({ pieces: socket(0, 'filter'), exit: above(0.23) }),
  /** Ring terminal under a nut, with a rubber boot around the crimp. */
  eyelet: () => ({
    pieces: [
      ['copper', Kit.at(Kit.ring(0.03, 0.065, 0.014, 'y', 14), 0, 0.012, 0), Kit.at(Kit.box(0.06, 0.02, 0.04, 0.004), 0.085, 0.014, 0)], // prettier-ignore
      ['zinc', Kit.at(Kit.hex(0.048, 0.04), 0, 0.04, 0), step(0.02, 0.05, 0.09, 8)],
      ['red', Kit.at(Kit.cyl(0.036, 0.1, 'x', 10, 0.008), 0.15, 0.02, 0)],
    ],
    exit: { at: [0.19, 0.02, 0], out: [1, 0.2, 0] },
  }),
  /** Round metal plug with a coupling ring, as used on aircraft and military vehicles. */
  round: () => ({
    pieces: [
      ['satin', step(0.12, 0, 0.05), step(0.085, 0.05, 0.1)],
      ['zinc', Kit.at(Kit.crease(Kit.cyl(0.108, 0.1, 'y', 12, 0.01), 0.2), 0, 0.14, 0)],
      [
        'aluDark',
        turned([
          [0, 0.18],
          [0.085, 0.18],
          [0.085, 0.24],
          [0.06, 0.3],
          [0, 0.3],
        ]),
      ],
      ['rubber', step(0.056, 0.29, 0.37, 10)],
    ],
    exit: above(0.36),
  }),
  /** Industrial sensor: a stem, and a round head with a screw lid that holds the terminals. */
  head: () => ({
    pieces: [
      ['satin', Kit.at(Kit.hex(0.12, 0.08), 0, 0.04, 0), step(0.055, 0.08, 0.3, 10)],
      [
        'alu',
        turned(
          [
            [0, 0.28],
            [0.1, 0.28],
            [0.21, 0.34],
            [0.21, 0.5],
            [0, 0.5],
          ],
          18,
        ),
      ],
      [
        'case',
        turned(
          [
            [0.21, 0.49],
            [0.23, 0.5],
            [0.23, 0.57],
            [0.2, 0.6],
            [0, 0.61],
          ],
          18,
        ),
      ],
      ['zinc', Kit.at(Kit.hex(0.085, 0.1, 'x'), 0.24, 0.41, 0), Kit.at(Kit.cyl(0.06, 0.06, 'x', 10), 0.31, 0.41, 0)],
    ],
    exit: { at: [0.33, 0.41, 0], out: [1, 0, 0] },
  }),
  /** Speed pickup: a threaded rod, set to its distance with two nuts. */
  pickup: () => ({
    pieces: [
      ['satin', ...[0.02, 0.07, 0.12, 0.17, 0.22, 0.27].map((y) => step(0.066, y - 0.02, y + 0.018, 12)), step(0.058, 0, 0.3, 12)], // prettier-ignore
      ['zinc', Kit.at(Kit.hex(0.115, 0.05), 0, 0.045, 0), Kit.at(Kit.hex(0.115, 0.05), 0, 0.13, 0)],
      [
        'black',
        turned(
          [
            [0, 0.29],
            [0.06, 0.29],
            [0.06, 0.37],
            [0.04, 0.4],
            [0, 0.4],
          ],
          12,
        ),
      ],
    ],
    exit: above(0.39),
  }),
  /** Small metal box with a lid and a cable gland. */
  box: () => ({
    pieces: [
      ['aluDark', Kit.at(Kit.box(0.62, 0.2, 0.44, 0.02), 0, 0.1, 0)],
      ['alu', Kit.at(Kit.box(0.64, 0.04, 0.46, 0.012), 0, 0.22, 0)],
      ['zinc', ...[-0.26, 0.26].flatMap((x) => [-0.17, 0.17].map((z) => Kit.at(Kit.hex(0.024, 0.02), x, 0.25, z))), Kit.at(Kit.hex(0.075, 0.08, 'x'), 0.35, 0.11, 0), Kit.at(Kit.cyl(0.055, 0.06, 'x', 10), 0.42, 0.11, 0)], // prettier-ignore
    ],
    exit: { at: [0.44, 0.11, 0], out: [1, 0, 0] },
  }),
  /** Engine computer: a finned aluminum case with two large plugs side by side. */
  ecu: () => {
    const plugAt = (x: number) => [
      Kit.at(Kit.box(0.5, 0.24, 0.22, 0.02), x, 0.16, 0.52),
      Kit.at(Kit.box(0.56, 0.08, 0.3, 0.02), x, 0.16, 0.45),
    ];
    return {
      pieces: [
        ['alu', Kit.at(Kit.box(1.5, 0.24, 0.86, 0.035), 0, 0.17, 0), ...Array.from({ length: 13 }, (_, i) => Kit.at(Kit.box(0.03, 0.07, 0.72, 0.006), -0.66 + i * 0.11, 0.31, -0.02))], // prettier-ignore
        ['aluDark', Kit.at(Kit.box(1.72, 0.05, 0.9, 0.015), 0, 0.06, 0)],
        ['black', ...plugAt(-0.36), ...plugAt(0.36)],
        ['filter', ...[-0.36, 0.36].map((x) => Kit.at(Kit.box(0.6, 0.05, 0.05, 0.01), x, 0.3, 0.5))],
        ['bolt', ...[-0.8, 0.8].flatMap((x) => [-0.36, 0.36].map((z) => Kit.at(Kit.hex(0.045, 0.05), x, 0.1, z)))],
      ],
      exit: { at: [0, 0.16, 0.62], out: [0, 0, 1] },
    };
  },
  /** Steel cabinet with a door, lamps and a small display. */
  cabinet: () => ({
    pieces: [
      ['case', Kit.at(Kit.box(1.5, 0.5, 2, 0.04), 0, 0.25, 0)],
      ['alu', Kit.at(Kit.box(1.36, 0.06, 1.84, 0.03), 0, 0.52, 0)],
      ['black', Kit.at(Kit.box(0.8, 0.03, 0.46, 0.01), 0, 0.56, -0.5), Kit.at(Kit.cyl(0.06, 0.08, 'y', 12), 0.56, 0.56, 0.3)], // prettier-ignore
      ['yellow', Kit.at(Kit.cyl(0.055, 0.05, 'y', 12), 0, 0.57, 0.05)],
      ['red', Kit.at(Kit.cyl(0.055, 0.05, 'y', 12), 0.3, 0.57, 0.05)],
      ['wireGreen', Kit.at(Kit.cyl(0.055, 0.05, 'y', 12), -0.3, 0.57, 0.05)],
      ['zinc', ...[-0.45, -0.15, 0.15, 0.45].map((x) => Kit.at(Kit.hex(0.1, 0.12, 'z'), x, 0.25, 1.05))],
    ],
    exit: { at: [0, 0.25, 1.1], out: [0, 0, 1] },
  }),
  none: () => ({ pieces: [], exit: above(0) }),
} satisfies Record<DeviceShape, () => Body>;

export const bodyOf = (shape: DeviceShape): Body => bodies[shape]();
