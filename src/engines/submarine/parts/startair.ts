import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { type SubmarineMoving, turning } from '../moving';
import { boltRing, bolts, slab } from '../shapes';

const X = 0.65;
const Y = 1.86;
const FACE = 4.72;

/** Starting air: a header inside the frame, and a check valve in every cylinder. */
export function startair(p: Part): void {
  p.add('anod', Kit.at(Kit.cyl(0.042, 6.24, 'z', 18), X, Y, 1.38));
  for (const z of dims.cylinders) {
    p.add('anod', Kit.at(Kit.cyl(0.024, 0.12, 'x', 8, 0), 0.58, Y, z), Kit.at(Kit.torus(0.043, 0.011, 'z', 12, 4), X, Y, z)); // prettier-ignore
    p.add('bronze', Kit.at(Kit.lathe([[0, 0.212], [0.02, 0.214], [0.026, 0.3], [0.044, 0.31], [0.044, 0.44], [0.03, 0.46], [0.03, 0.52], [0, 0.52]], 16, 'x'), 0, Y, z)); // prettier-ignore
    p.add('brass', Kit.at(Kit.hex(0.036, 0.03, 'x'), 0.535, Y, z));
    p.add('zinc', Kit.at(slab(0.02, 0.05, 0.16, 0.004), 0.37, Y, z), ...bolts([-0.06, 0.06].map((o): Vec3 => [0.38, Y, z + o]), [1, 0, 0], 0.013)); // prettier-ignore
  }
  p.anchors.push([X, Y, dims.cylinders[1]], [X, Y, dims.cylinders[7]]);
}

/** Main starting valve on the front cover, where the air of the bottles arrives. */
export function airvalve(p: Part): void {
  const z = FACE + 0.16;
  p.add('satin', Kit.at(Kit.ring(0.04, 0.1, 0.03, 'z', 24), X, Y, FACE));
  p.add('bolt', ...boltRing(6, 0.08, [X, Y, FACE + 0.015], 1, 0.012));
  p.add('bronze', Kit.at(Kit.lathe([[0.045, FACE], [0.055, FACE + 0.06], [0.1, FACE + 0.1], [0.1, FACE + 0.22], [0.06, FACE + 0.26], [0, FACE + 0.27]], 24, 'z'), X, Y, 0)); // prettier-ignore
  p.add('bronze', Kit.at(Kit.lathe([[0.075, 0], [0.075, 0.13], [0.1, 0.14], [0.1, 0.17], [0.045, 0.2], [0.045, 0.25], [0, 0.25]], 22), X, Y, z)); // prettier-ignore
  p.add(
    'bolt',
    ...bolts(
      Kit.circle(6, 0.084, 0.3).map(([a, b]): Vec3 => [X + a, Y + 0.17, z + b]),
      [0, 1, 0],
      0.011,
    ),
  );
  p.add('steel', Kit.at(Kit.cyl(0.014, 0.14, 'y', 8, 0), X, Y + 0.3, z));
  p.add('red', Kit.at(Kit.torus(0.095, 0.012, 'y', 28, 7), X, Y + 0.36, z), Kit.at(Kit.cyl(0.025, 0.03, 'y', 12, 0), X, Y + 0.36, z)); // prettier-ignore
  for (const turn of [0, Math.PI / 2]) p.add('red', Kit.at(Kit.cyl(0.008, 0.19, 'x', 8, 0), X, Y + 0.36, z, 0, turn));
  p.add('anod', Kit.tube([[X, Y - 0.06, z], [X, Y - 0.16, z], [X + 0.01, Y - 0.3, z + 0.01], [X + 0.03, Y - 0.44, z + 0.03]], 0.042, 12, 14)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.03, 0.085, 0.025, 'y', 20), X + 0.03, Y - 0.45, z + 0.03));
  p.anchors.push([X, Y, z + 0.11]);
}

/** Air distributor at the end of the upper crankshaft: it opens the starting valves in the firing order. */
export function distributor(p: Part, moving: SubmarineMoving): void {
  const y = dims.top;
  const z = 4.72;
  p.add('bronze', Kit.at(Kit.lathe([[0.06, 0], [0.19, 0], [0.19, 0.03], [0.165, 0.04], [0.165, 0.14], [0.13, 0.17], [0, 0.18]], 36, 'z'), 0, y, z)); // prettier-ignore
  p.add('bolt', ...boltRing(8, 0.177, [0, y, z + 0.03], 1, 0.011));
  p.add('brass', Kit.at(Kit.hex(0.035, 0.04, 'z'), 0, y, z + 0.195));
  // One control pipe for each cylinder, gathered into two looms that enter the frame
  const pipe = (i: number): Vec3[] => {
    const side = i < 5 ? 1 : -1;
    const k = i % 5;
    const a = side === 1 ? 0.9 - k * 0.45 : Math.PI - 0.9 + k * 0.45;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    return [[c * 0.16, y + s * 0.16, z + 0.09], [c * 0.24, y + s * 0.24, z + 0.1], [side * (0.26 + k * 0.02), y + s * 0.2, z + 0.1], [side * (0.25 + k * 0.02), y - 0.3, z + 0.09], [side * (0.25 + k * 0.02), y - 0.62, z + 0.07], [side * (0.25 + k * 0.02), y - 0.72, z + 0.0]]; // prettier-ignore
  };
  for (let i = 0; i < 10; i++) {
    const points = pipe(i);
    p.add('copper', Kit.tube(points, 0.009, 14, 5));
    p.add('brass', Kit.aim(Kit.hex(0.016, 0.03), points[0], [points[1][0] - points[0][0], points[1][1] - points[0][1], 0])); // prettier-ignore
  }
  for (const s of [-1, 1]) p.add('satin', Kit.at(slab(0.13, 0.03, 0.02, 0.003), s * 0.29, y - 0.4, z + 0.09));
  const spin = turning(moving, p.addGroup(0, y), 'upper', 1);
  p.mesh('steel', [Kit.at(Kit.cyl(0.05, 0.22, 'z', 18), 0, 0, 4.72)], spin);
  p.anchors.push([0, y, z + 0.18]);
}

/** Relief valve with the indicator cock in every cylinder, opposite the starting valve. */
export function reliefvalves(p: Part): void {
  for (const z of dims.cylinders) {
    p.add('steel', Kit.at(Kit.lathe([[0, -0.212], [0.018, -0.214], [0.026, -0.3], [0.04, -0.31], [0.04, -0.4], [0, -0.4]].toReversed() as [number, number][], 14, 'x'), 0, Y, z)); // prettier-ignore
    p.add('zinc', Kit.at(Kit.hex(0.042, 0.03, 'x'), -0.33, Y, z), Kit.at(Kit.hex(0.022, 0.03, 'x'), -0.55, Y, z));
    p.add('satin', Kit.at(Kit.ring(0.014, 0.034, 0.13, 'x', 14), -0.465, Y, z));
    p.add('bronze', Kit.at(Kit.cyl(0.018, 0.07, 'y', 8, 0), -0.37, Y + 0.06, z), Kit.at(Kit.hex(0.02, 0.025), -0.37, Y + 0.1, z)); // prettier-ignore
    p.add('steel', Kit.at(slab(0.014, 0.014, 0.08, 0), -0.37, Y + 0.118, z + 0.025));
  }
  p.anchors.push([-0.47, Y, dims.cylinders[1]], [-0.47, Y, dims.cylinders[7]]);
}
