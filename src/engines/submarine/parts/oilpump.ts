import { Group } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import type { SubmarineMoving } from '../moving';
import { boltRing, bolts, mesh } from '../shapes';

const Y = -0.45;
/** z of the strainer. */
const SZ = 4.75;

/** Lubricating oil pump on the gear case, with its strainer and relief valve. */
export function oilpump(p: Part, moving: SubmarineMoving): void {
  p.add('alu', Kit.at(Kit.lathe([[0.05, 0], [0.12, 0], [0.12, 0.02], [0.085, 0.035], [0.085, 0.08], [0.05, 0.08], [0.05, 0]], 32, 'z'), 0, Y, 4.54)); // prettier-ignore
  p.add('bolt', ...boltRing(6, 0.104, [0, Y, 4.56], 1, 0.011));
  // Two gears side by side need an oval body in three layers
  const body = (w: number, h: number, depth: number, z: number) => Kit.at(Kit.ext(Kit.rect(w, h, h * 0.45), depth, { bevel: 0.008, curve: 8 }), 0.075, Y, z); // prettier-ignore
  p.add('aluDark', body(0.37, 0.23, 0.05, 4.645), body(0.37, 0.23, 0.05, 4.855));
  p.add('alu', body(0.34, 0.2, 0.16, 4.75));
  const heads = Kit.along(
    Kit.rect(0.32, 0.18, 0.08)
      .getPoints(6)
      .map(({ x, y }): [number, number] => [x, y]),
    0.1,
  );
  p.add(
    'bolt',
    ...bolts(
      heads.map(([x, y]): Vec3 => [0.075 + x, Y + y, 4.88]),
      [0, 0, 1],
      0.011,
    ),
  );
  // Relief valve
  p.add(
    'brass',
    Kit.at(Kit.cyl(0.032, 0.12, 'x', 18), 0.31, Y, 4.75),
    Kit.at(Kit.hex(0.03, 0.03, 'x'), 0.385, Y, 4.75),
  );
  // Suction from the oil pan
  p.add('steel', Kit.tube([[0.075, Y - 0.08, 4.75], [0.075, Y - 0.17, 4.75], [0.06, Y - 0.235, 4.68], [0.04, Y - 0.25, 4.5], [0.04, Y - 0.25, 4.2]], 0.045, 24, 14)); // prettier-ignore
  p.add('satin', Kit.at(Kit.ring(0.03, 0.085, 0.022, 'z', 24), 0.04, Y - 0.25, 4.21));
  // Discharge into the strainer that stands to the left
  p.add('steel', Kit.tube([[0.02, Y, 4.87], [0.01, Y, 4.96], [-0.08, Y + 0.01, 5.0], [-0.17, Y + 0.02, 4.93], [-0.21, Y + 0.02, 4.8], [-0.31, Y + 0.02, 4.75]], 0.04, 24, 14)); // prettier-ignore
  p.add('pan', Kit.at(Kit.lathe([[0, -0.75], [0.12, -0.75], [0.135, -0.73], [0.135, -0.36], [0.17, -0.35], [0.17, -0.32], [0, -0.32]], 36), -0.44, 0, SZ)); // prettier-ignore
  p.add(
    'alu',
    Kit.at(
      Kit.lathe(
        [
          [0, -0.32],
          [0.17, -0.32],
          [0.17, -0.29],
          [0.08, -0.25],
          [0, -0.24],
        ],
        36,
      ),
      -0.44,
      0,
      SZ,
    ),
  );
  p.add(
    'bolt',
    ...bolts(
      Kit.circle(8, 0.15).map(([a, b]): Vec3 => [-0.44 + a, -0.293, SZ + b]),
      [0, 1, 0],
      0.012,
    ),
  );
  p.add('zinc', Kit.at(Kit.hex(0.03, 0.04), -0.44, -0.225, SZ));
  p.add('satin', Kit.at(Kit.ring(0.03, 0.07, 0.02, 'x', 22), -0.3, Y + 0.02, SZ));
  // Bracket back to the gear case
  p.add('aluDark', Kit.at(Kit.box(0.16, 0.05, 0.12, 0.008), -0.44, -0.56, 4.575));
  p.label('LUBE OIL', 0.17, 0.05, [-0.44, -0.55, SZ + 0.1365, 0, 0, 0], {
    color: '#1b1e22',
    background: '#d8c44a',
    metalness: 0,
  });
  const spin = (moving.oilPump = new Group());
  spin.position.y = Y;
  p.content.add(spin);
  const { teeth, drivenR, drivenTeeth } = dims.pumpGear;
  p.mesh('satin', [Kit.at(Kit.gear(drivenR, drivenTeeth, 0.08, { bore: 0.03, depth: 0.03 }), 0, 0, dims.frontZ, 0, 0, mesh(teeth, -90, drivenTeeth, 90))], spin); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.cyl(0.03, 0.42, 'z', 20), 0, 0, 4.46)], spin);
  p.anchors.push([0, Y, 4.75], [-0.44, -0.5, SZ]);
}
