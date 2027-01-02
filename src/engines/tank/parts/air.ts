import type { Group } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2, Vec3 } from '../../../types';
import type { TankMoving } from '../moving';
import { BANKS, inBank, sideOf, zsOf } from '../shapes';
import { PORT } from './cylinders';

/** Middle of a turbocharger, and how far its two wheels are from the middle of the engine. */
export const TURBO = { y: 2.85, z: -3.55, turbine: 4.02, bearing: 4.38, compressor: 4.78 };
/** Box that spreads the air to the six cylinders of a bank, and the tube with the flame heater behind it. */
export const PLENUM = { x: 2.66, y: 0.84, half: 0.52 };
export const HEATER = { x: 3.0, y: 1.0, z: -1.05 };
/** Plug at the front of the coil that fires a heater's spark plug. */
const COIL = { x: 2.72, y: 1.12, z: 0.3 };

/** Cast pipes from a box in the middle to the six cylinders of each bank. */
export function intakemanifolds(p: Part): void {
  for (const bank of BANKS) {
    const s = sideOf(bank);
    const at = (up: number, out: number, z: number): Vec3 => [...inBank(up, out, s), z];
    p.addBank(bank, 'alu', Kit.at(Kit.ext(Kit.rect(0.42, 0.4, 0.12), PLENUM.half * 2, { bevel: 0.03, curve: 5 }), s * PLENUM.x, PLENUM.y, 0)); // prettier-ignore
    for (const z of zsOf(bank)) {
      const dir = Math.sign(z);
      const near = Math.abs(z) < 0.7;
      const inlet: Vec3 = [s * PLENUM.x, PLENUM.y + 0.02, near ? z : dir * (PLENUM.half - 0.04)];
      const points: Vec3[] = near
        ? [at(PORT.up, PORT.out + 0.03, z), at(PORT.up, PORT.out + 0.2, z), inlet]
        : [at(PORT.up, PORT.out + 0.03, z), at(PORT.up, PORT.out + 0.24, z), [s * (PLENUM.x - 0.03), PLENUM.y + 0.06, z - dir * 0.22], [s * PLENUM.x, PLENUM.y + 0.02, z - dir * 0.42], inlet]; // prettier-ignore
      p.addBank(bank, 'alu', Kit.tube(points, 0.125, near ? 5 : 15, 12));
      const flange = Kit.ext(Kit.hole(Kit.rect(0.38, 0.38, 0.1), 0, 0, 0.12), 0.045, { bevel: 0, curve: 5 });
      const [x, y] = inBank(PORT.up, PORT.out + 0.026, s);
      p.addBank(bank, 'alu', Kit.at(flange.rotateY(Math.PI / 2), x, y, z, 0, 0, -s * Math.PI / 4)); // prettier-ignore
      for (const [u, d] of [[0.145, 0.145], [0.145, -0.145], [-0.145, 0]]) p.addBank(bank, 'zinc', Kit.aim(Kit.hex(0.028, 0.05), [...inBank(PORT.up + u, PORT.out + 0.07, s), z + d], [s, -1, 0])); // prettier-ignore
      p.anchors.push([x, y, z]);
    }
    // Inlet at the rear of the box
    p.addBank(bank, 'alu', Kit.tube([[s * PLENUM.x, PLENUM.y + 0.02, -0.2], [s * (PLENUM.x + 0.14), PLENUM.y + 0.06, -0.4], [s * HEATER.x, HEATER.y, -0.56], [s * HEATER.x, HEATER.y, -0.64]], 0.185, 9, 20)); // prettier-ignore
  }
}

/** Elbows and hoses from the turbochargers forward to the manifolds. */
export function intaketubes(p: Part): void {
  for (const bank of BANKS) {
    const s = sideOf(bank);
    const pipe = (finish: Finish, r: number, points: Vec3[], steps = 24) => p.addBank(bank, finish, Kit.tube(points.map(([x, y, z]): Vec3 => [s * x, y, z]), r, steps, 18)); // prettier-ignore
    const z = TURBO.z + 0.4;
    pipe('alu', 0.18, [[TURBO.compressor, 2.32, z], [TURBO.compressor - 0.02, 2.0, z + 0.02], [4.5, 1.62, -2.96], [4.1, 1.36, -2.72], [3.74, 1.22, -2.5]], 20); // prettier-ignore
    pipe('rubber', 0.205, [[3.86, 1.27, -2.57], [3.5, 1.13, -2.33], [3.24, 1.05, -2.02], [3.02, 1.0, -1.66], [3.0, 1.0, -1.5]], 16); // prettier-ignore
    for (const [a, b] of [[[3.76, 1.228, -2.51], [1, 0.38, -0.67]], [[3.0, 1.0, -1.56], [0, 0, 1]]] as [Vec3, Vec3][]) p.addBank(bank, 'zinc', Kit.aim(Kit.ring(0.206, 0.216, 0.05, 'y', 30, 0), [s * a[0], a[1], a[2]], [s * b[0], b[1], b[2]])); // prettier-ignore
    p.addBank(bank, 'zinc', Kit.at(Kit.ring(0.17, 0.25, 0.04, 'y', 30), s * TURBO.compressor, 2.33, z));
    p.anchors.push([s * 4.1, 1.36, -2.72], [s * 3.24, 1.05, -2.02]);
  }
}

/** Tubes in which a burner warms the air for a cold start, one in front of each manifold. */
export function heaters(p: Part): void {
  const { x, y, z } = HEATER;
  for (const bank of BANKS) {
    const s = sideOf(bank);
    const at = (g: ReturnType<typeof Kit.cyl>, dy: number, dz: number, dx = 0) =>
      Kit.at(g, s * (x + dx), y + dy, z + dz);
    p.addBank(
      bank,
      'alu',
      at(Kit.ring(0.17, 0.19, 0.82, 'z', 32), 0, 0),
      at(Kit.ring(0.17, 0.25, 0.04, 'z', 32), 0, 0.4),
    );
    p.addBank(
      bank,
      'zinc',
      Kit.circle(8, 0.222).map(([a, b]) => Kit.at(Kit.hex(0.02, 0.03, 'z'), s * x + a, y + b, z + 0.37)),
    );
    p.addBank(bank, 'alu', at(Kit.loft([{ y: 0.15, w: 0.34, d: 0.34, r: 0.05 }, { y: 0.24, w: 0.32, d: 0.32, r: 0.05 }, { y: 0.34, w: 0.18, d: 0.2, r: 0.05 }]), 0, 0)); // prettier-ignore
    p.addBank(bank, 'zinc', [[0.13, 0.13], [-0.13, 0.13], [0.13, -0.13], [-0.13, -0.13]].map(([a, b]) => at(Kit.hex(0.024, 0.035), 0.255, b, a))); // prettier-ignore
    // Spark plug on the outside, nozzle with its filter toward the front
    p.addBank(bank, 'steel', Kit.aim(Kit.cyl(0.036, 0.2, 'y', 16), [s * (x + 0.14), y + 0.36, z - 0.05], [s, 0.9, 0]));
    p.addBank(
      bank,
      'porcelain',
      Kit.aim(Kit.cyl(0.024, 0.14, 'y', 14), [s * (x + 0.24), y + 0.45, z - 0.05], [s, 0.9, 0]),
    );
    p.addBank(bank, 'brass', at(Kit.hex(0.05, 0.1), 0.38, 0.02), at(Kit.hex(0.032, 0.12, 'z'), 0.4, 0.13));
    p.addBank(bank, 'copper', Kit.tube([[s * x, y + 0.4, z + 0.18], [s * (x + 0.02), y + 0.42, z + 0.4], [s * (x + 0.06), y + 0.5, z + 0.8], [s * (x + 0.04), 1.66, z + 1.3]], 0.018, 24, 7)); // prettier-ignore
    // Ignition coil clamped to the box of the manifold, and its lead to the spark plug
    const coil = (g: ReturnType<typeof Kit.cyl>, dz: number) => Kit.at(g, s * COIL.x, COIL.y, COIL.z + dz);
    p.addBank(bank, 'olive', coil(Kit.cyl(0.075, 0.34, 'z', 20), -0.17));
    p.addBank(bank, 'zinc', coil(Kit.ring(0.076, 0.086, 0.04, 'z', 20, 0), -0.08), coil(Kit.ring(0.076, 0.086, 0.04, 'z', 20, 0), -0.26)); // prettier-ignore
    p.addBank(bank, 'rubber', Kit.tube([[s * COIL.x, COIL.y, COIL.z - 0.34], [s * COIL.x, COIL.y + 0.06, COIL.z - 0.56], [s * (x + 0.12), y + 0.5, z + 0.26], [s * (x + 0.34), y + 0.58, z + 0.04], [s * (x + 0.28), y + 0.486, z - 0.05]], 0.02, 20, 6)); // prettier-ignore
    p.anchors.push([s * x, y + 0.3, z]);
  }
}

const COMPRESSOR: Vec2[] = [[0.27, 0.5], [0.33, 0.5], [0.33, 0.46], [0.29, 0.44], [0.285, 0.22], [0.36, 0.1], [0.47, 0.04], [0.5, -0.06], [0.44, -0.14], [0.12, -0.16], [0.12, -0.12], [0.34, -0.09], [0.3, 0.06], [0.24, 0.16], [0.24, 0.42], [0.27, 0.5]]; // prettier-ignore
const TURBINE: Vec2[] = [[0.18, -0.42], [0.25, -0.42], [0.25, -0.38], [0.215, -0.36], [0.21, -0.2], [0.34, -0.12], [0.42, 0], [0.38, 0.12], [0.12, 0.14], [0.12, 0.1], [0.3, 0.08], [0.25, -0.06], [0.18, -0.16], [0.18, -0.42]]; // prettier-ignore

/** Two turbochargers at the rear corners, each fed by two pipes of three cylinders. */
export function turbos(p: Part, moving: TankMoving): void {
  const { y, z } = TURBO;
  for (const bank of BANKS) {
    const s = sideOf(bank);
    const round = (finish: Finish, x: number, points: Vec2[], seg = 30) => {
      const outline = s > 0 ? points : points.map(([r, h]): Vec2 => [r, -h]).reverse();
      p.addBank(bank, finish, Kit.at(Kit.lathe(outline, seg, 'x'), s * x, y, z));
    };
    p.addBank(
      bank,
      'alu',
      Kit.at(Kit.volute(0.36, 0.06, 0.18, 0.44, 32, 10).rotateX(Math.PI / 2), s * TURBO.compressor, y, z),
    );
    round('alu', TURBO.compressor, COMPRESSOR);
    p.addBank(
      bank,
      'heat',
      Kit.at(Kit.volute(0.32, 0.07, 0.185, 0.3, 32, 10).rotateX(-Math.PI / 2), s * TURBO.turbine, y, z),
    );
    round('heat', TURBO.turbine, TURBINE);
    round('forged', TURBO.bearing, [[0.1, -0.24], [0.33, -0.24], [0.33, -0.19], [0.19, -0.12], [0.18, 0.1], [0.34, 0.17], [0.34, 0.25], [0.1, 0.25], [0.1, -0.24]]); // prettier-ignore
    p.addBank(bank, 'zinc', Kit.at(Kit.ring(0.43, 0.475, 0.05, 'x', 36), s * (TURBO.compressor - 0.16), y, z));
    for (const [a, b] of Kit.circle(12, 0.3)) p.addBank(bank, 'bolt', Kit.at(Kit.hex(0.022, 0.03, 'x'), s * (TURBO.bearing - 0.18), y + a, z + b)); // prettier-ignore
    // Inlet: from the scroll up and toward the middle, where a flange takes both exhaust pipes
    const neck = z - 0.478;
    p.addBank(bank, 'heat', Kit.tube([[s * TURBO.turbine, y + 0.26, neck], [s * (TURBO.turbine - 0.02), y + 0.42, neck], [s * (TURBO.turbine - 0.14), y + 0.55, neck + 0.02], [s * (TURBO.turbine - 0.36), y + 0.57, neck + 0.04], [s * 3.5, y + 0.57, neck + 0.05]], 0.19, 16, 16)); // prettier-ignore
    p.addBank(bank, 'heat', Kit.at(Kit.ext(Kit.rect(0.34, 0.66, 0.06), 0.05, { bevel: 0.01 }).rotateY(Math.PI / 2), s * 3.5, y + 0.57, neck + 0.05)); // prettier-ignore
    // Base and oil drain
    p.addBank(bank, 'forged', Kit.at(Kit.box(0.34, 0.5, 0.06, 0.012), s * TURBO.bearing, y - 0.4, z + 0.05), Kit.at(Kit.box(0.5, 0.06, 0.42, 0.012), s * TURBO.bearing, y - 0.68, z + 0.05)); // prettier-ignore
    for (const [a, b] of [[0.18, 0.14], [-0.18, 0.14], [0.18, -0.14], [-0.18, -0.14]]) p.addBank(bank, 'zinc', Kit.at(Kit.hex(0.035, 0.05), s * TURBO.bearing + a, y - 0.625, z + 0.05 + b)); // prettier-ignore
    p.addBank(bank, 'satin', Kit.tube([[s * TURBO.bearing, y - 0.16, z - 0.04], [s * TURBO.bearing, y - 0.5, z - 0.12], [s * 4.2, 1.9, z - 0.1], [s * 3.5, 1.66, z + 0.15], [s * 2.9, 1.5, -3.15], [s * 2.62, 1.38, -2.9]], 0.05, 24, 8)); // prettier-ignore
    p.addBank(bank, 'rubber', Kit.tube([[s * 3.7, 1.72, z + 0.06], [s * 3.5, 1.66, z + 0.15], [s * 3.3, 1.61, z + 0.23]], 0.068, 8, 12)); // prettier-ignore
    p.addBank(bank, 'brass', Kit.at(Kit.hex(0.05, 0.14), s * TURBO.bearing, y + 0.24, z));
    wheel(p, moving, 'steel', s * (TURBO.compressor - 0.07), 0.285, s);
    wheel(p, moving, 'bronze', s * (TURBO.turbine + 0.04), 0.24, -s);
    p.anchors.push([s * TURBO.compressor, y, z], [s * TURBO.turbine, y, z]);
  }
}

/** A wheel with curved blades. dir points out of the housing. */
function wheel(p: Part, moving: TankMoving, finish: Finish, x: number, r: number, dir: number): Group {
  const spin = turning(moving, p.addGroup(x, TURBO.y, TURBO.z, p.banks[x > 0 ? 0 : 1]), 9, 'x');
  const hub = Kit.lathe([[0, -0.07], [r * 0.95, -0.07], [r * 0.4, 0], [r * 0.22, 0.1], [0, 0.13]], 24); // prettier-ignore
  const blades = Array.from({ length: 14 }, (_, i) =>
    Kit.ext(
      Kit.poly([
        [r * 0.18, -0.06],
        [r * 0.95, -0.06],
        [r * 0.78, 0.09],
        [r * 0.18, 0.1],
      ]),
      0.01,
      { bevel: 0 },
    ) // prettier-ignore
      .rotateX(0.35)
      .rotateY((i / 14) * Math.PI * 2),
  );
  p.mesh(finish, [hub, ...blades].map((g) => g.rotateZ((-dir * Math.PI) / 2)), spin); // prettier-ignore
  return spin;
}
