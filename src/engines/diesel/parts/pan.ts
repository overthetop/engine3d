import type { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';

/** Oil pan. */
export function pan(p: Part): void {
  p.add(
    'pan',
    Kit.loft(
      [
        { y: -0.545, w: 2.04, d: 4.42, r: 0.12 },
        { y: -0.505, w: 2.04, d: 4.42, r: 0.12 },
      ],
      { capTop: false },
    ),
    Kit.plan(panRim(), -0.53, -0.504, { bevel: 0.004 }),
  );
  p.add(
    'pan',
    Kit.loft(
      [
        { y: -0.93, w: 1.38, d: 3.86, r: 0.2 },
        { y: -0.9, w: 1.5, d: 3.98, r: 0.22 },
        { y: -0.82, w: 1.6, d: 4.08, r: 0.22 },
        { y: -0.6, w: 1.7, d: 4.16, r: 0.2 },
        { y: -0.53, w: 1.78, d: 4.24, r: 0.2 },
      ],
      { capTop: false },
    ),
  );
  p.add(
    'pan',
    Kit.loft(
      [
        { y: -1.45, w: 1.12, d: 1.62, r: 0.2, z: -0.98 },
        { y: -1.42, w: 1.24, d: 1.74, r: 0.24, z: -0.98 },
        { y: -1.34, w: 1.34, d: 1.84, r: 0.24, z: -0.98 },
        { y: -0.85, w: 1.46, d: 2.0, r: 0.22, z: -0.95 },
      ],
      { capTop: false },
    ),
  );
  for (let i = 0; i < 4; i++) p.add('pan', Kit.at(Kit.box(1.2, 0.03, 0.09), 0, -0.935, 0.45 + i * 0.36));
  for (let i = 0; i < 3; i++) p.add('pan', Kit.at(Kit.box(0.09, 0.03, 1.3), -0.3 + i * 0.3, -1.455, -0.98));
  for (const x of [-0.965, 0.965])
    for (let i = 0; i < 8; i++)
      p.add(
        'steel',
        Kit.bolt(0.036, 0.045).map((g) => Kit.at(g, x, -0.545, -2.0 + i * 0.5714, Math.PI)),
      );
  p.add('brass', Kit.at(Kit.cyl(0.075, 0.07, 'x', 6), 0.665, -1.27, -0.98));
  p.add('copper', Kit.at(Kit.ring(0.05, 0.088, 0.02, 'x', 24), 0.655, -1.27, -0.98));
  p.anchors.push([-0.96, -0.5, 1.9], [0.96, -0.5, 1.9], [-0.96, -0.5, -1.9], [0.96, -0.5, -1.9]);
}

function panRim(): Shape {
  const rim = Kit.rect(2.06, 4.44, 0.12);
  rim.holes.push(Kit.rectPath(1.76, 4.2, 0.12));
  return rim;
}
