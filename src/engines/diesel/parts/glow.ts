import type { Finish } from '../../../modeling/finishes';
import { Matrix4, Quaternion, Vector3, type BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';

/** Glow plugs: authored along +Y, then tilted into the chamber. */
export function glow(p: Part): void {
  const dir = new Vector3(-0.72, 0.58, 0.38).normalize();
  const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir);
  for (const z of dims.bores) {
    const m = new Matrix4().compose(new Vector3(-0.27, 2.42, z), q, new Vector3(1, 1, 1));
    const put = (k: Finish, ...g: BufferGeometry[]) => p.add(k, ...g.map((x) => x.applyMatrix4(m)));
    put(
      'ceramic',
      Kit.lathe(
        [
          [0, 0],
          [0.014, 0.004],
          [0.022, 0.02],
          [0.022, 0.13],
          [0, 0.13],
        ],
        16,
      ),
    );
    put(
      'steel',
      Kit.lathe(
        [
          [0, 0.13],
          [0.024, 0.13],
          [0.024, 0.2],
          [0.036, 0.23],
          [0.036, 0.42],
          [0, 0.42],
        ],
        18,
      ),
    );
    for (let i = 0; i < 6; i++) put('satin', Kit.at(Kit.ring(0.034, 0.045, 0.016, 'y', 18), 0, 0.31 + i * 0.024, 0));
    put(
      'brass',
      Kit.crease(
        Kit.lathe(
          [
            [0, 0.45],
            [0.064, 0.45],
            [0.07, 0.46],
            [0.07, 0.53],
            [0.06, 0.55],
            [0, 0.55],
          ],
          6,
        ),
        0.2,
      ),
    );
    put('satin', Kit.at(Kit.cyl(0.038, 0.12), 0, 0.6, 0));
    put('black', Kit.at(Kit.cyl(0.046, 0.035), 0, 0.665, 0));
    put('brass', Kit.at(Kit.cyl(0.02, 0.1), 0, 0.72, 0));
    p.anchors.push([-0.27, 2.42, z]);
  }
}
