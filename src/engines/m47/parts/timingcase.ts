import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2, Vec3 } from '../../../types';
import { CASE_Z, caseBetween, caseJoint } from '../case';
import { HP_PUMP } from '../chain';
import type { M47Moving } from '../moving';
import { camCenter, SKIRT_Y } from '../shapes';

/** Where the belt tensioner is bolted to the case. */
export const TENSIONER_SHAFT: Vec2 = [0.72, 0.5];

/** Aluminum case over the lower chains, with the seal of the crankshaft. The head closes it at the top. */
export function timingcase(p: Part): void {
  const { front, walls, bolts } = caseBetween(SKIRT_Y, 2.2);
  p.add('diecast', walls);
  p.add('zinc', bolts);
  p.add('diecast', caseJoint(2.2, 2.264));
  const face = Kit.poly(front);
  Kit.hole(face, 0, 0, 0.35);
  p.add('diecast', Kit.at(Kit.ext(face, 0.045, { bevel: 0.014, curve: 24 }), 0, 0, CASE_Z - 0.022));
  // Seal around the sleeve on the crankshaft
  p.add('rubber', Kit.at(Kit.ring(0.24, 0.34, 0.08, 'z', 36), 0, 0, CASE_Z - 0.01));
  p.add('diecast', Kit.at(Kit.ring(0.34, 0.4, 0.07, 'z', 40), 0, 0, CASE_Z + 0.01));
  // The wall bulges over the wheel of the pump. A large plug gives access to its nut
  p.add('diecast', Kit.at(Kit.cyl(0.42, 0.05, 'z', 48, 0.018), ...HP_PUMP, CASE_Z + 0.01));
  p.add('satin', Kit.at(Kit.cyl(0.21, 0.05, 'z', 36), ...HP_PUMP, CASE_Z + 0.05));
  p.add('dark', Kit.at(Kit.hex(0.1, 0.006, 'z'), ...HP_PUMP, CASE_Z + 0.076));
  p.add('satin', Kit.at(Kit.cyl(0.15, 0.05, 'z', 30), 0.44, 1.98, CASE_Z + 0.02));
  p.add('dark', Kit.at(Kit.hex(0.07, 0.006, 'z'), 0.44, 1.98, CASE_Z + 0.046));
  p.add('diecast', Kit.at(Kit.ring(0.06, 0.13, 0.08, 'z', 28), ...TENSIONER_SHAFT, CASE_Z + 0.03));
  // Ribs like rays around the seal
  for (const a of [0.45, 1.0, 1.5, 2.0, 2.5, 3.0, 3.6, 5.8]) p.add('diecast', Kit.at(Kit.box(0.42, 0.035, 0.05, 0.012), Math.cos(a) * 0.6, Math.sin(a) * 0.6, CASE_Z + 0.01, 0, 0, a)); // prettier-ignore
  for (const [x, y, length, turn] of [
    [0.56, -0.36, 0.6, -0.4],
    [-0.62, 1.3, 1.1, Math.PI / 2],
  ])
    p.add('diecast', Kit.at(Kit.box(length, 0.045, 0.05, 0.014), x, y, CASE_Z + 0.01, 0, 0, turn));
  p.anchors.push([0.8, 0.2, CASE_Z], [-0.8, 0.4, CASE_Z], [0.95, 1.38, CASE_Z]);
}

/** Vane pump on the end of the exhaust camshaft. It makes the vacuum for the brakes, the turbocharger and the flaps. */
export function vacuumpump(p: Part, moving: M47Moving): void {
  const [x, y] = camCenter(-1);
  const put = (g: ReturnType<typeof Kit.cyl>, z: number) => Kit.at(g, x, y, z);
  p.add('diecast', put(Kit.lathe([[0.1, 0], [0.33, 0], [0.33, 0.05], [0.28, 0.07], [0.28, 0.24], [0.25, 0.28], [0, 0.28]], 44, 'z'), CASE_Z)); // prettier-ignore
  p.add('rubber', put(Kit.torus(0.29, 0.016, 'z', 40, 6), CASE_Z + 0.002));
  for (const [dx, dy] of Kit.circle(3, 0.33, 0.52)) {
    p.add('diecast', Kit.at(Kit.cyl(0.06, 0.07, 'z', 16), x + dx, y + dy, CASE_Z + 0.035));
    p.add('zinc', Kit.boltsOn([[x + dx, y + dy]], CASE_Z + 0.07, 1, 0.032));
  }
  p.add(
    'diecast',
    put(
      Kit.lathe(
        [
          [0, 0],
          [0.12, 0],
          [0.1, 0.03],
          [0, 0.03],
        ],
        26,
        'z',
      ),
      CASE_Z + 0.28,
    ),
  );
  // Pipe to the brake booster. Thin branches feed the valves of the engine
  const pipe: Vec3[] = [[x - 0.2, y + 0.1, CASE_Z + 0.16], [x - 0.36, y + 0.14, CASE_Z + 0.16], [x - 0.52, y + 0.12, CASE_Z + 0.06], [-0.96, 3.68, 2.2], [-1.0, 3.68, 1.7], [-1.0, 3.68, -1.8], [-0.94, 3.66, -2.12], [-0.8, 3.64, -2.3]]; // prettier-ignore
  p.add('plastic', Kit.tube(pipe, 0.042, 80, 12));
  p.add('dark', Kit.aim(Kit.cyl(0.03, 0.006, 'y', 14, 0), [-0.7995, 3.64, -2.3005], [0.14, -0.02, -0.18]));
  for (const z of [1.5, 1.42]) p.add('plastic', Kit.at(Kit.cyl(0.017, 0.12, 'x', 8), -1.08, 3.68, z));
  for (const z of [0.95, -0.75]) p.add('plastic', Kit.at(Kit.ring(0.04, 0.056, 0.05, 'z', 16, 0), -1.0, 3.68, z), Kit.at(Kit.box(0.17, 0.03, 0.05, 0.006), -0.88, 3.66, z)); // prettier-ignore
  // The rotor sits off center, and its vane slides to and fro
  const spin = turning(moving, p.addGroup(x, y, 0, p.addHidden()), -0.5);
  p.mesh('steel', [Kit.at(Kit.cyl(0.13, 0.16, 'z', 28), 0, 0, CASE_Z + 0.13), Kit.at(Kit.box(0.4, 0.04, 0.15, 0.01), 0, 0, CASE_Z + 0.13)], spin); // prettier-ignore
  p.anchors.push([x, y, CASE_Z + 0.2], [-1.0, 3.68, 0]);
}
