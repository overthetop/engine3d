import type { BufferGeometry } from 'three';
import { belt } from '../../../modeling/belt';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import type { BmwMoving } from '../moving';

const CRANK = 0.42;
/** Planes of the belt for the air conditioning, and of the main belt in front of it. */
const REAR = 3.46;
const FRONT = 3.64;
export const ALTERNATOR: Vec2 = [1.2, 1.42];
const STEERING: Vec2 = [1.2, 0.42];
const COMPRESSOR: Vec2 = [-1.24, 0.12];
const TENSIONER: Vec2 = [-0.6, 1.02];
export const WATER: Vec2 = [0, 1.78];

/** Everything that the two ribbed belts at the front drive, and the damper that drives them. */
export function accessory(p: Part, moving: BmwMoving): void {
  moving.accessory = [];
  const wheel = ([x, y]: Vec2, r: number, pieces: Partial<Record<Finish, BufferGeometry[]>>) => {
    const spin = p.addGroup(x, y);
    for (const [finish, list] of Object.entries(pieces)) p.mesh(finish as Finish, list, spin);
    moving.accessory.push({ spin, ratio: CRANK / r });
  };
  wheel([0, 0], CRANK, damper());
  const spokes = (r: number, z: number) => [grooved(r, r * 0.62, z, 0.2), Kit.at(Kit.cyl(r * 0.66, 0.03, 'z', 28), 0, 0, z - 0.03)]; // prettier-ignore
  wheel(STEERING, 0.22, { satin: spokes(0.22, FRONT), bolt: [Kit.at(Kit.hex(0.05, 0.06, 'z'), 0, 0, FRONT + 0.02)] });
  wheel(ALTERNATOR, 0.14, { satin: [grooved(0.14, 0.05, FRONT, 0.2)], bolt: [Kit.at(Kit.hex(0.055, 0.06, 'z'), 0, 0, FRONT + 0.11)] }); // prettier-ignore
  wheel(WATER, 0.32, { satin: spokes(0.32, FRONT), bolt: Kit.circle(4, 0.12).map(([x, y]) => Kit.at(Kit.hex(0.03, 0.04, 'z'), x, y, FRONT)) }); // prettier-ignore
  wheel(TENSIONER, 0.14, { plastic: [Kit.at(Kit.ring(0.06, 0.14, 0.2, 'z', 30), 0, 0, FRONT)], steel: [Kit.at(Kit.ring(0.03, 0.062, 0.21, 'z', 20), 0, 0, FRONT)] }); // prettier-ignore
  wheel(COMPRESSOR, 0.24, { satin: [grooved(0.24, 0.16, REAR, 0.13)], steel: [Kit.at(Kit.lathe([[0, 0], [0.155, 0], [0.15, 0.03], [0.06, 0.04], [0.05, 0.065], [0, 0.065]], 28, 'z'), 0, 0, REAR + 0.05)] }); // prettier-ignore
  const pulley = ([x, y]: Vec2, r: number) => ({ x, y, r });
  p.add('rubber', belt([pulley([0, 0], CRANK), pulley(STEERING, 0.22), pulley(ALTERNATOR, 0.14), pulley(WATER, 0.32), pulley(TENSIONER, 0.14)], FRONT, 0.18).geometry); // prettier-ignore
  p.add('rubber', belt([pulley([0, 0], CRANK), pulley(COMPRESSOR, 0.24)], REAR, 0.11).geometry);
  alternator(p);
  steering(p);
  compressor(p);
  // Arm of the tensioner
  const [tx, ty] = TENSIONER;
  p.add('diecast', Kit.at(Kit.box(0.4, 0.13, 0.06, 0.02), tx + 0.1, ty + 0.13, 3.47, 0, 0, 0.9), Kit.at(Kit.cyl(0.1, 0.11, 'z', 24), tx + 0.2, ty + 0.28, 3.43)); // prettier-ignore
  p.add('bolt', Kit.at(Kit.hex(0.045, 0.05, 'z'), tx, ty, FRONT + 0.12), Kit.at(Kit.cyl(0.03, 0.2, 'z', 12), tx, ty, 3.55)); // prettier-ignore
  p.anchors.push([0, 0, FRONT + 0.1], [...ALTERNATOR, 2.9], [...STEERING, 3], [...COMPRESSOR, 2.8]);
}

/** Rim of a pulley for a ribbed belt. */
function grooved(r: number, inner: number, z: number, width: number): BufferGeometry {
  const half = width / 2;
  const ribs = Math.round(width / 0.034) - 1;
  const step = (width - 0.03) / ribs;
  const rim: Vec2[] = [[inner, -half], [r + 0.02, -half], [r + 0.02, 0.012 - half]]; // prettier-ignore
  for (let k = 0; k < ribs; k++) rim.push([r, 0.015 - half + k * step], [r - 0.016, 0.015 - half + (k + 0.5) * step]);
  rim.push([r + 0.02, half - 0.012], [r + 0.02, half], [inner, half], [inner, -half]);
  return Kit.at(Kit.lathe(rim, 34, 'z'), 0, 0, z);
}

/** Damper on the crankshaft: hub with four bolts, a band of rubber and a heavy rim with both grooves. */
function damper() {
  const holes = Kit.ext(Kit.circle(4, 0.2, 0.4).reduce((s, [x, y]) => Kit.hole(s, x, y, 0.055), Kit.poly(Kit.circle(40, 0.31))), 0.1, { bevel: 0.01, curve: 8 }); // prettier-ignore
  return {
    satin: [grooved(CRANK, 0.335, FRONT, 0.2), grooved(CRANK, 0.335, REAR, 0.13)],
    rubber: [Kit.at(Kit.ring(0.305, 0.337, 0.32, 'z', 40, 0), 0, 0, 3.56)],
    forged: [Kit.at(holes, 0, 0, 3.6), Kit.at(Kit.cyl(0.16, 0.2, 'z', 28), 0, 0, 3.48)],
    bolt: [Kit.at(Kit.hex(0.1, 0.09, 'z'), 0, 0, 3.69), ...Kit.circle(4, 0.2, 1.185).map(([x, y]) => Kit.at(Kit.hex(0.034, 0.05, 'z'), x, y, 3.67))], // prettier-ignore
  };
}

function alternator(p: Part): void {
  const [x, y] = ALTERNATOR;
  const put = (g: BufferGeometry, z: number) => Kit.at(g, x, y, z);
  p.add('alu', put(Kit.lathe([[0.08, -0.14], [0.3, -0.14], [0.35, -0.1], [0.35, 0.09], [0.29, 0.14], [0.08, 0.14], [0.08, -0.14]], 40, 'z'), 3.3), put(Kit.lathe([[0, -0.16], [0.27, -0.16], [0.345, -0.1], [0.345, 0.12], [0, 0.12]], 40, 'z'), 2.86)); // prettier-ignore
  p.add('forged', put(Kit.ring(0.24, 0.34, 0.2, 'z', 40), 3.07));
  p.add('copper', put(Kit.torus(0.268, 0.032, 'z', 32, 7), 3.45), put(Kit.torus(0.268, 0.034, 'z', 32, 7), 2.7));
  p.add('steel', put(Kit.cyl(0.045, 0.2, 'z', 14), 3.5));
  for (const [dx, dy] of Kit.circle(16, 0.35)) {
    const a = Math.atan2(dy, dx);
    for (const z of [3.3, 2.86]) p.add('dark', Kit.at(Kit.box(0.006, 0.055, 0.15, 0), x + dx, y + dy, z, 0, 0, a));
  }
  for (const [dx, dy] of Kit.circle(4, 0.365, 0.8)) p.add('zinc', Kit.at(Kit.cyl(0.02, 0.6, 'z', 8), x + dx, y + dy, 3.08)); // prettier-ignore
  p.add('plastic', put(Kit.box(0.3, 0.2, 0.08), 2.66));
  // Bracket to the block, which carries the steering pump as well
  p.add('alu', Kit.at(Kit.box(0.5, 0.1, 0.2, 0.02), 0.8, 1.1, 2.75, 0, 0, 0.35), Kit.at(Kit.box(0.42, 0.1, 0.2, 0.02), 0.8, 1.6, 2.75)); // prettier-ignore
  p.add('alu', Kit.at(Kit.box(0.11, 0.9, 0.16, 0.02), 1.0, 0.86, 2.75));
}

function steering(p: Part): void {
  const [x, y] = STEERING;
  p.add('diecast', Kit.at(Kit.lathe([[0, -0.32], [0.15, -0.32], [0.19, -0.27], [0.19, 0.05], [0.14, 0.1], [0.1, 0.24], [0.06, 0.26], [0, 0.26]], 30, 'z'), x, y, 3.24)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.cyl(0.07, 0.2, 'y', 16), x + 0.05, y + 0.2, 3.1));
  p.add('zinc', Kit.at(Kit.hex(0.06, 0.07, 'x'), x + 0.2, y - 0.05, 3.1));
  p.add('rubber', Kit.tube([[x + 0.05, y + 0.28, 3.1], [x + 0.1, y + 0.45, 3.05], [x + 0.24, y + 0.52, 2.9]], 0.062, 12, 10)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(4, 0.15, 0.8))
    p.add('zinc', Kit.at(Kit.hex(0.024, 0.03, 'z'), x + dx, y + dy, 2.91));
}

function compressor(p: Part): void {
  const [x, y] = COMPRESSOR;
  p.add('alu', Kit.at(Kit.lathe([[0, -0.42], [0.2, -0.42], [0.24, -0.37], [0.24, 0.34], [0.21, 0.4], [0.12, 0.44], [0.12, 0.5], [0, 0.5]], 36, 'z'), x, y, 2.87)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(8, 0.24)) p.add('alu', Kit.at(Kit.box(0.055, 0.045, 0.66, 0.012), x + dx, y + dy, 2.85, 0, 0, Math.atan2(dy, dx))); // prettier-ignore
  for (const [dx, dy] of Kit.circle(8, 0.19, 0.39))
    p.add('zinc', Kit.at(Kit.hex(0.022, 0.03, 'z'), x + dx, y + dy, 2.44));
  for (const dz of [-0.09, 0.09]) p.add('brass', Kit.at(Kit.cyl(0.04, 0.1, 'y', 14), x - 0.03, y + 0.28, 2.75 + dz));
  p.add('forged', Kit.at(Kit.box(0.2, 0.1, 0.5, 0.02), x + 0.26, y + 0.12, 2.68), Kit.at(Kit.box(0.2, 0.1, 0.5, 0.02), x + 0.26, y - 0.12, 2.68)); // prettier-ignore
}
