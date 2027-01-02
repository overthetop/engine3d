/* The pump for oil and vacuum in the pan, its belt, and the cover with the front seal of the crankshaft. */
import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { beltBand, toothedWheel } from '../../../modeling/toothed-belt';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { OIL_DRIVE, OIL_PUMP, OIL_TEETH } from '../drives';
import type { DieselMoving } from '../moving';
import { HALF, SKIRT_Y } from '../shapes';

const [X, Y] = OIL_PUMP;
const { loop: LOOP, z: Z, width: WIDTH } = OIL_DRIVE;
const RATIO = OIL_TEETH.crank / OIL_TEETH.pump;
/** Joint between the housing and the lid of the vane pump. */
const LID_Z = 1.84;

const put = (g: BufferGeometry, z: number) => Kit.at(g, X, Y, z);

/** Housing with the vane pump for oil in front and the vacuum pump behind it, and the strainer below. */
export function oilpump(p: Part, moving: DieselMoving): void {
  inner(p, moving);
  const outline = Kit.hull([[0, 0, 0.3], [-0.42, 0.05, 0.14], [0.31, 0.1, 0.11], [-0.1, -0.22, 0.16]]).filter((_, i) => i % 2 === 0); // prettier-ignore
  const wall = Kit.poly(outline);
  wall.holes.push(Kit.holeOf(Kit.circle(36, 0.235)));
  p.add('diecast', put(Kit.ext(wall, 0.3, { bevel: 0.01, curve: 14 }), LID_Z - 0.15));
  p.add('diecast', put(Kit.ext(Kit.poly(outline), 0.04, { bevel: 0.006 }), LID_Z - 0.31));
  // Body and lid of the vacuum pump
  p.add('diecast', put(Kit.cyl(0.24, 0.42, 'z', 36, 0.012), 1.32), put(Kit.cyl(0.28, 0.06, 'z', 36), 1.1));
  p.add(
    'zinc',
    Kit.boltsOn(
      Kit.circle(4, 0.235, 0.4).map(([x, y]): Vec2 => [X + x, Y + y]),
      1.07,
      -1,
      0.026,
    ),
  );
  // Arms up to the block
  for (const [x, z] of [
    [-0.36, 1.78],
    [0.36, 1.78],
    [0.48, 1.2],
  ]) {
    // prettier-ignore
    p.add('diecast', Kit.at(Kit.cyl(0.07, 0.36, 'y', 18), X + x, -0.71, z), Kit.at(Kit.box(Math.abs(x) * 0.8, 0.1, 0.1, 0.02), X + x * 0.6, -0.86, z)); // prettier-ignore
    p.add('zinc', Kit.boltAt(0.045, 0.055, X + x, -0.89, z, Math.PI));
  }
  // Strainer in the shape of a funnel, deep in the pan
  p.add('filter', Kit.at(Kit.loft([{ y: -1.5, w: 0.44, d: 0.34, r: 0.12 }, { y: -1.44, w: 0.44, d: 0.34, r: 0.12 }, { y: -1.1, w: 0.2, d: 0.2, r: 0.08, x: 0.1 }]), -0.14, 0, 1.56)); // prettier-ignore
  p.add('black', Kit.at(Kit.box(0.46, 0.05, 0.36, 0.02), -0.14, -1.52, 1.56));
  p.anchors.push([X, Y, 1.4], [-0.14, -1.45, 1.56]);
}

/** Rotor with vanes in a ring that swivels, its spring, the piston, the vane for vacuum, and the lid in front. */
function inner(p: Part, moving: DieselMoving): void {
  const hidden = p.addHidden();
  const z = LID_Z - 0.13;
  // The ring stands off center while the pump delivers much
  p.mesh('satin', [Kit.at(Kit.ring(0.185, 0.222, 0.2, 'z', 44), X + 0.012, Y, z)], hidden);
  p.mesh('satin', [Kit.at(Kit.box(0.09, 0.05, 0.2, 0.01), X - 0.25, Y - 0.06, z)], hidden);
  p.mesh('steel', [Kit.at(Kit.coil(0.045, 0.011, 0.2, 7, 60, 6), X - 0.27, Y - 0.27, z)], hidden);
  p.mesh('steel', [Kit.at(Kit.cyl(0.05, 0.26, 'x', 20), X + 0.24, Y + 0.17, z - 0.03)], hidden);
  const spin = turning(moving, p.addGroup(X, Y, 0, hidden), RATIO);
  p.mesh('steel', [Kit.at(Kit.ring(0.05, 0.15, 0.2, 'z', 30), 0, 0, z), Kit.at(Kit.cyl(0.05, 0.95, 'z', 18), 0, 0, 1.58)], spin); // prettier-ignore
  p.mesh('nickel', Kit.circle(7, 0.155).map(([x, y]) => Kit.at(Kit.box(0.052, 0.014, 0.19, 0.002), x, y, z, 0, 0, Math.atan2(y, x))), spin); // prettier-ignore
  // Rotor of the vacuum pump with its single vane
  p.mesh('steel', [Kit.at(Kit.cyl(0.13, 0.3, 'z', 30), 0, 0, 1.32)], spin);
  p.mesh('black', [Kit.at(Kit.box(0.4, 0.03, 0.29, 0.006), 0, 0, 1.32)], spin);
  // Lid in front
  const lid = Kit.poly(Kit.hull([[0, 0, 0.29], [-0.4, 0.05, 0.12], [0.3, 0.1, 0.1]]).filter((_, i) => i % 2 === 0)); // prettier-ignore
  Kit.hole(lid, 0, 0, 0.06);
  p.add('satin', put(Kit.ext(lid, 0.03, { bevel: 0.004 }), LID_Z + 0.02));
  p.add('zinc', Kit.boltsOn([[-0.44, 0.06], [-0.28, -0.1], [-0.2, 0.22], [0.33, 0.12], [0.2, -0.2], [0.22, 0.23]].map(([x, y]): Vec2 => [X + x, Y + y]), LID_Z + 0.034, 1, 0.024)); // prettier-ignore
}

/** Small toothed belt for the pump, with both of its wheels. It runs in oil. */
export function oilbelt(p: Part, moving: DieselMoving): void {
  moving.oilTeeth = beltBand(p, LOOP, Z, WIDTH);
  const crank = turning(moving, p.addGroup(), 1);
  p.mesh('satin', [Kit.at(toothedWheel(LOOP, 0, WIDTH + 0.01, 0.172), 0, 0, Z)], crank);
  const pump = turning(moving, p.addGroup(X, Y), RATIO);
  const wheel = Kit.poly(Kit.circle(40, 0.245));
  for (const [x, y] of Kit.circle(8, 0.16)) Kit.hole(wheel, x, y, 0.03);
  p.mesh('black', [Kit.at(toothedWheel(LOOP, 1, WIDTH + 0.01, 0.235), 0, 0, Z), Kit.at(Kit.ext(wheel, 0.05, { bevel: 0.006, curve: 8 }), 0, 0, Z)], pump); // prettier-ignore
  p.mesh('zinc', [Kit.at(Kit.hex(0.06, 0.05, 'z'), 0, 0, Z + 0.04)], pump);
  p.anchors.push([0.3, -0.5, Z], [X, Y, Z]);
}

/** Cover over the belt of the oil pump. The front seal of the crankshaft is part of it. */
export function frontcover(p: Part): void {
  const front = 2.1;
  const half: Vec2[] = [
    [0.82, SKIRT_Y + 0.01],
    [0.82, -0.2],
    [0.62, 0.06],
    [0.52, 0.4],
    [0.28, 0.52],
  ];
  const outer = [...half, ...half.map(([x, y]): Vec2 => [-x, y]).reverse()];
  const inside = Kit.inset(outer, 0.05).map(([x, y]): Vec2 => [x, y < SKIRT_Y + 0.08 ? SKIRT_Y + 0.01 : y]);
  // The wall is open at the bottom, where the belt runs down into the pan
  const wall = Kit.poly([...outer, ...inside.toReversed()]);
  p.add('diecast', Kit.at(Kit.ext(wall, front - HALF - 0.03, { bevel: 0 }), 0, 0, (front + HALF - 0.03) / 2));
  const face = Kit.poly(outer);
  Kit.hole(face, 0, 0, 0.24);
  p.add('diecast', Kit.at(Kit.ext(face, 0.03, { bevel: 0.01, curve: 24 }), 0, 0, front - 0.016));
  p.add('rubber', Kit.at(Kit.ring(0.172, 0.215, 0.04, 'z', 40), 0, 0, front - 0.02));
  p.add('steel', Kit.at(Kit.ring(0.213, 0.242, 0.045, 'z', 40), 0, 0, front - 0.018));
  const bolts: Vec2[] = [[0.74, -0.42], [0.74, -0.2], [0.56, 0.12], [0.44, 0.38]]; // prettier-ignore
  const all = [...bolts, ...bolts.map(([x, y]): Vec2 => [-x, y])];
  for (const [x, y] of all) p.add('diecast', Kit.at(Kit.cyl(0.055, front - HALF - 0.01, 'z', 16), x, y, (front + HALF) / 2)); // prettier-ignore
  p.add('zinc', Kit.boltsOn(all, front - 0.004, 1, 0.032));
  for (const [x, y, turn] of [[0.45, -0.1, 0.5], [-0.45, -0.1, -0.5], [0, 0.4, Math.PI / 2]]) p.add('diecast', Kit.at(Kit.box(0.3, 0.025, 0.02, 0.006), x, y, front + 0.005, 0, 0, turn)); // prettier-ignore
  p.anchors.push([0.5, -0.3, front], [-0.5, -0.3, front]);
}
