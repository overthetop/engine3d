import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { ElectricMoving } from '../moving';
import { ballBearing, boltsOn, hull, holeOf, spinner } from '../shapes';

const [X, Y] = dims.axle;
const HANGER_Z = 0.98;

/** Shafts to the two wheels, each ending in the cup of a joint. */
export function outputs(p: Part, moving: ElectricMoving): void {
  const group = (moving.outputs = spinner(p, dims.axle));
  const shaft = (points: Vec2[]) => Kit.lathe(points, 44, 'z');
  // Long shaft past the motor, short one on the gear side
  p.mesh('satin', [
    shaft([[0, -1.62], [0.115, -1.62], [0.125, -1.61], [0.125, -1.36], [0.165, -1.33], [0.165, -1.08], [0.13, -1.02], [0.13, 0.84], [0.16, 0.87], [0.16, 1.1], [0.14, 1.12], [0.14, 1.3], [0, 1.3]]), // prettier-ignore
    shaft([[0, -2.98], [0.14, -2.98], [0.235, -2.9], [0.235, -2.44], [0.125, -2.42], [0.125, -1.83], [0.115, -1.82], [0, -1.82]]), // prettier-ignore
  ], group); // prettier-ignore
  for (const z of [-1.52, -1.93])
    p.mesh('satin', [Kit.at(Kit.gear(0.132, 26, 0.16, { depth: 0.012 }), 0, 0, z)], group);
  // Weight in rubber that calms the long shaft
  p.mesh('rubber', [Kit.at(Kit.ring(0.13, 0.17, 0.3, 'z', 36), 0, 0, -0.2)], group);
  p.mesh('black', [Kit.at(Kit.ring(0.168, 0.235, 0.24, 'z', 40, 0.02), 0, 0, -0.2)], group);
  for (const [z, side] of [[1.26, 1], [-2.94, -1]] as const) joint(p, moving, z, side); // prettier-ignore
  hanger(p, moving);
  p.anchors.push([X, Y + 0.13, 0.4], [X, Y + 0.4, -3.1]);
}

/** Cup with three lobes for the rollers of a sliding joint, and its rubber boot band. */
function joint(p: Part, moving: ElectricMoving, z: number, side: 1 | -1): void {
  const group = moving.outputs;
  const outline = (scale: number) =>
    Array.from({ length: 90 }, (_, i): Vec2 => {
      const a = (i / 90) * Math.PI * 2;
      const r = (0.36 + 0.045 * Math.cos(3 * a)) * scale;
      return [Math.cos(a) * r, Math.sin(a) * r];
    });
  const cup = Kit.poly(outline(1));
  const pocket = Kit.circle(3, 0.2).map(([x, y]) => hull([[0, 0, 0.12], [x, y, 0.105]])); // prettier-ignore
  const inner = pocketOutline(pocket);
  cup.holes.push(holeOf(inner));
  p.mesh('forged', [
    Kit.at(Kit.ext(cup, 0.5, { bevel: 0.016, curve: 8 }), 0, 0, z + side * 0.31),
    Kit.at(Kit.ext(Kit.poly(outline(0.98)), 0.1, { bevel: 0.03, round: 2 }), 0, 0, z + side * 0.05),
  ], group); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.ring(0.36, 0.415, 0.035, 'z', 48), 0, 0, z + side * 0.48)], group);
  for (const [x, y] of Kit.circle(3, 0.2)) {
    const direction = [x, y, 0] as const;
    p.mesh('steel', [Kit.aim(Kit.cyl(0.085, 0.09, 'y', 28), [x, y, z + side * 0.4], direction)], group);
    p.mesh('satin', [Kit.aim(Kit.cyl(0.045, 0.18, 'y', 16), [x * 0.6, y * 0.6, z + side * 0.4], direction)], group);
  }
  p.mesh('satin', [Kit.at(Kit.ring(0.05, 0.1, 0.12, 'z', 24), 0, 0, z + side * 0.4)], group);
}

/** Outside of three pockets that overlap in the middle: the farthest point in every direction. */
function pocketOutline(pockets: readonly (readonly Vec2[])[]): Vec2[] {
  return Array.from({ length: 72 }, (_, i): Vec2 => {
    const a = (i / 72) * Math.PI * 2;
    const reach = (outline: readonly Vec2[]) =>
      Math.min(
        ...outline.map(([x, y], k) => {
          const [u, v] = outline[(k + 1) % outline.length];
          const [nx, ny] = [v - y, x - u];
          const facing = Math.cos(a) * nx + Math.sin(a) * ny;
          return facing > 1e-9 ? (x * nx + y * ny) / facing : Infinity;
        }),
      );
    const r = Math.max(...pockets.map(reach));
    return [Math.cos(a) * r, Math.sin(a) * r];
  });
}

/** Bearing bracket that ties the end of the long shaft to the motor. */
function hanger(p: Part, moving: ElectricMoving): void {
  const { innerRace, outerRace, balls, cage } = ballBearing(0.16, 0.29, 0.13, HANGER_Z);
  p.mesh('steel', [innerRace], moving.outputs);
  p.add('steel', Kit.at(outerRace, X, Y, 0), ...balls.map((g) => Kit.at(g, X, Y, 0)));
  p.add('brass', ...cage.map((g) => Kit.at(g, X, Y, 0)));
  const feet: readonly Vec2[] = [[1.31, 0.33], [1.12, -0.86]]; // prettier-ignore
  for (const [x, y] of feet) {
    const arm = Kit.poly(hull([[X, Y, 0.34], [x, y, 0.1]])); // prettier-ignore
    Kit.hole(arm, X, Y, 0.29);
    p.add('case', Kit.at(Kit.ext(arm, 0.09, { bevel: 0.014, curve: 20 }), 0, 0, HANGER_Z));
    p.add('case', Kit.at(Kit.cyl(0.11, 0.2, 'z', 28), x, y, HANGER_Z + 0.02));
  }
  p.add('case', Kit.at(Kit.ring(0.288, 0.35, 0.16, 'z', 48), X, Y, HANGER_Z));
  p.add('zinc', boltsOn(feet, HANGER_Z + 0.12, 1, 0.045));
}
