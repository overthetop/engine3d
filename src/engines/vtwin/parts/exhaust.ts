/* Exhaust: two pipes that join into one silencer. */
import { CatmullRomCurve3, TubeGeometry, Vector3 } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { CYLINDERS, inBank, PORT, sideOf } from '../shapes';

/** The ports point away from the V and down, this far out of the bore's own frame. */
const FALL = 0.3;
const PIPE = 0.185;
const Z = 1.96;
/** Where both pipes meet, and where the silencer starts and ends. */
const JOIN: Vec3 = [-1.95, -0.98, Z];
const END = -4.35;

/** A point straight out of an exhaust port. */
const fromPort = (s: 1 | -1, out: number): Vec3 => [...inBank(PORT.exhaustUp - Math.tan(FALL) * (out - PORT.outlet), out, s), 0]; // prettier-ignore

/** Ways of the gas, from the port to the join. */
export const PIPES: readonly [Vec3[], Vec3[]] = [
  [fromPort(1, 0.94), fromPort(1, 1.2), [2.55, 2.0, 0.2], [2.62, 1.35, 0.7], [2.36, 0.5, 1.3], [1.85, -0.3, 1.72], [1.0, -0.84, Z], [0, -0.97, Z], [-1.0, -0.98, Z], JOIN], // prettier-ignore
  [fromPort(-1, 0.94), fromPort(-1, 1.2), [-2.5, 2.0, 0.24], [-2.5, 1.45, 0.72], [-2.28, 0.75, 1.3], [-2.05, 0.05, 1.68], [-2.02, -0.5, 1.9], [-2.2, -0.86, Z], [-2.5, -0.98, Z]], // prettier-ignore
];

const curve = (points: readonly Vec3[]) => new CatmullRomCurve3(points.map((q) => new Vector3(...q)), false, 'centripetal'); // prettier-ignore

/** Head pipes. The first stretch has the colors of heat. */
export function headers(p: Part): void {
  for (const points of PIPES) {
    const list = curve(points).getSpacedPoints(80);
    const piece = (from: number, to: number) => new TubeGeometry(new CatmullRomCurve3(list.slice(from, to + 1)), Math.round((to - from) * 1.1), PIPE, 26).toNonIndexed(); // prettier-ignore
    p.add('blued', piece(0, 13));
    p.add('chrome', piece(13, 80));
  }
  // The collector, a little wider, into which both lead
  p.add('chrome', Kit.at(Kit.lathe([[PIPE, 0], [PIPE + 0.012, 0], [0.235, 0.2], [0.235, 0.5], [0.2, 0.62], [0.2, 0.78], [0.18, 0.78]], 40).rotateZ(Math.PI / 2), JOIN[0] + 0.02, JOIN[1], Z)); // prettier-ignore
  p.anchors.push([2.6, 1.35, 0.85], [-2.45, 1.45, 0.85]);
}

/** Flanges, retaining rings and the gaskets in the ports. */
export function exhaustflanges(p: Part): void {
  for (const c of CYLINDERS) {
    const s = sideOf(c);
    const tilt = -s * (Math.PI / 8 + FALL);
    const at = (g: ReturnType<typeof Kit.ring>, out: number) => Kit.at(g, ...fromPort(s, out), 0, 0, tilt);
    const plate = Kit.poly(
      Kit.hull([
        [0, 0, 0.25],
        [-0.33, 0, 0.06],
        [0.33, 0, 0.06],
      ]),
    );
    Kit.hole(plate, 0, 0, PIPE + 0.006);
    for (const z of [-0.33, 0.33]) Kit.hole(plate, z, 0, 0.032);
    p.add('chrome', at(Kit.at(Kit.ext(plate, 0.05, { curve: 22 }), 0, 0, 0, 0, Math.PI / 2), 1.0));
    p.add('friction', at(Kit.ring(PIPE - 0.02, PIPE + 0.03, 0.05, 'x', 32), 0.9));
    p.add('steel', at(Kit.ring(PIPE, PIPE + 0.035, 0.02, 'x', 32), 0.955));
    for (const z of [-0.33, 0.33]) {
      const [x, y] = fromPort(s, 1.055);
      p.add('zinc', Kit.at(Kit.hex(0.05, 0.055, 'x'), x, y, z, 0, 0, tilt));
    }
    p.anchors.push(fromPort(s, 1.0));
  }
}

/** One silencer for both cylinders. */
export function muffler(p: Part): void {
  const [x, y] = [JOIN[0] - 0.66, JOIN[1]];
  const length = x - END;
  p.add('chrome', Kit.at(Kit.lathe([[0.2, 0], [0.212, 0], [0.215, 0.1], [0.3, 0.36], [0.3, length - 0.08], [0.285, length], [0.25, length], [0.25, length - 0.24], [0.12, length - 0.24]], 46).rotateZ(Math.PI / 2), x, y, Z)); // prettier-ignore
  p.add('dark', Kit.at(Kit.cyl(0.248, 0.01, 'x', 32, 0), END + 0.22, y, Z));
  p.add('satin', Kit.at(Kit.ring(0.21, 0.226, 0.06, 'x', 36), x - 0.05, y, Z), Kit.at(Kit.box(0.06, 0.05, 0.1, 0.01), x - 0.05, y - 0.24, Z)); // prettier-ignore
  for (const dx of [0.5, 1.4]) p.add('chrome', Kit.at(Kit.ring(0.299, 0.312, 0.04, 'x', 46), x - dx, y, Z));
  p.anchors.push([x - 0.9, y + 0.3, Z]);
}
