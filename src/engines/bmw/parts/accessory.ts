import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { BeltWheel } from '../../../modeling/serpentine';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { AC_BELT, ALTERNATOR, COMPRESSOR, CRANK_R, DEFLECTION, FRONT, MAIN_BELT, REAR, STEERING, TENSIONER } from '../belts'; // prettier-ignore
import type { BmwMoving } from '../moving';

/** A group at the middle of a pulley, turning as fast as the belt drives it. */
const pulleyGroup = (p: Part, moving: BmwMoving, { x, y, r, back }: BeltWheel) =>
  turning(moving, p.addGroup(x, y), (CRANK_R / r) * (back ? -1 : 1));

/** Rim of a pulley for a ribbed belt. */
export function grooved(r: number, inner: number, z: number, width: number): BufferGeometry {
  const half = width / 2;
  const ribs = Math.round(width / 0.034) - 1;
  const step = (width - 0.03) / ribs;
  const rim: Vec2[] = [[inner, -half], [r + 0.02, -half], [r + 0.02, 0.012 - half]]; // prettier-ignore
  for (let k = 0; k < ribs; k++) rim.push([r, 0.015 - half + k * step], [r - 0.016, 0.015 - half + (k + 0.5) * step]);
  rim.push([r + 0.02, half - 0.012], [r + 0.02, half], [inner, half], [inner, -half]);
  return Kit.at(Kit.lathe(rim, 44, 'z'), 0, 0, z);
}

/** Pressed disc of a pulley with five round windows. */
export function spokes(r: number): BufferGeometry {
  const disc = Kit.poly(Kit.circle(44, r));
  for (const [x, y] of Kit.circle(5, r * 0.62, 0.3)) Kit.hole(disc, x, y, r * 0.2);
  return Kit.ext(disc, 0.03, { bevel: 0.006, curve: 8 });
}

/** Damper on the crankshaft: hub with four bolts, a band of rubber and a heavy rim with the grooves of both belts. */
export function damper(p: Part, moving: BmwMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  const at = (g: BufferGeometry, z: number) => Kit.at(g, 0, 0, z);
  p.mesh('forged', [grooved(CRANK_R, 0.68, FRONT, 0.22), grooved(CRANK_R, 0.68, REAR, 0.16), at(Kit.ring(0.68, 0.79, 0.03, 'z', 48, 0), 3.53)], spin); // prettier-ignore
  p.mesh('rubber', [at(Kit.ring(0.645, 0.685, 0.33, 'z', 48, 0), 3.555)], spin);
  // Hub: a cup with windows, and the nose that the front seal runs on
  const disc = Kit.poly(Kit.circle(48, 0.61));
  for (const [x, y] of Kit.circle(5, 0.42, 0.2)) Kit.hole(disc, x, y, 0.1);
  for (const [x, y] of Kit.circle(4, 0.082, 0.4)) Kit.hole(disc, x, y, 0.027);
  p.mesh('satin', [at(Kit.ext(disc, 0.07, { bevel: 0.01, curve: 9 }), 3.5), at(Kit.ring(0.59, 0.647, 0.3, 'z', 48), 3.56), at(Kit.ring(0.134, 0.232, 0.24, 'z', 36), 3.38)], spin); // prettier-ignore
  p.mesh(
    'bolt',
    Kit.circle(4, 0.082, 0.4).map(([x, y]) => Kit.at(Kit.hex(0.036, 0.06, 'z'), x, y, 3.565)),
    spin,
  );
  p.anchors.push([0, 0.5, 3.6]);
}

/** Belt with six ribs for the steering pump, the alternator and the coolant pump. */
export function ribbedbelt(p: Part): void {
  p.add('rubber', MAIN_BELT.band);
  const { x, y, r } = ALTERNATOR;
  p.anchors.push([x + r, y, FRONT], [-0.75, 1.6, FRONT], [0, -CRANK_R, FRONT]);
}

/** Belt with five ribs for the compressor of the air conditioning. */
export function acbelt(p: Part): void {
  p.add('rubber', AC_BELT.band);
  p.anchors.push([-1, -1, REAR], [COMPRESSOR.x - COMPRESSOR.r, COMPRESSOR.y, REAR]);
}

/** Tensioner with its smooth roller and the small cylinder that presses it on the belt, and the deflection roller. */
export function belttensioner(p: Part, moving: BmwMoving): void {
  for (const roller of [TENSIONER, DEFLECTION]) {
    const { r, x, y } = roller;
    const spin = pulleyGroup(p, moving, roller);
    p.mesh('plastic', [Kit.at(Kit.lathe([[0.1, -0.1], [r, -0.1], [r, 0.1], [0.1, 0.1], [0.1, 0.03], [r - 0.04, 0.03], [r - 0.04, -0.03], [0.1, -0.03], [0.1, -0.1]], 36, 'z'), 0, 0, FRONT)], spin); // prettier-ignore
    p.mesh('steel', [Kit.at(Kit.ring(0.05, 0.105, 0.16, 'z', 24), 0, 0, FRONT)], spin);
    p.add('bolt', Kit.at(Kit.hex(0.065, 0.05, 'z'), x, y, FRONT + 0.1), Kit.at(Kit.cyl(0.048, 0.3, 'z', 14), x, y, 3.53)); // prettier-ignore
    p.anchors.push([x, y, FRONT]);
  }
  p.add('diecast', Kit.at(Kit.cyl(0.13, 0.12, 'z', 24), DEFLECTION.x, DEFLECTION.y, 3.42));
  // Lever that turns on the case, and the cylinder below it
  const { x, y } = TENSIONER;
  p.add('diecast', Kit.at(Kit.ext(Kit.poly(Kit.hull([[x, y, 0.12], [x - 0.02, y + 0.42, 0.1]])), 0.06, { bevel: 0.012 }), 0, 0, 3.47)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.cyl(0.1, 0.09, 'z', 24), x - 0.02, y + 0.42, 3.4));
  p.add('bolt', Kit.at(Kit.hex(0.05, 0.05, 'z'), x - 0.02, y + 0.42, 3.52));
  p.add('satin', Kit.aim(Kit.cyl(0.055, 0.34, 'y', 18), [x + 0.33, y + 0.06, 3.43], [0.98, 0.2, 0]));
  p.add('steel', Kit.aim(Kit.cyl(0.026, 0.2, 'y', 10), [x + 0.1, y + 0.01, 3.43], [0.98, 0.2, 0]));
}

export function alternator(p: Part, moving: BmwMoving): void {
  const { x, y, r } = ALTERNATOR;
  const put = (g: BufferGeometry, z: number) => Kit.at(g, x, y, z);
  p.add('alu', put(Kit.lathe([[0.1, -0.16], [0.5, -0.16], [0.58, -0.1], [0.58, 0.06], [0.5, 0.14], [0.1, 0.14], [0.1, -0.16]], 48, 'z'), 3.32), put(Kit.lathe([[0, -0.2], [0.44, -0.2], [0.56, -0.12], [0.58, 0], [0.58, 0.12], [0, 0.12]], 48, 'z'), 2.86)); // prettier-ignore
  p.add('forged', put(Kit.ring(0.4, 0.56, 0.2, 'z', 48), 3.07));
  p.add('copper', put(Kit.torus(0.44, 0.05, 'z', 36, 7), 3.42), put(Kit.torus(0.44, 0.05, 'z', 36, 7), 2.68));
  for (const [dx, dy] of Kit.circle(20, 0.578)) {
    const a = Math.atan2(dy, dx);
    for (const z of [3.31, 2.87]) p.add('dark', Kit.at(Kit.box(0.008, 0.08, 0.14, 0), x + dx, y + dy, z, 0, 0, a));
  }
  for (const [dx, dy] of Kit.circle(4, 0.6, 0.8)) p.add('zinc', Kit.at(Kit.cyl(0.026, 0.66, 'z', 8), x + dx, y + dy, 3.08)); // prettier-ignore
  p.add('plastic', put(Kit.box(0.5, 0.34, 0.08), 2.64));
  // Bracket to the block
  p.add('alu', Kit.at(Kit.box(0.95, 0.12, 0.24, 0.02), 1.12, 1.32, 2.72, 0, 0, 0.25), Kit.at(Kit.box(0.09, 0.62, 0.3, 0.02), 0.69, 1.36, 2.72)); // prettier-ignore
  const spin = turning(moving, p.addGroup(x, y), CRANK_R / r);
  p.mesh('satin', [grooved(r, 0.06, FRONT, 0.22)], spin);
  p.mesh('steel', [Kit.at(Kit.cyl(0.06, 0.24, 'z', 14), 0, 0, 3.52)], spin);
  p.mesh('bolt', [Kit.at(Kit.hex(0.09, 0.08, 'z'), 0, 0, FRONT + 0.14)], spin);
  p.anchors.push([x, y, 2.9]);
}

export function steeringpump(p: Part, moving: BmwMoving): void {
  const { x, y, r } = STEERING;
  p.add('diecast', Kit.at(Kit.lathe([[0, -0.42], [0.24, -0.42], [0.3, -0.36], [0.3, 0.04], [0.23, 0.1], [0.16, 0.24], [0.1, 0.26], [0, 0.26]], 34, 'z'), x, y, 3.26)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.cyl(0.085, 0.24, 'y', 18), x + 0.06, y + 0.34, 3.06));
  p.add('zinc', Kit.at(Kit.hex(0.075, 0.08, 'x'), x + 0.32, y - 0.06, 3.06));
  p.add('rubber', Kit.tube([[x + 0.06, y + 0.44, 3.06], [x + 0.1, y + 0.6, 3.02], [x + 0.26, y + 0.7, 2.86]], 0.075, 12, 11)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(4, 0.24, 0.8))
    p.add('zinc', Kit.at(Kit.hex(0.03, 0.03, 'z'), x + dx, y + dy, 2.83));
  // Bracket to the block
  p.add('alu', Kit.at(Kit.box(0.62, 0.1, 0.22, 0.02), 1.24, 0.24, 2.7), Kit.at(Kit.box(0.62, 0.1, 0.22, 0.02), 1.24, -0.06, 2.7), Kit.at(Kit.box(0.07, 0.56, 0.32, 0.02), 0.99, 0.08, 2.72), Kit.at(Kit.box(0.44, 0.5, 0.06, 0.02), x - 0.02, y, 2.81)); // prettier-ignore
  const spin = turning(moving, p.addGroup(x, y), CRANK_R / r);
  p.mesh('satin', [grooved(r, r - 0.05, FRONT, 0.22), Kit.at(spokes(r - 0.03), 0, 0, FRONT - 0.04)], spin);
  p.mesh(
    'bolt',
    Kit.circle(3, 0.1).map(([dx, dy]) => Kit.at(Kit.hex(0.036, 0.05, 'z'), dx, dy, FRONT)),
    spin,
  );
  p.anchors.push([x, y, 3]);
}

export function compressor(p: Part, moving: BmwMoving): void {
  const { x, y, r } = COMPRESSOR;
  p.add('alu', Kit.at(Kit.lathe([[0, -0.5], [0.34, -0.5], [0.42, -0.44], [0.42, 0.36], [0.36, 0.42], [0.2, 0.46], [0.2, 0.5], [0, 0.5]], 42, 'z'), x, y, 2.85)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(9, 0.42)) p.add('alu', Kit.at(Kit.box(0.07, 0.055, 0.76, 0.014), x + dx, y + dy, 2.82, 0, 0, Math.atan2(dy, dx))); // prettier-ignore
  for (const [dx, dy] of Kit.circle(9, 0.33, 0.35)) p.add('zinc', Kit.at(Kit.hex(0.028, 0.03, 'z'), x + dx, y + dy, 2.34)); // prettier-ignore
  for (const dz of [-0.11, 0.11]) p.add('brass', Kit.at(Kit.cyl(0.055, 0.14, 'y', 14), x - 0.05, y + 0.47, 2.72 + dz));
  for (const dy of [-0.02, 0.34]) p.add('forged', Kit.at(Kit.box(0.5, 0.11, 0.44, 0.02), x + 0.62, y + dy, 2.7));
  p.add('forged', Kit.at(Kit.box(0.07, 0.62, 0.52, 0.02), -0.99, -0.3, 2.7));
  const spin = turning(moving, p.addGroup(x, y), CRANK_R / r);
  p.mesh('satin', [grooved(r, 0.3, REAR, 0.16)], spin);
  // Clutch plate in front of the pulley, on its three leaf springs
  p.mesh('steel', [Kit.at(Kit.lathe([[0, 0], [0.4, 0], [0.4, 0.03], [0.14, 0.045], [0.12, 0.08], [0, 0.08]], 40, 'z'), 0, 0, REAR + 0.09)], spin); // prettier-ignore
  p.mesh('zinc', Kit.circle(3, 0.24, 0.5).map(([dx, dy]) => Kit.at(Kit.box(0.2, 0.05, 0.012, 0.003), dx, dy, REAR + 0.135, 0, 0, Math.atan2(dy, dx) + 1.57)), spin); // prettier-ignore
  p.mesh('bolt', [Kit.at(Kit.hex(0.05, 0.04, 'z'), 0, 0, REAR + 0.19)], spin);
  p.anchors.push([x, y, 2.8]);
}
