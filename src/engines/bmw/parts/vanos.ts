import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec3 } from '../../../types';
import type { BmwMoving } from '../moving';
import { camCenter, CASE_Z, SIDES } from '../shapes';

/** The bottle with oil under pressure stands behind the compressor of the air conditioning. */
const ACCUMULATOR: Vec3 = [-1.46, 0.12, 2.1];
/** Block of solenoid valves under the unit. */
const SOLENOIDS: Vec3 = [0, 2.95, 3.56];
const FACE = CASE_Z + 0.014;
/** Front plate of the unit, and the depth of its cylinders. */
const PLATE = 0.12;
const END = 3.86;
const RADIUS = 0.23;

/** Housing on the front of the head, with one cylinder in line with each camshaft. */
export function vanos(p: Part): void {
  const [ix, iy] = camCenter(1);
  const [ex, ey] = camCenter(-1);
  const plate = Kit.poly(Kit.hull([[ix, iy, 0.42], [ex, ey, 0.42], [0, 3.22, 0.14]]).filter((_, i) => i % 2 === 0)); // prettier-ignore
  for (const [x, y] of [camCenter(1), camCenter(-1)]) Kit.hole(plate, x, y, RADIUS - 0.03);
  p.add('satin', Kit.at(Kit.ext(plate, 0.012, { bevel: 0, curve: 10 }), 0, 0, CASE_Z + 0.007));
  p.add('case', Kit.at(Kit.ext(plate, PLATE, { bevel: 0.018, curve: 10 }), 0, 0, FACE + PLATE / 2));
  const from = FACE + PLATE - 0.01;
  for (const side of SIDES) {
    const [x, y] = camCenter(side);
    const r = RADIUS;
    p.add('case', Kit.at(Kit.lathe([[r - 0.03, 0], [r + 0.05, 0], [r + 0.03, 0.05], [r + 0.02, 0.07], [r + 0.02, END - from - 0.05], [r - 0.03, END - from - 0.05], [r - 0.03, 0]], 40, 'z'), x, y, from)); // prettier-ignore
    // Lid with the plug that gives access to the shaft
    p.add('case', Kit.at(Kit.cyl(r + 0.03, 0.05, 'z', 40, 0.012), x, y, END - 0.02));
    p.add('polish', Kit.at(Kit.ring(0.09, r - 0.03, 0.006, 'z', 36, 0), x, y, END + 0.007));
    p.add('bolt', Kit.at(Kit.hex(0.08, 0.05, 'z'), x, y, END + 0.025));
    for (const [dx, dy] of Kit.circle(5, r + 0.035, 0.5)) {
      p.add('case', Kit.at(Kit.cyl(0.036, END - from - 0.02, 'z', 12), x + dx, y + dy, (from + END) / 2));
      p.add('zinc', Kit.at(Kit.hex(0.024, 0.03, 'z'), x + dx, y + dy, END + 0.012));
    }
    p.anchors.push([x, y, END]);
  }
  // Seat of the solenoid block, and the screws into the head
  p.add('case', Kit.at(Kit.box(0.62, 0.1, 0.26, 0.02), 0, 3.12, FACE + 0.13));
  for (const [x, y] of [[0.85, 3.3], [-0.86, 3.28], [0, 3.72], [0.3, 3.07], [-0.3, 3.07]]) p.add('zinc', Kit.boltAt(0.03, 0.04, x, y, FACE + PLATE, Math.PI / 2)); // prettier-ignore
}

/** One piston for each camshaft. Oil on one side pushes it forward, on the other side back. */
export function vanospistons(p: Part): void {
  for (const side of SIDES) {
    const [x, y] = camCenter(side);
    p.add('satin', Kit.at(Kit.lathe([[0.05, -0.035], [0.196, -0.035], [0.196, -0.012], [0.186, -0.012], [0.186, 0.012], [0.196, 0.012], [0.196, 0.035], [0.05, 0.035], [0.05, -0.035]], 36, 'z'), x, y, 3.68)); // prettier-ignore
    p.add('black', Kit.at(Kit.ring(0.184, 0.199, 0.02, 'z', 36, 0.004), x, y, 3.68));
    // Bearing that lets the shaft turn while the piston stands still
    p.add('steel', Kit.at(Kit.ring(0.045, 0.1, 0.05, 'z', 24), x, y, 3.74));
    p.add('bolt', Kit.at(Kit.hex(0.045, 0.035, 'z'), x, y, 3.785));
    p.anchors.push([x, y, 3.7]);
  }
}

/** Shafts between piston, wheel and camshaft: straight teeth in the camshaft, slanted ones in the wheel. */
export function vanosshafts(p: Part, moving: BmwMoving): void {
  for (const side of SIDES) {
    const [x, y] = camCenter(side);
    const spin = turning(moving, p.addGroup(x, y), 0.5);
    p.mesh('satin', [Kit.at(Kit.cyl(0.042, 0.72, 'z', 20), 0, 0, 3.41)], spin);
    p.mesh('forged', [Kit.at(Kit.helicalGear({ teeth: 14, r: 0.082 }, 0.16, 28, 0.03), 0, 0, 3.17)], spin);
    p.mesh('forged', [Kit.at(Kit.gear(0.058, 18, 0.12, { bore: 0.02, depth: 0.009, bevel: 0 }), 0, 0, 3.02)], spin);
    p.anchors.push([x, y, 3.45]);
  }
}

/** Pump for 100 bar in the unit. Two lugs on the wheel of the exhaust camshaft drive its rotor. */
export function vanospump(p: Part, moving: BmwMoving): void {
  const [x, y] = camCenter(-1);
  const spin = turning(moving, p.addGroup(x, y), 0.5);
  p.mesh('steel', [Kit.at(Kit.ring(0.06, 0.13, 0.09, 'z', 32), 0, 0, 3.445)], spin);
  for (const [dx, dy] of Kit.circle(6, 0.142)) p.mesh('polish', [Kit.at(Kit.cyl(0.022, 0.05, 'x', 12), dx, dy, 3.445, 0, 0, Math.atan2(dy, dx))], spin); // prettier-ignore
  // Drive disc with its two lugs
  p.mesh('satin', [Kit.at(Kit.ring(0.06, 0.17, 0.025, 'z', 32), 0, 0, 3.37)], spin);
  for (const s of [-1, 1]) p.mesh('satin', [Kit.at(Kit.box(0.045, 0.06, 0.1, 0.006), 0, s * 0.145, 3.32)], spin);
  p.add('forged', Kit.at(Kit.ring(0.172, 0.197, 0.09, 'z', 36), x + 0.004, y, 3.445));
  p.anchors.push([x, y, 3.4]);
}

/** Four valves in one block: two for each camshaft, one to advance it and one to retard it. */
export function vanossolenoids(p: Part): void {
  const [x, y, z] = SOLENOIDS;
  p.add('black', Kit.at(Kit.box(0.6, 0.18, 0.28, 0.024), x, y + 0.02, z));
  for (const dx of [-0.21, -0.07, 0.07, 0.21]) {
    p.add('satin', Kit.at(Kit.cyl(0.054, 0.05, 'z', 20), x + dx, y + 0.02, z + 0.155));
    p.add('dark', Kit.at(Kit.cyl(0.022, 0.006, 'z', 10, 0), x + dx, y + 0.02, z + 0.182));
  }
  // The connector with six pins faces the intake side
  p.add('black', Kit.at(Kit.box(0.1, 0.12, 0.16, 0.012), x + 0.34, y + 0.02, z + 0.02));
  p.add('dark', Kit.at(Kit.box(0.006, 0.09, 0.13, 0), x + 0.391, y + 0.02, z + 0.02));
  for (const dx of [-0.26, 0.26]) p.add('zinc', Kit.boltAt(0.022, 0.03, x + dx, y - 0.07, z - 0.05, Math.PI));
  p.anchors.push([x, y, z + 0.18]);
}

/** Steel bottle filled with nitrogen, with its bracket and the hose up to the unit. */
export function accumulator(p: Part): void {
  const [x, y, z] = ACCUMULATOR;
  p.add('gloss', Kit.at(Kit.lathe([[0, -0.36], [0.06, -0.35], [0.14, -0.3], [0.165, -0.22], [0.165, 0.2], [0.14, 0.29], [0.06, 0.34], [0, 0.35]], 28), x, y, z)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.hex(0.06, 0.1), x, y + 0.38, z));
  for (const dy of [-0.14, 0.14]) {
    p.add('zinc', Kit.at(Kit.ring(0.164, 0.176, 0.05, 'y', 28, 0), x, y + dy, z));
    p.add('forged', Kit.at(Kit.box(0.42, 0.05, 0.08, 0.008), x + 0.35, y + dy, z));
    p.add('zinc', Kit.boltAt(0.03, 0.04, x + 0.5, y + dy + 0.026, z));
  }
  const [ex, ey] = camCenter(-1);
  p.add('rubber', Kit.tube([[x, y + 0.42, z], [x + 0.02, y + 0.62, z + 0.06], [x + 0.2, 0.95, 2.5], [-1.0, 1.7, 2.85], [-1.02, 2.4, 3.05], [-1.06, 2.95, 3.25], [-1.04, 3.12, 3.42]], 0.036, 50, 9)); // prettier-ignore
  p.add(
    'satin',
    Kit.tube(
      [
        [-1.04, 3.12, 3.42],
        [-1.02, 3.19, 3.5],
        [ex - 0.44, ey - 0.24, 3.53],
      ],
      0.03,
      10,
      9,
    ),
  );
  p.add('zinc', Kit.at(Kit.hex(0.05, 0.08, 'z'), ex - 0.41, ey - 0.23, 3.53));
  p.add('copper', Kit.at(Kit.ring(0.03, 0.05, 0.012, 'z', 16), ex - 0.41, ey - 0.23, 3.484));
  p.anchors.push([x, y, z]);
}
