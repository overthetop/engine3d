/* Everything that turns with the rotor, and its bearings. */
import { type BufferGeometry, Path, Shape, Vector2 } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { type ElectricMoving, turning } from '../moving';
import { magnetSeats, SEGMENTS, topSeats } from '../poles';

const { rotorR, shaftR, polePairs, stackZ, gears, gearZ } = dims;
const POLES = polePairs * 2;
/** Holes through the core that save weight. The long bolts use every second one. */
const WINDOWS = Kit.circle(POLES, 0.39, Math.PI / POLES);
const PLATE_Z = stackZ + 0.035;

/** Rotor core: short stacks of steel sheets, each turned a little further, with slots for the magnets. */
export function rotor(p: Part, moving: ElectricMoving): void {
  const stacks = SEGMENTS.map(({ z, length, skew }) =>
    Kit.at(Kit.ext(sheet(), length - 0.004, { bevel: 0.003, curve: 16 }), 0, 0, z, 0, 0, skew),
  );
  p.mesh('satin', stacks, turning(moving, 'rotor', p.addGroup()));
  p.anchors.push([0.5, 0.5, 0], [0, 0.6, 0.7]);
}

function sheet(): Shape {
  const shape = new Shape();
  // A shallow dip between the poles, as the magnetic field needs it there least
  const rim = Array.from({ length: 128 }, (_, i) => {
    const a = (i / 128) * Math.PI * 2;
    const between = Math.abs(((a * POLES) / (Math.PI * 2)) % 1) - 0.5;
    const r = rotorR - 0.012 * Math.max(0, 1 - Math.abs(between) * 14);
    return new Vector2(Math.cos(a) * r, Math.sin(a) * r);
  });
  shape.setFromPoints(rim);
  Kit.hole(shape, 0, 0, shaftR);
  for (const { x, y, tilt, length, thick } of [...magnetSeats, ...topSeats]) {
    const along: Vec2 = [Math.cos(tilt), Math.sin(tilt)];
    const at = (u: number, v: number) => new Vector2(x + along[0] * u - along[1] * v, y + along[1] * u + along[0] * v);
    const [u, v] = [length / 2 + 0.012, thick / 2 + 0.003];
    // The slot is longer than the magnet: the pockets of air steer the field into the pole
    const slot = [at(-u, -v * 0.5), at(0.012 - u, -v), at(u - 0.012, -v), at(u, -v * 0.5), at(u, v * 0.5), at(u - 0.012, v), at(0.012 - u, v), at(-u, v * 0.5)]; // prettier-ignore
    shape.holes.push(new Path(slot.toReversed()));
  }
  // Wide enough for a straight bolt, although every stack is turned a little
  for (const [x, y] of WINDOWS) Kit.hole(shape, x, y, 0.078);
  return shape;
}

const blocks = (seats: typeof topSeats): BufferGeometry[] =>
  SEGMENTS.flatMap(({ z, length, skew }) =>
    seats.map(({ x, y, tilt, length: wide, thick }) =>
      Kit.at(Kit.box(wide, thick, length - 0.012, 0.004), x, y, z, 0, 0, tilt).rotateZ(skew),
    ),
  );

/** Slanted magnets: 16 in each of the six stacks. */
export function magnets(p: Part, moving: ElectricMoving): void {
  p.mesh('steel', blocks(magnetSeats), turning(moving, 'rotor', p.addGroup()));
  p.anchors.push([0.58, 0.12, 0.6], [0, 0.58, 0]);
}

/** Flat magnets that close each V to a triangle: 8 in each stack. */
export function topmagnets(p: Part, moving: ElectricMoving): void {
  p.mesh('ringB', blocks(topSeats), turning(moving, 'rotor', p.addGroup()));
  p.anchors.push([0.69, 0, 0.6], [0, 0.69, 0]);
}

/** Discs at both ends of the core. Small holes are drilled into their rims until the rotor runs true. */
export function endplates(p: Part, moving: ElectricMoving): void {
  const group = turning(moving, 'rotor', p.addGroup());
  for (const side of [-1, 1]) {
    const disc = Kit.hole(Kit.poly(Kit.circle(96, 0.725)), 0, 0, shaftR);
    for (const [i, [x, y]] of WINDOWS.entries()) Kit.hole(disc, x, y, i % 2 ? 0.06 : 0.036);
    for (const [x, y] of Kit.circle(24, 0.665).slice(2, side > 0 ? 5 : 4)) Kit.hole(disc, x, y, 0.028);
    p.mesh('alu', [Kit.at(Kit.ext(disc, 0.06, { bevel: 0.008, curve: 10 }), 0, 0, side * PLATE_Z)], group);
  }
  p.anchors.push([0.5, 0.45, PLATE_Z], [0.5, 0.45, -PLATE_Z]);
}

/** Four long bolts that press the sheets and discs together. */
export function rotorbolts(p: Part, moving: ElectricMoving): void {
  const group = turning(moving, 'rotor', p.addGroup());
  for (const [x, y] of WINDOWS.filter((_, i) => i % 2 === 0)) {
    p.mesh('steel', [Kit.at(Kit.cyl(0.034, 1.6, 'z', 14, 0), x, y, 0)], group);
    p.mesh('zinc', Kit.boltAt(0.045, 0.055, x, y, PLATE_Z + 0.03, Math.PI / 2), group);
    p.mesh('zinc', [Kit.at(Kit.hex(0.055, 0.045, 'z'), x, y, -PLATE_Z - 0.05)], group);
  }
  p.anchors.push([...WINDOWS[0], PLATE_Z + 0.06]);
}

/** Hollow rotor shaft. Grooves inside its gear end take the input shaft of the gearbox. */
export function shaft(p: Part, moving: ElectricMoving): void {
  const group = turning(moving, 'rotor', p.addGroup());
  const outline: Vec2[] = [
    [0.112, -1.375], [0.165, -1.375], [0.175, -1.365], [0.175, -1.13], [0.215, -1.12], [0.215, -0.86],
    [shaftR, -0.84], [shaftR, 0.84], [0.2, 0.86], [0.2, 1.165], [0.15, 1.17], [0.15, 1.375], [0.14, 1.385],
    [0.14, 1.5], [0.13, 1.51], [0.1, 1.51], [0.1, -1.0], [0.112, -1.01], [0.112, -1.375],
  ]; // prettier-ignore
  p.mesh('satin', [Kit.lathe(outline, 56, 'z')], group);
  const teeth = Kit.circle(26, 0.106).map(([x, y]) =>
    Kit.at(Kit.box(0.014, 0.011, 0.24, 0), x, y, -1.2, 0, 0, Math.atan2(y, x)),
  );
  p.mesh('satin', teeth, group);
  p.anchors.push([0, 0.2, 1.1], [0, 0.18, -1.3]);
}

/** One of the three ball bearings that carry rotor and input shaft. */
function ballBearing(p: Part, moving: ElectricMoving, inner: number, outer: number, width: number, z: number): void {
  const { innerRace, outerRace, balls, cage } = Kit.ballBearing(inner, outer, width, z);
  p.add('steel', outerRace);
  p.mesh('steel', [innerRace], turning(moving, 'rotor', p.addGroup()));
  const cages = turning(moving, 'balls', p.addGroup());
  p.mesh('steel', balls, cages);
  p.mesh('plastic', cage, cages);
  p.anchors.push([0, (inner + outer) / 2, z + width / 2]);
}
export const frontbearing = (p: Part, moving: ElectricMoving) => ballBearing(p, moving, 0.15, 0.316, 0.16, 1.25);
export const middlebearing = (p: Part, moving: ElectricMoving) => ballBearing(p, moving, 0.175, 0.358, 0.17, -1.22);
export const inputbearing = (p: Part, moving: ElectricMoving) => ballBearing(p, moving, 0.135, 0.25, 0.13, -1.93);

/** Plate that holds the bearing in the shield. */
export function retainer(p: Part): void {
  const plate = Kit.hole(Kit.poly(Kit.circle(72, 0.4)), 0, 0, 0.235);
  p.add('steel', Kit.at(Kit.ext(plate, 0.018, { bevel: 0.003 }), 0, 0, 1.342));
  for (const [x, y] of Kit.circle(3, 0.395, 1.4)) {
    p.add('steel', Kit.at(Kit.cyl(0.06, 0.018, 'z', 18, 0.003), x, y, 1.342));
    p.add('zinc', Kit.boltsOn([[x, y]], 1.35, 1, 0.022));
  }
  p.anchors.push([0.28, 0.1, 1.35]);
}

/** Seal around the rotor shaft that keeps the oil of the gearbox out of the motor. */
export function rotorseal(p: Part): void {
  const lip: Vec2[] = [[0.178, -1.35], [0.2, -1.36], [0.35, -1.36], [0.35, -1.315], [0.33, -1.315], [0.32, -1.34], [0.21, -1.34], [0.19, -1.32], [0.178, -1.33], [0.178, -1.35]]; // prettier-ignore
  p.add('rubber', Kit.lathe(lip, 48, 'z'));
  p.add('steel', Kit.at(Kit.torus(0.196, 0.008, 'z', 36, 6), 0, 0, -1.33));
  p.anchors.push([0, 0.3, -1.36]);
}

/** Input shaft of the gearbox with gear Z1. Its splines slide into the rotor shaft. */
export function inputshaft(p: Part, moving: ElectricMoving): void {
  const group = turning(moving, 'rotor', p.addGroup());
  const outline: Vec2[] = [
    [0.05, -2.02], [0.12, -2.02], [0.135, -2.0], [0.135, -1.85], [0.17, -1.84], [0.17, -1.74], [0.195, -1.73],
    [0.195, -1.4], [0.092, -1.385], [0.092, -1.1], [0.085, -1.085], [0.05, -1.085], [0.05, -2.02],
  ]; // prettier-ignore
  p.mesh('satin', [Kit.lathe(outline, 44, 'z')], group);
  p.mesh('satin', [Kit.at(Kit.gear(0.099, 26, 0.24, { depth: 0.01, bevel: 0 }), 0, 0, -1.225)], group);
  p.mesh('steel', [Kit.at(Kit.helicalGear(gears.pinion, 0.34, -22, 0.19), 0, 0, gearZ[0])], group);
  p.anchors.push([0, 0.22, -1.56], [0, 0.1, -1.2]);
}
