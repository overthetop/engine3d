import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { boltsOn } from '../shapes';

/** End cover: carries the rear bearing and closes the motor. */
export function endcover(p: Part): void {
  p.add(
    'case',
    Kit.lathe(
      [
        [0.32, 1.12],
        [0.4, 1.12],
        [0.41, 1.22],
        [1.2, 1.2],
        [1.21, 1.225],
        [1.43, 1.225],
        [1.43, 1.3],
        [1.415, 1.315],
        [1.3, 1.32],
        [1.18, 1.3],
        [0.56, 1.31],
        [0.5, 1.33],
        [0.485, 1.52],
        [0.47, 1.535],
        [0.43, 1.535],
        [0.43, 1.32],
        [0.32, 1.31],
        [0.32, 1.12],
      ],
      96,
      'z',
    ),
  );
  p.add('rubber', Kit.at(Kit.torus(1.205, 0.014, 'z', 80, 8), 0, 0, 1.21));
  for (let i = 0; i < 16; i++) {
    const rib = Kit.loft([
      { y: 0.5, w: 0.045, d: 0.13, r: 0.012, z: 1.35 },
      { y: 1.2, w: 0.035, d: 0.05, r: 0.012, z: 1.315 },
    ]);
    p.add('case', rib.rotateZ((i / 16) * Math.PI * 2));
  }
  for (const r of [0.74, 0.98]) p.add('case', Kit.at(Kit.ring(r, r + 0.03, 0.05, 'z', 80), 0, 0, 1.32));
  const rim = Kit.circle(12, 1.365, Math.PI / 12);
  for (const [x, y] of rim) p.add('case', Kit.at(Kit.cyl(0.075, 0.1, 'z', 20), x, y, 1.275));
  p.add('zinc', boltsOn(rim, 1.325, 1, 0.034));
  // Cap over the position sensor
  p.add(
    'black',
    Kit.lathe(
      [
        [0, 1.6],
        [0.3, 1.6],
        [0.34, 1.585],
        [0.35, 1.56],
        [0.49, 1.558],
        [0.5, 1.55],
        [0.5, 1.538],
        [0, 1.538],
      ].toReversed() as [number, number][],
      64,
      'z',
    ),
  );
  p.add('zinc', boltsOn(Kit.circle(6, 0.44), 1.556, 1, 0.02));
  p.label(['ROTOR', 'POSITION'], 0.36, 0.17, [0, 0, 1.604, 0, 0, 0], { color: '#9aa3ad', metalness: 0.2 });
  p.anchors.push([0.8, 0.8, 1.3], [0, 0, 1.6]);
}
