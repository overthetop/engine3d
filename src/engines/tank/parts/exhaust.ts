import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { BANKS, inBank, nutsOn, sideOf, zsOf } from '../shapes';
import { TURBO } from './air';
import { PORT } from './cylinders';

/** The pipes of cylinders 4 to 6 and, above them, of 1 to 3, as they run to the rear in the V. */
const LOW = { x: 1.1, y: 2.56 };
const HIGH = { x: 1.02, y: 2.88 };
const END_Z = -2.86;
/** Flange of a turbocharger that takes both pipes. */
const FLANGE = { x: 3.5, y: TURBO.y + 0.57, z: TURBO.z - 0.428 };
const R = 0.115;

/** Way of the gas of three cylinders from the front of its manifold to the turbocharger, for the right bank. */
export const MANIFOLDS = {
  front: [[LOW.x, LOW.y, 2.5], [LOW.x, LOW.y, 0.45], [LOW.x - 0.02, LOW.y + 0.05, 0.2], [HIGH.x, HIGH.y - 0.02, -0.2], [HIGH.x, HIGH.y, -0.6], [HIGH.x, HIGH.y, END_Z]], // prettier-ignore
  rear: [
    [LOW.x, LOW.y, -0.34],
    [LOW.x, LOW.y, END_Z],
  ],
} satisfies Record<string, Vec3[]>;
export const PIPES = {
  front: [[HIGH.x, HIGH.y, END_Z], [HIGH.x + 0.02, 2.98, -3.2], [1.2, 3.3, -3.65], [1.6, 3.53, -3.92], [2.3, FLANGE.y + 0.155, FLANGE.z], [FLANGE.x - 0.03, FLANGE.y + 0.155, FLANGE.z]], // prettier-ignore
  rear: [[LOW.x, LOW.y, END_Z], [LOW.x + 0.02, 2.62, -3.2], [1.25, 2.9, -3.65], [1.65, 3.18, -3.92], [2.3, FLANGE.y - 0.155, FLANGE.z], [FLANGE.x - 0.03, FLANGE.y - 0.155, FLANGE.z]], // prettier-ignore
} satisfies Record<string, Vec3[]>;

const mirror = (s: number, points: readonly Vec3[]) => points.map(([x, y, z]): Vec3 => [s * x, y, z]);

/** Steel bellows that let a hot pipe grow. */
function bellows(p: Part, at: Vec3, way: Vec3): void {
  const points = Array.from({ length: 7 }, (_, i) => [i % 2 ? R + 0.035 : R + 0.008, -0.12 + i * 0.04] as const);
  p.add('nickel', Kit.aim(Kit.lathe(points, 16), at, way));
}

/** Manifolds on the V side of both banks: one for the front three cylinders, one for the rear three. */
export function exhaustmanifolds(p: Part): void {
  for (const bank of BANKS) {
    const s = sideOf(bank);
    const pipe = (points: readonly Vec3[], steps: number) => p.add('nickel', Kit.tube(mirror(s, points), R, steps, 12));
    pipe(MANIFOLDS.front, 18);
    pipe(MANIFOLDS.rear, 4);
    p.add('nickel', Kit.at(Kit.cyl(R, 0.03, 'z', 16, 0), s * LOW.x, LOW.y, 2.5), Kit.at(Kit.cyl(R, 0.03, 'z', 16, 0), s * LOW.x, LOW.y, -0.34)); // prettier-ignore
    for (const z of zsOf(bank)) {
      const at = (out: number): Vec3 => [...inBank(PORT.up, -out, s), z];
      p.add('nickel', Kit.tube([at(PORT.out + 0.02), at(PORT.out + 0.12), [s * LOW.x, LOW.y, z]], R, 4, 12));
      const flange = Kit.ext(Kit.hole(Kit.rect(0.36, 0.36, 0.06), 0, 0, R - 0.01), 0.045, { bevel: 0, curve: 5 });
      const [x, y] = inBank(PORT.up, -PORT.out - 0.026, s);
      p.add('heat', Kit.at(flange.rotateY(Math.PI / 2), x, y, z, 0, 0, (-s * Math.PI) / 4));
      for (const [u, d] of [[0.14, 0.14], [0.14, -0.14], [-0.14, 0.14], [-0.14, -0.14]]) p.add('zinc', Kit.aim(Kit.hex(0.026, 0.05), [...inBank(PORT.up + u, -PORT.out - 0.07, s), z + d], [-s, 1, 0])); // prettier-ignore
      p.anchors.push([s * LOW.x, LOW.y + 0.1, z]);
    }
    for (const z of [1.9, 0.95]) bellows(p, [s * LOW.x, LOW.y, z], [0, 0, 1]);
    for (const z of [-0.95, -1.9]) bellows(p, [s * LOW.x, LOW.y, z], [0, 0, 1]);
    for (const { x, y } of [LOW, HIGH]) p.add('heat', Kit.at(Kit.ring(R, R + 0.065, 0.035, 'z', 24), s * x, y, END_Z + 0.02)); // prettier-ignore
    // Bracket and U-bolt that hold the long pipe
    p.add('forged', Kit.at(Kit.box(0.05, 0.3, 0.14, 0.008), s * 1.27, 2.78, -0.98));
    p.add('zinc', Kit.at(Kit.torus(R + 0.018, 0.016, 'z', 20, 5), s * HIGH.x, HIGH.y, -0.98));
  }
}

/** Pipes round the rear of the cylinders, two to each turbocharger, so that the pulses stay apart. */
export function exhaustpipes(p: Part): void {
  for (const s of [1, -1]) {
    for (const points of [PIPES.front, PIPES.rear]) {
      p.add('nickel', Kit.tube(mirror(s, points), R, 22, 12));
      const [x, y, z] = points[0];
      p.add('heat', Kit.at(Kit.ring(R, R + 0.065, 0.035, 'z', 24), s * x, y, z - 0.02));
      p.add('zinc', nutsOn(Kit.circle(4, R + 0.04, 0.78).map(([a, b]) => [s * x + a, y + b] as const), z - 0.04, -1, 0.02)); // prettier-ignore
      const [fx, fy, fz] = points[points.length - 1];
      bellows(p, [s * (fx - 0.28), fy, fz], [1, 0, 0]);
      bellows(p, [s * (fx - 0.62), fy, fz], [1, 0, 0]);
      p.anchors.push([s * 2.3, fy, fz]);
    }
    const flange = Kit.hole(Kit.hole(Kit.rect(0.34, 0.66, 0.06), 0, 0.155, R - 0.01), 0, -0.155, R - 0.01);
    p.add('heat', Kit.at(Kit.ext(flange, 0.045, { bevel: 0.008, curve: 10 }).rotateY(Math.PI / 2), s * (FLANGE.x - 0.055), FLANGE.y, FLANGE.z)); // prettier-ignore
    for (const [a, b] of [[0.28, 0.13], [0.28, -0.13], [0, 0.14], [0, -0.14], [-0.28, 0.13], [-0.28, -0.13]]) p.add('zinc', Kit.at(Kit.hex(0.026, 0.16, 'x'), s * (FLANGE.x - 0.05), FLANGE.y + a, FLANGE.z + b)); // prettier-ignore
  }
}

/** Elbows that turn the exhaust to the rear, each with a nozzle whose draft pulls dust out of the air cleaners. */
export function exhaustoutlets(p: Part): void {
  for (const bank of BANKS) {
    const s = sideOf(bank);
    const pipe = (finish: Finish, r: number, points: Vec3[], steps = 16) => p.addBank(bank, finish, Kit.tube(mirror(s, points), r, steps, 18)); // prettier-ignore
    const { y, z } = TURBO;
    pipe('heat', 0.2, [[3.6, y, z], [3.42, y, z - 0.03], [3.24, y - 0.02, z - 0.18], [3.16, y - 0.05, z - 0.42], [3.14, y - 0.08, -4.3]]); // prettier-ignore
    p.addBank(bank, 'zinc', Kit.at(Kit.ring(0.2, 0.265, 0.07, 'x', 32), s * 3.6, y, z));
    p.addBank(bank, 'dark', Kit.at(Kit.cyl(0.19, 0.004, 'z', 24, 0), s * 3.14, y - 0.08, -4.302));
    p.addBank(bank, 'heat', Kit.at(Kit.ring(0.19, 0.23, 0.05, 'z', 30), s * 3.14, y - 0.08, -4.28));
    pipe('heat', 0.055, [[3.16, y - 0.26, -4.2], [3.16, y - 0.34, -4.1], [3.3, y - 0.42, -4.0], [3.5, y - 0.44, -3.98]], 14); // prettier-ignore
    p.addBank(bank, 'zinc', Kit.at(Kit.ring(0.055, 0.085, 0.04, 'x', 18), s * 3.5, y - 0.44, -3.98));
    p.anchors.push([s * 3.14, y - 0.08, -4.3]);
  }
}

/** Tubes along the edges of the deck that carry the dust from the air cleaners to the exhaust. */
export function dustejector(p: Part): void {
  for (const bank of BANKS) {
    const s = sideOf(bank);
    const x = 4.02;
    p.addBank(bank, 'satin', Kit.tube(mirror(s, [[3.54, 2.41, -3.98], [3.64, 2.41, -4.1], [3.7, 2.47, -4.28], [3.7, 2.9, -4.32], [3.72, 3.5, -4.32], [3.86, 3.77, -4.2], [x - 0.02, 3.8, -3.9], [x, 3.8, -3.5], [x, 3.8, 0], [x, 3.8, 2.3]]), 0.065, 36, 9)); // prettier-ignore
    const hose = Kit.tube(mirror(s, [[x, 3.8, 2.25], [x + 0.03, 3.8, 2.6], [x + 0.18, 3.74, 2.95], [x + 0.36, 3.62, 3.25]]), 0.085, 22, 12); // prettier-ignore
    p.addBank(bank, 'black', hose);
    for (let i = 0; i < 9; i++) {
      const t = i / 8;
      p.addBank(bank, 'black', Kit.at(Kit.torus(0.088, 0.01, 'z', 14, 4), s * (x + 0.36 * t ** 1.7), 3.8 - 0.17 * t ** 2, 2.34 + 0.84 * t, 0, s * t * 0.55)); // prettier-ignore
    }
    p.addBank(bank, 'satin', Kit.at(Kit.cyl(0.13, 0.36, 'z', 24), s * x, 3.8, 1.2));
    for (const z of [2, 0, -2]) {
      p.addBank(bank, 'zinc', Kit.at(Kit.ring(0.066, 0.078, 0.05, 'z', 18, 0), s * x, 3.8, z));
      p.addBank(bank, 'zinc', Kit.at(Kit.box(0.14, 0.05, 0.05, 0.006), s * (x - 0.12), 3.7, z));
    }
    p.anchors.push([s * x, 3.8, 1.2], [s * x, 3.8, -2]);
  }
}
