import type { BufferGeometry } from 'three';
import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { dims, GEARS, INCH } from '../dims';
import type { TankMoving } from '../moving';
import { arc, mirrored, nutsOn, slab } from '../shapes';
import { CASE, RAIL_Y } from './case';

/** Where a throw points at phase 0, counterclockwise from +X. */
const throwAngle = (i: number) => (90 - dims.bankDeg + dims.tdcOffset[i]) * RAD;
/** Flange that carries the accessory drive gear. */
const FLANGE_R = 4.874 * INCH;
/** Middle of the damper, and plane of the flywheel's bolts. */
const DAMPER_Z = 3.36;
const FLYWHEEL_Z = -3.9;

/** Crankshaft: six throws 120° apart, seven main journals, and flanges for the damper, the gear and the flywheel. */
export function crank(p: Part, moving: TankMoving): void {
  const spin = turning(moving, p.addGroup(), -1);
  const webs: BufferGeometry[] = [];
  const steel: BufferGeometry[] = [];
  const dark: BufferGeometry[] = [];
  dims.throws.forEach((z, i) => {
    const angle = throwAngle(i);
    const [x, y] = [Math.cos(angle) * dims.crankR, Math.sin(angle) * dims.crankR];
    for (const s of [-1, 1]) {
      webs.push(Kit.at(Kit.ext(webShape(), 0.116, { bevel: 0.014, curve: 8 }), 0, 0, z + s * 0.2585, 0, 0, angle));
      dark.push(Kit.at(Kit.cyl(0.07, 0.004, 'z', 14, 0), x, y, z + s * 0.317));
    }
    steel.push(Kit.at(Kit.cyl(dims.crankpinR, 0.4, 'z', 36, 0), x, y, z));
    for (const s of [-1, 1]) {
      const hole = angle + 1.1 * s;
      dark.push(Kit.at(Kit.cyl(0.02, 0.006, 'x', 8, 0), x + Math.cos(hole) * 0.237, y + Math.sin(hole) * 0.237, z + s * 0.1, 0, 0, hole)); // prettier-ignore
    }
  });
  for (const z of dims.mains) steel.push(Kit.at(Kit.cyl(dims.journalR, 0.32, 'z', 40, 0), 0, 0, z));
  const shaft = (r: number, z0: number, z1: number) => Kit.at(Kit.cyl(r, Math.abs(z1 - z0), 'z', 40), 0, 0, (z0 + z1) / 2); // prettier-ignore
  steel.push(
    shaft(0.36, 3.01, 3.2),
    shaft(2.125 * INCH, 3.2, 3.5),
    shaft(0.3, -3.01, -3.36),
    shaft(FLANGE_R, -3.36, -3.44),
    shaft(0.424, -3.44, -3.84),
    shaft(0.2, -3.84, -3.98),
  );
  for (const [x, y] of Kit.circle(9, 0.33)) dark.push(Kit.at(Kit.cyl(0.03, 0.004, 'z', 10, 0), x, y, -3.842));
  p.mesh('forged', webs, spin);
  p.mesh('steel', steel, spin);
  p.mesh('dark', dark, spin);
  p.anchors.push([0, 0, 3.1], [0, 0, -3.3]);
}

/** Crank web with its counterweight, throw along +X. */
function webShape() {
  return Kit.poly([
    ...arc(dims.crankR, 0, 0.305, -80, 80, 14),
    [0.1, 0.37],
    ...arc(0, 0, 0.68, 112, 248, 14),
    [0.1, -0.37],
  ]);
}

/** Vibration damper: a sealed steel case, full of oil, with a heavy ring inside. */
export function damper(p: Part, moving: TankMoving): void {
  const spin = turning(moving, p.addGroup(0, 0, DAMPER_Z), -1);
  const r = 0.76;
  p.mesh(
    'forged',
    [
      Kit.lathe([[2.126 * INCH, -0.06], [0.4, -0.06], [0.44, -0.125], [r - 0.02, -0.125], [r, -0.105], [r, 0.105], [r - 0.02, 0.125], [0.44, 0.125], [0.4, 0.04], [2.126 * INCH, 0.04], [2.126 * INCH, -0.06]], 56, 'z'), // prettier-ignore
    ],
    spin,
  );
  for (const s of [1, -1]) p.mesh('satin', [Kit.at(Kit.ring(0.68, 0.7, 0.01, 'z', 48, 0), 0, 0, s * 0.126)], spin);
  const plate = Kit.ext(Kit.poly([...arc(0, 0, 0.64, 65, 115, 10), ...arc(0, 0, 0.53, 115, 65, 10)]), 0.008, { bevel: 0 }); // prettier-ignore
  p.mesh('brass', [Kit.at(plate, 0, 0, 0.128)], spin);
  p.mesh('bolt', nutsOn(Kit.circle(9, 0.335), 0.04, 1, 0.034, 0.05), spin);
  p.anchors.push([0, 0.7, DAMPER_Z + 0.12]);
}

/** Gear bolted to the crankshaft's flange. It drives the accessories, the oil pump, the generator, and is turned by the starter. */
export function accessorygear(p: Part, moving: TankMoving): void {
  const spin = turning(moving, p.addGroup(0, 0, GEARS.z), -1);
  const { r, teeth } = GEARS.crank;
  p.mesh('forged', [Kit.gear(r + 0.016, teeth, GEARS.width, { bore: FLANGE_R + 0.0005, depth: 0.038, bevel: 0 })], spin); // prettier-ignore
  p.mesh('satin', [Kit.at(Kit.ring(0.43, FLANGE_R + 0.01, 0.045, 'z', 60), 0, 0, 0.033 - 0.075)], spin);
  p.mesh('bolt', nutsOn(Kit.circle(12, 0.54), -0.064, -1, 0.03, 0.035), spin);
  p.mesh('dark', [Kit.at(Kit.cyl(0.012, 0.004, 'z', 8, 0), 0, -r + 0.06, -GEARS.width / 2)], spin);
  p.anchors.push([0, r, GEARS.z], [0, -r, GEARS.z]);
}

/** Plain steel flywheel, and the spur gear in its middle that turns the accessories of the transmission. */
export function flywheel(p: Part, moving: TankMoving): void {
  const spin = turning(moving, p.addGroup(0, 0, FLYWHEEL_Z), -1);
  const r = 1.27;
  p.mesh(
    'forged',
    [
      Kit.lathe([[0.201, -0.09], [0.52, -0.09], [0.62, -0.03], [0.9, -0.03], [0.98, -0.2], [r - 0.02, -0.2], [r, -0.18], [r, 0.04], [r - 0.02, 0.06], [0.201, 0.06], [0.201, -0.09]], 72, 'z'), // prettier-ignore
    ],
    spin,
  );
  p.mesh('satin', [Kit.at(Kit.ring(1.0, 1.24, 0.012, 'z', 72, 0), 0, 0, -0.203)], spin);
  const gear = Kit.gear(0.26, 31, 0.2, { bore: 0.15, depth: 0.036 });
  p.mesh('steel', [Kit.at(gear, 0, 0, -0.24), Kit.at(Kit.ring(0.15, 0.43, 0.05, 'z', 48), 0, 0, -0.115)], spin);
  p.mesh('bolt', nutsOn(Kit.circle(9, 0.34), -0.14, -1, 0.034, 0.045), spin);
  p.mesh('dark', Kit.circle(3, 0.72).map(([x, y]) => Kit.at(Kit.cyl(0.03, 0.006, 'z', 10, 0), x, y, -0.031)), spin); // prettier-ignore
  p.anchors.push([0, 1.2, FLYWHEEL_Z - 0.2], [1.1, 0, FLYWHEEL_Z - 0.2]);
}

/** Cast ring between crankcase and transmission, with the eye that lifts the rear of the engine. */
export function adapter(p: Part): void {
  const outline = mirrored([...arc(0, 0, 1.5, -58, 22, 20), [1.1, 0.86], [0.86, 1.12], [0.5, 1.6], [0, 1.6]]);
  const shape = Kit.poly(outline);
  const opening = (outer: Vec2[]) => shape.holes.push(Kit.holeOf(outer));
  opening(arc(0, 0, 0.82, 0, 360, 48).slice(0, -1));
  p.add('case', Kit.at(Kit.ext(shape, 0.06, { bevel: 0.01, curve: 8 }), 0, 0, CASE.rear - 0.045));
  // The rim round the flywheel, and its flange with the holes for the transmission
  const open = -3.72;
  p.add('case', Kit.lathe([[1.32, -4.3], [1.5, -4.3], [1.5, -4.22], [1.4, -4.18], [1.38, open], [1.3, open], [1.3, -4.28], [1.32, -4.3]], 64, 'z')); // prettier-ignore
  p.add('dark', Kit.circle(20, 1.45, 0.1).map(([x, y]) => Kit.at(Kit.cyl(0.024, 0.004, 'z', 8, 0), x, y, -4.301))); // prettier-ignore
  p.add('bolt', nutsOn(Kit.along([...Kit.inset(CHAMBER_EDGE, 0)], 0.42), CASE.rear - 0.076, -1, 0.032, 0.045));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.26;
    p.add('case', Kit.at(slab(0.1, 0.04, 0.42), Math.cos(a) * 1.43, Math.sin(a) * 1.43, -3.95, 0, 0, a));
  }
  // Lifting eye and the pointer that reads the marks on the flywheel
  const eye = Kit.poly([[-0.2, 1.3], [0.2, 1.3], [0.12, 1.78], ...arc(0, 1.82, 0.13, 0, 180, 10), [-0.12, 1.78]]);
  Kit.hole(eye, 0, 1.82, 0.065);
  p.add('forged', Kit.at(Kit.ext(eye, 0.07, { bevel: 0.01 }), 0, 0, CASE.rear - 0.11));
  p.add('bolt', nutsOn([[-0.11, 1.4], [0.11, 1.4]], CASE.rear - 0.145, -1)); // prettier-ignore
  p.add('brass', Kit.at(Kit.box(0.03, 0.16, 0.02, 0.003), 0.3, 1.29, -4.16));
  p.anchors.push([1.45, 0, -4.2], [-1.45, 0, -4.2], [0, 1.45, -4.2]);
}

/** Row of nuts that hold the adapter to the crankcase. */
const CHAMBER_EDGE: readonly Vec2[] = mirrored([
  [1.08, RAIL_Y + 0.04],
  [1.1, -0.3],
  [1.1, 0.3],
  [0.97, 0.56],
  [0.765, 0.91],
]);
