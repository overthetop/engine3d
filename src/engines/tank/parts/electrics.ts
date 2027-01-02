import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2, Vec3 } from '../../../types';
import { GEARS } from '../dims';
import type { TankMoving } from '../moving';
import { nutsOn, slab } from '../shapes';
import { CASE } from './case';

/** An idler gear and the gear of a machine beside the crankshaft's gear, at angles below the horizontal. */
function pair(side: number, teeth: number) {
  const module = GEARS.crank.r / GEARS.crank.teeth;
  const idler = { teeth: 38, r: module * 38 };
  const own = { teeth, r: module * teeth };
  const first = side > 0 ? -18 : 198;
  const second = side > 0 ? 10 : 170;
  const from = (x: number, y: number, length: number, degrees: number): Vec2 => [x + Math.cos((degrees * Math.PI) / 180) * length, y + Math.sin((degrees * Math.PI) / 180) * length]; // prettier-ignore
  const middle = from(0, 0, GEARS.crank.r + idler.r, first);
  const end = from(...middle, idler.r + own.r, second);
  const turnIdler = Kit.meshed({ teeth: GEARS.crank.teeth }, idler.teeth, (first * Math.PI) / 180);
  const turnOwn = Kit.meshed({ teeth: idler.teeth, turn: turnIdler }, teeth, (second * Math.PI) / 180);
  return { idler: { ...idler, at: middle, turn: turnIdler }, own: { ...own, at: end, turn: turnOwn } };
}
const GENERATOR = pair(1, 24);
const STARTER = pair(-1, 26);

/** Gears that link a machine on the side of the crankcase with the crankshaft. */
function drive(p: Part, moving: TankMoving, { idler, own }: ReturnType<typeof pair>): void {
  const z = GEARS.z;
  const ratio = GEARS.crank.teeth;
  const wheel = ({ r, teeth, turn }: typeof own, bore: number, holes = 0) =>
    Kit.at(Kit.gear(r + 0.016, teeth, 0.12, { bore, depth: 0.038, bevel: 0, holes, holeR: 0.05, holeAt: 0.23 }), 0, 0, z, 0, 0, turn); // prettier-ignore
  const free = turning(moving, p.addGroup(...idler.at), ratio / idler.teeth);
  p.mesh('forged', [wheel(idler, 0.14, 6)], free);
  p.add('satin', Kit.at(Kit.ring(0.06, 0.139, 0.07, 'z', 24), ...idler.at, z));
  p.add('steel', Kit.at(Kit.cyl(0.059, 0.42, 'z', 20), ...idler.at, z + 0.16));
  p.add('forged', Kit.at(Kit.ext(Kit.poly(Kit.hull([[0, 0, 0.1], [0.14, 0.04, 0.04], [-0.14, -0.04, 0.04]], 0, 24)), 0.04, { bevel: 0.006 }), ...idler.at, CASE.gearWall - 0.045)); // prettier-ignore
  p.add('zinc', nutsOn([[idler.at[0] + 0.14, idler.at[1] + 0.04], [idler.at[0] - 0.14, idler.at[1] - 0.04]], CASE.gearWall - 0.065, -1, 0.024)); // prettier-ignore
  const spin = turning(moving, p.addGroup(...own.at), -ratio / own.teeth);
  p.mesh('forged', [wheel(own, 0.07)], spin);
  p.mesh('steel', [Kit.at(Kit.cyl(0.07, 0.62, 'z', 22), 0, 0, z + 0.2)], spin);
  p.anchors.push([...idler.at, z], [...own.at, z]);
}

export const generatordrive = (p: Part, moving: TankMoving): void => drive(p, moving, GENERATOR);
/** The starter's gears always turn with the engine; a clutch in between lets the motor stand still. */
export const starterdrive = (p: Part, moving: TankMoving): void => drive(p, moving, STARTER);

const around = (p: Part, [x, y]: Vec2) => {
  const at = (g: ReturnType<typeof Kit.cyl>, z: number, dx = 0, dy = 0) => Kit.at(g, x + dx, y + dy, z);
  return { at, add: (finish: Parameters<Part['add']>[0], g: ReturnType<typeof Kit.cyl>, z: number, dx = 0, dy = 0) => p.add(finish, at(g, z, dx, dy)) }; // prettier-ignore
};

/** Brushless generator for 650 amperes at the right rear, cooled by engine oil. */
export function generator(p: Part): void {
  const { add, at } = around(p, GENERATOR.own.at);
  add('alu', Kit.ring(0.08, 0.3, 0.1, 'z', 40), -2.97);
  add('zinc', Kit.ring(0.33, 0.43, 0.06, 'z', 48), -2.86);
  add('alu', Kit.ring(0.08, 0.36, 0.1, 'z', 48), -2.89);
  p.add('alu', at(Kit.lathe([[0, -0.66], [0.3, -0.66], [0.37, -0.6], [0.39, -0.48], [0.4, 0.5], [0.37, 0.62], [0.26, 0.7], [0, 0.7]], 52, 'z'), -2.17)); // prettier-ignore
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    add('alu', Kit.at(slab(0.05, 0.025, 0.8), Math.cos(a) * 0.405, Math.sin(a) * 0.405, 0, 0, 0, a), -2.15);
  }
  p.add('bolt', nutsOn(Kit.circle(6, 0.3).map(([a, b]): Vec2 => [GENERATOR.own.at[0] + a, GENERATOR.own.at[1] + b]), -1.5, 1, 0.024)); // prettier-ignore
  // Oil in and out, and the terminal box on the outside
  for (const dy of [0.12, -0.12]) add('brass', Kit.hex(0.045, 0.1, 'z'), -1.44, -0.05, dy);
  add('black', Kit.box(0.14, 0.28, 0.42, 0.02), -1.8, 0.43, 0.06);
  for (const dz of [0.1, -0.1]) add('copper', Kit.hex(0.035, 0.07, 'x'), -1.8 + dz, 0.53, 0.08);
  // Cradle on the oil pan
  const [x, y] = GENERATOR.own.at;
  p.add('forged', Kit.at(Kit.ring(0.41, 0.45, 0.16, 'z', 40), x, y, -1.95));
  p.add('forged', Kit.at(Kit.box(0.1, 0.42, 0.16, 0.012), x - 0.22, y - 0.55, -1.95, 0, 0, -0.5), Kit.at(Kit.box(0.3, 0.05, 0.3, 0.01), 1.24, -0.93, -1.95)); // prettier-ignore
  p.add('copper', Kit.bar([[x + 0.1, y - 0.44, -1.72], [x - 0.1, y - 0.6, -1.7], [1.25, -0.85, -1.72], [1.13, -0.9, -1.72]], 0.07, 0.014, () => [0, -1, 0.1])); // prettier-ignore
  p.label(['GENERATOR', '28 V  650 A'], 0.34, 0.16, [x + 0.43, y - 0.17, -2.2, 0, Math.PI / 2, 0], { background: '#191a1c', color: '#d9dadc' }); // prettier-ignore
  p.anchors.push([x + 0.4, y, -2.1]);
}

/** Starter for 24 volts at the left rear, with its solenoid on top. */
export function starter(p: Part): void {
  const { add, at } = around(p, STARTER.own.at);
  add('alu', Kit.ring(0.08, 0.3, 0.09, 'z', 40), -2.975);
  p.add('alu', at(Kit.lathe([[0.08, -0.28], [0.27, -0.28], [0.27, -0.24], [0.2, -0.2], [0.24, 0.1], [0.28, 0.16], [0.28, 0.24], [0.08, 0.24]], 44, 'z'), -2.64)); // prettier-ignore
  add('pan', Kit.cyl(0.275, 0.98, 'z', 48), -1.91);
  add('alu', Kit.cyl(0.27, 0.12, 'z', 44), -1.36);
  add('bolt', Kit.hex(0.04, 0.05, 'z'), -1.28);
  for (const a of [0.8, 2.4, 3.9, 5.5]) add('bolt', Kit.hex(0.02, 0.03, 'z'), -1.285, Math.cos(a) * 0.2, Math.sin(a) * 0.2); // prettier-ignore
  add('pan', Kit.cyl(0.115, 0.56, 'z', 30), -2.02, -0.3, 0.27);
  add('black', Kit.cyl(0.112, 0.08, 'z', 30), -1.7, -0.3, 0.27);
  for (const [dx, dy] of [
    [-0.35, 0.31],
    [-0.25, 0.23],
  ])
    add('copper', Kit.hex(0.028, 0.1, 'z'), -1.63, dx, dy);
  // Support with its strap, bolted to the oil pan
  const [x, y] = STARTER.own.at;
  p.add('forged', Kit.at(Kit.ring(0.28, 0.305, 0.12, 'z', 40), x, y, -1.62));
  p.add('forged', Kit.at(Kit.box(0.08, 0.56, 0.14, 0.012), x + 0.22, y - 0.44, -1.62, 0, 0, 0.5), Kit.at(Kit.box(0.26, 0.05, 0.28, 0.01), -1.24, -0.93, -1.62)); // prettier-ignore
  p.add('copper', Kit.bar([[x - 0.05, y - 0.3, -1.4], [x + 0.12, y - 0.48, -1.38], [-1.26, -0.84, -1.38], [-1.13, -0.9, -1.38]], 0.07, 0.014, () => [0, -1, 0.1])); // prettier-ignore
  p.label(['STARTER', '24 V'], 0.3, 0.16, [x - 0.28, y - 0.07, -1.95, 0, -Math.PI / 2, 0], { background: '#191a1c', color: '#d9dadc' }); // prettier-ignore
  p.anchors.push([x - 0.28, y, -1.9]);
}

/** Tube in the V with nozzles for the agent of the vehicle's fixed fire extinguisher. */
export function fireextinguisher(p: Part): void {
  const way: Vec3[] = [[-0.72, 2.24, 3.2], [-0.72, 2.24, 2.95], [-0.79, 2.16, 2.3], [-0.82, 2.1, 1], [-0.82, 2.1, -1], [-0.8, 2.14, -2.0], [-0.74, 2.3, -2.5]]; // prettier-ignore
  p.add('red', Kit.tube(way, 0.035, 34, 8));
  for (const z of [1.9, 0.5, -0.5, -1.9]) {
    p.add('brass', Kit.aim(Kit.hex(0.045, 0.07), [-0.81, 2.14, z], [0.2, 1, 0]));
    p.anchors.push([-0.81, 2.15, z]);
  }
  p.add('zinc', Kit.at(Kit.hex(0.055, 0.09, 'z'), -0.72, 2.24, 3.14));
  for (const z of [1.0, -1.0]) p.add('zinc', Kit.at(Kit.box(0.14, 0.03, 0.06, 0.006), -0.74, 2.05, z));
}
