import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { OIL_PUMP, OIL_TEETH } from '../chain';
import type { M47Moving } from '../moving';
import { SKIRT_Y } from '../shapes';

const [X, Y] = OIL_PUMP;

/** Oil pump in one casting with its frame, bolted to the block from below. */
export function oilpump(p: Part, moving: M47Moving): void {
  const put = (g: ReturnType<typeof Kit.cyl>, z: number) => Kit.at(g, X, Y, z);
  p.add('diecast', put(Kit.cyl(0.165, 0.62, 'z', 32, 0.014), 1.42), put(Kit.cyl(0.21, 0.06, 'z', 32), 1.72));
  for (const [x, y] of Kit.circle(4, 0.18, Math.PI / 4)) p.add('diecast', Kit.at(Kit.cyl(0.05, 0.1, 'z', 14), X + x, Y + y, 1.71)); // prettier-ignore
  p.add(
    'bolt',
    Kit.boltsOn(
      Kit.circle(4, 0.18, Math.PI / 4).map(([x, y]): Vec2 => [X + x, Y + y]),
      1.762,
      1,
      0.026,
    ),
  );
  // Frame: two feet on each side of the crankcase, joined to the pump by walls
  for (const z of [0.98, 1.72]) {
    const frame = Kit.poly([[-0.84, SKIRT_Y - 0.03], [-0.84, -0.7], [-0.66, -0.9], [-0.1, -1.06], [0.3, -1.06], [0.68, -0.9], [0.84, -0.7], [0.84, SKIRT_Y - 0.03], [0.73, SKIRT_Y - 0.03], [0.73, -0.62], [0.58, -0.845], [-0.58, -0.845], [-0.73, -0.62], [-0.73, SKIRT_Y - 0.03]]); // prettier-ignore
    p.add('diecast', Kit.at(Kit.ext(frame, 0.09, { bevel: 0.01 }), 0, 0, z));
    for (const s of [-1, 1]) {
      p.add('diecast', Kit.at(Kit.cyl(0.075, 0.1, 'y', 18), s * 0.785, -0.61, z));
      p.add('zinc', Kit.boltAt(0.045, 0.055, s * 0.785, -0.66, z, Math.PI));
    }
  }
  for (const [x, y] of [[-0.62, -0.87], [0.64, -0.87], [-0.3, -0.95], [0.46, -0.94]]) p.add('diecast', Kit.at(Kit.box(0.06, 0.06, 0.76, 0.01), x, y, 1.35)); // prettier-ignore
  // Pressure valve beside the pump, and the flange of the strainer behind it
  p.add('diecast', Kit.at(Kit.cyl(0.085, 0.44, 'z', 20), X + 0.24, Y - 0.05, 1.3));
  p.add('zinc', Kit.at(Kit.hex(0.065, 0.05, 'z'), X + 0.24, Y - 0.05, 1.54));
  p.add('diecast', put(Kit.ring(0.07, 0.14, 0.06, 'z', 24), 1.09));
  // Rotors: the inner one has a tooth less than the ring around it
  const inside = p.addHidden();
  const spin = turning(moving, p.addGroup(X, Y, 0, inside), OIL_TEETH.crank / OIL_TEETH.pump);
  const lobes = (count: number, r: number, depth: number) =>
    Kit.poly(Array.from({ length: count * 8 }, (_, i): Vec2 => {
      const a = (i / (count * 8)) * Math.PI * 2;
      const at = r + Math.cos(a * count) * depth;
      return [Math.cos(a) * at, Math.sin(a) * at];
    })); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.ext(lobes(6, 0.095, 0.02), 0.2, { bevel: 0 }), 0.012, 0, 1.45), Kit.at(Kit.cyl(0.035, 0.5, 'z', 14), 0, 0, 1.68)], spin); // prettier-ignore
  p.add('steel', put(Kit.cyl(0.035, 0.3, 'z', 14), 1.88));
  p.anchors.push([X, Y, 1.75], [X, Y, 1.2]);
}

/** Pipe over the tunnel to the rear end of the pan, with a strainer at its mouth. */
export function pickup(p: Part): void {
  const flange = Kit.poly(Kit.hull([[-0.14, 0, 0.045], [0.14, 0, 0.045], [0, 0, 0.1]]).filter((_, i) => i % 3 === 0)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ext(flange, 0.025, { bevel: 0.004, curve: 2 }), X, Y, 1.045));
  p.add('zinc', Kit.boltsOn([[X - 0.14, Y], [X + 0.14, Y]], 1.032, -1, 0.026)); // prettier-ignore
  const pipe = Kit.tube([[X, Y, 1.04], [X + 0.04, Y, 0.93], [0.34, -0.96, 0.78], [0.58, -0.865, 0.56], [0.6, -0.85, 0.25], [0.54, -0.88, -0.02], [0.36, -1.12, -0.28], [0.16, -1.42, -0.58], [0.1, -1.56, -0.76]], 0.075, 48, 16); // prettier-ignore
  p.add('zinc', pipe);
  p.add('zinc', Kit.at(Kit.lathe([[0.08, 0.1], [0.24, 0.04], [0.26, 0], [0.24, -0.02], [0.23, -0.01], [0, -0.01]], 34), 0.1, -1.6, -0.78)); // prettier-ignore
  for (let i = -4; i <= 4; i++) {
    const long = Math.sqrt(0.225 ** 2 - (i * 0.05) ** 2) * 2;
    p.add('steel', Kit.at(Kit.box(0.008, 0.008, long, 0), 0.1 + i * 0.05, -1.625, -0.78), Kit.at(Kit.box(long, 0.008, 0.008, 0), 0.1, -1.62, -0.78 + i * 0.05)); // prettier-ignore
  }
  // Bracket up to the stiffening plate
  p.add('zinc', Kit.bar([[0.62, -0.92, 0.1], [0.74, -0.8, 0.1], [0.78, -0.62, 0.06], [0.78, -0.55, 0]], 0.1, 0.014, () => [1, 0.2, 0]), Kit.at(Kit.box(0.1, 0.014, 0.14, 0.004), 0.75, -0.548, 0)); // prettier-ignore
  p.anchors.push([0.6, -0.85, 0.2], [0.1, -1.6, -0.78]);
}
