import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2, Vec3 } from '../../../types';
import { bevel, onAxis } from '../bevels';
import { dims, GEARS } from '../dims';
import type { TankMoving } from '../moving';
import { arc, arch, BANKS, inBank, nutsOn, quill, sideOf } from '../shapes';
import { FLOOR_Y } from './case';

const [DRIVE, FOOT, HEAD, CAM] = GEARS.bevels;
const Y = GEARS.accessoryY;
const Q = GEARS.quillZ;
const BACK: Vec3 = [0, 0, -1];
const back = ([x, y, z]: Vec3): Vec3 => [-x, -y, -z];
const shaft = (r: number, z0: number, z1: number, seg = 24) => Kit.at(Kit.cyl(r, Math.abs(z1 - z0), 'z', seg, 0.005), 0, 0, (z0 + z1) / 2); // prettier-ignore

/** Wheel on the rear end of each camshaft, and the small bevel gear above the quill shaft that turns it. */
export function camgears(p: Part, moving: TankMoving): void {
  for (const bank of BANKS) {
    const { head, way } = quill(bank);
    const [x, y] = inBank(dims.camY, 0, sideOf(bank));
    const wheel = turning(moving, p.addGroup(x, y, Q), 0.5);
    p.mesh('forged', [bevel(CAM, HEAD, [0, 0, 1], back(way), 0.06), Kit.at(Kit.ring(0.06, 0.1, 0.07, 'z', 24), 0, 0, HEAD.r + 0.02)], wheel); // prettier-ignore
    p.mesh('bolt', nutsOn(Kit.circle(4, 0.078), HEAD.r * 0.58, -1, 0.013, 0.015), wheel);
    const spin = turning(moving, p.addGroup(0, 0, 0, onAxis(p, head, back(way))), -DRIVE.r / FOOT.r);
    p.mesh('forged', [bevel(HEAD, CAM, back(way), [0, 0, 1], 0.045, true)], spin);
    p.mesh('steel', [shaft(0.07, CAM.r, CAM.r + 0.34)], spin);
    p.anchors.push(head);
  }
}

/** Shafts from the gears in the V up to the camshafts. Their splines set the timing of the valves. */
export function quillshafts(p: Part, moving: TankMoving): void {
  for (const bank of BANKS) {
    const { foot, way, length } = quill(bank);
    const spin = turning(moving, p.addGroup(0, 0, 0, onAxis(p, foot, way)), DRIVE.r / FOOT.r);
    const top = length - CAM.r - 0.36;
    p.mesh('forged', [bevel(FOOT, DRIVE, way, BACK, 0.05, true)], spin);
    p.mesh('steel', [shaft(0.095, DRIVE.r * 0.8, 0.5), shaft(0.072, 0.5, 0.62)], spin);
    // The quill itself: 24 splines at one end, 28 at the other
    p.mesh('satin', [shaft(0.055, 0.62, top)], spin);
    p.mesh('steel', [
      Kit.at(Kit.gear(0.071, 24, 0.14, { bore: 0.04, depth: 0.012, bevel: 0 }), 0, 0, 0.72),
      Kit.at(Kit.gear(0.081, 28, 0.14, { bore: 0.04, depth: 0.012, bevel: 0 }), 0, 0, top - 0.07),
    ], spin); // prettier-ignore
    const middle = foot.map((v, i) => v + way[i] * 1.1);
    p.anchors.push([middle[0], middle[1], middle[2]]);
  }
}

/** Shaft across the rear of the V, with the large gear that the crankshaft turns and the bevel gear for both camshafts. */
export function accessoryshaft(p: Part, moving: TankMoving): void {
  const spin = turning(moving, p.addGroup(0, Y, 0), 1);
  const { r, teeth } = GEARS.crank;
  const turn = Kit.meshed({ teeth }, teeth, Math.PI / 2);
  const gear = Kit.gear(r + 0.016, teeth, GEARS.width, { bore: 0.11, holes: 8, holeR: 0.11, holeAt: 0.42, depth: 0.038, bevel: 0 }); // prettier-ignore
  p.mesh('forged', [Kit.at(gear, 0, 0, GEARS.z, 0, 0, turn), Kit.at(bevel(DRIVE, FOOT, BACK, quill(0).way, 0.06), 0, 0, Q, 0, Math.PI)], spin); // prettier-ignore
  p.mesh('steel', [shaft(0.115, -3.6, -3.33, 30), shaft(0.1, -3.2, -2.9), shaft(0.085, -2.95, -2.22)], spin);
  p.add('steel', Kit.at(Kit.ring(0.115, 0.2, 0.07, 'z', 32), 0, Y, -3.575));
  p.add('forged', Kit.at(Kit.ring(0.2, 0.235, 0.06, 'z', 30), 0, Y, -3.575));
  p.anchors.push([0, Y + r, GEARS.z], [0, Y, -3.1]);
}

/** Drum that turns the injection pump's gear ahead of the engine as it runs faster, by oil pressure on vanes. */
export function advance(p: Part, moving: TankMoving): void {
  const spin = turning(moving, p.addGroup(0, Y, 0), 1);
  const { r, teeth, z, x, y } = GEARS.pump;
  const drum = (radius: number, z0: number, z1: number) => Kit.at(Kit.ring(0.09, radius, Math.abs(z1 - z0), 'z', 36), 0, 0, (z0 + z1) / 2); // prettier-ignore
  p.mesh('forged', [drum(0.255, -2.92, -2.87), drum(0.27, -2.868, -2.64), drum(0.27, -2.637, -2.47), drum(0.262, -2.3, -2.26)], spin); // prettier-ignore
  p.mesh('satin', [drum(0.268, -2.468, -2.42), drum(0.2, -2.42, -2.3)], spin);
  // Two flyweights with their springs, seen between the housings
  for (const s of [1, -1]) {
    p.mesh('steel', [Kit.at(Kit.box(0.2, 0.06, 0.06, 0.01), 0, s * 0.225, -2.36)], spin);
    p.mesh('blued', [Kit.at(Kit.coil(0.026, 0.006, 0.16, 7, 36, 3), s * 0.225, -0.08, -2.36)], spin);
  }
  p.mesh('bolt', nutsOn(Kit.circle(8, 0.225), -2.92, -1, 0.02), spin);
  p.mesh('yellow', [Kit.at(Kit.box(0.012, 0.004, 0.3, 0), 0, 0.271, -2.7)], spin); // line that shows how it was assembled
  // Equal gears: the pump turns as fast as the crankshaft
  const toPump = Math.atan2(y - Y, x);
  const gear = () => Kit.gear(r + 0.014, teeth, 0.11, { bore: 0.075, depth: 0.032, bevel: 0 });
  p.mesh('forged', [Kit.at(gear(), 0, 0, z)], spin);
  const driven = turning(moving, p.addGroup(x, y, 0), -1);
  p.mesh('forged', [Kit.at(gear(), 0, 0, z, 0, 0, Kit.meshed({ teeth }, teeth, toPump))], driven);
  p.mesh('steel', [shaft(0.075, z - 0.1, z + 0.1), shaft(0.045, z, -0.86, 18)], driven);
  p.anchors.push([0, Y + 0.27, -2.7]);
}

/** Outline of the accessory housing in front of the large gear: round the drum and the gear of the pump. */
const TUNNEL: readonly Vec2[] = Kit.hull([[0, Y, 0.33], [GEARS.pump.x, GEARS.pump.y, 0.29], [0.29, FLOOR_Y + 0.045, 0.04], [-0.29, FLOOR_Y + 0.045, 0.04]], 0, 40); // prettier-ignore

/** Aluminum housing in the V over all these gears. */
export function accessoryhousing(p: Part): void {
  const chamber = [...arc(0, Y, 0.8, -18, 198, 28), [-0.78, 1.196], [0.78, 1.196]] as Vec2[];
  p.add(
    'alu',
    Kit.at(
      Kit.ext(arch([chamber[chamber.length - 1], ...chamber.slice(0, -1)], 0.045), 0.31, { bevel: 0.008 }),
      0,
      0,
      -3.455,
    ),
  );
  const front = Kit.poly(chamber);
  front.holes.push(Kit.holeOf(Kit.inset(TUNNEL, 0.04)));
  p.add('alu', Kit.at(Kit.ext(front, 0.04, { bevel: 0 }), 0, 0, -3.31));
  const rear = Kit.poly(chamber);
  Kit.hole(rear, 0, Y, 0.236);
  p.add('alu', Kit.at(Kit.ext(rear, 0.03, { bevel: 0.006, curve: 20 }), 0, 0, -3.615));
  p.add('zinc', nutsOn(Kit.along(Kit.inset(chamber, 0.03), 0.36).filter(([, y]) => y > 1.72), -3.63, -1, 0.026)); // prettier-ignore
  p.add('alu', Kit.wall(TUNNEL, Kit.inset(TUNNEL, 0.035), -3.3, -1.97));
  const lid = Kit.poly(TUNNEL);
  Kit.hole(Kit.hole(lid, 0, Y, 0.09), GEARS.pump.x, GEARS.pump.y, 0.08);
  p.add('alu', Kit.at(Kit.ext(lid, 0.035, { bevel: 0, curve: 12 }), 0, 0, -1.98));
  for (const z of [-3.2, -2.55, -2.06]) p.add('alu', Kit.wall(Kit.inset(TUNNEL, -0.03), Kit.inset(TUNNEL, 0.01), z - 0.03, z + 0.03)); // prettier-ignore
  // Supports that lead both quill shafts out to the camshafts
  for (const bank of BANKS) {
    const { foot, way } = quill(bank);
    const sleeve = Kit.lathe([[0.098, 0.34], [0.2, 0.34], [0.2, 0.42], [0.145, 0.47], [0.125, 0.95], [0.098, 0.97], [0.098, 0.34]], 26); // prettier-ignore
    p.add('alu', Kit.aim(sleeve, foot, way));
    p.add('rubber', Kit.aim(Kit.at(Kit.ring(0.126, 0.145, 0.16, 'y', 22), 0, 1.03, 0), foot, way));
  }
  for (const s of [1, -1]) {
    p.add('alu', Kit.at(Kit.box(0.17, 0.05, 1.28, 0.012), s * 0.415, FLOOR_Y + 0.093, -2.63));
    for (const z of [-3.1, -2.75, -2.4, -2.1]) p.add('zinc', Kit.at(Kit.hex(0.03, 0.05), s * 0.44, FLOOR_Y + 0.14, z));
  }
  p.anchors.push([0, Y + 0.8, -3.45], [0, Y + 0.45, -2.5]);
}
