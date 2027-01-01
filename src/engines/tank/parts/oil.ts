import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { arc, arch, mirrored, nutsOn } from '../shapes';
import { CASE, RAIL_Y } from './case';

/** The two oil filters lie side by side at the top of the housing in front of the damper. */
export const FILTER = { x: 0.34, y: 1.72, r: 0.27 };
const Z0 = CASE.front;
/** Front of the housing round the damper, and of the part with the filters. */
export const HOUSING = { face: 3.72, top: 3.98 };
/** Where the fuel valve of the heaters sits on it. */
export const HEATER_VALVE: Vec2 = [-0.79, -0.4];

const OVAL = Kit.hull([[FILTER.x, FILTER.y, 0.37], [-FILTER.x, FILTER.y, 0.37]], 0, 40); // prettier-ignore
const BODY: readonly Vec2[] = mirrored([
  [1.08, RAIL_Y],
  [1.08, RAIL_Y + 0.1],
  [0.97, RAIL_Y + 0.16],
  [0.97, 0.45],
  [0.86, 0.72],
  [0.86, 1.28],
  [0.71, 1.72],
  [0.62, 1.95],
  [0.34, 2.09],
]);

/** Housing at the front round the vibration damper, with most of the engine's oil passages in its walls. */
export function damperhousing(p: Part): void {
  const depth = HOUSING.face - 0.05 - Z0;
  p.add('alu', Kit.at(Kit.ext(arch(BODY, 0.06), depth, { bevel: 0.008 }), 0, 0, Z0 + depth / 2));
  const face = Kit.poly(BODY);
  Kit.hole(Kit.hole(Kit.hole(face, 0, 0, 0.6), FILTER.x, FILTER.y, 0.285), -FILTER.x, FILTER.y, 0.285);
  p.add('alu', Kit.at(Kit.ext(face, 0.06, { bevel: 0.014, curve: 18 }), 0, 0, HOUSING.face - 0.03));
  p.add('alu', Kit.wall(OVAL, Kit.inset(OVAL, 0.05), HOUSING.face - 0.02, HOUSING.top));
  // Floor between damper and filters, and the back wall of the filters
  p.add('alu', Kit.at(Kit.box(1.66, 0.06, 0.58, 0.01), 0, 1.24, 3.4), Kit.at(Kit.ext(Kit.poly(OVAL), 0.03, { bevel: 0 }), 0, 0, Z0 + 0.03)); // prettier-ignore
  // Oil passages drilled through thick ribs, closed by plugs
  for (const s of [1, -1]) {
    p.add('alu', Kit.at(Kit.cyl(0.07, 1.72, 'y', 18), s * 0.87, 0.12, HOUSING.face - 0.02), Kit.at(Kit.cyl(0.06, 1.3, 'y', 18), s * 0.69, 0.55, HOUSING.face - 0.02)); // prettier-ignore
    for (const y of [-0.45, 0.35, 0.99]) p.add('brass', Kit.at(Kit.hex(0.04, 0.03, 'z'), s * 0.87, y, HOUSING.face + 0.06)); // prettier-ignore
  }
  p.add('alu', Kit.at(Kit.cyl(0.075, 1.5, 'x', 14), 0, 1.02, HOUSING.face - 0.02), Kit.at(Kit.cyl(0.06, 1.5, 'x', 18), 0, 0.84, HOUSING.face - 0.02)); // prettier-ignore
  // Round cover over the damper, which carries the fuel supply pump
  p.add('alu', Kit.at(Kit.lathe([[0.19, 0.03], [0.19, 0], [0.66, 0], [0.66, 0.03], [0.62, 0.045], [0.34, 0.06], [0.3, 0.09], [0.19, 0.09], [0.19, 0.03]], 44, 'z'), 0, 0, HOUSING.face)); // prettier-ignore
  p.add('zinc', nutsOn(Kit.circle(12, 0.625, 0.13), HOUSING.face + 0.032, 1, 0.03));
  p.add('zinc', nutsOn([[1.02, -0.5], [1.02, -0.1], [1.02, 0.4], [-1.02, -0.5], [-1.02, -0.1], [-1.02, 0.3]], Z0 + 0.03, 1, 0.03)); // prettier-ignore
  for (let i = 0; i < 6; i++) p.add('zinc', Kit.at(Kit.hex(0.03, 0.045), -0.9 + i * 0.36, RAIL_Y + 0.06, HOUSING.face + 0.06)); // prettier-ignore
  for (const s of [1, -1]) p.add('alu', Kit.at(Kit.box(0.13, 0.05, 0.9, 0.012), s * 1.03, RAIL_Y + 0.025, 3.56));
  p.add('alu', Kit.at(Kit.box(2.19, 0.05, 0.2, 0.012), 0, RAIL_Y + 0.025, 3.92));
  // Valve that lets fuel to the heaters of the intake air
  p.add('alu', Kit.at(Kit.box(0.16, 0.14, 0.1, 0.012), ...HEATER_VALVE, HOUSING.face + 0.05));
  p.add('zinc', Kit.at(Kit.cyl(0.062, 0.16, 'z', 20), ...HEATER_VALVE, HOUSING.face + 0.17));
  for (const s of [1, -1]) p.add('brass', Kit.at(Kit.hex(0.03, 0.06, 'x'), HEATER_VALVE[0] + s * 0.1, HEATER_VALVE[1], HOUSING.face + 0.05)); // prettier-ignore
  // Eyes that lift the front of the engine
  for (const s of [1, -1]) {
    const eye = Kit.poly([[s * 0.62 - 0.1, 1.9], [s * 0.62 + 0.1, 1.9], ...arc(s * 0.62, 2.16, 0.1, 0, 180, 10)]);
    Kit.hole(eye, s * 0.62, 2.16, 0.05);
    p.add('forged', Kit.at(Kit.ext(eye, 0.06, { bevel: 0.01 }), 0, 0, 3.3));
  }
  p.anchors.push([0.95, 0.6, HOUSING.face], [-0.95, 0.6, HOUSING.face], [0, 0.72, HOUSING.face]);
}

/** Two perforated filter elements. All the oil passes them. */
export function oilfilters(p: Part): void {
  for (const s of [1, -1]) {
    const at = (g: ReturnType<typeof Kit.ring>, z: number) => Kit.at(g, s * FILTER.x, FILTER.y, z);
    p.add('satin', at(Kit.ring(0.115, FILTER.r, 0.03, 'z', 28), 3.17), at(Kit.ring(0.115, FILTER.r, 0.03, 'z', 28), 3.89)); // prettier-ignore
    p.add('olive', at(Kit.ring(FILTER.r - 0.012, FILTER.r - 0.006, 0.7, 'z', 32, 0), 3.53));
    for (let row = 0; row < 5; row++) p.add('dark', Kit.circle(12, FILTER.r - 0.006, row * 0.26).map(([x, y]) => at(Kit.at(Kit.cyl(0.018, 0.006, 'y', 5, 0).rotateZ(Math.atan2(y, x) - Math.PI / 2), x, y), 3.27 + row * 0.13))); // prettier-ignore
    p.add('rubber', at(Kit.ring(0.1, 0.125, 0.04, 'z', 24), 3.91));
    p.anchors.push([s * FILTER.x, FILTER.y, 3.9]);
  }
}

/** Oval cover at the front that lets the filters out without draining the engine. */
export function filtercover(p: Part): void {
  const z = HOUSING.top;
  p.add('rubber', Kit.at(Kit.ext(Kit.poly(Kit.inset(OVAL, 0.004)), 0.008, { bevel: 0 }), 0, 0, z + 0.005));
  p.add('alu', Kit.at(Kit.ext(Kit.poly(OVAL), 0.04, { bevel: 0.01 }), 0, 0, z + 0.03));
  p.add('alu', Kit.at(Kit.ext(Kit.rect(0.86, 0.44, 0.1), 0.06, { bevel: 0.02, curve: 6 }), 0, FILTER.y, z + 0.075));
  for (let i = 0; i < 7; i++) p.add('alu', Kit.at(Kit.box(0.72, 0.022, 0.03, 0.006), 0, FILTER.y - 0.15 + i * 0.05, z + 0.115)); // prettier-ignore
  p.add('zinc', nutsOn(Kit.along(Kit.inset(OVAL, 0.045), 0.344), z + 0.05, 1, 0.028));
  p.anchors.push([0, FILTER.y, z + 0.1]);
}

/** Valves in the housing that hold the oil pressure and let oil past blocked filters, pulled out to the right. */
export function oilvalves(p: Part): void {
  const valve = (y: number, r: number) => {
    const at = (g: ReturnType<typeof Kit.cyl>, x: number) => Kit.at(g, x, y, 3.27);
    p.add('steel', at(Kit.ring(r * 0.62, r, 0.16, 'x', 24), 0.85), at(Kit.cyl(r * 0.6, 0.12, 'x', 20), 0.8));
    p.add('blued', at(Kit.coil(r * 0.5, 0.008, 0.14, 6, 40, 4).rotateZ(-Math.PI / 2), 0.85));
    p.add('alu', at(Kit.cyl(r * 1.35, 0.05, 'x', 26), 0.985), at(Kit.cyl(r, 0.06, 'x', 24), 0.94));
    p.add(
      'zinc',
      [-1, 1].map((s) => at(Kit.at(Kit.hex(0.026, 0.035, 'x'), 0, 0, s * r * 1.02), 1.02)),
    );
    p.anchors.push([1, y, 3.27]);
  };
  valve(0.22, 0.1);
  valve(0.56, 0.085);
}

/** Hoses and tubes that carry oil to the coolers, turbochargers, injection pump and fans. */
export function oilhoses(p: Part): void {
  const hose = (r: number, points: Vec3[], steps = 26) => {
    p.add('rubber', Kit.tube(points, r, steps, 10));
    for (const [i, j] of [
      [0, 1],
      [points.length - 1, points.length - 2],
    ]) {
      const [a, b] = [points[i], points[j]];
      const way: Vec3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      p.add('zinc', Kit.aim(Kit.at(Kit.hex(r * 1.3, r * 2.4), 0, r * 0.8, 0), a, way));
    }
  };
  for (const s of [1, -1]) {
    // To and from the engine oil cooler of either bank
    hose(0.075, [[s * 0.92, 1.02, 3.5], [s * 1.2, 1.14, 3.5], [s * 1.9, 1.52, 3.42], [s * 2.7, 1.84, 3.3], [s * 3.1, 1.97, 3.24], [s * 3.32, 2.0, 3.1]]); // prettier-ignore
    hose(0.075, [[s * 0.94, 0.8, 3.4], [s * 1.15, 0.88, 3.38], [s * 1.5, 1.12, 3.34], [s * 2.2, 1.44, 3.32], [s * 3.1, 1.74, 3.32], [s * 3.5, 1.9, 3.25], [s * 3.58, 2.0, 3.1]]); // prettier-ignore
    // To the turbocharger at the rear
    hose(0.032, [[0, 2.45, -2.62], [s * 0.2, 2.72, -2.95], [s * 0.8, 3.2, -3.22], [s * 1.5, 3.42, -3.38], [s * 2.2, 3.42, -3.6], [s * 3.4, 3.42, -3.72], [s * 4.2, 3.4, -3.66], [s * 4.36, 3.2, -3.56]], 34); // prettier-ignore
  }
  p.add('satin', Kit.tube([[0.2, 2.06, 3.3], [0.2, 2.24, 3.0], [0.4, 2.3, 2.5], [0.5, 2.34, 1.5], [0.53, 2.34, 0.5], [0.5, 2.36, -0.6], [0.48, 2.42, -1.7], [0.3, 2.45, -2.25], [0, 2.45, -2.6]], 0.03, 40, 7)); // prettier-ignore
  hose(
    0.026,
    [
      [0.53, 2.34, 0.45],
      [0.58, 2.2, 0.4],
      [0.58, 2.0, 0.34],
      [0.5, 1.9, 0.3],
    ],
    12,
  );
  p.anchors.push([2.4, 1.6, 3.4], [-2.4, 1.6, 3.4], [0, 2.45, -2.6]);
}

/** Tube at the left rear through which oil is filled in, with the cap and, farther forward, the dipstick. */
export function fillertube(p: Part): void {
  p.add('satin', Kit.tube([[-1.1, -0.95, -1.05], [-1.3, -0.9, -1.1], [-1.75, -0.55, -1.15], [-2.3, 0.1, -1.3]], 0.085, 14, 12)); // prettier-ignore
  p.add('satin', Kit.tube([[-2.36, 0.16, -1.33], [-2.8, 0.45, -1.7], [-3.5, 0.78, -2.5], [-4.2, 1.15, -3.6], [-4.8, 1.6, -3.95], [-5.06, 2.1, -4.0], [-5.1, 2.9, -3.99], [-5.1, 3.5, -3.98]], 0.085, 40, 12)); // prettier-ignore
  p.add(
    'rubber',
    Kit.tube(
      [
        [-2.2, -0.03, -1.27],
        [-2.33, 0.14, -1.315],
        [-2.48, 0.31, -1.4],
      ],
      0.105,
      7,
      14,
    ),
  );
  p.add('zinc', Kit.at(Kit.box(0.05, 0.26, 0.26, 0.008), -1.16, -0.94, -1.05));
  p.add('alu', Kit.at(Kit.lathe([[0.085, -0.1], [0.11, -0.08], [0.16, 0.02], [0.16, 0.1], [0.085, 0.1], [0.085, -0.1]], 28), -5.1, 3.55, -3.98)); // prettier-ignore
  p.add('black', Kit.at(Kit.cyl(0.17, 0.06, 'y', 28), -5.1, 3.68, -3.98));
  p.add('zinc', Kit.at(Kit.box(0.4, 0.03, 0.07, 0.006), -5.1, 3.72, -3.98), Kit.at(Kit.cyl(0.03, 0.14, 'z', 10), -5.28, 3.69, -3.98)); // prettier-ignore
  // Dipstick between cylinders 2L and 3L
  p.add('satin', Kit.tube([[-1.1, -0.9, 0.8], [-1.25, -0.8, 0.8], [-1.42, -0.1, 0.8], [-2.0, 0.55, 0.8], [-2.55, 1.05, 0.8], [-2.95, 1.5, 0.8]], 0.03, 22, 7)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.box(0.05, 0.16, 0.2, 0.006), -1.15, -0.9, 0.8));
  p.add('yellow', Kit.at(Kit.torus(0.06, 0.012, 'z', 20, 6), -3.0, 1.59, 0.8));
  p.anchors.push([-5.1, 3.6, -3.98], [-3.5, 0.78, -2.5]);
}
