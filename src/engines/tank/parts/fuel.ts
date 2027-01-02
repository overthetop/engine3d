import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec3 } from '../../../types';
import { dims, GEARS } from '../dims';
import { seat, type TankMoving } from '../moving';
import { CYLINDERS, nutsOn, onCylinder, slab, zOf } from '../shapes';
import { FLOOR_Y } from './case';
import { NOZZLE_DEG } from './cylinders';
import { HOUSING } from './oil';

const PUMP = GEARS.pump;

/** Gear pump on the front cover that brings the fuel to the injection pump, with the coupling in front of the damper. */
export function supplypump(p: Part, moving: TankMoving): void {
  const z = HOUSING.face + 0.09;
  const spin = turning(moving, p.addGroup(), -1);
  p.mesh('steel', [Kit.at(Kit.ring(0.07, 0.17, 0.05, 'z', 28), 0, 0, 3.52), Kit.at(Kit.cyl(0.05, 0.42, 'z', 16), 0, 0, 3.7)], spin); // prettier-ignore
  p.mesh('bolt', nutsOn(Kit.circle(6, 0.13), 3.545, 1, 0.016, 0.02), spin);
  p.add('alu', Kit.at(Kit.ext(Kit.rect(0.44, 0.44, 0.06), 0.05, { bevel: 0.01 }), 0, 0, z + 0.03), Kit.at(Kit.cyl(0.17, 0.2, 'z', 32), 0, 0, z + 0.15)); // prettier-ignore
  p.add('case', Kit.at(Kit.ext(Kit.poly(Kit.hull([[0, 0.05, 0.15], [0, -0.1, 0.13]])), 0.16, { bevel: 0.014 }), 0, 0, z + 0.33)); // prettier-ignore
  p.add(
    'zinc',
    nutsOn(
      [
        [0.18, 0.18],
        [-0.18, 0.18],
        [0.18, -0.18],
        [-0.18, -0.18],
      ],
      z + 0.055,
      1,
      0.026,
    ),
  );
  p.add(
    'bolt',
    nutsOn(
      [
        [0.1, 0.1],
        [-0.1, 0.1],
        [0.08, -0.16],
        [-0.08, -0.16],
      ],
      z + 0.41,
      1,
      0.02,
    ),
  );
  // In from the primary filter, out to the separator, and the valve that keeps the fuel from running back
  p.add('brass', Kit.at(Kit.hex(0.05, 0.1, 'x'), 0.2, 0.04, z + 0.33), Kit.at(Kit.hex(0.05, 0.1, 'x'), -0.2, 0.04, z + 0.33)); // prettier-ignore
  p.add('rubber', Kit.tube([[0.24, 0.04, 4.14], [0.5, 0.05, 4.16], [0.95, -0.05, 4.02], [1.25, -0.16, 3.75], [1.42, -0.22, 3.55]], 0.045, 20, 9)); // prettier-ignore
  p.add('rubber', Kit.tube([[-0.24, 0.04, 4.14], [-0.5, 0.02, 4.16], [-0.95, -0.12, 4.04], [-1.25, -0.25, 3.85], [-1.42, -0.2, 3.7]], 0.045, 20, 9)); // prettier-ignore
  p.add('brass', Kit.aim(Kit.at(Kit.hex(0.065, 0.2), 0, 0, 0), [-0.95, -0.12, 4.04], [-1, -0.45, -0.5]));
  p.anchors.push([0, 0, z + 0.4]);
}

/** Canister at the right front that holds back coarse dirt ahead of the supply pump. */
export function primaryfilter(p: Part): void {
  const [x, z] = [1.42, 3.5];
  const at = (g: ReturnType<typeof Kit.cyl>, y: number) => Kit.at(g, x, y, z);
  p.add('olive', at(Kit.lathe([[0, -0.1], [0.14, -0.1], [0.19, -0.05], [0.2, 0], [0.2, 0.68], [0, 0.68]], 36), 0)); // prettier-ignore
  p.add('alu', at(Kit.cyl(0.225, 0.07, 'y', 36), 0.72), at(Kit.cyl(0.08, 0.06, 'y', 20), 0.78));
  p.add('zinc', at(Kit.hex(0.05, 0.06), 0.84));
  p.add('brass', at(Kit.hex(0.045, 0.1), -0.15), Kit.at(Kit.hex(0.028, 0.08, 'z'), x + 0.1, 0.74, z + 0.22));
  for (const y of [0.15, 0.5]) p.add('zinc', at(Kit.ring(0.2, 0.212, 0.06, 'y', 36, 0), y), Kit.at(Kit.box(0.3, 0.06, 0.05, 0.006), 1.1, y, z)); // prettier-ignore
  p.add('forged', Kit.at(Kit.box(0.05, 0.55, 0.2, 0.01), 1.0, 0.33, z));
  p.label(['FUEL FILTER', 'PRIMARY'], 0.24, 0.2, [x, 0.36, z + 0.203, 0, 0, 0], { color: '#d9dcc8' });
  p.anchors.push([x, 0.5, z + 0.2]);
}

/** Aluminum box at the left front with three elements that take water and fine dirt out of the fuel. */
export function separator(p: Part): void {
  const [x, y, z] = [-1.5, 0.28, 3.5];
  p.add('alu', Kit.at(Kit.loft([{ y: -0.5, w: 0.5, d: 0.26, r: 0.05 }, { y: -0.42, w: 0.66, d: 0.38, r: 0.06 }, { y: 0.4, w: 0.7, d: 0.42, r: 0.06 }]), x, y, z)); // prettier-ignore
  p.add('alu', Kit.at(Kit.box(0.8, 0.05, 0.52, 0.012), x, y + 0.42, z), Kit.at(Kit.box(0.8, 0.06, 0.52, 0.016), x, y + 0.485, z)); // prettier-ignore
  p.add('rubber', Kit.at(Kit.box(0.79, 0.01, 0.51, 0), x, y + 0.45, z));
  for (const dx of [-0.24, 0, 0.24]) p.add('alu', Kit.at(Kit.cyl(0.085, 0.04, 'y', 22), x + dx, y + 0.53, z));
  for (const dx of [-0.35, -0.12, 0.12, 0.35]) for (const dz of [-0.21, 0.21]) p.add('zinc', Kit.at(Kit.hex(0.026, 0.035), x + dx, y + 0.53, z + dz)); // prettier-ignore
  p.add('brass', Kit.at(Kit.hex(0.03, 0.08), x + 0.3, y + 0.58, z), Kit.at(Kit.hex(0.04, 0.1), x, y - 0.55, z), Kit.at(Kit.box(0.1, 0.025, 0.02, 0.004), x, y - 0.61, z)); // prettier-ignore
  p.add('brass', Kit.at(Kit.hex(0.05, 0.08, 'z'), x + 0.08, y - 0.44, z + 0.22));
  // Two probes that feel the water, and the valve that lets it out
  for (const dy of [-0.35, -0.2]) p.add('brass', Kit.at(Kit.hex(0.035, 0.07, 'x'), x - 0.36, y + dy, z));
  p.add('zinc', Kit.at(Kit.cyl(0.05, 0.14, 'y', 18), x + 0.2, y - 0.62, z));
  p.add('brass', Kit.at(Kit.box(0.24, 0.05, 0.07, 0.008), x + 0.12, y - 0.54, z));
  p.add('forged', Kit.at(Kit.box(0.05, 0.8, 0.34, 0.01), -1.08, y - 0.05, z), Kit.at(Kit.box(0.14, 0.05, 0.3, 0.008), -1.03, 0.6, z)); // prettier-ignore
  p.label(['FUEL', 'WATER', 'SEPARATOR'], 0.34, 0.26, [x, y + 0.06, z + 0.215, 0, 0, 0], { color: '#3a3d40' });
  p.anchors.push([x, y, z + 0.22]);
}

/** Inlets on top of the two heads of the pump, seen from above: six tubes leave each. */
const HEADS = [0.32, -0.16];
const HEAD_TOP = 2.5;

/** Injection pump in the middle of the V, with two distributor heads that serve six cylinders each. */
export function injectionpump(p: Part, moving: TankMoving): void {
  const { x, y } = PUMP;
  p.add('case', Kit.at(Kit.ext(Kit.rect(0.46, 0.46, 0.09), 0.98, { bevel: 0.03 }), x, y, 0.06));
  p.add('case', Kit.at(Kit.ext(Kit.rect(0.4, 0.34, 0.08), 0.3, { bevel: 0.03 }), x - 0.02, y + 0.02, 0.68));
  p.add('case', Kit.at(Kit.lathe([[0.06, -0.14], [0.13, -0.14], [0.15, -0.06], [0.22, -0.03], [0.22, 0.02], [0.06, 0.02], [0.06, -0.14]], 32, 'z'), x, y, -0.44)); // prettier-ignore
  for (const z of HEADS) {
    const at = (g: ReturnType<typeof Kit.cyl>, h: number) => Kit.at(g, x, h, z);
    p.add('case', at(Kit.cyl(0.2, 0.22, 'y', 32), 2.12));
    p.add('steel', at(Kit.cyl(0.19, 0.16, 'y', 32), 2.29), at(Kit.cyl(0.135, 0.07, 'y', 28), 2.4));
    p.add(
      'bolt',
      Kit.circle(4, 0.16, 0.78).map(([a, b]) => at(Kit.at(Kit.hex(0.024, 0.04), a, 0, b), 2.385)),
    );
    p.add(
      'zinc',
      Kit.circle(6, 0.095, 0.26).map(([a, b]) => at(Kit.at(Kit.hex(0.028, 0.07), a, 0, b), 2.46)),
    );
    p.anchors.push([x, HEAD_TOP, z]);
  }
  // Governor cover with the levers for throttle and fuel cutoff
  p.add('alu', Kit.at(Kit.box(0.34, 0.28, 0.06, 0.02), x, y + 0.02, 0.85), Kit.at(Kit.cyl(0.07, 0.12, 'x', 18), x - 0.28, y + 0.1, 0.62)); // prettier-ignore
  p.add('bolt', nutsOn([[x - 0.13, y - 0.08], [x + 0.13, y - 0.08], [x - 0.13, y + 0.12], [x + 0.13, y + 0.12]], 0.88, 1, 0.018)); // prettier-ignore
  p.add('steel', Kit.at(Kit.box(0.02, 0.26, 0.05, 0.006), x - 0.35, y + 0.2, 0.62));
  p.add('brass', Kit.at(Kit.hex(0.05, 0.08, 'x'), x + 0.27, y - 0.05, 0.3), Kit.at(Kit.hex(0.05, 0.08, 'x'), x + 0.27, y - 0.05, -0.2)); // prettier-ignore
  // Coupling whose two sleeves set the start of injection
  const spin = turning(moving, p.addGroup(x, y, 0), -1);
  p.mesh('forged', [Kit.at(Kit.ring(0.04, 0.165, 0.07, 'z', 40), 0, 0, -0.64), Kit.at(Kit.ring(0.04, 0.165, 0.07, 'z', 40), 0, 0, -0.72)], spin); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.cyl(0.045, 0.34, 'z', 16), 0, 0, -0.7), Kit.at(Kit.ring(0.045, 0.1, 0.06, 'z', 24), 0, 0, -0.8)], spin); // prettier-ignore
  p.mesh('bolt', nutsOn(Kit.circle(4, 0.12), -0.755, -1, 0.02, 0.025), spin);
  p.mesh(
    'yellow',
    [-0.64, -0.72].map((z) => Kit.at(Kit.box(0.012, 0.004, 0.06, 0), 0, 0.166, z)),
    spin,
  );
  p.anchors.push([x, y, 0.9]);
}

/** Bracket that carries the pump over the tube between the fan towers. */
export function pumpbase(p: Part): void {
  const { x, y } = PUMP;
  const top = y - 0.245;
  for (const s of [1, -1]) {
    p.add(
      'alu',
      Kit.at(Kit.box(0.05, top - FLOOR_Y - 0.05, 0.96, 0.01), x * 0.5 + s * 0.24, (top + FLOOR_Y) / 2, 0.04),
    );
    p.add('alu', Kit.at(Kit.box(0.2, 0.05, 1.0, 0.012), s * 0.27, FLOOR_Y + 0.03, 0.04));
    for (const z of [0.44, 0.04, -0.36]) p.add('zinc', Kit.at(Kit.hex(0.03, 0.05), s * 0.31, FLOOR_Y + 0.08, z));
  }
  p.add('alu', Kit.at(Kit.box(0.58, 0.05, 0.98, 0.012), x * 0.6, top - 0.015, 0.04));
  p.add('alu', Kit.at(Kit.box(0.05, 0.36, 0.2, 0.01), x - 0.265, top + 0.16, 0.35), Kit.at(Kit.box(0.05, 0.36, 0.2, 0.01), x - 0.265, top + 0.16, -0.25)); // prettier-ignore
  p.add(
    'zinc',
    [0.35, -0.25].map((z) => Kit.at(Kit.hex(0.03, 0.04, 'x'), x - 0.305, top + 0.2, z)),
  );
  p.anchors.push([0.1, top, 0.5], [-0.27, top + 0.3, 0.05]);
}

/** Top of a nozzle holder in the frame of its cylinder: distance up the bore, and out. */
const lean = (up: number): number => (up - dims.headY) * Math.tan(NOZZLE_DEG * RAD);
const NOZZLE_TOP = 3.86;

/** Nozzles with their holders, screwed in through the rocker covers down to the combustion chambers. */
export function injectors(p: Part, moving: TankMoving): void {
  const along = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, 0, dims.headY, 0, 0, 0, -NOZZLE_DEG * RAD);
  const length = (NOZZLE_TOP - dims.headY) / Math.cos(NOZZLE_DEG * RAD);
  seat(p, moving, {
    steel: [
      along(Kit.lathe([[0, -0.012], [0.014, -0.006], [0.018, 0.03], [0.034, 0.05], [0.034, 0.24], [0.05, 0.26], [0.05, 1.0], [0.062, 1.02], [0.062, 1.2], [0, 1.2]], 12)), // prettier-ignore
      along(Kit.at(Kit.cyl(0.036, length - 1.26, 'y', 12, 0), 0, (length + 1.14) / 2, 0)),
    ],
    zinc: [along(Kit.at(Kit.hex(0.085, 0.09), 0, 1.24, 0))],
    forged: [along(Kit.at(slab(0.12, 0.13, 0.12), 0, length, 0))],
    copper: [along(Kit.at(Kit.ring(0.018, 0.038, 0.01, 'y', 12, 0), 0, 0.044, 0))],
    brass: [along(Kit.at(Kit.hex(0.032, 0.07, 'x'), -0.09, length, 0)), along(Kit.at(Kit.hex(0.022, 0.05, 'z'), 0, length, 0.08))], // prettier-ignore
  });
  for (const c of CYLINDERS) p.anchors.push(onCylinder(c, NOZZLE_TOP, lean(NOZZLE_TOP)));
}

/** Twelve steel tubes of the same length, from the pump over the rocker covers to the nozzles, in clamps. */
export function injectiontubes(p: Part): void {
  for (const c of CYLINDERS) {
    const s = c < 6 ? 1 : -1;
    const row = c % 6;
    const head = row < 3 ? HEADS[0] : HEADS[1];
    const [ox, oz] = Kit.circle(6, 0.095, 0.26)[(s > 0 ? [5, 0, 1] : [4, 3, 2])[row % 3]];
    const z = zOf(c) + s * 0.05;
    // Tubes lie side by side on their way along the engine
    const lane = row < 3 ? row : 5 - row;
    const [x, y] = [1.42 - lane * 0.055, 3.04 + lane * 0.055];
    const end = onCylinder(c, NOZZLE_TOP, lean(NOZZLE_TOP) - 0.12);
    const out: Vec3 = [PUMP.x + ox, HEAD_TOP, head + oz];
    const start = row < 3 ? 0.5 + lane * 0.05 : -0.5 - lane * 0.05;
    const points: Vec3[] = [
      out,
      [out[0], 2.66, out[2]],
      [s * (0.62 + lane * 0.03), 3.02, head + (start - head) * 0.55],
      [s * (x - 0.16), y + 0.02, start],
      [s * x, y, start + (z - start) * 0.3],
      [s * x, y, z - Math.sign(z - start) * 0.16],
      [s * (x + 0.1), y + 0.03, z],
      onCylinder(c, 3.72, -0.34, 0.05),
      onCylinder(c, 3.9, 0.02, 0.03),
      end,
    ];
    p.add('satin', Kit.tube(points, 0.017, 34, 5));
    p.add('zinc', Kit.at(Kit.hex(0.03, 0.06), out[0], 2.53, out[2]));
    p.add('zinc', Kit.aim(Kit.at(Kit.hex(0.03, 0.06), 0, 0, 0), end, [points[8][0] - end[0], points[8][1] - end[1], points[8][2] - end[2]])); // prettier-ignore
    p.anchors.push([s * x, y, z]);
  }
  for (const s of [1, -1]) for (const z of [1.1, -1.1]) p.add('black', Kit.at(Kit.box(0.24, 0.08, 0.09, 0.01), s * 1.365, 3.09, z, 0, 0, s * -0.78)); // prettier-ignore
}

/** Hoses from nozzle to nozzle that bring back the fuel that leaks past the needles, and the lines at the pump. */
export function returnhoses(p: Part): void {
  for (const s of [1, -1]) {
    const first = s > 0 ? 0 : 6;
    for (let c = first; c < first + 5; c++) {
      const top = (i: number, dz: number, lift = 0) => onCylinder(i, NOZZLE_TOP + lift, lean(NOZZLE_TOP), s * dz);
      p.add('rubber', Kit.tube([top(c, -0.1), top(c, -0.24, 0.06), top(c + 1, 0.24, 0.06), top(c + 1, 0.1)], 0.026, 9, 6)); // prettier-ignore
    }
    const last = onCylinder(first, NOZZLE_TOP, lean(NOZZLE_TOP), s * 0.1);
    p.add('rubber', Kit.tube([last, [last[0], last[1] + 0.04, last[2] + 0.16], [last[0] - s * 0.3, 2.95, 2.9], [s * 1.9, 3.1, 2.94], [s * 0.9, 2.75, 2.9], [s * 0.6, 2.2, 2.6], [s * 0.52, 1.95, 1.9]], 0.026, 30, 6)); // prettier-ignore
    p.anchors.push(onCylinder(first + 2, NOZZLE_TOP + 0.06, lean(NOZZLE_TOP), -0.475));
  }
  p.add('satin', Kit.tube([[0.52, 1.95, 1.9], [0.5, 1.8, 1.1], [0.52, 1.77, 0.5], [0.5, 1.77, 0.3]], 0.03, 16, 7)); // prettier-ignore
  p.add('satin', Kit.tube([[-0.52, 1.95, 1.9], [-0.5, 1.7, 1.1], [-0.42, 1.68, 0.9], [0.1, 1.68, 0.95], [0.2, 1.72, 0.88]], 0.03, 16, 7)); // prettier-ignore
  p.add('rubber', Kit.tube([[0.5, 1.77, -0.2], [0.62, 1.8, 0.2], [0.62, 2.0, 1.2], [0.6, 2.2, 2.4], [0.5, 2.26, 3.02]], 0.04, 24, 8)); // prettier-ignore
}

/** Rods and levers from the driver's pedal to the pump, across the front of the V. */
export function linkage(p: Part): void {
  const rod = (a: Vec3, b: Vec3, r = 0.018) => p.add('steel', Kit.tube([a, b], r, 1, 8));
  p.add('steel', Kit.tube([[-0.13, 2.14, 0.62], [-0.4, 2.14, 0.84], [-0.47, 2.13, 1.1], [-0.47, 2.12, 2.72]], 0.018, 14, 8)); // prettier-ignore
  rod([-0.85, 2.05, 2.74], [0.4, 2.05, 2.74], 0.035);
  for (const x of [-0.47, 0.3]) p.add('forged', Kit.at(Kit.box(0.024, 0.2, 0.06, 0.006), x, 2.1, 2.74));
  rod([0.3, 2.18, 2.74], [0.3, 2.2, 3.18]);
  for (const x of [-0.8, 0.05]) {
    p.add('alu', Kit.at(Kit.box(0.06, 0.18, 0.12, 0.01), x, 2.04, 2.74));
    p.add('alu', Kit.at(Kit.box(0.06, 0.05, 0.3, 0.01), x, 1.96, 2.86));
  }
  for (const [a, b] of [[[-0.13, 2.14, 0.62], 1], [[-0.47, 2.12, 2.72], 1], [[0.3, 2.18, 2.74], 1]] as [Vec3, number][]) p.add('zinc', Kit.at(Kit.cyl(0.032 * b, 0.05, 'x', 12), ...a)); // prettier-ignore
  p.add('blued', Kit.at(Kit.coil(0.03, 0.006, 0.36, 12, 72, 3).rotateX(Math.PI / 2), -0.62, 2.1, 2.3));
  p.add('steel', Kit.at(Kit.box(0.02, 0.12, 0.05, 0.004), -0.62, 2.08, 2.72), Kit.tube([[-0.62, 2.1, 2.3], [-0.5, 2.0, 1.95]], 0.008, 1, 6)); // prettier-ignore
  p.anchors.push([0, 2.05, 2.74]);
}
