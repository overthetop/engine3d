import type { Finish } from '../../../modeling/finishes';
import { Matrix4, Quaternion, Vector3, type BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { sideOf } from '../shapes';

/** Spark plugs, leads, coil. */
export function ignition(p: Part): void {
  for (const c of [0, 1]) {
    const S = sideOf(c);
    const dir = new Vector3(0, 0.55, -0.83).normalize();
    const m = new Matrix4().compose(
      new Vector3(0, 2.735, -0.2),
      new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir),
      new Vector3(1, 1, 1),
    );
    const put = (k: Finish, ...g: BufferGeometry[]) => p.addBank(c, k, ...g.map((x) => x.applyMatrix4(m)));
    put(
      'steel',
      Kit.lathe(
        [
          [0.034, 0.0],
          [0.05, 0],
          [0.05, 0.02],
          [0.05, 0.26],
          [0.034, 0.26],
          [0.034, 0],
        ],
        24,
      ),
      Kit.at(Kit.box(0.02, 0.06, 0.026, 0.004), 0.042, -0.02, 0),
      Kit.at(Kit.box(0.06, 0.014, 0.026, 0.004), 0.018, -0.052, 0),
      Kit.at(Kit.cyl(0.01, 0.06, 'y', 10), 0, -0.005, 0),
    );
    for (let i = 0; i < 9; i++) put('satin', Kit.at(Kit.ring(0.046, 0.057, 0.013), 0, 0.03 + i * 0.024, 0));
    put(
      'porcelain',
      Kit.lathe(
        [
          [0, -0.002],
          [0.018, 0],
          [0.03, 0.05],
          [0, 0.05],
        ],
        18,
      ),
    );
    put('copper', Kit.at(Kit.ring(0.05, 0.082, 0.016), 0, 0.27, 0));
    put(
      'zinc',
      Kit.crease(
        Kit.lathe(
          [
            [0, 0.28],
            [0.088, 0.28],
            [0.088, 0.4],
            [0.07, 0.42],
            [0, 0.42],
          ],
          6,
        ),
        0.2,
      ),
    );
    put(
      'porcelain',
      Kit.lathe(
        [
          [0, 0.42],
          [0.056, 0.42],
          [0.056, 0.46],
          [0.05, 0.47],
          [0.056, 0.48],
          [0.05, 0.5],
          [0.056, 0.51],
          [0.05, 0.53],
          [0.044, 0.66],
          [0, 0.66],
        ],
        28,
      ),
    );
    put(
      'rubber',
      Kit.lathe(
        [
          [0.046, 0.55],
          [0.078, 0.55],
          [0.084, 0.57],
          [0.078, 0.62],
          [0.07, 0.86],
          [0.04, 0.9],
          [0, 0.9],
        ],
        24,
      ),
    );
    const e = new Vector3(0, 0.88, 0).applyMatrix4(m); // lead back towards the coil
    p.addBank(
      c,
      'red',
      Kit.tube(
        [
          [0, e.y, e.z],
          [-S * 0.04, e.y + 0.05, e.z - 0.07],
          [-S * 0.3, e.y + 0.02, e.z - 0.06],
          [-S * 0.62, e.y - 0.22, e.z + 0.05],
          [-S * 0.92, e.y - 0.42, e.z + 0.16],
        ],
        0.034,
        34,
        10,
      ),
    );
    p.anchors.push([S * 1.25, 2.6, -0.4]);
  }
  p.add('gloss', Kit.at(Kit.box(0.42, 0.34, 0.3, 0.04), 0, 2.66, -0.72));
  for (let i = 0; i < 5; i++) p.add('steel', Kit.at(Kit.box(0.5, 0.2, 0.014, 0.003), 0, 2.66, -0.66 + i * 0.024 - 0.1));
  for (const S of [1, -1]) {
    p.add(
      'plastic',
      Kit.at(
        Kit.lathe(
          [
            [0, 0],
            [0.07, 0],
            [0.06, 0.12],
            [0, 0.12],
          ],
          22,
        ),
        S * 0.12,
        2.83,
        -0.76,
      ),
    );
    p.add(
      'red',
      Kit.tube(
        [
          [S * 0.12, 2.93, -0.76],
          [S * 0.13, 3.05, -0.78],
          [S * 0.2, 3.1, -0.86],
        ],
        0.034,
        12,
        10,
      ),
    );
  }
  p.add('gloss', Kit.at(Kit.box(0.09, 0.5, 0.05), 0, 2.36, -0.62));
  p.label('24 kV', 0.24, 0.1, [0, 2.63, -0.8715, 0, Math.PI, 0], { color: '#f1f1f1', metalness: 0, roughness: 0.5 });
}
