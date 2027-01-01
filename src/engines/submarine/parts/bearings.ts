import { type BufferGeometry, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { bolts, slab } from '../shapes';
import { SEAT } from './block';

const ALL = [...dims.mains, dims.rearMain];
const WIDTH = 0.16;
/** The bearings at the control end and behind the last cylinder that also hold the shafts lengthwise. */
const THRUST_Z = dims.mains[10];

/** Cap of a main bearing: a bridge over the journal with two feet, drawn for the upper crankshaft. */
function cap(): BufferGeometry[] {
  const s = new Shape();
  s.moveTo(SEAT, 0);
  s.lineTo(0.41, 0);
  s.lineTo(0.41, 0.1);
  s.lineTo(0.3, 0.13);
  s.absarc(0, 0, 0.315, 0.55, Math.PI - 0.55, false);
  s.lineTo(-0.3, 0.13);
  s.lineTo(-0.41, 0.1);
  s.lineTo(-0.41, 0);
  s.lineTo(-SEAT, 0);
  s.absarc(0, 0, SEAT, Math.PI, 0, true);
  return [Kit.ext(s, WIDTH - 0.01, { bevel: 0.008, curve: 5 }), Kit.at(slab(0.1, 0.05, 0.1, 0), 0, 0.325, 0)];
}

/** Caps with their studs and nuts. "up" is the side on which they sit. */
function caps(p: Part, y: number, up: 1 | -1): void {
  const seat = (g: BufferGeometry, z: number) => Kit.at(g, 0, y, z, 0, 0, up === 1 ? 0 : Math.PI);
  for (const z of ALL) {
    p.add('forged', ...cap().map((g) => seat(g, z)));
    const studs = [-0.355, 0.355].flatMap((x) => [-0.042, 0.042].map((o): Vec3 => [x, up * 0.1 + y, z + o]));
    p.add('zinc', ...bolts(studs, [0, up, 0], 0.027));
    p.add('steel', ...studs.map(([x, , o]) => Kit.at(Kit.cyl(0.015, 0.1, 'y', 8, 0), x, y + up * 0.13, o)));
  }
  for (const z of [dims.mains[2], dims.mains[7]]) p.anchors.push([0.35, y + up * 0.1, z]);
}

/** Caps that hold the lower crankshaft up from below. */
export const lowercaps = (p: Part): void => caps(p, 0, -1);
/** Caps over the upper crankshaft. */
export const uppercaps = (p: Part): void => caps(p, dims.top, 1);

/** Two half shells per bearing, with the oil groove and the dowel that keeps them in place. */
function shells(p: Part, y: number): void {
  for (const z of ALL) {
    for (const turn of [0, Math.PI]) {
      const half = new Shape();
      half.absarc(0, 0, SEAT - 0.001, 0.012, Math.PI - 0.012, false);
      half.absarc(0, 0, dims.mainR + 0.001, Math.PI - 0.012, 0.012, true);
      const g = Kit.ext(half, WIDTH, { bevel: 0, curve: 7 });
      p.add('alu', Kit.at(g, 0, y, z, 0, 0, turn));
    }
    p.add('steel', Kit.at(Kit.cyl(0.012, 0.03, 'y', 8, 0), 0, y + (y ? 1 : -1) * (SEAT + 0.008), z));
    p.add(
      'dark',
      Kit.at(
        Kit.lathe(
          [
            [SEAT + 0.0006, -0.007],
            [SEAT + 0.0006, 0.007],
          ],
          18,
          'z',
        ),
        0,
        y,
        z,
      ),
    );
  }
  p.anchors.push([0, y, dims.mains[2]], [0, y, dims.mains[7]]);
}
export const lowershells = (p: Part): void => shells(p, 0);
export const uppershells = (p: Part): void => shells(p, dims.top);

/** Flanged rings beside the last main bearing of both shafts, next to the bevel gears. */
export function thrust(p: Part): void {
  for (const y of [0, dims.top]) {
    for (const side of [-1, 1]) {
      const z = THRUST_Z + side * (WIDTH / 2 + 0.007);
      p.add('bronze', Kit.at(Kit.ring(dims.mainR + 0.002, 0.29, 0.012, 'z', 40), 0, y, z));
      for (const [a, b] of Kit.circle(6, 0.248, 0.3)) p.add('dark', Kit.at(slab(0.07, 0.012, 0.0125, 0), a, y + b, z, 0, 0, Math.atan2(b, a))); // prettier-ignore
    }
    p.anchors.push([0, y + 0.28, THRUST_Z]);
  }
}
