import type { Group } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { intakePiece, onIntake } from '../shapes';

/** Along the intake: seat on the head, throttle plate, and the end that the rubber sleeve grips. */
const FROM = 0.075;
const PLATE = 0.56;
export const THROTTLE_END = 0.86;
/** Middle of the shaft that turns all six, below the bodies. */
const SHAFT = onIntake(PLATE, -0.43);

/** Six throttle bodies, one for every cylinder, close to the valves. */
export function throttles(p: Part): void {
  const inside = p.addHidden();
  for (const z of dims.bores) body(p, inside, z);
}

/** Shaft below the bodies that turns all six throttles together, with a lever and a rod for each. */
export function linkage(p: Part): void {
  p.add('steel', Kit.at(Kit.cyl(0.032, 5.1, 'z', 14), ...SHAFT, 0));
  for (const z of [2.05, 0.1, -0.25, -2.05]) p.add('aluDark', Kit.at(Kit.box(0.13, 0.17, 0.1, 0.014), SHAFT[0] - 0.02, SHAFT[1] + 0.03, z)); // prettier-ignore
  for (const z of dims.bores) {
    // Return spring, lever and rod down to the common shaft
    p.add('zinc', ...[0, 1].map((i) => Kit.at(Kit.torus(0.058, 0.012, 'z', 12, 4), ...onIntake(PLATE), z - 0.39 - i * 0.026))); // prettier-ignore
    const lever = (up: number) => intakePiece(Kit.box(0.17, 0.05, 0.025, 0.006), PLATE + 0.04, z - 0.4, up);
    p.add('zinc', lever(-0.04), lever(-0.43));
    const [ax, ay] = onIntake(PLATE + 0.1, -0.04);
    const [bx, by] = onIntake(PLATE + 0.1, -0.43);
    p.add('steel', Kit.tube([[ax, ay, z - 0.42], [(ax + bx) / 2, (ay + by) / 2, z - 0.42], [bx, by, z - 0.42]], 0.014, 4, 8)); // prettier-ignore
    for (const [x, y] of [[ax, ay], [bx, by]]) p.add('brass', Kit.at(Kit.cyl(0.03, 0.05, 'z', 10), x, y, z - 0.42)); // prettier-ignore
    p.anchors.push([bx, by, z - 0.42]);
  }
}

function body(p: Part, inside: Group, z: number): void {
  const put = (g: ReturnType<typeof Kit.cyl>, up = 0) => intakePiece(g, 0, z, up);
  const flange = Kit.rect(0.72, 0.64, 0.2);
  Kit.hole(flange, 0, 0, 0.245);
  p.add('diecast', intakePiece(Kit.at(Kit.ext(flange, 0.06, { bevel: 0.01, curve: 9 }), 0, 0, 0, Math.PI / 2, Math.PI / 2), FROM + 0.03, z)); // prettier-ignore
  p.add('diecast', put(Kit.lathe([[0.228, FROM], [0.28, FROM], [0.29, FROM + 0.1], [0.285, 0.42], [0.305, 0.44], [0.305, 0.68], [0.285, 0.7], [0.275, 0.8], [0.287, 0.82], [0.287, THROTTLE_END], [0.25, THROTTLE_END], [0.25, 0.4], [0.228, FROM]], 26))); // prettier-ignore
  // The plate stands a little open, as it does at idle
  const plate = Kit.at(Kit.cyl(0.246, 0.012, 'y', 30, 0.003), 0, 0, 0, 0, 0, 0.16);
  p.mesh('brass', [intakePiece(plate, PLATE, z)], inside);
  p.add('steel', Kit.at(Kit.cyl(0.026, 0.74, 'z', 12), ...onIntake(PLATE), z));
  for (const dz of [-0.33, 0.33]) p.add('diecast', Kit.at(Kit.cyl(0.062, 0.08, 'z', 16), ...onIntake(PLATE), z + dz));
  for (const s of [-1, 1])
    for (const t of [-1, 1]) {
      const [x, y] = onIntake(FROM + 0.06, s * 0.26);
      p.add('zinc', Kit.boltAt(0.03, 0.045, x, y, z + t * 0.29, 0, 0, -1.13));
    }
  p.anchors.push([...onIntake(0.2), z]);
}

/** z of the motor's gear case, below cylinders 4 and 5. */
export const MOTOR_Z = -0.62;

/** Electric motor with its gear case and position sensors. It turns the common shaft. */
export function throttlemotor(p: Part): void {
  const [x, y] = onIntake(PLATE + 0.12, -0.68);
  const z = MOTOR_Z;
  p.add('diecast', Kit.at(Kit.box(0.42, 0.52, 0.12, 0.025), x - 0.03, y + 0.07, z));
  p.add('black', Kit.at(Kit.box(0.4, 0.5, 0.05, 0.02), x - 0.03, y + 0.07, z + 0.08));
  p.add('satin', Kit.at(Kit.lathe([[0, -0.3], [0.13, -0.3], [0.155, -0.27], [0.155, 0.28], [0, 0.28]], 28, 'z'), x, y, z - 0.34)); // prettier-ignore
  p.add('black', Kit.at(Kit.cyl(0.09, 0.05, 'z', 18), x, y, z - 0.66));
  for (const [dx, dy] of [[-0.19, -0.14], [0.14, -0.14], [-0.19, 0.28], [0.14, 0.28]]) p.add('zinc', Kit.at(Kit.hex(0.024, 0.03, 'z'), x + dx, y + dy, z + 0.115)); // prettier-ignore
  p.anchors.push([x, y, z - 0.3]);
}
