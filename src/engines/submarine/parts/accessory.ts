import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims, shafts } from '../dims';
import { type SubmarineMoving, turning } from '../moving';
import { boltRing, bolts, edge, slab } from '../shapes';

const { driveGear, pumpGear, idlerGear, accessoryZ: Z } = dims;
const DRIVEN = driveGear.teeth / pumpGear.teeth;
const TOOTH = { depth: 0.026, bevel: 0 };
const WIDTH = 0.085;
/** Direction from one shaft to another. */
const toward = ([x0, y0]: readonly number[], [x1, y1]: readonly number[]) => Math.atan2(y1 - y0, x1 - x0);

/** Gear on a pump shaft, turned to mesh with the one on the crankshaft. */
export const pumpPinion = (at: readonly number[]): BufferGeometry =>
  Kit.at(Kit.gear(pumpGear.r, pumpGear.teeth, WIDTH, { bore: 0.04, ...TOOTH, holes: 5, holeR: 0.03, holeAt: 0.105 }), 0, 0, Z, 0, 0, Kit.meshed({ teeth: driveGear.teeth }, pumpGear.teeth, toward([0, 0], at))); // prettier-ignore

/** Flexible gear at the control end: springs between its rim and its hub keep the shakes of the crankshaft from the pumps. */
export function drivegear(p: Part, moving: SubmarineMoving): void {
  const spin = turning(moving, p.addGroup(), 'lower', -1);
  const rim = Kit.gear(driveGear.r, driveGear.teeth, WIDTH, { bore: 0.285, ...TOOTH });
  p.mesh('satin', [Kit.at(rim, 0, 0, Z), Kit.at(Kit.ring(0.131, 0.2, 0.14, 'z', 32), 0, 0, Z)], spin);
  // Hub with six arms, each between two springs that press against lugs of the rim
  const arms = Kit.circle(6, 0.235).map(([x, y]) => Kit.at(slab(0.09, 0.03, 0.07, 0), x, y, Z, 0, 0, Math.atan2(y, x))); // prettier-ignore
  const lugs = Kit.circle(6, 0.262, Math.PI / 6).map(([x, y]) => Kit.at(slab(0.06, 0.034, 0.07, 0), x, y, Z, 0, 0, Math.atan2(y, x))); // prettier-ignore
  const coils = Array.from({ length: 12 }, (_, i) => {
    const a = ((i + 0.5) / 12) * Math.PI * 2;
    const along: Vec3 = [-Math.sin(a), Math.cos(a), 0];
    return Kit.aim(Kit.coil(0.024, 0.0055, 0.082, 3.5, 24, 3), [Math.cos(a) * 0.243 - along[0] * 0.041, Math.sin(a) * 0.243 - along[1] * 0.041, Z], along); // prettier-ignore
  });
  p.mesh('forged', [...arms, ...lugs, Kit.at(Kit.ring(0.2, 0.33, 0.016, 'z', 40), 0, 0, Z - 0.05)], spin);
  p.mesh('zinc', coils, spin);
  p.mesh('bolt', [...boltRing(6, 0.166, [0, 0, Z + 0.07], 1, 0.018), ...boltRing(6, 0.305, [0, 0, Z + 0.043], 1, 0.011)], spin); // prettier-ignore
  // Two tapped holes for the puller
  p.mesh('dark', [0.5, 0.5 + Math.PI].map((a) => Kit.at(Kit.cyl(0.013, 0.003, 'z', 10, 0), Math.cos(a) * 0.166, Math.sin(a) * 0.166, Z + 0.071)), spin); // prettier-ignore
  p.anchors.push([0, 0.3, Z + 0.05]);
}

/** Torsional vibration damper behind the drive gear: loose weights that swing against the vibration of the shaft. */
export function damper(p: Part, moving: SubmarineMoving): void {
  const z = Z - 0.27;
  const spin = turning(moving, p.addGroup(), 'lower', -1);
  p.mesh('forged', [Kit.at(Kit.ring(0.131, 0.42, 0.045, 'z', 48), 0, 0, z), Kit.at(Kit.ring(0.131, 0.22, 0.13, 'z', 32), 0, 0, z)], spin); // prettier-ignore
  const weights = Kit.circle(6, 0.4, Math.PI / 6).map(([x, y]) => {
    const g = Kit.ext(Kit.rect(0.15, 0.32, 0.06), 0.13, { bevel: 0.01, curve: 4 });
    return Kit.at(g, x, y, z, 0, 0, Math.atan2(y, x));
  });
  p.mesh('satin', weights, spin);
  const pins = Kit.circle(6, 0.4, Math.PI / 6).flatMap(([x, y]) => [-0.09, 0.09].map((o) => Kit.at(Kit.cyl(0.03, 0.15, 'z', 12, 0), x - (y / 0.4) * o, y + (x / 0.4) * o, z))); // prettier-ignore
  p.mesh('steel', pins, spin);
  p.mesh('bolt', boltRing(8, 0.185, [0, 0, z + 0.065], 1, 0.016), spin);
  p.anchors.push([0, 0.42, z]);
}

/** Gear above the crankshaft that drives the oil pump, and through bevel gears the upright shaft of the governor. */
export function governordrive(p: Part, moving: SubmarineMoving): void {
  const [x, y] = shafts.oil;
  const spin = turning(moving, p.addGroup(x, y), 'lower', DRIVEN);
  const bz = 4.87;
  const gear = (r: number) => Kit.gear(r, 20, 0.04, { bore: 0.02, depth: 0.014, bevel: 0.003 });
  p.mesh('satin', [pumpPinion(shafts.oil), Kit.at(gear(0.07), 0, 0, bz - 0.065)], spin);
  p.mesh('steel', [Kit.at(Kit.cyl(0.04, 0.5, 'z', 20), 0, 0, 4.75)], spin);
  const upright = turning(moving, p.addGroup(x, y, bz), 'lower', DRIVEN, 'y');
  p.mesh('satin', [Kit.at(gear(0.07), 0, 0.065, 0, Math.PI / 2)], upright);
  p.mesh('steel', [Kit.at(Kit.cyl(0.02, 0.42, 'y', 8, 0), 0, 0.26, 0)], upright);
  p.add('case', Kit.at(Kit.ring(0.041, 0.09, 0.1, 'z', 28), x, y, 4.59), Kit.at(slab(0.5, 0.12, 0.04, 0.008), x, y, 4.56), Kit.at(Kit.ring(0.022, 0.05, 0.1, 'y', 20), x, 0.86, bz), Kit.at(slab(0.3, 0.03, 0.06, 0.005), x, 0.84, bz)); // prettier-ignore
  p.anchors.push([x, y + 0.1, Z + 0.05]);
}

/** Fuel supply pump with its idler gear: it lifts the fuel from the tank to the injection pumps. */
export function fuelpump(p: Part, moving: SubmarineMoving): void {
  const contact = toward([0, 0], shafts.idler);
  const idlerTurn = Kit.meshed({ teeth: driveGear.teeth }, idlerGear.teeth, contact);
  const idler = turning(moving, p.addGroup(...shafts.idler), 'lower', driveGear.teeth / idlerGear.teeth);
  p.mesh('satin', [Kit.at(Kit.gear(idlerGear.r, idlerGear.teeth, WIDTH, { bore: 0.035, ...TOOTH }), 0, 0, Z, 0, 0, idlerTurn)], idler); // prettier-ignore
  p.add('steel', Kit.at(Kit.cyl(0.035, 0.32, 'z', 12, 0), ...shafts.idler, Z - 0.02));
  p.add('zinc', Kit.at(Kit.hex(0.036, 0.03, 'z'), ...shafts.idler, Z + 0.1));
  p.add('case', Kit.at(Kit.ring(0.03, 0.08, 0.05, 'z', 20), ...shafts.idler, Z - 0.16));
  const spin = turning(moving, p.addGroup(...shafts.fuel), 'lower', -DRIVEN);
  const turn = Kit.meshed({ teeth: idlerGear.teeth, turn: idlerTurn }, pumpGear.teeth, toward(shafts.idler, shafts.fuel)); // prettier-ignore
  p.mesh('satin', [Kit.at(Kit.gear(pumpGear.r, pumpGear.teeth, WIDTH, { bore: 0.02, ...TOOTH, holes: 5, holeR: 0.03, holeAt: 0.105 }), 0, 0, Z, 0, 0, turn)], spin); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.cyl(0.024, 0.5, 'z', 8, 0), 0, 0, 4.86)], spin);
  // Body on the face of the cover
  const [x, y] = shafts.fuel;
  p.add('case', Kit.at(Kit.ring(0.03, 0.1, 0.03, 'z', 24), x, y, 5.035));
  const body = (w: number, h: number, depth: number, z: number) => Kit.at(Kit.ext(Kit.rect(w, h, h * 0.42), depth, { bevel: 0.006, curve: 6 }), x - 0.03, y, z); // prettier-ignore
  p.add('iron', body(0.22, 0.15, 0.035, 5.07), body(0.2, 0.13, 0.08, 5.125), body(0.22, 0.15, 0.03, 5.18));
  p.add('bolt', ...bolts(edge(0.19, 0.12, 0.05, 0.1, x - 0.03, y).map(([a, b]): Vec3 => [a, b, 5.195]), [0, 0, 1], 0.011)); // prettier-ignore
  p.add('brass', Kit.at(Kit.hex(0.03, 0.05), x - 0.03, y + 0.09, 5.125), Kit.at(Kit.hex(0.03, 0.05), x - 0.03, y - 0.09, 5.125)); // prettier-ignore
  p.add('copper', Kit.tube([[x - 0.03, y + 0.1, 5.125], [x - 0.03, y + 0.24, 5.125], [x - 0.05, y + 0.5, 5.1], [x - 0.105, y + 0.62, 5.0], [x - 0.109, y + 0.7, 4.9], [x - 0.109, y + 0.9, 4.86]], 0.018, 20, 9)); // prettier-ignore
  p.add('copper', Kit.tube([[x - 0.03, y - 0.1, 5.125], [x - 0.04, y - 0.2, 5.125], [x - 0.12, y - 0.3, 5.125], [x - 0.3, y - 0.33, 5.125]], 0.02, 14, 9)); // prettier-ignore
  p.add('brass', Kit.at(Kit.ring(0.014, 0.045, 0.02, 'x', 16), x - 0.3, y - 0.33, 5.125));
  p.anchors.push([x - 0.03, y, 5.2]);
}

/** Twin fuel filter on the front cover. One side can be cleaned while the other works. */
export function fuelfilter(p: Part): void {
  const [x, z] = [-0.43, 4.86];
  const head: Vec2[] = [[0, 1.5], [0.1, 1.5], [0.1, 1.53], [0.075, 1.56], [0, 1.565]]; // prettier-ignore
  for (const o of [-0.115, 0.115]) {
    p.add('enamel', Kit.at(Kit.lathe([[0, 1.15], [0.07, 1.15], [0.088, 1.17], [0.088, 1.49], [0.1, 1.5]], 26), x + o, 0, z)); // prettier-ignore
    p.add('case', Kit.at(Kit.lathe(head, 26), x + o, 0, z));
    p.add('zinc', Kit.at(Kit.hex(0.024, 0.035), x + o, 1.58, z));
    p.add('brass', Kit.at(Kit.hex(0.018, 0.03), x + o, 1.14, z));
  }
  p.add('case', Kit.at(slab(0.34, 0.07, 0.07, 0.01), x, 1.44, z - 0.1), Kit.at(slab(0.24, 0.16, 0.05, 0.01), x, 1.42, z - 0.16)); // prettier-ignore
  p.add('brass', Kit.at(Kit.cyl(0.026, 0.07, 'y', 12, 0), x, 1.51, z - 0.1));
  p.add('satin', Kit.at(slab(0.014, 0.014, 0.15, 0), x, 1.55, z - 0.06));
  p.add('copper', Kit.tube([[x + 0.13, 1.45, z - 0.11], [x + 0.16, 1.46, z - 0.11], [x + 0.18, 1.52, z - 0.13], [x + 0.18, 1.78, z - 0.14], [x + 0.18, 1.86, z - 0.16], [x + 0.18, 1.88, z - 0.2]], 0.018, 22, 9)); // prettier-ignore
  p.anchors.push([x, 1.35, z + 0.09]);
}
