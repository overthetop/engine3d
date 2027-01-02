import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import { dims, INCH } from '../dims';
import { seat, type TankMoving } from '../moving';
import { KINDS, LOBE_Z, lobeOutline } from '../rockers';
import { BANKS, CYLINDERS, inBank, nutsOn, onCylinder, sideOf, zsOf } from '../shapes';
import { BEARING_R, SLEEVE_R } from './cylinders';

/** Bearing at the drive end: 2.5 inches wide. */
const END_R = 1.25 * INCH;
/** From the last cylinder to the plane of the quill shaft. */
const END = { from: -2.98, to: -3.0 };
const axis = (bank: number) => inBank(dims.camY, 0, sideOf(bank));
/** The cylinders of the left bank stand the other way round, and so do their bearings and lobes. */
const bearingZ = (bank: number, z: number) => z + sideOf(bank) * 0.395;

/** One camshaft above each bank, with an intake and an exhaust lobe for every cylinder. */
export function camshafts(p: Part, moving: TankMoving): void {
  for (const bank of BANKS) {
    const [x, y] = axis(bank);
    const zs = zsOf(bank);
    const spin = turning(moving, p.addGroup(0, dims.camY, 0, p.banks[bank]), 0.5);
    const lobes = zs.flatMap((z, i) =>
      KINDS.map((kind) => {
        const cylinder = bank * 6 + i;
        const outline = Kit.poly(lobeOutline(cylinder, kind, 44));
        return Kit.at(Kit.ext(outline, 0.075, { bevel: 0 }), 0, 0, z + sideOf(bank) * LOBE_Z[kind]);
      }),
    );
    p.mesh('lobe', lobes, spin);
    const front = zs[0] + 0.5;
    const shaft = (r: number, z0: number, z1: number, seg = 20) => Kit.at(Kit.cyl(r, Math.abs(z1 - z0), 'z', seg, 0.004), 0, 0, (z0 + z1) / 2); // prettier-ignore
    p.mesh('satin', [shaft(0.064, front, END.from), ...zs.map((z) => shaft(BEARING_R - 0.0006, bearingZ(bank, z) - 0.05, bearingZ(bank, z) + 0.05, 24))], spin); // prettier-ignore
    p.mesh('steel', [shaft(END_R, END.from + 0.03, END.to - 0.02, 32)], spin);
    p.anchors.push([x, y, zs[1]], [x, y, zs[4]]);
  }
}

/** Split bearings that hold the camshafts between cylinder and cover. */
export function cambearings(p: Part, moving: TankMoving): void {
  const half = new Shape();
  half.absarc(0, 0, BEARING_R + 0.011, 0.03, Math.PI - 0.03, false);
  half.absarc(0, 0, BEARING_R, Math.PI - 0.03, 0.03, true);
  const shell = (turn: number) => Kit.at(Kit.ext(half, 0.085, { bevel: 0, curve: 6 }), 0, dims.camY, 0.395, 0, 0, turn); // prettier-ignore
  seat(p, moving, { bronze: [shell(0), shell(Math.PI)] });
  for (const c of CYLINDERS) p.anchors.push(onCylinder(c, dims.camY, 0, 0.395));
}

/** Rubber sleeves round the camshafts between the cylinders, each squeezed by a pair of three-cornered flanges. */
export function camsleeves(p: Part): void {
  const flange = Kit.poly(
    Kit.hull(
      Kit.circle(3, 0.245, Math.PI / 2).map(([x, y]) => [x, y, 0.045]),
      0,
      24,
    ),
  );
  Kit.hole(flange, 0, 0, SLEEVE_R);
  for (const bank of BANKS) {
    const [x, y] = [0, dims.camY];
    const zs = zsOf(bank);
    for (const [i, z] of zs.entries()) {
      if (i < 5) {
        const gap = z - 0.475;
        p.addBank(bank, 'rubber', Kit.at(Kit.ring(0.155, SLEEVE_R - 0.002, 0.1, 'z', 24, 0), x, y, gap));
        p.addBank(bank, 'satin', Kit.at(Kit.ext(flange.clone(), 0.018, { bevel: 0, curve: 6 }), x, y, gap));
        p.addBank(bank, 'zinc', Kit.circle(3, 0.245, Math.PI / 2).map(([a, b]) => Kit.at(Kit.hex(0.022, 0.052, 'z'), x + a, y + b, gap))); // prettier-ignore
        p.anchors.push([...axis(bank), gap]);
      }
    }
    // End plate on the first cylinder. That of the right bank carries the drive of the tachometer
    const end = zs[0] + 0.445;
    p.addBank(bank, 'alu', Kit.at(Kit.ext(Kit.poly(Kit.hull(Kit.circle(3, 0.2, Math.PI / 2).map(([a, b]) => [a, b, 0.055]), 0, 24)), 0.05, { bevel: 0.008, curve: 4 }), x, y, end + 0.02)); // prettier-ignore
    p.addBank(bank, 'zinc', nutsOn(Kit.circle(3, 0.2, Math.PI / 2).map(([a, b]) => [x + a, y + b] as const), end + 0.045, 1, 0.026)); // prettier-ignore
    if (!bank) p.addBank(bank, 'satin', Kit.at(Kit.cyl(0.075, 0.16, 'z', 20), x, y, end + 0.12), Kit.at(Kit.hex(0.095, 0.05, 'z'), x, y, end + 0.16)); // prettier-ignore
  }
}

/** Gear housings behind the last cylinder of each bank, with an access cover at the rear. */
export function camhousings(p: Part): void {
  for (const bank of BANKS) {
    const side = sideOf(bank);
    const [x, y] = axis(bank);
    const face = zsOf(bank)[5] - 0.475;
    const body = Kit.hull([[x, y, 0.25], [x - side * 0.3, y - 0.1, 0.16]], 0, 36); // prettier-ignore
    p.add('alu', Kit.wall(body, Kit.inset(body, 0.035), -3.46, face));
    const front = Kit.poly(body);
    Kit.hole(front, x, y, END_R + 0.012);
    p.add('alu', Kit.at(Kit.ext(front, 0.03, { bevel: 0, curve: 10 }), 0, 0, face - 0.015));
    p.add('bronze', Kit.at(Kit.ring(END_R + 0.001, END_R + 0.013, 0.05, 'z', 30, 0), x, y, -2.99));
    // Access cover through which the quill shaft is set to time the camshaft
    const cover = Kit.poly(Kit.hull([[x, y, 0.27], [x - side * 0.3, y - 0.1, 0.18]], 0, 36)); // prettier-ignore
    p.add('alu', Kit.at(Kit.ext(cover, 0.045, { bevel: 0.01 }), 0, 0, -3.485));
    const bolts = Kit.along(Kit.hull([[x, y, 0.235], [x - side * 0.3, y - 0.1, 0.145]]), 0.29); // prettier-ignore
    p.add('zinc', nutsOn(bolts, -3.508, -1, 0.026));
    p.anchors.push([x, y, -3.5]);
  }
}
