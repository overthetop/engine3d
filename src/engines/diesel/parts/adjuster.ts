/* The adjuster that turns the second camshaft by up to 50° of crank angle, its valve, and its store of oil. */
import { type BufferGeometry, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2, Vec3 } from '../../../types';
import type { DieselMoving } from '../moving';
import { camCenter, TOP_Y } from '../shapes';
import { GEAR_CASE } from './cams';

const [X, Y] = camCenter(1);
/** Front and rear of the vane motor. */
const FROM = GEAR_CASE - 0.03;
const TO = FROM - 0.2;
/** Outer face of the housing, on which the electric valve sits. */
const ADJUSTER_Z = TO - 0.08;
const TANK = { x: 1.0, z: -2.02, r: 0.17, from: 3.5, to: 4.16 } as const;

/** Vane motor: the gear turns the outer ring, and oil pressure turns the rotor on the camshaft against it. */
export function camadjuster(p: Part, moving: DieselMoving): void {
  const spin = turning(moving, p.addGroup(X, Y), -0.5);
  const put = (g: BufferGeometry, z: number) => Kit.at(g, 0, 0, z);
  const middle = (FROM + TO) / 2;
  const sector = (r0: number, r1: number, from: number, to: number) => {
    const s = new Shape();
    s.absarc(0, 0, r1, from, to, false);
    s.absarc(0, 0, r0, to, from, true);
    return s;
  };
  const fifth = (i: number) => (i / 5) * Math.PI * 2;
  p.mesh('satin', [put(Kit.ring(0.29, 0.335, 0.16, 'z', 40), middle), ...[0, 1, 2, 3, 4].map((i) => put(Kit.ext(sector(0.16, 0.3, fifth(i), fifth(i) + 0.42), 0.155, { bevel: 0, curve: 6 }), middle))], spin); // prettier-ignore
  p.mesh('steel', [put(Kit.ring(0.06, 0.155, 0.155, 'z', 26), middle), ...[0, 1, 2, 3, 4].map((i) => put(Kit.ext(sector(0.15, 0.285, fifth(i) + 0.46, fifth(i) + 0.72), 0.15, { bevel: 0, curve: 6 }), middle))], spin); // prettier-ignore
  p.mesh('steel', [put(Kit.ring(0.06, 0.335, 0.02, 'z', 40), FROM + 0.008)], spin);
  // Spring that turns it back to the early end when the engine stops
  p.mesh(
    'polish',
    [0.1, 0.125, 0.15].map((r) => put(Kit.torus(r, 0.008, 'z', 28, 4), TO + 0.006)),
    spin,
  );
  p.mesh(
    'bolt',
    Kit.circle(5, 0.312, 0.2).map(([x, y]) => Kit.at(Kit.hex(0.022, 0.02, 'z'), x, y, TO + 0.012)),
    spin,
  );
  // Housing with a flange on the frame
  p.add('alu', Kit.at(Kit.ring(0.36, 0.4, 0.27, 'z', 56), X, Y, (FROM + ADJUSTER_Z) / 2 + 0.008));
  p.add('alu', Kit.at(Kit.lathe([[0.12, 0], [0.4, 0], [0.4, 0.02], [0.36, 0.045], [0.24, 0.05], [0.2, 0.08], [0.12, 0.08], [0.12, 0]], 52, 'z'), X, Y, ADJUSTER_Z - 0.03, 0, 0)); // prettier-ignore
  const ears = Kit.circle(6, 0.43, 0.3).map(([x, y]): Vec2 => [X + x, Y + y]);
  for (const [x, y] of ears) p.add('alu', Kit.at(Kit.cyl(0.05, 0.1, 'z', 14), x, y, FROM - 0.04));
  p.add('zinc', Kit.boltsOn(ears, FROM - 0.09, -1, 0.03));
  p.anchors.push([X, Y + 0.38, ADJUSTER_Z]);
}

/** Electric valve in front of the adjuster. Its pin moves the oil valve in the middle of the camshaft. */
export function camvalve(p: Part): void {
  const z = ADJUSTER_Z - 0.03;
  const put = (g: BufferGeometry, dz = 0) => Kit.at(g, X, Y, z - dz);
  p.add('black', put(Kit.cyl(0.21, 0.07, 'z', 40, 0.016), 0.05), put(Kit.cyl(0.16, 0.05, 'z', 36), 0.1));
  const ears = Kit.poly(Kit.hull([[-0.24, -0.1, 0.06], [0.24, 0.1, 0.06], [0, 0, 0.13]]).filter((_, i) => i % 3 === 0)); // prettier-ignore
  p.add('black', put(Kit.ext(ears, 0.03, { bevel: 0.006, curve: 3 }), 0.03));
  p.add('zinc', Kit.boltsOn([[X - 0.24, Y - 0.1], [X + 0.24, Y + 0.1]], z - 0.045, -1, 0.03)); // prettier-ignore
  p.add('black', Kit.at(Kit.box(0.16, 0.2, 0.09, 0.014), X, Y + 0.26, z - 0.06));
  // Oil valve with its strainer, inside the camshaft
  p.add('steel', put(Kit.cyl(0.05, 0.34, 'z', 20), -0.17), put(Kit.cyl(0.018, 0.1, 'z', 10), -0.02));
  for (const dz of [-0.1, -0.18, -0.26]) p.add('rubber', put(Kit.torus(0.051, 0.006, 'z', 20, 5), dz));
  p.anchors.push([X, Y, z - 0.1]);
}
/** Socket of that valve. */
export const CAM_VALVE: Vec3 = [X, Y + 0.36, ADJUSTER_Z - 0.09];

/** Cylinder with a spring-loaded piston. It keeps oil under pressure for quick adjustments at low engine speed. */
export function accumulator(p: Part): void {
  const { x, z, r, from, to } = TANK;
  const put = (g: BufferGeometry, y = 0) => Kit.at(g, x, y, z);
  p.add('alu', put(Kit.lathe([[0.02, from], [r - 0.03, from], [r, from + 0.04], [r, to - 0.06], [r + 0.04, to - 0.05], [r + 0.04, to], [r - 0.025, to], [r - 0.025, from + 0.05], [0.02, from + 0.05]], 42))); // prettier-ignore
  for (const [dx, dz] of Kit.circle(8, r)) p.add('alu', Kit.at(Kit.box(0.02, to - from - 0.14, 0.02, 0.004), x + dx, (from + to) / 2, z + dz)); // prettier-ignore
  p.add(
    'black',
    put(
      Kit.lathe(
        [
          [0, to],
          [r + 0.045, to],
          [r + 0.045, to + 0.035],
          [r, to + 0.05],
          [0, to + 0.05],
        ],
        40,
      ),
    ),
  );
  for (const [dx, dz] of Kit.circle(3, r + 0.055, 0.6)) {
    // prettier-ignore
    p.add('alu', Kit.at(Kit.cyl(0.036, 0.1, 'y', 12), x + dx, to - 0.05, z + dz)); // prettier-ignore
    p.add('zinc', Kit.at(Kit.hex(0.03, 0.04), x + dx, to + 0.02, z + dz)); // prettier-ignore
  }
  // Channel to the adjuster, with a strainer and the valve that lets no oil back
  p.add(
    'alu',
    Kit.at(Kit.box(0.34, 0.2, 0.16, 0.03), 0.78, 3.66, z - 0.1),
    Kit.at(Kit.box(0.12, 0.3, 0.2, 0.03), 0.84, 3.7, z),
  );
  p.mesh('steel', [put(Kit.cyl(r - 0.03, 0.09, 'y', 30), to - 0.14)], p.addHidden());
  p.mesh('satin', [put(Kit.coil(0.1, 0.016, to - from - 0.26, 7, 90, 6), from + 0.06)], p.addHidden());
  p.anchors.push([x, TOP_Y, z]);
}
