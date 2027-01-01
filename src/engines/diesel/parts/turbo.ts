/* The turbocharger in the pieces a workshop knows. Its turbine housing is one casting with the exhaust manifold. */
import type { BufferGeometry, Group } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import type { DieselMoving } from '../moving';
import { HEAD_W, LOG, PORT_Y, PORT_Z, SCROLL, TURBO } from '../shapes';
import { EGR_DUCT, STUDS } from './head';

const { x: X, y: Y, turbine: HOT, compressor: COLD } = TURBO;
/** Middle of the bearing housing. */
const CORE = (HOT + COLD) / 2;
/** Vacuum capsule that moves the vanes, above the bearing housing. */
const VANE_CAN: Vec3 = [X - 0.2, Y + 0.74, -0.74];
/** Socket of the sensor in its lid. */
export const VANE_PLUG: Vec3 = [VANE_CAN[0] - 0.23, VANE_CAN[1] + 0.05, VANE_CAN[2]];
/** Electric valve that sends vacuum to the capsule. */
export const VANE_VALVE: Vec3 = [-0.79, 3.62, -0.9];
/** Outlet of the compressor, downward. */
export const OUTLET: Vec3 = [X + 0.28 + 0.15 * 0.85, Y - 0.42, COLD];

const put = (p: Part, finish: Finish, z: number, ...list: BufferGeometry[]) => p.add(finish, list.map((g) => Kit.at(g, X, Y, z))); // prettier-ignore

const TURBINE: Vec2[] = [[0.06, -0.14], [0.31, -0.13], [0.35, 0], [0.33, 0.09], [0.27, 0.15], [0.235, 0.24], [0.26, 0.25], [0.26, 0.29], [0.2, 0.29], [0.2, 0.1], [0.215, 0.02], [0.06, -0.1], [0.06, -0.14]]; // prettier-ignore
const BEARING: Vec2[] = [[0.04, -0.26], [0.29, -0.26], [0.29, -0.2], [0.18, -0.15], [0.165, 0.02], [0.2, 0.12], [0.3, 0.2], [0.3, 0.26], [0.04, 0.26]]; // prettier-ignore
const COMPRESSOR: Vec2[] = [[0.05, -0.15], [0.3, -0.15], [0.36, -0.1], [0.37, 0.06], [0.33, 0.13], [0.24, 0.16], [0.22, 0.22], [0.22, 0.33], [0.24, 0.34], [0.24, 0.37], [0.2, 0.37], [0.19, 0.2], [0.215, 0.1], [0.23, 0.03], [0.05, -0.1], [0.05, -0.15]]; // prettier-ignore

/** Cast manifold with the snail around the turbine wheel. Nuts hold it on studs in the head. */
export function exhaust(p: Part): void {
  const { x, y } = LOG;
  const first = dims.bores[0] - PORT_Z;
  const last = dims.bores[3] - PORT_Z;
  p.add(
    'heat',
    Kit.tube(
      [
        [x, y, first + 0.04],
        [x, y, 0.5],
        [x, y, HOT],
        [x, y, last - 0.04],
      ],
      0.165,
      26,
      20,
    ),
  );
  for (const z of [first + 0.04, last - 0.04]) p.add('heat', Kit.at(Kit.cyl(0.166, 0.05, 'z', 28), x, y, z));
  for (const bore of dims.bores) {
    const z = bore - PORT_Z;
    p.add('heat', Kit.at(Kit.ext(Kit.rect(0.48, 0.52, 0.12), 0.07, { bevel: 0.012 }).rotateY(Math.PI / 2), -HEAD_W - 0.085, PORT_Y, z)); // prettier-ignore
    p.add('satin', Kit.at(Kit.ext(Kit.rect(0.5, 0.54, 0.12), 0.01, { bevel: 0 }).rotateY(Math.PI / 2), -HEAD_W - 0.045, PORT_Y, z)); // prettier-ignore
    p.add(
      'heat',
      Kit.tube(
        [
          [-HEAD_W - 0.08, PORT_Y, z],
          [-HEAD_W - 0.16, PORT_Y, z],
          [x, y, z],
        ],
        0.15,
        10,
        18,
      ),
    );
  }
  for (const [sy, z] of STUDS) p.add('copper', Kit.at(Kit.hex(0.044, 0.055, 'x'), -HEAD_W - 0.145, sy, z));
  // Branch to the duct through the head
  p.add('heat', Kit.tube([[x, y + 0.02, last - 0.02], [x - 0.02, y + 0.2, EGR_DUCT.z + 0.04], [x + 0.04, EGR_DUCT.y - 0.06, EGR_DUCT.z], [-HEAD_W - 0.07, EGR_DUCT.y, EGR_DUCT.z]], 0.1, 16, 16)); // prettier-ignore
  // Snail of the turbine, fed from the collecting pipe
  put(p, 'heat', HOT, Kit.volute(0.29, 0.06, 0.155, 0.02, 40, 13).rotateY(-Math.PI / 2).rotateZ(-Math.PI / 2)); // prettier-ignore
  put(p, 'heat', HOT, Kit.lathe(TURBINE, 48, 'z'));
  const neck = X + SCROLL;
  p.add('heat', Kit.tube([[x, y, HOT], [x - 0.06, y + 0.08, HOT], [neck + 0.02, Y + 0.16, HOT], [neck, Y, HOT]], 0.155, 14, 20)); // prettier-ignore
  p.anchors.push(...dims.bores.map((z) => [x, y, z - PORT_Z] as const), [X - 0.3, Y, HOT]);
}

/** Aluminum snail around the compressor wheel. Fresh air enters at the flywheel end and leaves below. */
export function compressorhousing(p: Part): void {
  const back = (g: BufferGeometry) => g.rotateY(Math.PI);
  put(p, 'alu', COLD, Kit.volute(0.28, 0.05, 0.15, 0.3, 40, 13).rotateY(-Math.PI / 2).rotateZ(-Math.PI / 2).rotateX(Math.PI)); // prettier-ignore
  put(p, 'alu', COLD, back(Kit.lathe(COMPRESSOR, 48, 'z')));
  put(p, 'satin', COLD + 0.17, Kit.ring(0.2, 0.35, 0.035, 'z', 44));
  for (const [dx, dy] of Kit.circle(8, 0.32, 0.2)) p.add('bolt', Kit.at(Kit.hex(0.024, 0.03, 'z'), X + dx, Y + dy, COLD + 0.2)); // prettier-ignore
  // Socket for the gas of the crankcase
  p.add('alu', Kit.at(Kit.cyl(0.08, 0.1, 'y', 20), X + 0.06, Y + 0.24, COLD - 0.3));
  p.anchors.push([X - 0.3, Y, COLD], [X, Y, COLD - 0.3]);
}

/** Chambers at the outlet of the compressor that swallow its whistle. */
export function resonator(p: Part): void {
  const [x, y, z] = OUTLET;
  p.add(
    'black',
    Kit.at(
      Kit.lathe(
        [
          [0.15, 0],
          [0.2, 0],
          [0.2, 0.05],
          [0.16, 0.06],
        ],
        34,
      ),
      x,
      y + 0.02,
      z,
    ),
  );
  p.add('black', Kit.tube([[x, y + 0.05, z], [x, y - 0.06, z - 0.01], [x, y - 0.02, z - 0.16], [x, y, z - 0.36]], 0.19, 18, 24)); // prettier-ignore
  p.add('black', Kit.at(Kit.cyl(0.185, 0.03, 'y', 24, 0), x, y + 0.03, z), Kit.at(Kit.cyl(0.185, 0.03, 'z', 24, 0), x, y, z - 0.345)); // prettier-ignore
  p.add('black', Kit.at(Kit.cyl(0.245, 0.24, 'z', 40, 0.02), x, y - 0.01, z - 0.18));
  for (const dz of [-0.1, -0.18, -0.26]) p.add('black', Kit.at(Kit.ring(0.24, 0.258, 0.02, 'z', 40, 0), x, y - 0.01, z + dz)); // prettier-ignore
  for (const s of [-1, 1]) {
    // prettier-ignore
    p.add('zinc', Kit.at(Kit.hex(0.03, 0.04), x + s * 0.21, y + 0.06, z + 0.06)); // prettier-ignore
    p.add('black', Kit.at(Kit.cyl(0.05, 0.05, 'y', 14), x + s * 0.21, y + 0.03, z + 0.06)); // prettier-ignore
  }
  p.anchors.push([x, y, z - 0.2]);
}

/** Shaft with both wheels, in the bearing housing that holds it between the two snails. */
export function rotor(p: Part, moving: DieselMoving): void {
  put(p, 'forged', CORE, Kit.lathe(BEARING, 40, 'z'));
  const spin = (moving.turbo = p.addGroup(X, Y));
  wheel(p, spin, 'nickel', HOT, 0.19, 1);
  wheel(p, spin, 'polish', COLD, 0.21, -1);
  p.mesh('steel', [Kit.at(Kit.cyl(0.03, HOT - COLD + 0.1, 'z', 14), 0, 0, CORE)], spin);
  p.anchors.push([X, Y, CORE]);
}

/** Hub and curved blades. dir points toward the nose of the wheel. */
function wheel(p: Part, spin: Group, finish: Finish, z: number, r: number, dir: 1 | -1): void {
  const hub = Kit.lathe([[0, -0.08], [r * 0.95, -0.08], [r * 0.42, -0.02], [r * 0.24, 0.09], [r * 0.15, 0.13], [0, 0.13]], 28); // prettier-ignore
  const blade: Vec2[] = [[r * 0.2, -0.075], [r * 0.95, -0.075], [r * 0.9, -0.03], [r * 0.74, 0.08], [r * 0.2, 0.08]]; // prettier-ignore
  const blades = Array.from({ length: 11 }, (_, i) => Kit.ext(Kit.poly(blade), 0.009, { bevel: 0 }).rotateX(0.4).rotateY((i / 11) * Math.PI * 2)); // prettier-ignore
  p.mesh(finish, [hub, ...blades].map((g) => Kit.at(g, 0, 0, z, (dir * Math.PI) / 2)), spin); // prettier-ignore
}

/** Vanes in a ring around the turbine wheel, the lever that turns them together, and its vacuum capsule with a sensor. */
export function vanes(p: Part): void {
  const inside = p.addHidden();
  p.mesh('nickel', Kit.circle(11, 0.255).map(([dx, dy]) => Kit.at(Kit.box(0.1, 0.018, 0.08, 0.005), X + dx, Y + dy, HOT + 0.02, 0, 0, Math.atan2(dy, dx) + 1.15)), inside); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.ring(0.21, 0.31, 0.02, 'z', 44, 0), X, Y, HOT - 0.04)], inside);
  const [x, y, z] = VANE_CAN;
  p.add('zinc', Kit.at(Kit.lathe([[0, -0.15], [0.12, -0.15], [0.15, -0.12], [0.16, -0.04], [0.185, -0.03], [0.185, 0.0], [0, 0.0]], 38), x, y, z)); // prettier-ignore
  p.add('black', Kit.at(Kit.lathe([[0, 0], [0.18, 0], [0.18, 0.05], [0.15, 0.1], [0, 0.12]], 38), x, y, z), Kit.at(Kit.box(0.14, 0.09, 0.14, 0.014), x - 0.16, y + 0.05, z)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.cyl(0.02, 0.1, 'x', 10), x + 0.2, y + 0.05, z));
  p.add('steel', Kit.at(Kit.cyl(0.02, 0.28, 'y', 12), x, y - 0.27, z), Kit.at(Kit.cyl(0.035, 0.06, 'z', 14), x, y - 0.4, z)); // prettier-ignore
  p.add('forged', Kit.at(Kit.box(0.2, 0.06, 0.03, 0.01), x + 0.06, y - 0.4, z + 0.04), Kit.at(Kit.cyl(0.04, 0.16, 'z', 16), x + 0.14, y - 0.4, z + 0.1)); // prettier-ignore
  p.add('forged', Kit.at(Kit.box(0.34, 0.03, 0.24, 0.01), x + 0.05, y - 0.16, z), Kit.at(Kit.box(0.03, 0.42, 0.18, 0.01), x + 0.22, y - 0.36, z - 0.04)); // prettier-ignore
  // Electric valve on a bracket at the head, and the hose to the capsule
  const [vx, vy, vz] = VANE_VALVE;
  p.add('black', Kit.at(Kit.cyl(0.085, 0.16, 'x', 26), vx - 0.12, vy, vz), Kit.at(Kit.cyl(0.06, 0.09, 'x', 22), vx - 0.235, vy, vz)); // prettier-ignore
  p.add('satin', Kit.at(Kit.ring(0.08, 0.1, 0.06, 'x', 26), vx - 0.12, vy, vz), Kit.at(Kit.box(0.02, 0.26, 0.13, 0.006), vx - 0.01, vy, vz)); // prettier-ignore
  p.add('plastic', ...[-0.035, 0.035].map((dz) => Kit.at(Kit.cyl(0.017, 0.1, 'y', 10), vx - 0.12, vy + 0.12, vz + dz)));
  p.add('rubber', Kit.tube([[vx - 0.12, vy + 0.17, vz + 0.035], [vx - 0.14, vy + 0.24, vz + 0.08], [vx - 0.34, vy + 0.16, vz + 0.18], [x + 0.36, y + 0.16, z + 0.04], [x + 0.24, y + 0.05, z]], 0.021, 26, 6), Kit.tube([[vx - 0.12, vy + 0.17, vz - 0.035], [vx - 0.1, vy + 0.3, vz - 0.14], [-0.87, 4.06, -1.3], [-0.74, 4.2, -1.38], [-0.62, 4.14, -1.4]], 0.021, 18, 6)); // prettier-ignore
  p.anchors.push([x, y, z], [X, Y, HOT], [vx - 0.12, vy, vz]);
}

/** Oil for the bearings: pressed in through a thin line from above, and back into the block through a wide pipe. */
export function turbolines(p: Part): void {
  const z = CORE;
  p.add('zinc', Kit.at(Kit.hex(0.045, 0.07), X, Y + 0.22, z - 0.1));
  p.add('copper', Kit.at(Kit.ring(0.03, 0.05, 0.012, 'y', 18, 0), X, Y + 0.18, z - 0.1));
  p.add('satin', Kit.tube([[X, Y + 0.25, z - 0.1], [X + 0.02, Y + 0.31, z - 0.1], [X + 0.2, Y + 0.36, z - 0.1], [-1.18, 3.06, -1.0], [-1.1, 3.2, -1.06], [-0.84, 3.24, -1.06]], 0.024, 34, 8)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.hex(0.045, 0.06, 'x'), -0.8, 3.24, -1.06));
  p.add('forged', Kit.at(Kit.box(0.24, 0.03, 0.14, 0.01), X, Y - 0.2, z));
  for (const s of [-1, 1]) p.add('zinc', Kit.at(Kit.hex(0.026, 0.03), X + s * 0.09, Y - 0.23, z));
  p.add('satin', Kit.tube([[X, Y - 0.2, z], [X + 0.02, Y - 0.34, z], [X + 0.22, Y - 0.5, z], [-1.1, 1.9, z - 0.02], [-1.02, 1.6, z - 0.02]], 0.055, 24, 12)); // prettier-ignore
  p.add('rubber', Kit.tube([[-1.05, 1.72, z - 0.02], [-1.0, 1.5, z - 0.02], [-0.98, 1.24, z - 0.02], [-0.99, 0.98, z - 0.02]], 0.068, 16, 13)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.069, 0.08, 0.035, 'y', 20, 0), -1.035, 1.66, z - 0.02));
  p.anchors.push([X + 0.2, Y + 0.34, z], [-1.0, 1.5, z]);
}
