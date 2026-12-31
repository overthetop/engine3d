import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { TURBO } from '../shapes';

const X = -1.74;
const Z = -1.22;
/** The catalyst stands upright behind the turbine. Heights of its shell. */
const CAN = { top: 1.86, bottom: 0.96, r: 0.4 };
/** Oxygen sensors: before the turbine's outlet cone, and behind the catalyst. */
export const PROBES: readonly { at: Vec3; out: Vec3 }[] = [
  { at: [X - 0.2, 2.42, -0.82], out: [-0.8, 0.6, 0] },
  { at: [X - 0.29, 0.79, Z], out: [-1, -0.1, 0] },
];

/** Catalyst right behind the turbocharger, where it gets hot within seconds. */
export function catalyst(p: Part): void {
  const { x, y, turbine } = TURBO;
  const from = turbine - 0.3;
  p.add('satin', Kit.at(Kit.ring(0.262, 0.3, 0.06, 'z', 40), x, y, from + 0.02), Kit.at(Kit.cyl(0.02, 0.14, 'x', 8), x, y + 0.31, from + 0.02)); // prettier-ignore
  p.add('heat', Kit.tube([[x, y, from], [x, y, from - 0.22], [X + 0.02, y - 0.01, -0.86], [X, y - 0.1, -1.12], [X, y - 0.3, Z], [X, CAN.top + 0.04, Z]], 0.27, 34, 24)); // prettier-ignore
  p.add('heat', Kit.at(Kit.lathe([[0.2, -0.2], [0.24, -0.16], [CAN.r - 0.02, -0.03], [CAN.r, 0], [CAN.r, CAN.top - CAN.bottom - 0.03], [CAN.r - 0.02, CAN.top - CAN.bottom], [0.3, CAN.top - CAN.bottom + 0.08], [0.26, CAN.top - CAN.bottom + 0.12]], 48), X, CAN.bottom, Z)); // prettier-ignore
  for (const y0 of [CAN.top - 0.08, (CAN.top + CAN.bottom) / 2, CAN.bottom + 0.08]) p.add('satin', Kit.at(Kit.ring(CAN.r - 0.01, CAN.r + 0.014, 0.05, 'y', 52), X, y0, Z)); // prettier-ignore
  // Ceramic body with its channels, seen through the shell in X-ray
  const inside = p.addHidden();
  p.mesh('coating', [Kit.at(Kit.cyl(CAN.r - 0.03, 0.8, 'y', 40), X, 1.41, Z)], inside);
  for (let i = -5; i <= 5; i++) {
    const reach = Math.sqrt((CAN.r - 0.04) ** 2 - (i * 0.065) ** 2) * 2;
    p.mesh('bowl', [Kit.at(Kit.box(reach, 0.006, 0.008, 0), X, 1.812, Z + i * 0.065), Kit.at(Kit.box(0.008, 0.006, reach, 0), X + i * 0.065, 1.812, Z)], inside); // prettier-ignore
  }
  // Pipe to the rear, with a piece that can bend and the clamp
  p.add('heat', Kit.tube([[X, 0.8, Z], [X, 0.6, Z], [X, 0.32, Z - 0.05], [X, 0.12, Z - 0.22], [X, 0.04, Z - 0.5]], 0.21, 20, 24)); // prettier-ignore
  for (let i = 0; i < 9; i++) p.add('satin', Kit.at(Kit.torus(0.205, 0.026, 'z', 28, 6), X, 0.035, Z - 0.52 - i * 0.045)); // prettier-ignore
  p.add('heat', Kit.at(Kit.ring(0.185, 0.21, 0.3, 'z', 36), X, 0.035, Z - 1.03));
  p.add('zinc', Kit.at(Kit.ring(0.21, 0.235, 0.16, 'z', 36), X, 0.035, Z - 1.06));
  p.add('dark', Kit.at(Kit.cyl(0.184, 0.01, 'z', 28, 0), X, 0.035, Z - 1.15));
  for (const { at, out } of PROBES) p.add('heat', Kit.aim(Kit.cyl(0.085, 0.08, 'y', 18), at, out));
  // Bracket to the block
  p.add('forged', Kit.at(Kit.box(0.44, 0.07, 0.06, 0.012), X + 0.55, 1.3, Z + 0.3, 0, -0.5), Kit.at(Kit.box(0.06, 0.26, 0.14, 0.012), X + 0.76, 1.3, Z + 0.42)); // prettier-ignore
  p.add('zinc', Kit.boltAt(0.036, 0.05, X + 0.73, 1.38, Z + 0.42, 0, 0, Math.PI / 2), Kit.boltAt(0.036, 0.05, X + 0.73, 1.22, Z + 0.42, 0, 0, Math.PI / 2)); // prettier-ignore
  p.anchors.push([X, 1.4, Z], [X, 0.04, Z - 0.7]);
}
