import { type BufferGeometry, type Group, Shape } from 'three';
import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims, lower } from '../dims';
import { type SubmarineMoving, turning } from '../moving';
import { bevel, boltRing } from '../shapes';

const { mainR, pinR, crankR, driveZ, ringGear, pinion, top } = dims;
/** z of the back of a bevel gear on a crankshaft. */
const GEAR_BACK = driveZ + pinion.r;

/** Oval web around the main journal and the crankpin. */
function web(): Shape {
  const s = new Shape();
  s.absarc(crankR, 0, 0.215, -1.3, 1.3, false);
  s.lineTo(0.02, 0.262);
  s.absarc(0, 0, 0.27, Math.PI - 1.2, Math.PI + 1.2, false);
  s.lineTo(0.02, -0.262);
  return s;
}

/** Journals, webs and pins. The pins point in the given directions, in radians from +X, around (0, 0). */
function throws(p: Part, spin: Group, directions: readonly number[]): void {
  const cast: BufferGeometry[] = [];
  const steel: BufferGeometry[] = [];
  const dark: BufferGeometry[] = [];
  for (const z of dims.mains) steel.push(Kit.at(Kit.cyl(mainR, 0.23, 'z', 20, 0), 0, 0, z));
  directions.forEach((direction, i) => {
    const z = dims.cylinders[i];
    const [x, y] = [Math.cos(direction) * crankR, Math.sin(direction) * crankR];
    for (const side of [-1, 1]) {
      cast.push(Kit.at(Kit.ext(web(), 0.08, { bevel: 0.01, curve: 5 }), 0, 0, z + side * 0.152, 0, 0, direction));
      // The pins are hollow
      dark.push(Kit.at(Kit.cyl(0.07, 0.004, 'z', 14, 0), x, y, z + side * 0.1915));
    }
    steel.push(Kit.at(Kit.cyl(pinR, 0.22, 'z', 24, 0), x, y, z));
    dark.push(Kit.at(Kit.cyl(0.014, pinR * 2 + 0.002, 'x', 8, 0), x, y, z, 0, 0, direction + Math.PI / 2));
    dark.push(Kit.at(Kit.cyl(0.014, mainR * 2 + 0.002, 'x', 8, 0), 0, 0, dims.mains[i], 0, 0, direction + Math.PI / 2));
  });
  p.mesh('case', cast, spin);
  p.mesh('steel', steel, spin);
  p.mesh('dark', dark, spin);
}

/** Flange to which a bevel gear is bolted, and the shaft behind it. */
const gearSeat = (from: number, to: number) => [
  Kit.at(Kit.cyl(mainR, from - to, 'z', 32, 0), 0, 0, (from + to) / 2),
  Kit.at(Kit.cyl(0.33, 0.045, 'z', 36), 0, 0, GEAR_BACK - 0.075),
];

/** Lower crankshaft, with the seat of the accessory drive in front and the flange of the coupling behind. */
export function crank(p: Part, moving: SubmarineMoving): void {
  const spin = turning(moving, p.addGroup(), 'lower', -1);
  throws(p, spin, lower.tdcOffset.map((offset) => (90 + offset) * RAD)); // prettier-ignore
  p.mesh(
    'steel',
    [
      ...gearSeat(-2.13, -3),
      Kit.at(Kit.cyl(0.33, 0.06, 'z', 40), 0, 0, -3.03),
      Kit.at(Kit.cyl(0.13, 0.84, 'z', 28), 0, 0, 4.52),
      Kit.at(Kit.cyl(0.24, 0.04, 'z', 32), 0, 0, 4.2),
    ],
    spin,
  );
  p.mesh('bolt', [...boltRing(10, 0.28, [0, 0, GEAR_BACK - 0.0975], -1, 0.02), Kit.at(Kit.hex(0.085, 0.05, 'z'), 0, 0, 4.955)], spin); // prettier-ignore
  p.anchors.push([0, 0, dims.cylinders[1]], [0, 0, dims.cylinders[4]], [0, 0, dims.cylinders[8]]);
}

/** Upper crankshaft. It ends in the seat of the chain sprocket in front and of the blower gear behind. */
export function uppercrank(p: Part, moving: SubmarineMoving): void {
  const spin = turning(moving, p.addGroup(0, top), 'upper', 1);
  throws(p, spin, lower.tdcOffset.map((offset) => (-90 - offset) * RAD)); // prettier-ignore
  p.mesh(
    'steel',
    [
      ...gearSeat(-2.13, -2.95),
      Kit.at(Kit.cyl(0.13, 0.38, 'z', 28), 0, 0, -3.1),
      Kit.at(Kit.cyl(0.1, 0.5, 'z', 28), 0, 0, 4.4),
    ],
    spin,
  );
  p.mesh('bolt', [...boltRing(10, 0.28, [0, 0, GEAR_BACK - 0.0975], -1, 0.02), Kit.at(Kit.hex(0.1, 0.05, 'z'), 0, 0, -3.3)], spin); // prettier-ignore
  p.anchors.push([0, top, dims.cylinders[1]], [0, top, dims.cylinders[4]], [0, top, dims.cylinders[8]]);
}

/** Large bevel gear on each crankshaft, bolted to its flange. Both face the vertical drive. */
export function ringgears(p: Part, moving: SubmarineMoving): void {
  const gear = () => [
    Kit.at(bevel(ringGear.r, pinion.r, ringGear.teeth, 0.8), 0, 0, driveZ),
    Kit.at(Kit.ring(mainR + 0.002, 0.4, 0.07, 'z', 36), 0, 0, GEAR_BACK + 0.02),
  ];
  for (const spin of [turning(moving, p.addGroup(), 'lower', -1), turning(moving, p.addGroup(0, top), 'upper', 1)]) {
    p.mesh('satin', gear(), spin);
    p.mesh('bolt', boltRing(10, 0.28, [0, 0, GEAR_BACK + 0.055], 1, 0.02), spin);
  }
  p.anchors.push([0, 0.55, GEAR_BACK], [0, top - 0.55, GEAR_BACK]);
}
