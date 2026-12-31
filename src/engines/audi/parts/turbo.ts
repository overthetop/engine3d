import type { BufferGeometry, Group } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import type { AudiMoving } from '../moving';
import { PORT_OUT, TURBO } from '../shapes';

const { x: X, y: Y, turbine: HOT, compressor: COLD } = TURBO;
/** Middle of the outlet, which points down. */
const OUTLET = X - 0.29 - 0.16 * 0.85;
/** Axis of the flap that leads the exhaust past the turbine. */
const LEVER = [X - 0.1, Y + 0.24, HOT - 0.26] as const;
/** Middle of the motor that moves the wastegate. */
export const WASTEGATE = [X + 0.12, Y + 0.72, COLD - 0.1] as const;
/** Valve that lets the boost circle back when the throttle shuts. */
export const RECIRCULATION = [X + 0.4, Y + 0.28, COLD + 0.34] as const;

const put = (p: Part, finish: Finish, z: number, ...list: BufferGeometry[]) => p.add(finish, list.map((g) => Kit.at(g, X, Y, z))); // prettier-ignore

/** Turbine housing of cast steel, bolted straight to the head, and the bearing housing behind its clamp. */
export function turbohousing(p: Part): void {
  put(p, 'heat', HOT, Kit.volute(0.28, 0.06, 0.155, 0.48, 48, 16).rotateY(Math.PI / 2));
  put(p, 'heat', HOT, Kit.at(Kit.lathe(TURBINE, 48, 'z'), 0, 0, 0, 0, Math.PI));
  p.add('heat', Kit.at(Kit.box(0.2, 0.52, 0.42, 0.05), PORT_OUT[0] - 0.16, PORT_OUT[1], 0));
  p.add('heat', Kit.at(Kit.ext(Kit.rect(0.6, 0.66, 0.16), 0.07, { bevel: 0.012, curve: 6 }).rotateY(Math.PI / 2), PORT_OUT[0] - 0.045, PORT_OUT[1], 0)); // prettier-ignore
  for (const dz of [-0.24, 0.24]) for (const dy of [-0.26, 0.26]) p.add('copper', Kit.at(Kit.hex(0.045, 0.05, 'x'), PORT_OUT[0] - 0.105, PORT_OUT[1] + dy, dz)); // prettier-ignore
  // Bearing housing with coolant and oil, and the clamp that holds it
  put(p, 'forged', 0.4, Kit.lathe(BEARING, 40, 'z'));
  put(p, 'zinc', 0.19, Kit.ring(0.27, 0.315, 0.05, 'z', 44));
  // Lever of the wastegate
  p.add('heat', Kit.at(Kit.box(0.03, 0.26, 0.07, 0.008), X - 0.17, Y + 0.34, LEVER[2]), Kit.at(Kit.cyl(0.045, 0.2, 'x', 16), ...LEVER)); // prettier-ignore
  p.anchors.push([X, Y, HOT - 0.3]);
}

/** Compressor housing of aluminum. The silencer on its outlet swallows the whistle. */
export function compressorhousing(p: Part): void {
  put(
    p,
    'alu',
    COLD,
    Kit.volute(0.29, 0.05, 0.16, 0.42, 48, 16)
      .rotateY(-Math.PI / 2)
      .rotateZ(Math.PI / 2),
  );
  put(p, 'alu', COLD, Kit.lathe(COMPRESSOR, 48, 'z'));
  put(p, 'satin', 0.62, Kit.ring(0.2, 0.36, 0.035, 'z', 44));
  for (const [dx, dy] of Kit.circle(8, 0.33, 0.2)) p.add('bolt', Kit.at(Kit.hex(0.024, 0.03, 'z'), X + dx, Y + dy, 0.59)); // prettier-ignore
  p.add('alu', Kit.at(Kit.ring(0.15, 0.2, 0.05, 'y', 32), OUTLET, Y - 0.42, COLD));
  p.add('satin', Kit.at(Kit.lathe([[0.14, -0.46], [0.17, -0.46], [0.17, -0.36], [0.24, -0.35], [0.26, -0.32], [0.26, -0.06], [0.24, -0.03], [0.14, -0.02]], 40), OUTLET, Y - 0.42, COLD)); // prettier-ignore
  for (const dy of [-0.13, -0.25]) p.add('satin', Kit.at(Kit.torus(0.258, 0.01, 'y', 36, 6), OUTLET, Y - 0.42 + dy, COLD)); // prettier-ignore
  // Seat of the recirculation valve
  const [x, y, z] = RECIRCULATION;
  p.add('alu', Kit.at(Kit.cyl(0.195, 0.2, 'z', 30), x, y, z - 0.16), Kit.at(Kit.box(0.34, 0.16, 0.16, 0.03), x - 0.2, y - 0.04, z - 0.2)); // prettier-ignore
  p.label('TURBO', 0.3, 0.1, [X - 0.02, Y + 0.02, COLD + 0.345, 0, 0, 0], { color: '#2b3036', metalness: 0.4 }); // prettier-ignore
  p.anchors.push([X, Y, COLD + 0.3]);
}

/** Shaft with both wheels. */
export function rotor(p: Part, moving: AudiMoving): void {
  const spin = (moving.turbo = p.addGroup(X, Y));
  wheel(p, spin, 'bronze', HOT, 0.2, -1);
  wheel(p, spin, 'polish', COLD, 0.2, 1);
  p.mesh('steel', [Kit.at(Kit.cyl(0.03, 0.9, 'z', 14), 0, 0, 0.38)], spin);
  p.anchors.push([X, Y, COLD], [X, Y, HOT]);
}

const TURBINE: Vec2[] = [[0.06, -0.14], [0.3, -0.13], [0.34, 0], [0.32, 0.09], [0.26, 0.15], [0.235, 0.24], [0.26, 0.25], [0.26, 0.29], [0.2, 0.29], [0.2, 0.1], [0.215, 0.02], [0.06, -0.1], [0.06, -0.14]]; // prettier-ignore
const BEARING: Vec2[] = [[0.04, -0.22], [0.27, -0.22], [0.27, -0.17], [0.18, -0.13], [0.165, 0.02], [0.2, 0.08], [0.3, 0.16], [0.3, 0.2], [0.04, 0.2]]; // prettier-ignore
const COMPRESSOR: Vec2[] = [[0.05, -0.15], [0.3, -0.15], [0.37, -0.1], [0.38, 0.06], [0.33, 0.13], [0.24, 0.16], [0.22, 0.22], [0.22, 0.33], [0.24, 0.34], [0.24, 0.37], [0.2, 0.37], [0.19, 0.2], [0.205, 0.1], [0.22, 0.03], [0.05, -0.1], [0.05, -0.15]]; // prettier-ignore

/** Hose that takes the hot, compressed air to the charge air cooler. */
export function pressurepipe(p: Part): void {
  const x = OUTLET;
  p.add('rubber', Kit.tube([[x, Y - 0.82, COLD], [x, Y - 1.05, COLD], [x + 0.02, Y - 1.25, COLD + 0.08], [x + 0.04, Y - 1.42, COLD + 0.26]], 0.195, 20, 24)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.196, 0.207, 0.045, 'y', 32, 0), x, Y - 0.86, COLD), Kit.at(Kit.box(0.05, 0.04, 0.06, 0.006), x - 0.21, Y - 0.86, COLD)); // prettier-ignore
  p.add('dark', Kit.aim(Kit.cyl(0.165, 0.008, 'y', 24, 0), [x + 0.041, Y - 1.421, COLD + 0.262], [0.1, -0.7, 0.72]));
  p.anchors.push([x, Y - 1.05, COLD]);
}

/** Plastic elbow that brings the filtered air from above. */
export function intakepipe(p: Part): void {
  p.add('plastic', Kit.tube([[X, Y, COLD + 0.34], [X, Y + 0.02, COLD + 0.48], [X, Y + 0.16, COLD + 0.61], [X, Y + 0.4, COLD + 0.64], [X + 0.02, Y + 0.78, COLD + 0.62], [X + 0.06, Y + 1.05, COLD + 0.56]], 0.225, 34, 26)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.226, 0.24, 0.04, 'z', 36, 0), X, Y, COLD + 0.4));
  for (const dy of [0.4, 0.56, 0.72]) p.add('plastic', Kit.at(Kit.torus(0.226, 0.016, 'y', 32, 6), X + dy * 0.02, Y + dy, COLD + 0.635)); // prettier-ignore
  p.add('dark', Kit.aim(Kit.cyl(0.2, 0.008, 'y', 26, 0), [X + 0.0605, Y + 1.052, COLD + 0.559], [0.14, 0.95, -0.25]));
  p.anchors.push([X, Y + 0.6, COLD + 0.63]);
}

/** Solenoid valve on the housing of the compressor. */
export function recirculation(p: Part): void {
  const [x, y, z] = RECIRCULATION;
  p.add('rubber', Kit.at(Kit.torus(0.16, 0.014, 'z', 28, 6), x, y, z - 0.055));
  p.add('black', Kit.at(Kit.lathe([[0, -0.06], [0.19, -0.06], [0.19, -0.02], [0.155, 0.01], [0.145, 0.16], [0.13, 0.18], [0, 0.18]], 26, 'z'), x, y, z)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(3, 0.19, 0.6)) p.add('zinc', Kit.at(Kit.hex(0.024, 0.03, 'z'), x + dx, y + dy, z - 0.035)); // prettier-ignore
  p.anchors.push([x, y, z + 0.17]);
}

/** Electric motor with gears. Its rod opens a flap that leads the exhaust past the turbine. */
export function wastegate(p: Part): void {
  const [x, y, z] = WASTEGATE;
  p.add('diecast', Kit.at(Kit.box(0.44, 0.2, 0.34, 0.03), x, y - 0.03, z), Kit.at(Kit.cyl(0.12, 0.34, 'x', 26), x, y + 0.02, z)); // prettier-ignore
  p.add('black', Kit.at(Kit.box(0.44, 0.07, 0.34, 0.02), x, y + 0.12, z));
  for (const dx of [-0.17, 0.17]) for (const dz of [-0.12, 0.12]) p.add('zinc', Kit.boltAt(0.022, 0.03, x + dx, y + 0.15, z + dz)); // prettier-ignore
  // Bracket to the compressor housing
  p.add('forged', Kit.at(Kit.box(0.3, 0.36, 0.045, 0.012), x - 0.04, y - 0.26, z + 0.06));
  p.add('steel', Kit.at(Kit.cyl(0.05, 0.06, 'x', 16), x - 0.25, y, z), Kit.at(Kit.box(0.025, 0.2, 0.06, 0.006), x - 0.28, y + 0.06, z)); // prettier-ignore
  p.add('steel', Kit.tube([[x - 0.3, y + 0.13, z], [x - 0.3, y + 0.1, z - 0.36], [X - 0.2, Y + 0.44, HOT - 0.24]], 0.02, 14, 10)); // prettier-ignore
  p.anchors.push([x, y, z]);
}

/** Oil and coolant for the bearings. */
export function turbolines(p: Part): void {
  const z = 0.4;
  p.add('zinc', Kit.at(Kit.hex(0.045, 0.07), X, Y + 0.19, z), Kit.at(Kit.hex(0.05, 0.07, 'x'), X + 0.2, Y + 0.04, z), Kit.at(Kit.hex(0.05, 0.07, 'x'), X - 0.2, Y + 0.04, z)); // prettier-ignore
  p.add('satin', Kit.tube([[X, Y + 0.22, z], [X, Y + 0.34, z], [X + 0.14, Y + 0.44, z + 0.01], [X + 0.42, Y + 0.36, z + 0.12], [X + 0.6, Y - 0.1, z + 0.18], [X + 0.72, Y - 0.62, z + 0.16], [X + 0.98, Y - 0.82, z + 0.12]], 0.022, 50, 10)); // prettier-ignore
  p.add('satin', Kit.tube([[X, Y - 0.17, z], [X, Y - 0.45, z], [X + 0.06, Y - 0.85, z + 0.02], [X + 0.3, Y - 1.3, z + 0.02], [X + 0.7, Y - 1.72, z]], 0.058, 34, 14)); // prettier-ignore
  p.add('forged', Kit.at(Kit.box(0.2, 0.03, 0.14, 0.01), X, Y - 0.19, z));
  p.add('satin', Kit.tube([[X - 0.23, Y + 0.04, z], [X - 0.36, Y + 0.02, z], [X - 0.4, Y - 0.12, z], [X - 0.3, Y - 0.5, z - 0.04], [X + 0.1, Y - 0.78, z - 0.08], [X + 0.62, Y - 0.84, z - 0.2], [X + 0.98, Y - 0.86, z - 0.2]], 0.034, 50, 10)); // prettier-ignore
  p.add('satin', Kit.tube([[X + 0.23, Y + 0.04, z], [X + 0.4, Y + 0.04, z], [X + 0.5, Y - 0.1, z], [X + 0.56, Y - 0.5, z - 0.04], [X + 0.72, Y - 0.72, z - 0.08], [X + 0.98, Y - 0.74, z - 0.08]], 0.034, 40, 10)); // prettier-ignore
  p.anchors.push([X + 0.6, Y - 0.1, z + 0.18], [X + 0.06, Y - 0.85, z]);
}

/** Hub and curved blades. dir points toward the nose of the wheel. */
function wheel(p: Part, spin: Group, finish: Finish, z: number, r: number, dir: 1 | -1): void {
  const hub = Kit.lathe([[0, -0.08], [r * 0.95, -0.08], [r * 0.42, -0.02], [r * 0.24, 0.09], [r * 0.15, 0.13], [0, 0.13]], 28); // prettier-ignore
  const blades = Array.from({ length: 12 }, (_, i) =>
    Kit.ext(
      Kit.poly([
        [r * 0.2, -0.075],
        [r * 0.95, -0.075],
        [r * 0.9, -0.03],
        [r * 0.74, 0.08],
        [r * 0.2, 0.08],
      ]),
      0.009,
      { bevel: 0 },
    ) // prettier-ignore
      .rotateX(0.4)
      .rotateY((i / 12) * Math.PI * 2),
  );
  p.mesh(
    finish,
    [hub, ...blades].map((g) => Kit.at(g, 0, 0, z, (dir * Math.PI) / 2)),
    spin,
  );
}
