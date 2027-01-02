import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2, Vec3 } from '../../../types';
import { bevel, onAxis } from '../bevels';
import { GEARS } from '../dims';
import type { TankMoving } from '../moving';
import { slab } from '../shapes';
import { FLOOR_Y } from './case';

const [DRIVE, DRIVEN] = GEARS.fan;
const Y = GEARS.accessoryY;
const UP: Vec3 = [0, 1, 0];
/** The drive gears sit behind the upright shafts, so that both fans turn the same way. */
const BACK: Vec3 = [0, 0, -1];
/** Heights: the bowl of the clutch on top of a tower, the fan, and the deck round it. */
export const FAN = { bowl: 3.02, lid: 3.24, y: 3.72, deck: 3.62, top: 4.06, r: 1.4 };

/** Shafts from the accessory drive to both fans, each with a pair of bevel gears that doubles the speed. */
export function fanshafts(p: Part, moving: TankMoving): void {
  const along = turning(moving, p.addGroup(0, Y, 0), 1);
  const shaft = (r: number, z0: number, z1: number) => Kit.at(Kit.cyl(r, z1 - z0, 'z', 20, 0.004), 0, 0, (z0 + z1) / 2);
  p.mesh('steel', [shaft(0.07, -2.24, -1.2), shaft(0.05, -1.2, 1.1), shaft(0.07, 1.1, 1.72)], along);
  for (const z of GEARS.fanZ) {
    const wheel = bevel(DRIVE, DRIVEN, BACK, UP, 0.07);
    p.mesh('forged', [Kit.at(wheel, 0, 0, z, 0, Math.PI), Kit.at(Kit.ring(0.07, 0.13, 0.05, 'z', 24), 0, 0, z - DRIVEN.r - 0.02)], along); // prettier-ignore
    const up = turning(moving, p.addGroup(0, 0, 0, onAxis(p, [0, Y, z], UP)), 2);
    p.mesh('forged', [bevel(DRIVEN, DRIVE, UP, BACK, 0.04, true)], up);
    p.mesh('steel', [Kit.at(Kit.cyl(0.075, 0.26, 'z', 24), 0, 0, DRIVE.r + 0.13), Kit.at(Kit.cyl(0.055, 1.12, 'z', 20), 0, 0, 1.0)], up); // prettier-ignore
    for (const [h, inner, outer] of [
      [DRIVE.r + 0.06, 0.075, 0.17],
      [DRIVE.r + 0.22, 0.075, 0.158],
    ]) {
      p.add('satin', Kit.at(Kit.ring(inner, outer, 0.06, 'y', 28), 0, Y + h, z));
    }
    p.anchors.push([0, Y + 0.3, z]);
  }
}

const turned = (points: Vec2[], seg: number, z: number) => Kit.at(Kit.lathe(points, seg), 0, 0, z);

/** Two towers in the V, each with the bevel gears of a fan, and the tube between them. */
export function fantowers(p: Part): void {
  for (const z of GEARS.fanZ) {
    const foot = Kit.loft(
      [
        { y: FLOOR_Y + 0.02, w: 0.72, d: 0.8, r: 0.06 },
        { y: 1.5, w: 0.78, d: 0.8, r: 0.1 },
        { y: 1.95, w: 0.74, d: 0.76, r: 0.14 },
      ],
      { capBottom: false },
    );
    p.add('alu', Kit.at(foot, 0, 0, z), Kit.at(Kit.box(0.94, 0.05, 0.92, 0.012), 0, FLOOR_Y + 0.093, z));
    p.add('alu', turned([[0.3, 1.93], [0.33, 1.95], [0.25, 2.1], [0.2, 2.4], [0.24, 2.72], [0.4, 2.92], [0.54, 3.0], [0.6, FAN.bowl], [0.6, FAN.bowl + 0.05], [0.52, FAN.bowl + 0.05], [0.5, FAN.bowl], [0.38, 2.95], [0.2, 2.72], [0.1, 2.68]], 36, z)); // prettier-ignore
    for (const a of [0.78, 2.35, 3.92, 5.5]) p.add('alu', Kit.at(Kit.at(slab(0.26, 0.9, 0.035), 0.27, 2.35, 0), 0, 0, z, 0, a)); // prettier-ignore
    for (const [x, d] of [[0.425, 0.36], [-0.425, 0.36], [0.425, -0.36], [-0.425, -0.36], [0.425, 0], [-0.425, 0]]) p.add('zinc', Kit.at(Kit.hex(0.032, 0.06), x, FLOOR_Y + 0.14, z + d)); // prettier-ignore
    for (const [x, d] of Kit.circle(16, 0.56)) p.add('zinc', Kit.at(Kit.hex(0.026, 0.04), x, FAN.bowl + 0.1, z + d));
    p.anchors.push([0, 2.3, z]);
  }
  const [front, rear] = GEARS.fanZ;
  p.add('satin', Kit.at(Kit.ring(0.075, 0.095, front - rear - 0.8, 'z', 24), 0, Y, 0));
  for (const s of [1, -1]) {
    p.add('rubber', Kit.at(Kit.ring(0.096, 0.125, 0.14, 'z', 24), 0, Y, s * 0.94));
    for (const d of [-0.045, 0.045]) p.add('zinc', Kit.at(Kit.ring(0.124, 0.134, 0.02, 'z', 24, 0), 0, Y, s * 0.94 + d)); // prettier-ignore
  }
}

/** Friction clutch in the bowl of each tower. It lets the fan slip while the engine changes speed quickly. */
export function fanclutches(p: Part, moving: TankMoving): void {
  for (const z of GEARS.fanZ) {
    const at = FAN.bowl + 0.05;
    p.add('alu', turned([[0.16, at + 0.17], [0.34, at + 0.15], [0.47, at + 0.06], [0.6, at + 0.03], [0.6, at], [0.5, at], [0.46, at + 0.03], [0.33, at + 0.12], [0.16, at + 0.13], [0.16, at + 0.17]], 36, z)); // prettier-ignore
    // Seal housing on top, held by six screws
    p.add('case', turned([[0.075, at + 0.17], [0.27, at + 0.17], [0.27, at + 0.2], [0.17, at + 0.215], [0.15, at + 0.27], [0.075, at + 0.27], [0.075, at + 0.17]], 28, z)); // prettier-ignore
    p.add(
      'bolt',
      Kit.circle(6, 0.23).map(([x, d]) => Kit.at(Kit.hex(0.024, 0.03), x, at + 0.215, z + d)),
    );
    const spin = turning(moving, p.addHidden(p.addGroup(0, 0, z)), 2, 'y');
    const disk = (r0: number, r1: number, y: number) => Kit.at(Kit.ring(r0, r1, 0.02, 'y', 32, 0), 0, y, 0);
    p.mesh('friction', [disk(0.26, 0.43, at - 0.03), disk(0.26, 0.43, at + 0.03)], spin);
    p.mesh('steel', [disk(0.24, 0.45, at - 0.055), disk(0.24, 0.45, at), disk(0.24, 0.45, at + 0.055), disk(0.05, 0.3, at - 0.08)], spin); // prettier-ignore
    const shaft = turning(moving, p.addGroup(0, 0, z), 2, 'y');
    p.mesh('steel', [Kit.at(Kit.cyl(0.07, 0.62, 'y', 24), 0, at + 0.38, 0), Kit.at(Kit.cyl(0.035, 0.13, 'y', 14), 0, at + 0.75, 0)], shaft); // prettier-ignore
    p.anchors.push([0, at + 0.1, z + 0.4]);
  }
}

/** Two cast fans that draw the air through the coolers and past the cylinders, and blow it out at the top. */
export function fans(p: Part, moving: TankMoving): void {
  for (const z of GEARS.fanZ) {
    const spin = turning(moving, p.addGroup(0, FAN.y, z), 2, 'y');
    const blades: BufferGeometry[] = Array.from({ length: 22 }, (_, i) => {
      const blade = Kit.ext(Kit.poly([[0.8, -0.1], [FAN.r - 0.012, -0.135], [FAN.r, 0.105], [0.8, 0.1]]), 0.02, { bevel: 0.006 }); // prettier-ignore
      // Lies flat around the x axis first, then takes its pitch
      return blade.rotateX(Math.PI / 2 - 0.75).rotateY((i / 22) * Math.PI * 2);
    });
    p.mesh('alu', [Kit.lathe([[0.075, -0.06], [0.16, -0.06], [0.2, -0.03], [0.62, -0.05], [0.66, -0.1], [0.84, -0.1], [0.85, 0.06], [0.82, 0.08], [0.62, 0.03], [0.24, 0.02], [0.17, 0.05], [0.075, 0.05], [0.075, -0.06]], 44), ...blades], spin); // prettier-ignore
    p.mesh(
      'bolt',
      Kit.circle(16, 0.53).map(([x, d]) => Kit.at(Kit.hex(0.026, 0.04), x, 0.045, d)),
      spin,
    );
    p.mesh('zinc', [Kit.at(Kit.ring(0.04, 0.1, 0.014, 'y', 22), 0, 0.058, 0), Kit.at(Kit.hex(0.065, 0.08), 0, 0.105, 0)], spin); // prettier-ignore
    p.anchors.push([0, FAN.y + 0.1, z]);
  }
}

/** Rings with a close gap round the tips of the blades, bolted to the deck and to each other. */
export function fanhousings(p: Part): void {
  const r = FAN.r + 0.02;
  const half = 1.497;
  const cut = 0.56;
  const outline: Vec2[] = [[half, -half + cut], [half, half - cut], [half - cut, half], [-half + cut, half], [-half, half - cut], [-half, -half + cut], [-half + cut, -half], [half - cut, -half]]; // prettier-ignore
  for (const z of GEARS.fanZ) {
    const plate = Kit.poly(outline);
    Kit.hole(plate, 0, 0, r);
    p.add('olive', Kit.at(Kit.plan(plate, FAN.deck + 0.004, FAN.deck + 0.034, { bevel: 0.006, curve: 28 }), 0, 0, z));
    p.add('olive', turned([[r, FAN.deck - 0.02], [r + 0.022, FAN.deck - 0.02], [r + 0.022, 3.86], [r + 0.06, 3.86], [r + 0.06, 3.885], [r, 3.885], [r, FAN.deck - 0.02]], 64, z)); // prettier-ignore
    for (const a of [0.25, 0.75, 1.25, 1.75].map((t) => t * Math.PI)) p.add('zinc', Kit.at(Kit.hex(0.032, 0.04), Math.cos(a) * 1.57, FAN.deck + 0.054, z + Math.sin(a) * 1.57)); // prettier-ignore
    p.anchors.push([0, FAN.deck + 0.2, z + Math.sign(z) * r]);
  }
}

/** Fixed vanes above the fans, which straighten the air that leaves. */
export function fanvanes(p: Part): void {
  for (const z of GEARS.fanZ) {
    const [low, high] = [3.895, FAN.top];
    const ring = (r0: number, r1: number, y0: number, y1: number, seg: number) => Kit.at(Kit.ring(r0, r1, y1 - y0, 'y', seg, 0.004), 0, (y0 + y1) / 2, z); // prettier-ignore
    p.add('olive', ring(1.455, 1.48, low, high, 64), ring(0.66, 0.685, low + 0.02, high, 40), turned([[0, high - 0.02], [0.66, high - 0.03], [0.67, high], [0.6, high + 0.015], [0, high + 0.03]], 36, z)); // prettier-ignore
    for (let i = 0; i < 48; i++) {
      const vane = slab(0.77, 0.13, 0.01, 0, 0.01).rotateX(0.45).translate(1.07, 0, 0);
      p.add('olive', Kit.at(vane, 0, (low + high) / 2, z, 0, (i / 48) * Math.PI * 2));
    }
    for (const [x, d] of Kit.circle(8, 1.5, 0.39)) p.add('zinc', Kit.at(Kit.hex(0.026, 0.03), x, 3.905, z + d));
    p.anchors.push([0, high, z], [1.1, high, z]);
  }
}
