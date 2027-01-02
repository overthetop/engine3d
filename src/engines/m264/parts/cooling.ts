import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { boltAt, box } from '../shapes';

/** Shaft of the coolant pump, low at the front of the exhaust side. */
export const PUMP_AT = { x: -1.95, y: -0.48, rear: 1.92, volute: 2.52, front: 2.9 } as const;
/** Plug on the rear lid of its motor. */
export const PUMP_PLUG: Vec3 = [PUMP_AT.x - 0.43, PUMP_AT.y - 0.16, 2.3];
/** Middle of the thermostat housing in front of the pump. */
export const THERMOSTAT: Vec3 = [-2.28, 0.14, 3.24];
/** Where the large hose and the small one start, above the thermostat. */
const HOSES: readonly [Vec3, Vec3] = [
  [-1.74, 0.98, 3.24],
  [-2.05, 0.86, 3.2],
];

/** Pump with an electric motor of its own. The engine computer sets its speed, whatever the crankshaft does. */
export function coolantpump(p: Part): void {
  const { x, y, rear, volute, front } = PUMP_AT;
  const put = (g: BufferGeometry, z: number, dx = 0, dy = 0) => Kit.at(g, x + dx, y + dy, z);
  // Motor: an aluminum pot with ribs, and the lid over its electronics
  p.add('diecast', put(Kit.lathe([[0, 0], [0.37, 0], [0.39, 0.02], [0.39, 0.4], [0.43, 0.42], [0.43, 0.6], [0, 0.6]], 31, 'z'), rear)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(14, 0.395)) p.add('diecast', Kit.at(box(0.05, 0.03, 0.34, 0.006), x + dx, y + dy, rear + 0.21, 0, 0, Math.atan2(dy, dx))); // prettier-ignore
  p.add('black', put(Kit.lathe([[0, -0.1], [0.34, -0.1], [0.4, -0.07], [0.42, -0.02], [0.42, 0.03], [0, 0.03]], 31, 'z'), rear)); // prettier-ignore
  p.add('black', Kit.at(box(0.18, 0.2, 0.22, 0.02), PUMP_PLUG[0] + 0.09, PUMP_PLUG[1], PUMP_PLUG[2]));
  // Spiral housing in front of it, with the neck to the block
  p.add('diecast', put(Kit.lathe([[0, 0], [0.45, 0], [0.47, 0.04], [0.46, 0.22], [0.36, 0.3], [0.2, 0.32], [0.2, 0.38], [0, 0.38]], 31, 'z'), volute)); // prettier-ignore
  p.add('diecast', Kit.tube([[x + 0.3, y + 0.22, 2.66], [x + 0.5, y + 0.44, 2.62], [x + 0.72, y + 0.52, 2.46], [-1.02, y + 0.54, 2.3]], 0.15, 18, 16)); // prettier-ignore
  p.add('rubber', Kit.at(Kit.torus(0.155, 0.018, 'x', 18, 6), -1.06, y + 0.54, 2.31));
  // Ears with rubber bushes, so that the motor cannot be heard in the car
  for (const [dx, dy] of Kit.circle(3, 0.53, 0.62)) {
    p.add('diecast', put(Kit.cyl(0.11, 0.14, 'z', 14), volute + 0.1, dx, dy));
    p.add('rubber', put(Kit.ring(0.045, 0.085, 0.16, 'z', 12), volute + 0.1, dx, dy));
    p.add('zinc', boltAt(0.05, 0.06, x + dx, y + dy, volute + 0.19, Math.PI / 2));
  }
  p.label('12 V', 0.3, 0.14, [x - 0.396, y + 0.1, rear + 0.24, 0, -Math.PI / 2, 0], { background: '#c9ced4', color: '#14171c', metalness: 0.4 }); // prettier-ignore
  p.anchors.push([x, y, rear + 0.3], [x, y, front]);
}

/** Arm of die-cast aluminum that holds the pump on the corner of the block. */
export function pumpbracket(p: Part): void {
  const { x, y, volute } = PUMP_AT;
  const z = volute - 0.04;
  const arm = Kit.poly([[-1.23, 0.74], [-1.3, 0.76], [x + 0.28, y + 0.6], [x - 0.16, y + 0.62], [x - 0.2, y + 0.5], [x + 0.2, y + 0.42], [x + 0.48, y + 0.1], [x + 0.46, y - 0.28], [x + 0.14, y - 0.48], [x + 0.18, y - 0.64], [x + 0.46, y - 0.56], [-1.2, -0.74], [-1.12, -0.72]]); // prettier-ignore
  Kit.hole(arm, -1.36, 0.36, 0.08);
  Kit.hole(arm, -1.28, -0.46, 0.08);
  p.add('diecast', Kit.at(Kit.ext(arm, 0.07, { bevel: 0.014, curve: 8 }), 0, 0, z));
  p.add('diecast', Kit.at(box(0.06, 1.44, 0.4, 0.014), -1.185, -0.01, z - 0.18, 0, 0, 0.0816));
  for (const [dy, turn] of [[0.46, -0.1], [-0.18, 0], [-0.62, 0.12]]) p.add('diecast', Kit.at(box(0.3, 0.045, 0.3, 0.01), -1.32, dy, z - 0.14, 0, 0, turn)); // prettier-ignore
  for (const dy of [0.56, -0.4])
    p.add('zinc', boltAt(0.046, 0.06, -1.215 - dy * 0.08, dy, z - 0.24, 0, 0, Math.PI / 2));
  p.anchors.push([-1.24, 0.1, z + 0.04]);
}

/** Housing of plastic with a rotary slide. An electric motor turns it, and so shares the coolant between its necks. */
export function thermostat(p: Part): void {
  const [x, y, z] = THERMOSTAT;
  const put = (g: BufferGeometry, dx = 0, dy = 0, dz = 0) => Kit.at(g, x + dx, y + dy, z + dz);
  p.add('black', put(Kit.lathe([[0, -0.56], [0.26, -0.56], [0.28, -0.53], [0.28, 0.36], [0, 0.36]], 27)), put(box(0.5, 0.64, 0.32, 0.03), 0.16, -0.16, -0.08)); // prettier-ignore
  for (const dy of [-0.4, -0.2, 0, 0.2]) p.add('black', put(Kit.torus(0.283, 0.014, 'y', 24, 5), 0, dy));
  // Drive of the slide on top, with its plug
  p.add('diecast', put(Kit.ext(Kit.rect(0.74, 0.52, 0.12), 0.07).rotateX(Math.PI / 2), 0.04, 0.4));
  p.add('black', put(box(0.46, 0.15, 0.36, 0.03), -0.02, 0.5), put(box(0.2, 0.1, 0.14, 0.012), -0.3, 0.52, 0));
  for (const [dx, dz] of [[-0.28, 0.2], [0.34, 0.2], [0.34, -0.2], [-0.28, -0.2]]) p.add('zinc', put(Kit.cyl(0.05, 0.12, 'y', 8), 0.04 + dx, 0.42, dz), boltAt(0.034, 0.045, x + 0.04 + dx, y + 0.48, z + dz)); // prettier-ignore
  // Necks: two up to the hoses, one from the radiator, one to the heater and one to the gearbox cooler
  const neck = (from: Vec3, out: Vec3, r: number, long: number) => {
    const end = from.map((v, i) => v + out[i] * long) as unknown as Vec3;
    p.add('black', Kit.aim(Kit.at(Kit.ring(r - 0.03, r, long, 'y', 24), 0, long / 2, 0), from, out), Kit.aim(Kit.ring(r - 0.01, r + 0.022, 0.04, 'y', 24), end, out)); // prettier-ignore
    p.add('dark', Kit.aim(Kit.cyl(r - 0.03, 0.01, 'y', 20, 0), from.map((v, i) => v + out[i] * (long - 0.02)) as unknown as Vec3, out)); // prettier-ignore
  };
  neck([x - 0.2, y + 0.16, z + 0.04], [-0.93, 0.02, 0.37], 0.17, 0.32);
  neck([x - 0.16, y - 0.12, z + 0.06], [-0.72, -0.28, 0.63], 0.12, 0.42);
  neck([x - 0.14, y - 0.42, z + 0.02], [-0.96, -0.02, 0.28], 0.12, 0.36);
  for (const [i, [hx, hy, hz]] of HOSES.entries()) p.add('black', Kit.tube([[x + 0.26, y + (i ? 0.1 : -0.12), z - 0.04], [hx - 0.06, y + (i ? 0.16 : 0), hz], [hx, y + 0.28, hz], [hx, hy, hz]], i ? 0.09 : 0.12, 18, 16)); // prettier-ignore
  // Way back into the pump
  p.add('black', Kit.tube([[x + 0.1, y - 0.3, z - 0.14], [x + 0.2, y - 0.42, z - 0.24], [PUMP_AT.x, PUMP_AT.y, 2.96], [PUMP_AT.x, PUMP_AT.y, 2.86]], 0.19, 16, 16)); // prettier-ignore
  p.anchors.push([x, y, z + 0.28], [x - 0.5, y + 0.28, z]);
}

/** Two molded hoses that cross in front of the filter, from the thermostat to the intake side. */
export function coolanthoses(p: Part): void {
  const [a, b] = HOSES;
  const clamp = (at: Vec3, axis: Vec3, r: number) => p.add('zinc', Kit.aim(Kit.ring(r, r + 0.014, 0.05, 'y', 26, 0), at, axis)); // prettier-ignore
  p.add('rubber', Kit.tube([[a[0], a[1] - 0.14, a[2]], [a[0], a[1] + 0.16, a[2]], [-1.5, 1.66, 3.28], [-0.95, 2.1, 3.4], [-0.2, 2.33, 3.5], [0.5, 2.36, 3.48], [1.0, 2.4, 3.24], [1.28, 2.42, 2.9], [1.22, 2.42, 2.56], [1.17, 2.42, 2.36]], 0.145, 50, 16)); // prettier-ignore
  p.add('rubber', Kit.tube([[b[0], b[1] - 0.12, b[2]], [b[0], b[1] + 0.2, b[2]], [-1.78, 1.52, 3.18], [-1.2, 1.94, 3.18], [-0.5, 2.0, 3.32], [0.4, 2.0, 3.32], [0.96, 1.98, 3.12], [1.3, 1.93, 2.8], [1.38, 1.88, 2.5], [1.38, 1.87, 2.2]], 0.105, 50, 16)); // prettier-ignore
  // Stretch of plastic with a coupling, and the holder that ties both together
  p.add('black', Kit.aim(Kit.ring(0.13, 0.172, 0.34, 'y', 18), [0.3, 2.358, 3.488], [1, 0.03, -0.03]), Kit.aim(Kit.ring(0.15, 0.19, 0.07, 'y', 18), [0.1, 2.352, 3.495], [1, 0.04, -0.01])); // prettier-ignore
  p.add('black', Kit.at(box(0.09, 0.42, 0.06, 0.012), -0.28, 2.16, 3.5));
  clamp([a[0], a[1] - 0.02, a[2]], [0, 1, 0], 0.146);
  clamp([b[0], b[1], b[2]], [0, 1, 0], 0.106);
  clamp([1.196, 2.42, 2.46], [0.25, 0, 0.97], 0.146);
  // Neck of aluminum on the front of the head
  p.add('diecast', Kit.tube([[1.19, 2.42, 2.48], [1.17, 2.42, 2.3], [1.14, 2.42, 2.1], [1.06, 2.42, 1.96], [0.98, 2.42, 1.9]], 0.12, 14, 16), Kit.at(box(0.1, 0.44, 0.3, 0.02), 1.0, 2.42, 1.93)); // prettier-ignore
  for (const dy of [-0.16, 0.16]) p.add('zinc', boltAt(0.036, 0.05, 1.05, 2.42 + dy, 1.84, 0, 0, -Math.PI / 2));
  p.anchors.push([-0.6, 2.3, 3.4], [0.9, 2.1, 3.2]);
}

/** Pipes along the intake side, below the manifold, to the heater at the rear and back. */
export function coolantpipes(p: Part): void {
  const way = (dy: number, out: number, r: number): Vec3[] => [[1.38, 1.87 + dy, 2.16], [1.38, 1.86 + dy, 1.7], [1.38, 1.82 + dy, 0.4], [1.38, 1.8 + dy, -1.0], [1.36, 1.83 + dy, -1.8], [1.36 + out, 2.0 + dy, -2.2], [1.4 + out, 2.3 + dy + r, -2.46], [1.42 + out, 2.56 + dy + r, -2.5]]; // prettier-ignore
  for (const [dy, out, r] of [
    [0, 0, 0.095],
    [-0.24, -0.22, 0.075],
  ]) {
    const path = way(dy, out, r);
    p.add('plastic', Kit.tube(path, r, 40, 12));
    const end = path[path.length - 1];
    p.add('black', Kit.at(Kit.ring(r - 0.02, r + 0.03, 0.16, 'y', 20), ...end), Kit.at(Kit.torus(r + 0.03, 0.014, 'y', 20, 6), end[0], end[1] - 0.04, end[2])); // prettier-ignore
    p.add('dark', Kit.at(Kit.cyl(r - 0.02, 0.01, 'y', 18, 0), end[0], end[1] + 0.076, end[2]));
  }
  // Small pipe to the coolant jacket of the block
  p.add(
    'plastic',
    Kit.tube(
      [
        [1.38, 1.62, 1.74],
        [1.24, 1.56, 1.74],
        [1.04, 1.52, 1.74],
        [0.8, 1.54, 1.74],
      ],
      0.07,
      16,
      14,
    ),
  );
  // Clips on the oil separator, and a strap to the block at the rear
  for (const z of [0.9, 0.14, -1.72]) p.add('black', Kit.at(box(0.34, 0.42, 0.06, 0.014), 1.33, 1.7, z));
  p.add('zinc', Kit.at(box(0.42, 0.03, 0.08, 0.006), 0.98, 1.56, -1.72), boltAt(0.034, 0.045, 0.84, 1.58, -1.72));
  p.anchors.push([1.38, 1.82, 0.5], [1.42, 2.3, -2.4]);
}
