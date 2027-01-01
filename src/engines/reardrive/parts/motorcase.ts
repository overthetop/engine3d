import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';

const { statorR, caseR, motorZ } = dims;
const FRONT = 1.2;
const INNER = statorR + 0.012;
/** Ribs that wind around the barrel each way. */
const SPIRALS = 14;

/** Bolts at both ends of the barrel. */
export const RIM = Kit.circle(12, 1.38, 15 * RAD);

/** Bolts between the motor and the gear housing. */
export function motorbolts(p: Part): void {
  p.add('zinc', Kit.boltsOn(RIM, motorZ + 0.1, 1, 0.036));
  for (const [x, y] of RIM) p.add('steel', Kit.at(Kit.cyl(0.027, 0.2, 'z', 8, 0), x, y, motorZ));
  p.anchors.push([...RIM[2], motorZ + 0.12]);
}

/** Barrel around the stator. Crossing ribs keep it stiff and quiet. */
export function motorcase(p: Part): void {
  const length = FRONT - motorZ;
  const middle = (FRONT + motorZ) / 2;
  p.add('diecast', Kit.at(Kit.ring(INNER, caseR, length, 'z', 112), 0, 0, middle));
  for (const [z, side] of [
    [motorZ, 1],
    [FRONT, -1],
  ] as const) {
    p.add('diecast', Kit.at(Kit.ring(INNER, 1.44, 0.1, 'z', 112, 0.012), 0, 0, z + side * 0.05)); // prettier-ignore
    p.add('deck', Kit.at(Kit.ring(INNER, 1.43, 0.005, 'z', 96, 0), 0, 0, z));
  }
  for (const turn of [-1, 1])
    for (let i = 0; i < SPIRALS; i++) {
      const at = (t: number): Vec3 => {
        const a = (i / SPIRALS + (turn * t) / 5) * Math.PI * 2;
        return [Math.cos(a) * (caseR + 0.018), Math.sin(a) * (caseR + 0.018), motorZ + 0.08 + t * (length - 0.16)];
      };
      const points = Array.from({ length: 13 }, (_, k) => at(k / 12));
      p.add(
        'diecast',
        Kit.bar(points, 0.034, 0.07, (k) => [points[k][0], points[k][1], 0]),
      );
    }
  for (const z of [-0.36, 0.42]) p.add('diecast', Kit.at(Kit.ring(caseR - 0.01, 1.315, 0.04, 'z', 112, 0.01), 0, 0, z));
  for (const [x, y] of RIM) p.add('diecast', Kit.at(Kit.cyl(0.07, 0.2, 'z', 18), x, y, FRONT - 0.1));
  // Smooth field for the type plate
  p.add('diecast', Kit.at(Kit.box(0.16, 0.44, 0.74, 0.02), -1.27, 0.24, -0.12));
  p.label(['3DU', '195 kW  400 Nm', 'IPM  3~  350 V'], 0.66, 0.36, [-1.353, 0.24, -0.12, 0, -Math.PI / 2, 0], {
    background: '#c9ced3',
    color: '#15181c',
    metalness: 0.5,
    roughness: 0.4,
  });
  p.anchors.push([-0.9, 0.95, 0.1], [0, 1.3, 0.5]);
}
