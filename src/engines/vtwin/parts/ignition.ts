/* Spark plugs and compression releases, and the coil with its cables. */
import type { BufferGeometry } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { Vector3 } from 'three';
import type { Vec3 } from '../../../types';
import { bore, CYLINDERS, PLUG_X, RELEASE_X, SIDE_SEAT, sideHole, sideOf } from '../shapes';

const inHole = (p: Part, c: number, x: number) => {
  const m = sideHole(sideOf(c) * x);
  return (finish: Finish, ...g: BufferGeometry[]) => p.addBank(c, finish, ...g.map((each) => each.applyMatrix4(m)));
};
/** A point on the axis of such a hole, in engine coordinates. */
export const onAxis = (c: number, x: number, y: number): Vec3 =>
  new Vector3(0, y, 0).applyMatrix4(sideHole(sideOf(c) * x)).applyMatrix4(bore(c)).toArray(); // prettier-ignore
/** Top of the plug, where the cable's cap ends. */
const TERMINAL = SIDE_SEAT + 0.5;

/** One 12 mm spark plug in each head, on the drive side. */
export function sparkplugs(p: Part): void {
  const s = SIDE_SEAT;
  for (const c of CYLINDERS) {
    const put = inHole(p, c, PLUG_X);
    put('steel', Kit.lathe([[0.03, 0.06], [0.05, 0.06], [0.05, s], [0.03, s], [0.03, 0.06]], 22), Kit.at(Kit.box(0.02, 0.05, 0.026, 0.004), 0.04, 0.045, 0), Kit.at(Kit.box(0.055, 0.013, 0.026, 0.004), 0.018, 0.022, 0), Kit.at(Kit.cyl(0.01, 0.06, 'y', 10), 0, 0.06, 0)); // prettier-ignore
    put('satin', ...Array.from({ length: 9 }, (_, i) => Kit.at(Kit.ring(0.046, 0.0565, 0.014, 'y', 20, 0.003), 0, 0.1 + i * 0.026, 0))); // prettier-ignore
    put(
      'porcelain',
      Kit.lathe(
        [
          [0, 0.05],
          [0.018, 0.052],
          [0.03, 0.12],
          [0, 0.12],
        ],
        16,
      ),
    );
    put('copper', Kit.at(Kit.ring(0.05, 0.08, 0.016, 'y', 22), 0, s + 0.008, 0));
    put('zinc', Kit.at(Kit.hex(0.08, 0.1), 0, s + 0.066, 0), Kit.at(Kit.cyl(0.066, 0.05, 'y', 20), 0, s + 0.13, 0));
    put('porcelain', Kit.lathe([[0, s + 0.15], [0.052, s + 0.15], [0.052, s + 0.2], [0.046, s + 0.21], [0.052, s + 0.22], [0.046, s + 0.24], [0.052, s + 0.25], [0.04, s + 0.4], [0, s + 0.4]], 22)); // prettier-ignore
    put('steel', Kit.at(Kit.cyl(0.022, 0.1, 'y', 12), 0, s + 0.44, 0));
    p.anchors.push(onAxis(c, PLUG_X, s + 0.2));
  }
}

/** Electric valves beside the spark plugs. They let some pressure out, so that the starter can turn the engine. */
export function releases(p: Part): void {
  const s = SIDE_SEAT;
  for (const c of CYLINDERS) {
    const put = inHole(p, c, RELEASE_X);
    put(
      'steel',
      Kit.at(Kit.cyl(0.05, s - 0.2, 'y', 18), 0, (s + 0.2) / 2),
      Kit.at(Kit.cyl(0.028, 0.06, 'y', 14), 0, 0.18),
    );
    put('copper', Kit.at(Kit.ring(0.05, 0.078, 0.014, 'y', 20), 0, s + 0.007));
    put('zinc', Kit.at(Kit.hex(0.082, 0.07), 0, s + 0.05));
    put('black', Kit.lathe([[0, s + 0.085], [0.094, s + 0.085], [0.1, s + 0.1], [0.1, s + 0.3], [0.085, s + 0.33], [0, s + 0.33]], 24)); // prettier-ignore
    put('satin', Kit.at(Kit.ring(0.098, 0.104, 0.03, 'y', 24, 0), 0, s + 0.2));
    p.anchors.push(onAxis(c, RELEASE_X, s + 0.2));
  }
}

/** Place of the coil: in the V, on the drive side. */
export const COIL = { y: 2.34, z: -1.24 };

/** One housing with a coil for each cylinder, its bracket, and the two spark plug cables. */
export function coil(p: Part): void {
  const { y, z } = COIL;
  p.add('gloss', Kit.at(Kit.box(0.5, 0.36, 0.26, 0.04), 0, y, z));
  for (let i = 0; i < 4; i++) p.add('steel', Kit.at(Kit.box(0.58, 0.2, 0.014, 0.003), 0, y, z - 0.03 + i * 0.022));
  for (const x of [-0.27, 0.27]) p.add('zinc', Kit.at(Kit.cyl(0.03, 0.05, 'z', 12), x, y + 0.06, z + 0.06));
  // Bracket down to the bolt at the top of the crankcase
  p.add('gloss', Kit.at(Kit.box(0.14, 0.78, 0.03, 0.008), 0, 1.87, -1.02), Kit.at(Kit.box(0.14, 0.03, 0.16, 0.008), 0, 2.24, -1.09)); // prettier-ignore
  p.add('gloss', Kit.at(Kit.box(0.14, 0.03, 0.3, 0.008), 0, 1.5, -0.89));
  for (const c of CYLINDERS) {
    const s = sideOf(c);
    const end = onAxis(c, PLUG_X, TERMINAL);
    const way = onAxis(c, PLUG_X, TERMINAL + 0.12);
    p.add(
      'plastic',
      Kit.at(
        Kit.lathe(
          [
            [0, 0],
            [0.07, 0],
            [0.058, 0.12],
            [0, 0.12],
          ],
          18,
        ),
        s * 0.15,
        y + 0.17,
        z - 0.02,
      ),
    );
    p.add('red', Kit.tube([[s * 0.15, y + 0.28, z - 0.02], [s * 0.19, y + 0.42, z - 0.05], [s * 0.5, y + 0.66, z - 0.22], [way[0] - s * 0.05, way[1] + 0.06, way[2] - 0.02], end], 0.034, 40, 10)); // prettier-ignore
    // Cap over the plug
    const foot = new Vector3(...onAxis(c, PLUG_X, SIDE_SEAT + 0.27));
    const dir = new Vector3(...end).sub(foot).normalize();
    p.add('rubber', Kit.aim(Kit.lathe([[0.046, 0], [0.072, 0], [0.078, 0.02], [0.07, 0.07], [0.062, 0.25], [0.036, 0.3], [0, 0.3]], 20), foot.toArray(), dir.toArray())); // prettier-ignore
    p.anchors.push([s * 0.4, y + 0.62, z - 0.2]);
  }
  p.anchors.push([0, y, z - 0.13]);
}
