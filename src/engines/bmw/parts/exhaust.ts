import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { COLLECTORS, headerPath, PORT_OUT } from '../shapes';

const X = PORT_OUT[0] - 0.6;
/** Middle of the catalytic converters. */
export const CAT = { x: X, y: 0.45, r: 0.375 };

/** One gasket for the port of every cylinder. */
export function exhaustgaskets(p: Part): void {
  const [x, y] = PORT_OUT;
  for (const z of dims.bores) {
    const sheet = Kit.rect(0.62, 0.46, 0.16);
    Kit.hole(sheet, 0, 0, 0.17);
    for (const dz of [-0.22, 0.22]) for (const dy of [-0.15, 0.15]) Kit.hole(sheet, dz, dy, 0.035);
    p.add('satin', Kit.at(Kit.ext(sheet, 0.008, { bevel: 0, curve: 5 }).rotateY(Math.PI / 2), x - 0.0345, y, z));
    p.add('steel', Kit.at(Kit.ring(0.166, 0.192, 0.0085, 'x', 20, 0), x - 0.0345, y, z));
    p.anchors.push([x - 0.03, y, z]);
  }
}

/** Manifold for cylinders 1 to 3, with its own catalytic converter. */
export const frontmanifold = (p: Part): void => manifold(p, 0);
/** Manifold for cylinders 4 to 6. */
export const rearmanifold = (p: Part): void => manifold(p, 1);

function manifold(p: Part, group: 0 | 1): void {
  const [x, y] = PORT_OUT;
  for (const i of [0, 1, 2].map((k) => k + group * 3)) {
    const z = dims.bores[i];
    const flange = Kit.rect(0.6, 0.44, 0.16);
    Kit.hole(flange, 0, 0, 0.16);
    p.add('satin', Kit.at(Kit.ext(flange, 0.044, { bevel: 0.008, curve: 8 }).rotateY(Math.PI / 2), x - 0.061, y, z));
    // Hot steel turns gold and blue close to the head
    p.add('blued', Kit.tube(headerPath(i), 0.168, 26, 14));
    p.add('satin', Kit.at(Kit.ring(0.166, 0.186, 0.022, 'x', 20), x - 0.088, y, z));
    for (const dy of [-0.15, 0.15]) for (const dz of [-0.22, 0.22]) p.add('bolt', Kit.boltAt(0.03, 0.05, x - 0.083, y + dy, z + dz, 0, 0, Math.PI / 2)); // prettier-ignore
    p.anchors.push([x - 0.2, y, z]);
  }
  converter(p, COLLECTORS[group], group);
}

function converter(p: Part, z: number, i: number): void {
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, CAT.x, 0, z);
  p.add('nickel', put(Kit.lathe([[0.2, -0.12], [0.24, -0.1], [0.355, 0.04], [CAT.r, 0.07], [CAT.r, 0.82], [0.355, 0.85], [0.31, 0.94], [0.32, 1.06], [0.35, 1.16], [0.3, 1.2], [0, 1.2]], 32))); // prettier-ignore
  for (const y of [0.12, 0.3, 0.58, 0.77])
    p.add('nickel', put(Kit.at(Kit.ring(0.37, 0.388, 0.03, 'y', 32, 0), 0, y, 0)));
  // Welds, the pressed heat shield and its screws
  p.add('satin', put(Kit.at(Kit.torus(0.312, 0.012, 'y', 30, 5), 0, 0.945, 0)), put(Kit.at(Kit.torus(0.37, 0.01, 'y', 30, 5), 0, 0.84, 0))); // prettier-ignore
  p.add('satin', put(Kit.at(Kit.ring(0.388, 0.396, 0.2, 'y', 32, 0), 0, 0.44, 0)));
  for (const [dx, dz] of Kit.circle(4, 0.398, 0.4)) p.add('bolt', Kit.at(Kit.cyl(0.024, 0.04, 'y', 8), CAT.x + dx, 0.44, z + dz)); // prettier-ignore
  // Both pipes run side by side to the rear, so the gas of the two halves stays apart
  const side = i ? -0.18 : 0.2;
  const low = -0.92;
  const pipe: Vec3[] = [[CAT.x, -0.06, z], [CAT.x, -0.3, z - 0.02], [CAT.x + side * 0.7, low + 0.12, z - 0.2], [CAT.x + side, low, z - 0.52], [CAT.x + side, low, (z - 3) / 2 - 0.3], [CAT.x + side, low, -3]]; // prettier-ignore
  p.add('satin', Kit.tube(pipe, 0.17, 36, 14));
  p.add('forged', Kit.at(Kit.ring(0.15, 0.23, 0.05, 'z', 28), CAT.x + side, low, -3 + i * 0.09));
}
