import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { COLLECTORS, headerPath, PORT_OUT } from '../shapes';

const X = PORT_OUT[0] - 0.6;
/** Middle of the catalytic converters. */
export const CAT = { x: X, y: 0.45, r: 0.375 };

/** Two manifolds of three equally long steel pipes, each with its own catalytic converter. */
export function exhaust(p: Part): void {
  const [x, y] = PORT_OUT;
  dims.bores.forEach((z, i) => {
    const flange = Kit.rect(0.6, 0.44, 0.16);
    Kit.hole(flange, 0, 0, 0.16);
    p.add('satin', Kit.at(Kit.ext(flange, 0.05, { bevel: 0.008, curve: 8 }).rotateY(Math.PI / 2), x - 0.058, y, z));
    // Hot steel turns gold and blue close to the head
    const path = headerPath(i);
    p.add('blued', Kit.tube(path, 0.168, 30, 16));
    p.add('satin', Kit.at(Kit.ring(0.166, 0.186, 0.022, 'x', 20), x - 0.088, y, z));
    for (const dy of [-0.15, 0.15]) for (const dz of [-0.22, 0.22]) p.add('bolt', Kit.boltAt(0.03, 0.05, x - 0.082, y + dy, z + dz, 0, 0, Math.PI / 2)); // prettier-ignore
    p.anchors.push([x - 0.2, y, z]);
  });
  for (const [i, z] of COLLECTORS.entries()) converter(p, z, i);
}

function converter(p: Part, z: number, i: number): void {
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, CAT.x, 0, z);
  p.add('nickel', put(Kit.lathe([[0.2, -0.12], [0.24, -0.1], [0.355, 0.04], [CAT.r, 0.07], [CAT.r, 0.82], [0.355, 0.85], [0.31, 0.94], [0.32, 1.06], [0.35, 1.16], [0.3, 1.2], [0, 1.2]], 40))); // prettier-ignore
  for (const y of [0.12, 0.3, 0.58, 0.77]) p.add('nickel', put(Kit.at(Kit.ring(0.37, 0.388, 0.03, 'y', 40), 0, y, 0)));
  // Welds, the pressed heat shield and its screws
  p.add('satin', put(Kit.at(Kit.torus(0.312, 0.012, 'y', 36, 6), 0, 0.945, 0)), put(Kit.at(Kit.torus(0.37, 0.01, 'y', 36, 6), 0, 0.84, 0))); // prettier-ignore
  p.add('satin', put(Kit.at(Kit.ring(0.388, 0.396, 0.2, 'y', 40, 0), 0, 0.44, 0)));
  for (const [dx, dz] of Kit.circle(4, 0.398, 0.4)) p.add('bolt', Kit.at(Kit.cyl(0.024, 0.04, 'y', 8), CAT.x + dx, 0.44, z + dz)); // prettier-ignore
  // Both pipes run side by side to the rear, so the gas of the two halves stays apart
  const out = i ? -0.08 : 0.2;
  const low = -0.42;
  const pipe: Vec3[] = [[CAT.x, -0.06, z], [CAT.x, -0.24, z - 0.03], [CAT.x - out, low + 0.03, z - 0.2], [CAT.x - out, low, z - 0.5], [CAT.x - out, low, (z - 2.9) / 2 - 0.2], [CAT.x - out, low, -2.9]]; // prettier-ignore
  p.add('satin', Kit.tube(pipe, 0.185 - i * 0.02, 44, 18));
  p.add('forged', Kit.at(Kit.ring(0.15, 0.25, 0.05, 'z', 28), CAT.x - out, low, -2.9 + i * 0.08));
}
