import type { Vec2 } from '../../../types';
import * as Kit from '../../../modeling/kit';
import { dims } from '../dims';
import { boltsOn, capsule, dish, type Circle } from '../shapes';
import type { Part } from '../../../modeling/part';

/** Primary cover. */
export function primarycover(p: Part): void {
  const [cx, cy] = dims.clutch;
  const a: Circle = [0, 0, 0.62];
  const b: Circle = [cx, cy, 0.8];
  p.add('polish', dish(a, b, -0.71, -1.62, 0.05, 0.1));
  const P = capsule(a, b, -0.06, 14);
  const pts: Vec2[] = [];
  for (let i = 0; i < P.length; i += 3) pts.push(P[i]);
  boltsOn(p, 'chrome', pts, -1.565, -1, 0.034);
  p.add(
    'chrome',
    Kit.at(
      Kit.lathe(
        [
          [0, 0],
          [0.42, 0],
          [0.43, 0.012],
          [0.42, 0.03],
          [0.36, 0.045],
          [0, 0.05],
        ],
        60,
        'z',
      ).rotateY(Math.PI),
      cx,
      cy,
      -1.615,
    ),
    Kit.at(
      Kit.lathe(
        [
          [0, 0],
          [0.25, 0],
          [0.26, 0.012],
          [0.25, 0.03],
          [0, 0.036],
        ],
        48,
        'z',
      ).rotateY(Math.PI),
      0,
      0,
      -1.615,
    ),
  );
  boltsOn(
    p,
    'chrome',
    [0, 1, 2, 3, 4].map((i): Vec2 => [cx + Math.cos(i * 1.2566 + 0.3) * 0.36, cy + Math.sin(i * 1.2566 + 0.3) * 0.36]),
    -1.655,
    -1,
    0.026,
  );
  for (let i = 0; i < 4; i++) p.add('gloss', Kit.at(Kit.box(0.6, 0.03, 0.012, 0.004), -0.8, 0.2 - i * 0.1, -1.622));
  p.label('PRIMARY', 0.44, 0.1, [cx, cy, -1.668, 0, Math.PI, 0], { color: '#17181a', metalness: 0.2 });
  p.add('zinc', Kit.at(Kit.cyl(0.05, 0.05, 'y', 6), -0.95, -0.72, -1.2));
  p.anchors.push([0, 0, -1.5], [cx, cy, -1.5]);
}
