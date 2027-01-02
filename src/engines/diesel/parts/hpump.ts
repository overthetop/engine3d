import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec3 } from '../../../types';
import { HP_PUMP } from '../drives';
import type { DieselMoving } from '../moving';
import { HALF } from '../shapes';

const [X, Y] = HP_PUMP;
/** Middle of the cam and its plunger. */
const Z = 1.44;
/** Where the lines leave the pump: to the rail, from the tank, and back to it. */
export const PUMP_PORTS = {
  high: [X - 0.06, Y + 0.5, 1.22],
  supply: [X + 0.16, Y + 0.3, 1.16],
  back: [X + 0.06, Y + 0.26, 1.02],
} satisfies Record<string, Vec3>;
/** Valve that meters the fuel, on top of the pump beside the plunger. */
export const METERING = [X + 0.27, Y + 0.14, Z - 0.02] as const;

/** High-pressure pump with one plunger over a cam, in a bracket on the front of the engine. */
export function hpump(p: Part, moving: DieselMoving): void {
  const put = (g: ReturnType<typeof Kit.cyl>, z = Z) => Kit.at(g, X, Y, z);
  p.add('diecast', put(Kit.lathe([[0, -0.42], [0.15, -0.42], [0.19, -0.38], [0.22, -0.3], [0.24, -0.24], [0.24, 0.24], [0.2, 0.3], [0.17, 0.44], [0.14, 0.58], [0, 0.58]], 42, 'z'))); // prettier-ignore
  // Head with the plunger, and the bolts that hold it
  p.add('diecast', Kit.at(Kit.cyl(0.17, 0.2, 'y', 30), X, Y + 0.26, Z));
  p.add('forged', Kit.loft([{ y: Y + 0.34, w: 0.36, d: 0.38, r: 0.08, x: X, z: Z }, { y: Y + 0.42, w: 0.36, d: 0.38, r: 0.08, x: X, z: Z }, { y: Y + 0.45, w: 0.24, d: 0.26, r: 0.07, x: X, z: Z }, { y: Y + 0.52, w: 0.22, d: 0.24, r: 0.07, x: X, z: Z }])); // prettier-ignore
  for (const [dx, dz] of Kit.circle(4, 0.19, Math.PI / 4)) p.add('zinc', Kit.boltAt(0.03, 0.04, X + dx, Y + 0.42, Z + dz)); // prettier-ignore
  const [hx, hy, hz] = PUMP_PORTS.high;
  p.add('forged', Kit.at(Kit.box(0.1, 0.1, 0.16, 0.02), hx, hy - 0.06, hz + 0.05));
  p.add('satin', Kit.at(Kit.cyl(0.036, 0.1, 'y', 14), hx, hy, hz));
  for (const [x, y, z] of [PUMP_PORTS.supply, PUMP_PORTS.back]) p.add('satin', Kit.at(Kit.cyl(0.036, 0.22, 'y', 14), x, y - 0.06, z)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.box(0.34, 0.22, 0.2, 0.03), X + 0.08, Y + 0.1, 1.12));
  // Metering valve, held by two small bolts
  const [mx, my, mz] = METERING;
  p.add('diecast', Kit.at(Kit.cyl(0.1, 0.12, 'x', 24), mx - 0.06, my, mz));
  p.add('zinc', Kit.at(Kit.cyl(0.075, 0.16, 'x', 24), mx + 0.06, my, mz));
  p.add('black', Kit.at(Kit.cyl(0.08, 0.08, 'x', 24), mx + 0.16, my, mz));
  for (const s of [-1, 1]) p.add('zinc', Kit.at(Kit.hex(0.024, 0.03, 'x'), mx + 0.015, my + s * 0.1, mz));
  // Bracket: a ring behind the belt, with arms to the block and the head
  const plate = Kit.poly(Kit.hull([[X, Y, 0.3], [0.56, 2.56, 0.09], [0.56, 3.12, 0.09], [1.05, 2.3, 0.1]]).filter((_, i) => i % 2 === 0)); // prettier-ignore
  Kit.hole(plate, X, Y, 0.16);
  Kit.hole(plate, 0.9, 2.82, 0.12);
  p.add('diecast', Kit.at(Kit.ext(plate, 0.08, { bevel: 0.014, curve: 20 }), 0, 0, HALF + 0.05));
  p.add('zinc', Kit.boltsOn([[0.56, 2.56], [0.56, 3.12], [0.62, 2.3]], HALF + 0.092, 1, 0.045)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(3, 0.235, 0.5)) p.add('zinc', Kit.at(Kit.hex(0.034, 0.03, 'z'), X + dx, Y + dy, HALF + 0.1)); // prettier-ignore
  const inside = p.addHidden();
  p.mesh('steel', [Kit.at(Kit.cyl(0.04, 0.24, 'y', 14), X, Y + 0.27, Z), Kit.at(Kit.cyl(0.05, 0.14, 'z', 18), X, Y + 0.16, Z)], inside); // prettier-ignore
  p.mesh('satin', [Kit.at(Kit.coil(0.075, 0.012, 0.14, 5, 40, 5), X, Y + 0.2, Z)], inside);
  const spin = turning(moving, p.addGroup(X, Y), 1);
  p.mesh('steel', [Kit.at(Kit.cyl(0.07, 1.1, 'z', 22), 0, 0, 1.78), Kit.at(Kit.cyl(0.1, 0.16, 'z', 30), 0, 0, Z)], spin); // prettier-ignore
  p.anchors.push([X, Y, Z]);
}
