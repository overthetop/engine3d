import type { BufferGeometry } from 'three';
import { belt } from '../../../modeling/belt';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import type { AudiMoving } from '../moving';

const CRANK = 0.62;
/** Plane of the ribbed belt. */
const Z = 2.64;
const WIDTH = 0.2;
const ALTERNATOR: Vec2 = [1.42, 1.42];
const COMPRESSOR: Vec2 = [1.36, 0.12];
const TENSIONER: Vec2 = [0.52, 1.2];

/** One ribbed belt from the crankshaft to the alternator and the air conditioning. */
export function ribbedbelt(p: Part): void {
  const pulley = ([x, y]: Vec2, r: number) => ({ x, y, r });
  p.add('rubber', belt([pulley([0, 0], CRANK), pulley(COMPRESSOR, 0.27), pulley(ALTERNATOR, 0.15), pulley(TENSIONER, 0.17)], Z, WIDTH - 0.02).geometry); // prettier-ignore
  p.anchors.push([0.9, 0.5, Z], [1, 1.6, Z]);
}

/** Arm and spring housing on the bracket of the oil filter, and the roller that presses on the belt. */
export function tensioner(p: Part, moving: AudiMoving): void {
  const [x, y] = TENSIONER;
  const spin = turning(moving, p.addGroup(x, y), CRANK / 0.17);
  p.mesh('plastic', [Kit.at(Kit.ring(0.07, 0.17, 0.21, 'z', 34), 0, 0, Z)], spin);
  p.mesh('steel', [Kit.at(Kit.ring(0.03, 0.072, 0.21, 'z', 20), 0, 0, Z)], spin);
  p.add('diecast', Kit.at(Kit.box(0.42, 0.14, 0.06, 0.02), x + 0.16, y + 0.12, 2.5, 0, 0, 0.7), Kit.at(Kit.cyl(0.15, 0.1, 'z', 28), x + 0.3, y + 0.25, 2.48)); // prettier-ignore
  p.add('bolt', Kit.at(Kit.hex(0.05, 0.05, 'z'), x, y, Z + 0.12), Kit.at(Kit.cyl(0.03, 0.2, 'z', 12), x, y, 2.56), Kit.at(Kit.hex(0.06, 0.04, 'z'), x + 0.3, y + 0.25, 2.55)); // prettier-ignore
  p.anchors.push([x, y, Z]);
}

/** Rim of a pulley for a belt with six ribs. */
function grooved(r: number, inner: number): BufferGeometry {
  const half = WIDTH / 2;
  const step = (WIDTH - 0.03) / 6;
  const rim: Vec2[] = [[inner, -half], [r + 0.02, -half], [r + 0.02, 0.012 - half]]; // prettier-ignore
  for (let k = 0; k < 6; k++) rim.push([r, 0.015 - half + k * step], [r - 0.016, 0.015 - half + (k + 0.5) * step]);
  rim.push([r + 0.02, half - 0.012], [r + 0.02, half], [inner, half], [inner, -half]);
  return Kit.at(Kit.lathe(rim, 36, 'z'), 0, 0, Z);
}

/** Damper on the crankshaft: hub, a band of rubber and a heavy rim with the grooves. */
export function damper(p: Part, moving: AudiMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  const disc = Kit.poly(Kit.circle(48, 0.47));
  for (const [x, y] of Kit.circle(6, 0.31, 0.3)) Kit.hole(disc, x, y, 0.075);
  Kit.hole(disc, 0, 0, 0.1);
  p.mesh('satin', [grooved(CRANK, 0.5)], spin);
  p.mesh('rubber', [Kit.at(Kit.ring(0.465, 0.505, 0.18, 'z', 48, 0), 0, 0, Z)], spin);
  p.mesh('forged', [Kit.at(Kit.ext(disc, 0.05, { bevel: 0.01, curve: 10 }), 0, 0, Z + 0.02), Kit.at(Kit.ring(0.44, 0.468, 0.17, 'z', 48), 0, 0, Z), Kit.at(Kit.lathe([[0.1, -0.1], [0.155, -0.1], [0.17, 0], [0.2, 0.02], [0.2, 0.07], [0.1, 0.07], [0.1, -0.1]], 32, 'z'), 0, 0, Z)], spin); // prettier-ignore
  p.mesh('bolt', [Kit.at(Kit.cyl(0.15, 0.03, 'z', 28), 0, 0, Z + 0.08), Kit.at(Kit.hex(0.11, 0.1, 'z'), 0, 0, Z + 0.13)], spin); // prettier-ignore
  p.anchors.push([0, 0, Z + 0.1]);
}

export function alternator(p: Part, moving: AudiMoving): void {
  const [x, y] = ALTERNATOR;
  const spin = turning(moving, p.addGroup(x, y), CRANK / 0.15);
  p.mesh('satin', [grooved(0.15, 0.06)], spin);
  p.mesh('black', [Kit.at(Kit.cyl(0.12, 0.03, 'z', 24), 0, 0, Z + 0.11)], spin);
  const put = (g: BufferGeometry, z: number) => Kit.at(g, x, y, z);
  p.add('alu', put(Kit.lathe([[0.08, -0.14], [0.3, -0.14], [0.345, -0.1], [0.345, 0.09], [0.29, 0.14], [0.08, 0.14], [0.08, -0.14]], 40, 'z'), 2.36), put(Kit.lathe([[0, -0.14], [0.27, -0.14], [0.34, -0.08], [0.34, 0.12], [0, 0.12]], 40, 'z'), 1.98)); // prettier-ignore
  p.add('forged', put(Kit.ring(0.24, 0.335, 0.18, 'z', 40), 2.17));
  p.add('copper', put(Kit.torus(0.268, 0.03, 'z', 32, 7), 2.5));
  p.add('steel', put(Kit.cyl(0.045, 0.2, 'z', 14), 2.56));
  for (const [dx, dy] of Kit.circle(16, 0.345)) {
    const a = Math.atan2(dy, dx);
    for (const z of [2.36, 1.98]) p.add('dark', Kit.at(Kit.box(0.006, 0.055, 0.14, 0), x + dx, y + dy, z, 0, 0, a));
  }
  for (const [dx, dy] of Kit.circle(4, 0.36, 0.8)) p.add('zinc', Kit.at(Kit.cyl(0.02, 0.54, 'z', 8), x + dx, y + dy, 2.18)); // prettier-ignore
  p.add(
    'plastic',
    put(
      Kit.lathe(
        [
          [0, -0.07],
          [0.22, -0.07],
          [0.26, -0.03],
          [0.26, 0.03],
          [0, 0.03],
        ],
        32,
        'z',
      ),
      1.82,
    ),
  );
  p.label('14 V', 0.24, 0.13, [x + 0.3365, y, 2.17, 0, Math.PI / 2, 0], { background: '#c9ced4', color: '#14171c', metalness: 0.4 }); // prettier-ignore
  p.anchors.push([x, y, 2.2]);
}

/** Compressor of the air conditioning, with pistons and a plate that tilts to change the flow. */
export function compressor(p: Part, moving: AudiMoving): void {
  const [x, y] = COMPRESSOR;
  const spin = turning(moving, p.addGroup(x, y), CRANK / 0.27);
  p.mesh('satin', [grooved(0.27, 0.2)], spin);
  p.mesh('black', [Kit.at(Kit.ring(0.06, 0.21, 0.03, 'z', 34), 0, 0, Z + 0.02)], spin);
  p.mesh('steel', [Kit.at(Kit.cyl(0.07, 0.12, 'z', 20), 0, 0, Z + 0.03)], spin);
  p.mesh('bolt', Kit.circle(3, 0.14).map(([dx, dy]) => Kit.at(Kit.cyl(0.03, 0.03, 'z', 10), dx, dy, Z + 0.045)), spin); // prettier-ignore
  p.add('alu', Kit.at(Kit.lathe([[0, -0.46], [0.2, -0.46], [0.24, -0.41], [0.24, -0.16], [0.26, -0.14], [0.26, 0.2], [0.23, 0.26], [0.13, 0.32], [0.13, 0.42], [0, 0.42]], 36, 'z'), x, y, 2.1)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(6, 0.24, 0.5)) {
    p.add('alu', Kit.at(Kit.cyl(0.045, 0.62, 'z', 12), x + dx, y + dy, 1.99));
    p.add('zinc', Kit.at(Kit.hex(0.026, 0.03, 'z'), x + dx, y + dy, 1.665));
  }
  for (const dz of [-0.08, 0.1]) p.add('brass', Kit.at(Kit.cyl(0.05, 0.1, 'x', 14), x + 0.27, y + 0.06, 1.8 + dz));
  p.add('alu', Kit.at(Kit.box(0.12, 0.17, 0.36, 0.02), x + 0.2, y + 0.06, 1.8));
  // Legs to the block
  for (const dy of [-0.16, 0.16]) for (const z of [1.72, 2.2]) p.add('alu', Kit.at(Kit.box(0.3, 0.09, 0.09, 0.02), x - 0.24, y + dy, z)); // prettier-ignore
  p.anchors.push([x, y, 2]);
}
