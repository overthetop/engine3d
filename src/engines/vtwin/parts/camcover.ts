import type { Finish } from '../../../modeling/finishes';
import { Matrix4, Quaternion, Vector3, type BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';
import { boltsOn, type Circle, dish, pushrod } from '../shapes';

/** Cam cover and pushrod tubes. */
export function camcover(p: Part): void {
  const a: Circle = [0, dims.camY + 0.02, 0.6];
  const b: Circle = [0, -0.02, 0.52];
  p.add('chrome', dish(a, b, 0.705, 1.52));
  boltsOn(
    p,
    'chrome',
    [
      [0.5, 0.9],
      [-0.5, 0.9],
      [0.52, 0.42],
      [-0.52, 0.42],
      [0.42, -0.24],
      [-0.42, -0.24],
      [0, 1.14],
      [0, -0.46],
    ],
    1.485,
    1,
    0.034,
  );
  p.add(
    'chrome',
    Kit.at(Kit.ring(0.26, 0.3, 0.03, 'z', 56), 0, dims.camY, 1.522),
    Kit.at(Kit.cyl(0.24, 0.022, 'z', 56), 0, dims.camY, 1.522),
  );
  p.add('gloss', Kit.at(Kit.ring(0.3, 0.335, 0.012, 'z', 56), 0, dims.camY, 1.52));
  p.label(['V-TWIN', '1270'], 0.34, 0.2, [0, dims.camY, 1.5345], { color: '#17181a', metalness: 0.2, roughness: 0.4 });
  for (let i = 0; i < 5; i++)
    p.add('gloss', Kit.at(Kit.box(0.44 - Math.abs(i - 2) * 0.08, 0.026, 0.012, 0.004), 0, -0.19 + i * 0.075, 1.522));
  const up = new Vector3(0, 1, 0);
  for (const c of [0, 1])
    for (const ex of [false, true]) {
      const { direction: d, z, top } = pushrod(c, ex);
      const at = (k: number) => new Vector3(d[0] * k, dims.camY + d[1] * k, z);
      const A = at(0.72);
      const B = new Vector3(...top).lerp(A, 0.06);
      const dir = B.clone().sub(A);
      const len = dir.length();
      const m = new Matrix4().compose(
        A,
        new Quaternion().setFromUnitVectors(up, dir.normalize()),
        new Vector3(1, 1, 1),
      );
      const put = (k: Finish, ...g: BufferGeometry[]) => p.add(k, ...g.map((x) => x.applyMatrix4(m)));
      const h = len * 0.52;
      put(
        'chrome',
        Kit.lathe(
          [
            [0.05, 0.02],
            [0.066, 0.02],
            [0.066, h],
            [0.05, h],
            [0.05, 0.02],
          ],
          24,
        ),
        Kit.lathe(
          [
            [0.042, h],
            [0.054, h],
            [0.054, len],
            [0.042, len],
            [0.042, h],
          ],
          24,
        ),
        Kit.at(Kit.ring(0.05, 0.082, 0.05), 0, h, 0),
        Kit.at(Kit.ring(0.044, 0.078, 0.045), 0, len - 0.03, 0),
      );
      put(
        'rubber',
        Kit.at(Kit.ring(0.045, 0.075, 0.02), 0, h + 0.036, 0),
        Kit.at(Kit.ring(0.045, 0.08, 0.02), 0, 0.01, 0),
      );
      const g = Kit.at(Kit.box(0.17, 0.3, 0.12, 0.012), 0, 0.6, 0, 0, 0, 0);
      const ang = Math.atan2(d[1], d[0]) - Math.PI / 2;
      g.rotateZ(ang).translate(0, dims.camY, z);
      p.add('polish', g);
    }
  p.anchors.push([0, 0.62, 1.4], [0, 0, 1.4]);
}
