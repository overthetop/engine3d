import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { type RearDriveMoving, turnWith } from '../moving';

const { axle, diffZ } = dims;
/** Folds of a rubber boot. */
const FOLDS = 5;

/** Inner end of the half shaft to the right wheel, past the motor. */
export function rightshaft(p: Part, moving: RearDriveMoving): void {
  halfShaft(p, moving, -0.98, 1.05, 1);
  p.anchors.push([axle[0], axle[1] + 0.2, 0.6]);
}

/** Inner end of the half shaft to the left wheel. */
export function leftshaft(p: Part, moving: RearDriveMoving): void {
  halfShaft(p, moving, -2.56, -4.25, -1);
  p.anchors.push([axle[0], axle[1] + 0.4, -2.8]);
}

/** Open rings that snap into the side gears and hold the half shafts in. */
export function circlips(p: Part, moving: RearDriveMoving): void {
  const group = turnWith(moving, 'axle', p.addGroup(...axle));
  for (const z of [diffZ + 0.19, diffZ - 0.19]) {
    const arc = Array.from({ length: 25 }, (_, i): Vec3 => {
      const a = -Math.PI / 2 + 0.35 + (i / 24) * (Math.PI * 2 - 0.7);
      return [Math.cos(a) * 0.127, Math.sin(a) * 0.127, z];
    });
    p.mesh('steel', [Kit.tube(arc, 0.008, 48, 6)], group);
  }
  p.anchors.push([axle[0], axle[1] + 0.13, diffZ + 0.19]);
}

/** "from" is the back of the joint, and "end" is where the bar is cut. */
function halfShaft(p: Part, moving: RearDriveMoving, from: number, end: number, side: 1 | -1): void {
  const group = turnWith(moving, 'axle', p.addGroup(...axle));
  const place = (points: readonly Vec2[], seg = 48) =>
    Kit.at(Kit.lathe(points, seg, 'z'), 0, 0, from, side > 0 ? 0 : Math.PI);
  const inside = Math.abs(from - diffZ) - 0.15;
  p.mesh('satin', [place([[0, -inside], [0.115, -inside], [0.125, 0.01 - inside], [0.125, -inside + 0.18], [0.168, -inside + 0.22], [0.198, -0.24], [0.198, -0.02], [0.24, 0], [0, 0]])], group); // prettier-ignore
  p.mesh('satin', [Kit.at(Kit.gear(0.132, 26, 0.16, { depth: 0.012 }), 0, 0, from - side * (inside - 0.1))], group);
  const lobes = Array.from({ length: 90 }, (_, i): Vec2 => {
    const a = (i / 90) * Math.PI * 2;
    const r = 0.36 + 0.035 * Math.cos(3 * a);
    return [Math.cos(a) * r, Math.sin(a) * r];
  });
  p.mesh('forged', [
    Kit.at(Kit.ext(Kit.poly(lobes), 0.36, { bevel: 0.035, round: 3, curve: 4 }), 0, 0, from + side * 0.18),
    place([[0.35, 0.3], [0.398, 0.3], [0.398, 0.42], [0.35, 0.42]]),
  ], group); // prettier-ignore
  // Boot: folds that get smaller toward the bar
  const boot: Vec2[] = [[0.39, 0.34], [0.408, 0.35], [0.408, 0.45], [0.38, 0.47]]; // prettier-ignore
  for (let i = 0; i < FOLDS; i++) {
    const r = 0.385 - i * 0.045;
    const z = 0.49 + i * 0.085;
    boot.push([r - 0.055, z], [r - 0.012, z + 0.03], [r, z + 0.042], [r - 0.012, z + 0.054]);
  }
  const neck = 0.49 + FOLDS * 0.085;
  boot.push([0.14, neck], [0.135, neck + 0.02], [0.135, neck + 0.12], [0.11, neck + 0.125]);
  p.mesh('rubber', [place(boot, 56)], group);
  for (const [r, z] of [
    [0.408, 0.4],
    [0.135, neck + 0.07],
  ] as const) {
    p.mesh('steel', [place([[r, z - 0.025], [r + 0.009, z - 0.025], [r + 0.009, z + 0.025], [r, z + 0.025]])], group); // prettier-ignore
    p.mesh('steel', [Kit.at(Kit.box(0.02, 0.07, 0.05, 0.005), r + 0.012, 0, from + side * z)], group);
  }
  const length = Math.abs(end - from);
  p.mesh(
    'gloss',
    [
      place([
        [0.09, neck],
        [0.105, neck + 0.05],
        [0.105, length],
        [0.09, length],
      ]),
    ],
    group,
  );
  p.mesh('steel', [place([[0, length - 0.002], [0.1, length - 0.002], [0.1, length + 0.004], [0, length + 0.004]])], group); // prettier-ignore
}
