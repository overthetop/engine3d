import type { BufferGeometry } from 'three';
import { belt } from '../../../modeling/belt';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import type { M47Moving } from '../moving';
import { COOLANT_PUMP } from './cooling';

const CRANK = 0.66;
/** Plane of the ribbed belt. */
const Z = 2.74;
const WIDTH = 0.2;
export const ALTERNATOR: Vec2 = [1.42, 0.44];
const STEERING: Vec2 = [-1.24, 1.02];
const COMPRESSOR: Vec2 = [-1.3, 0.02];
const TENSIONER: Vec2 = [0.66, 1.3];

/** One ribbed belt drives the coolant pump, the steering pump, the air conditioning and the alternator. */
export function accessory(p: Part, moving: M47Moving): void {
  moving.accessory = [];
  const wheel = ([x, y]: Vec2, r: number, pieces: Partial<Record<Finish, BufferGeometry[]>>) => {
    const spin = p.addGroup(x, y);
    for (const [finish, list] of Object.entries(pieces)) p.mesh(finish as Finish, list, spin);
    moving.accessory.push({ spin, ratio: CRANK / r });
    return { x, y, r };
  };
  const hub = (r: number) => Kit.at(Kit.lathe([[0, -0.05], [r, -0.05], [r, 0.02], [0.08, 0.05], [0.08, 0.09], [0, 0.09]], 32, 'z'), 0, 0, Z); // prettier-ignore
  const bolts = (r: number, count: number) => Kit.circle(count, r).map(([x, y]) => Kit.at(Kit.hex(0.028, 0.03, 'z'), x, y, Z + 0.045)); // prettier-ignore
  const pulleys = [
    wheel([0, 0], CRANK, damper()),
    wheel(ALTERNATOR, 0.15, { satin: [grooved(0.15, 0.06)], black: [Kit.at(Kit.cyl(0.12, 0.03, 'z', 24), 0, 0, Z + 0.11)] }), // prettier-ignore
    wheel(TENSIONER, 0.17, { plastic: [Kit.at(Kit.ring(0.07, 0.17, 0.21, 'z', 34), 0, 0, Z)], steel: [Kit.at(Kit.ring(0.03, 0.072, 0.21, 'z', 20), 0, 0, Z)] }), // prettier-ignore
    wheel(COOLANT_PUMP, 0.3, { black: [grooved(0.3, 0.24), hub(0.25)], zinc: bolts(0.15, 4) }),
    wheel(STEERING, 0.3, { black: [grooved(0.3, 0.24), hub(0.25)], zinc: bolts(0.14, 3) }),
    wheel(COMPRESSOR, 0.27, { satin: [grooved(0.27, 0.2)], black: [Kit.at(Kit.ring(0.06, 0.21, 0.03, 'z', 34), 0, 0, Z + 0.02)], steel: [Kit.at(Kit.cyl(0.07, 0.12, 'z', 20), 0, 0, Z + 0.03)], bolt: bolts(0.14, 3) }), // prettier-ignore
  ];
  p.add('rubber', belt(pulleys, Z, WIDTH - 0.02).geometry);
  alternator(p);
  steeringPump(p);
  compressor(p);
  // Arm and spring housing of the tensioner
  const [x, y] = TENSIONER;
  p.add('diecast', Kit.at(Kit.box(0.42, 0.14, 0.06, 0.02), x - 0.16, y - 0.12, 2.59, 0, 0, 0.64), Kit.at(Kit.cyl(0.15, 0.11, 'z', 28), x - 0.32, y - 0.24, 2.54)); // prettier-ignore
  p.add('bolt', Kit.at(Kit.hex(0.05, 0.05, 'z'), x, y, Z + 0.12), Kit.at(Kit.cyl(0.03, 0.22, 'z', 12), x, y, 2.68), Kit.at(Kit.hex(0.06, 0.04, 'z'), x - 0.32, y - 0.24, 2.61)); // prettier-ignore
  p.anchors.push([0, 0, Z + 0.1], [...ALTERNATOR, 2.3], [...COMPRESSOR, 2.1], [...STEERING, 2.3]);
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
function damper() {
  const disc = Kit.poly(Kit.circle(48, 0.5));
  for (const [x, y] of Kit.circle(5, 0.33, 0.3)) Kit.hole(disc, x, y, 0.085);
  Kit.hole(disc, 0, 0, 0.1);
  return {
    satin: [grooved(CRANK, 0.53)],
    rubber: [Kit.at(Kit.ring(0.495, 0.535, 0.18, 'z', 48, 0), 0, 0, Z)],
    forged: [Kit.at(Kit.ext(disc, 0.05, { bevel: 0.01, curve: 10 }), 0, 0, Z + 0.02), Kit.at(Kit.ring(0.47, 0.498, 0.17, 'z', 48), 0, 0, Z), Kit.at(Kit.lathe([[0.1, -0.22], [0.17, -0.22], [0.18, 0], [0.21, 0.02], [0.21, 0.07], [0.1, 0.07], [0.1, -0.22]], 32, 'z'), 0, 0, Z)], // prettier-ignore
    bolt: [Kit.at(Kit.cyl(0.16, 0.03, 'z', 28), 0, 0, Z + 0.08), Kit.at(Kit.hex(0.12, 0.11, 'z'), 0, 0, Z + 0.14)],
  };
}

function alternator(p: Part): void {
  const [x, y] = ALTERNATOR;
  const put = (g: BufferGeometry, z: number) => Kit.at(g, x, y, z);
  p.add('alu', put(Kit.lathe([[0.08, -0.14], [0.3, -0.14], [0.345, -0.1], [0.345, 0.09], [0.29, 0.14], [0.08, 0.14], [0.08, -0.14]], 40, 'z'), 2.46), put(Kit.lathe([[0, -0.14], [0.27, -0.14], [0.34, -0.08], [0.34, 0.12], [0, 0.12]], 40, 'z'), 2.08)); // prettier-ignore
  p.add('forged', put(Kit.ring(0.24, 0.335, 0.18, 'z', 40), 2.27));
  p.add('copper', put(Kit.torus(0.268, 0.03, 'z', 32, 7), 2.6));
  p.add('steel', put(Kit.cyl(0.045, 0.2, 'z', 14), 2.66));
  for (const [dx, dy] of Kit.circle(16, 0.345)) for (const z of [2.46, 2.08]) p.add('dark', Kit.at(Kit.box(0.006, 0.055, 0.14, 0), x + dx, y + dy, z, 0, 0, Math.atan2(dy, dx))); // prettier-ignore
  for (const [dx, dy] of Kit.circle(4, 0.36, 0.8)) p.add('zinc', Kit.at(Kit.cyl(0.02, 0.54, 'z', 8), x + dx, y + dy, 2.28)); // prettier-ignore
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
      1.92,
    ),
  );
  p.label(['14 V', '150 A'], 0.24, 0.13, [x + 0.3365, y, 2.27, 0, Math.PI / 2, 0], { background: '#c9ced4', color: '#14171c', metalness: 0.4 }); // prettier-ignore
  // Legs to the block
  for (const dy of [-0.26, 0.26]) p.add('diecast', Kit.at(Kit.box(0.34, 0.1, 0.16, 0.02), x - 0.33, y + dy, 1.9), Kit.at(Kit.box(0.12, 0.12, 0.36, 0.02), x - 0.2, y + dy, 2.06)); // prettier-ignore
}

/** Vane pump that helps to turn the steering wheel. */
function steeringPump(p: Part): void {
  const [x, y] = STEERING;
  p.add('diecast', Kit.at(Kit.lathe([[0, -0.34], [0.16, -0.34], [0.2, -0.3], [0.2, 0.04], [0.23, 0.06], [0.23, 0.14], [0.1, 0.2], [0.08, 0.32], [0, 0.32]], 38, 'z'), x, y, 2.34)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(4, 0.17, 0.4))
    p.add('zinc', Kit.at(Kit.hex(0.026, 0.03, 'z'), x + dx, y + dy, 1.99));
  const [from, to]: Vec3[] = [[x - 0.05, y + 0.16, 2.2], [x - 0.42, y + 0.5, 2.0]]; // prettier-ignore
  p.add('plastic', Kit.at(Kit.cyl(0.07, 0.14, 'y', 20), from[0], from[1] + 0.05, from[2]));
  p.add('rubber', Kit.tube([[from[0], from[1] + 0.1, from[2]], [from[0] - 0.04, from[1] + 0.24, from[2] - 0.02], [to[0] + 0.14, to[1] - 0.02, to[2] + 0.1], to], 0.065, 22, 14)); // prettier-ignore
  p.add('dark', Kit.aim(Kit.cyl(0.048, 0.006, 'y', 14, 0), to, [-0.14, 0.02, -0.1]));
  for (const dy of [-0.14, 0.14]) p.add('diecast', Kit.at(Kit.box(0.42, 0.09, 0.1, 0.02), x + 0.25, y + dy * 1.2, 2.2), Kit.at(Kit.box(0.1, 0.09, 0.5, 0.02), x + 0.34, y + dy * 1.2, 2.0)); // prettier-ignore
}

/** Compressor of the air conditioning, with pistons and a plate that tilts to change the flow. */
function compressor(p: Part): void {
  const [x, y] = COMPRESSOR;
  p.add('alu', Kit.at(Kit.lathe([[0, -0.46], [0.2, -0.46], [0.24, -0.41], [0.24, -0.16], [0.26, -0.14], [0.26, 0.2], [0.23, 0.26], [0.13, 0.32], [0.13, 0.42], [0, 0.42]], 36, 'z'), x, y, 2.2)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(6, 0.24, 0.5)) p.add('alu', Kit.at(Kit.cyl(0.045, 0.62, 'z', 12), x + dx, y + dy, 2.09)); // prettier-ignore
  p.add('alu', Kit.at(Kit.box(0.12, 0.17, 0.36, 0.02), x - 0.2, y + 0.06, 1.9));
  for (const dz of [-0.08, 0.1]) p.add('brass', Kit.at(Kit.cyl(0.05, 0.1, 'x', 14), x - 0.29, y + 0.06, 1.9 + dz));
  for (const dy of [-0.16, 0.16]) for (const z of [1.8, 2.24]) p.add('alu', Kit.at(Kit.box(0.34, 0.09, 0.09, 0.02), x + 0.24, y + dy, z)); // prettier-ignore
}
