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
/** Pipe that feeds air past the closed throttles when the engine idles. */
export const IDLE = onIntake(0.3, -0.45);

/** Six throttle bodies, one for every cylinder, turned together by one electric motor. */
export function throttles(p: Part): void {
  const inside = p.addHidden();
  for (const z of dims.bores) body(p, inside, z);
  // Common shaft with its bearings
  p.add('steel', Kit.at(Kit.cyl(0.032, 5.1, 'z', 14), ...SHAFT, 0));
  for (const z of [2.0, 0.91, -0.91, -2.0]) {
    p.add('aluDark', Kit.at(Kit.box(0.13, 0.17, 0.1, 0.014), SHAFT[0] - 0.02, SHAFT[1] + 0.03, z));
  }
  motor(p);
  idle(p);
}

function body(p: Part, inside: Group, z: number): void {
  const put = (g: ReturnType<typeof Kit.cyl>, up = 0) => intakePiece(g, 0, z, up);
  const flange = Kit.rect(0.72, 0.64, 0.2);
  Kit.hole(flange, 0, 0, 0.245);
  p.add('diecast', intakePiece(Kit.at(Kit.ext(flange, 0.06, { bevel: 0.01, curve: 14 }), 0, 0, 0, Math.PI / 2, Math.PI / 2), FROM + 0.03, z)); // prettier-ignore
  p.add('diecast', put(Kit.lathe([[0.228, FROM], [0.28, FROM], [0.29, FROM + 0.1], [0.285, 0.42], [0.305, 0.44], [0.305, 0.68], [0.285, 0.7], [0.275, 0.8], [0.287, 0.82], [0.287, THROTTLE_END], [0.25, THROTTLE_END], [0.25, 0.4], [0.228, FROM]], 32))); // prettier-ignore
  // The plate stands a little open, as it does at idle
  const plate = Kit.at(Kit.cyl(0.246, 0.012, 'y', 30, 0.003), 0, 0, 0, 0, 0, 0.16);
  p.mesh('brass', [intakePiece(plate, PLATE, z)], inside);
  p.add('steel', Kit.at(Kit.cyl(0.026, 0.74, 'z', 12), ...onIntake(PLATE), z));
  for (const dz of [-0.33, 0.33]) p.add('diecast', Kit.at(Kit.cyl(0.062, 0.08, 'z', 16), ...onIntake(PLATE), z + dz));
  // Return spring, lever and rod down to the common shaft
  p.add('zinc', ...[0, 1, 2].map((i) => Kit.at(Kit.torus(0.058, 0.01, 'z', 14, 5), ...onIntake(PLATE), z - 0.39 - i * 0.018))); // prettier-ignore
  const lever = (up: number) => intakePiece(Kit.box(0.17, 0.05, 0.025, 0.006), PLATE + 0.04, z - 0.4, up);
  p.add('zinc', lever(-0.04), lever(-0.43));
  const [ax, ay] = onIntake(PLATE + 0.1, -0.04);
  const [bx, by] = onIntake(PLATE + 0.1, -0.43);
  p.add('steel', Kit.tube([[ax, ay, z - 0.42], [(ax + bx) / 2, (ay + by) / 2, z - 0.42], [bx, by, z - 0.42]], 0.014, 4, 8)); // prettier-ignore
  for (const [x, y] of [[ax, ay], [bx, by]]) p.add('brass', Kit.at(Kit.cyl(0.03, 0.05, 'z', 10), x, y, z - 0.42)); // prettier-ignore
  for (const s of [-1, 1])
    for (const t of [-1, 1]) {
      const [x, y] = onIntake(FROM + 0.06, s * 0.26);
      p.add('zinc', Kit.boltAt(0.03, 0.045, x, y, z + t * 0.29, 0, 0, -1.13));
    }
  p.anchors.push([...onIntake(0.2), z]);
}

/** Electric motor with its gear case, between cylinders 3 and 4. */
function motor(p: Part): void {
  const [x, y] = onIntake(PLATE + 0.12, -0.68);
  p.add('diecast', Kit.at(Kit.box(0.42, 0.52, 0.12, 0.025), x - 0.03, y + 0.07, 0.17));
  p.add('black', Kit.at(Kit.box(0.4, 0.5, 0.05, 0.02), x - 0.03, y + 0.07, 0.25));
  p.add('satin', Kit.at(Kit.lathe([[0, -0.3], [0.13, -0.3], [0.155, -0.27], [0.155, 0.28], [0, 0.28]], 28, 'z'), x, y, -0.17)); // prettier-ignore
  p.add('black', Kit.at(Kit.cyl(0.09, 0.05, 'z', 18), x, y, -0.49));
  for (const [dx, dy] of [[-0.19, -0.14], [0.14, -0.14], [-0.19, 0.28], [0.14, 0.28]]) p.add('zinc', Kit.at(Kit.hex(0.024, 0.03, 'z'), x + dx, y + dy, 0.285)); // prettier-ignore
}

/** Idle air: a pipe with one hose for every cylinder, and its valve at the rear. */
function idle(p: Part): void {
  const [x, y] = IDLE;
  p.add('plastic', Kit.at(Kit.cyl(0.062, 5.0, 'z', 14), x, y, 0));
  for (const z of dims.bores) {
    const [tx, ty] = onIntake(0.3, -0.26);
    p.add('rubber', Kit.tube([[x, y, z + 0.13], [(x + tx) / 2, (y + ty) / 2, z + 0.13], [tx, ty, z + 0.13]], 0.042, 4, 9)); // prettier-ignore
  }
  p.add('diecast', Kit.at(Kit.cyl(0.12, 0.3, 'z', 24), x, y, -2.66));
  p.add('black', Kit.at(Kit.cyl(0.105, 0.1, 'z', 20), x, y, -2.85));
  p.add('zinc', Kit.at(Kit.ring(0.12, 0.13, 0.03, 'z', 24), x, y, -2.6));
}
