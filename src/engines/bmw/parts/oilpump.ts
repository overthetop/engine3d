import { chainLinks, sprocket } from '../../../modeling/chain';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec3 } from '../../../types';
import { PUMP, PUMP_DRIVE } from '../chain';
import type { BmwMoving } from '../moving';

const { z, loop } = PUMP_DRIVE;
/** Where the main pickup draws its oil, in the deep part of the pan. */
const SUMP: Vec3 = [0.1, -1.55, -1.7];

/** Pump with two stages: one feeds the engine, the other empties the front of the pan. */
export function oilpump(p: Part, moving: BmwMoving): void {
  const [x, y] = PUMP;
  const body = (from: number, to: number, r: number) => Kit.at(Kit.cyl(r, to - from, 'z', 30, 0.012), x, y, (from + to) / 2); // prettier-ignore
  p.add('diecast', body(2.58, 2.9, 0.17), body(2.3, 2.56, 0.155));
  p.add('satin', body(2.555, 2.585, 0.18));
  for (const [dx, dy] of Kit.circle(5, 0.15, 0.3))
    p.add('zinc', Kit.at(Kit.hex(0.024, 0.03, 'z'), x + dx, y + dy, 2.29));
  p.add('diecast', Kit.at(Kit.box(0.9, 0.1, 0.13, 0.02), x, y - 0.02, 2.74));
  for (const s of [-1, 1]) {
    p.add('diecast', Kit.at(Kit.box(0.1, 0.46, 0.13, 0.02), x + s * 0.88, -0.75, 2.74), Kit.at(Kit.box(0.52, 0.1, 0.13, 0.02), x + s * 0.64, y + 0.02, 2.74)); // prettier-ignore
    p.add('zinc', Kit.boltAt(0.032, 0.05, x + s * 0.88, -0.98, 2.74, Math.PI));
  }
  // Pressure control valve
  p.add('diecast', Kit.at(Kit.cyl(0.055, 0.3, 'x', 18), x + 0.2, y - 0.15, 2.7));
  p.add('bolt', Kit.at(Kit.hex(0.06, 0.04, 'x'), x + 0.36, y - 0.15, 2.7));
  const spin = turning(moving, p.addGroup(x, y), 1);
  p.mesh('forged', [Kit.at(sprocket(loop, 1, 0.03, false), 0, 0, z)], spin);
  p.mesh('bolt', [Kit.at(Kit.hex(0.05, 0.05, 'z'), 0, 0, z + 0.03)], spin);
  p.anchors.push([x, y, 2.9]);
}

/** Single chain to the oil pump, and the plastic shoe that keeps it tight. */
export function pumpchain(p: Part, moving: BmwMoving): void {
  moving.pumpChain = chainLinks(p, loop, [0], 1);
  const shoe = [-0.2, -0.38, -0.56, -0.74, -0.88].map((y, i): Vec3 => [-loop.wheels[0].r - 0.045 - [0.03, 0.008, 0, 0.008, 0.03][i], y, z]); // prettier-ignore
  p.add(
    'nylon',
    Kit.bar(shoe, 0.09, 0.03, () => [1, 0, 0]),
  );
  p.add('nylon', Kit.at(Kit.box(0.09, 0.3, 0.05, 0.012), -0.31, -0.55, z), Kit.at(Kit.cyl(0.05, 0.08, 'z', 16), -0.34, -0.74, z)); // prettier-ignore
  p.add('bolt', Kit.at(Kit.hex(0.04, 0.12, 'z'), -0.34, -0.74, z));
  p.anchors.push([0.2, -0.5, z], [-0.2, -0.5, z]);
}

/** Pipes between the pump and both ends of the pan. */
export function oilpipes(p: Part): void {
  const [x, y] = PUMP;
  // Long pipe to the main sump, short one at the front, and the pipe that carries that oil back
  p.add('satin', Kit.tube([[x - 0.06, y - 0.06, 2.3], [x - 0.08, y - 0.08, 2.1], [0, -1.08, 1.2], [0.06, -1.08, -0.4], [0.1, -1.16, -1.25], [0.1, -1.32, -1.62], SUMP], 0.075, 44, 10)); // prettier-ignore
  p.add('satin', Kit.tube([[x + 0.08, y - 0.06, 2.32], [x + 0.16, y - 0.09, 2.1], [0.3, -1.1, 1.9], [0.32, -1.18, 1.75]], 0.05, 12, 9)); // prettier-ignore
  p.add('satin', Kit.tube([[x - 0.1, y + 0.06, 2.32], [-0.22, -1.0, 2.05], [-0.3, -1.05, 1.2], [-0.3, -1.05, -0.4], [-0.34, -1.12, -1.2], [-0.42, -1.3, -1.45]], 0.04, 36, 8)); // prettier-ignore
  bell(p, SUMP, 0.21);
  bell(p, [0.32, -1.19, 1.74], 0.13);
  for (const zz of [0.9, -0.9]) p.add('forged', Kit.at(Kit.box(0.5, 0.03, 0.06, 0.006), -0.12, -1.0, zz), Kit.at(Kit.box(0.04, 0.12, 0.06, 0.006), 0.12, -1.0, zz)); // prettier-ignore
  p.anchors.push([...SUMP], [0, -1.08, 0.4]);
}

/** Mouth of a pickup with its strainer. */
function bell(p: Part, [x, y, zz]: Vec3, r: number): void {
  p.add('satin', Kit.at(Kit.lathe([[r - 0.01, -0.07], [r + 0.01, -0.065], [r, -0.03], [r * 0.45, 0.03], [r * 0.36, 0.06]], 26), x, y, zz)); // prettier-ignore
  p.add('forged', Kit.at(Kit.cyl(r - 0.01, 0.01, 'y', 26, 0), x, y - 0.064, zz));
  for (let i = -3; i <= 3; i++) {
    const reach = Math.sqrt((r - 0.015) ** 2 - ((i * r) / 4) ** 2) * 2;
    p.add('bolt', Kit.at(Kit.box(0.008, 0.008, reach, 0), x + (i * r) / 4, y - 0.072, zz), Kit.at(Kit.box(reach, 0.008, 0.008, 0), x, y - 0.072, zz + (i * r) / 4)); // prettier-ignore
  }
}
