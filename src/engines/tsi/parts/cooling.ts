/* The coolant module on the gearbox end of the head, in the pieces that Volkswagen shows. */
import { Matrix4, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { beltBand, toothedWheel } from '../../../modeling/toothed-belt';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { PUMP_BELT, PUMP_TEETH } from '../drives';
import type { TsiMoving } from '../moving';
import { camCenter, GX33, HALF, PUMP } from '../shapes';

type Geometry = ReturnType<typeof Kit.cyl>;
const [PX, PY] = PUMP;
/** Planes of the housing, front to rear. */
const FRONT = -HALF - 0.2;
const REAR = -HALF - 0.62;
/** Axis of the main rotary valve, and of the smaller one below it. */
const MAIN = { y: GX33[1] + 0.1, z: -2.14 } as const;
const SMALL = { y: GX33[1] - 0.26, z: -2.1 } as const;

/** Two halves of cast aluminum around the pump and both valves. */
export function coolantmodule(p: Part): void {
  const outline = Kit.hull([[PX, PY, 0.38], [0.3, MAIN.y + 0.04, 0.26], [0.42, SMALL.y, 0.2], [-0.1, 2.3, 0.16]]).filter((_, i) => i % 3 === 0); // prettier-ignore
  const thick = FRONT - REAR;
  p.add('alu', Kit.at(Kit.ext(Kit.poly(outline), thick * 0.45, { bevel: 0.03, round: 2 }), 0, 0, FRONT - thick * 0.23));
  p.add('alu', Kit.at(Kit.ext(Kit.poly(Kit.inset(outline, 0.03)), thick * 0.42, { bevel: 0.05, round: 3 }), 0, 0, REAR + thick * 0.24)); // prettier-ignore
  p.add(
    'alu',
    Kit.at(Kit.ext(Kit.poly(Kit.inset(outline, -0.035)), 0.05, { bevel: 0.01 }), 0, 0, FRONT - thick * 0.46),
  );
  // Scroll of the pump, seen from the gearbox
  p.add('alu', Kit.at(Kit.cyl(0.34, 0.1, 'z', 44, 0.03), PX, PY, REAR), Kit.at(Kit.ring(0.12, 0.17, 0.06, 'z', 32), PX, PY, REAR - 0.06)); // prettier-ignore
  for (let i = 0; i < 8; i++) p.add('alu', Kit.at(Kit.box(0.15, 0.022, 0.04, 0.006), PX + Math.cos(i * 0.785) * 0.25, PY + Math.sin(i * 0.785) * 0.25, REAR - 0.05, 0, 0, i * 0.785)); // prettier-ignore
  // Tubes around the two valves
  p.add('alu', Kit.at(Kit.cyl(0.21, 0.72, 'x', 34), 0.32, MAIN.y, MAIN.z - 0.05), Kit.at(Kit.cyl(0.15, 0.5, 'x', 30), 0.44, SMALL.y, SMALL.z - 0.08)); // prettier-ignore
  // Pipes: to the radiator, from it, to the heater and back
  const pipes: readonly (readonly [Vec2, number, readonly [number, number, number]])[] = [
    [[0.2, MAIN.y + 0.02], 0.13, [0, 0.12, -1]],
    [[PX + 0.06, PY - 0.02], 0.13, [-0.25, -0.35, -1]],
    [[-0.12, MAIN.y + 0.16], 0.08, [-0.15, 1, -0.75]],
    [[PX - 0.2, PY + 0.14], 0.075, [-0.9, 0.35, -0.75]],
  ];
  for (const [[x, y], r, out] of pipes) {
    const put = (g: Geometry) => Kit.aim(g, [x, y, REAR + 0.02], out);
    p.add('satin', put(Kit.at(Kit.ring(r - 0.02, r, 0.34, 'y', 30), 0, 0.2, 0)), put(Kit.at(Kit.torus(r, 0.012, 'y', 28, 6), 0, 0.32, 0))); // prettier-ignore
    p.add('dark', put(Kit.at(Kit.cyl(r - 0.02, 0.006, 'y', 24, 0), 0, 0.34, 0)));
    p.add('alu', put(Kit.at(Kit.cyl(r + 0.03, 0.1, 'y', 28), 0, 0.04, 0)));
  }
  // Screws through both halves, and the ears on the head
  for (const [x, y] of Kit.along(Kit.inset(outline, -0.01), 0.42)) {
    p.add('alu', Kit.at(Kit.cyl(0.05, 0.12, 'z', 14), x, y, FRONT - thick * 0.46));
    p.add('zinc', Kit.boltsOn([[x, y]], FRONT - thick * 0.46 - 0.06, -1, 0.028));
  }
  for (const [x, y] of [
    [0.62, 2.96],
    [0.66, 2.24],
    [-0.94, 2.4],
  ]) {
    // prettier-ignore
    p.add('alu', Kit.at(Kit.cyl(0.06, 0.24, 'z', 14), x, y, -HALF - 0.12));
    p.add('zinc', Kit.boltsOn([[x, y]], -HALF - 0.24, -1, 0.034));
  }
  p.add('rubber', Kit.at(Kit.ring(0.13, 0.16, 0.19, 'z', 28), 0.32, 2.62, -HALF - 0.1), Kit.at(Kit.ring(0.09, 0.115, 0.19, 'z', 24), 0.02, 2.5, -HALF - 0.1)); // prettier-ignore
  p.anchors.push([PX, PY, REAR], [0.3, MAIN.y, REAR]);
}

/** Two rotary valves of plastic on one drive. They open and close the ways of the coolant. */
export function rotaryvalves(p: Part): void {
  const main = (g: Geometry) => Kit.at(g, 0.24, MAIN.y, MAIN.z);
  const barrel = new Shape();
  barrel.absarc(0, 0, 0.17, 0.5, Math.PI * 2 - 0.7, false);
  barrel.absarc(0, 0, 0.14, Math.PI * 2 - 0.7, 0.5, true);
  p.add('black', main(Kit.ext(barrel, 0.3, { bevel: 0.004, curve: 26 }).rotateY(Math.PI / 2)), main(Kit.at(Kit.ring(0.13, 0.172, 0.04, 'x', 36), -0.17, 0, 0)), main(Kit.at(Kit.ring(0.03, 0.172, 0.03, 'x', 36), 0.16, 0, 0))); // prettier-ignore
  p.add('nylon', main(Kit.at(Kit.ring(0.15, 0.178, 0.03, 'x', 36), -0.21, 0, 0)));
  p.add('steel', main(Kit.at(Kit.cyl(0.028, 0.72, 'x', 16), 0.1, 0, 0)));
  const small = (g: Geometry) => Kit.at(g, 0.38, SMALL.y, SMALL.z);
  p.add('black', small(Kit.lathe([[0.03, -0.12], [0.08, -0.11], [0.12, -0.05], [0.128, 0], [0.12, 0.05], [0.08, 0.11], [0.03, 0.12]], 32, 'x'))); // prettier-ignore
  p.add('nylon', small(Kit.at(Kit.ring(0.09, 0.115, 0.03, 'z', 28), 0, 0, 0.13)));
  p.add('dark', small(Kit.at(Kit.cyl(0.075, 0.004, 'z', 22, 0), 0, 0, 0.128)));
  p.add('steel', small(Kit.at(Kit.cyl(0.024, 0.44, 'x', 14), 0.08, 0, 0)));
  // Both are geared together at the end of the motor
  const wheel = (r: number, teeth: number, y: number, z: number) => p.add('nylon', Kit.at(Kit.axis(Kit.at(Kit.gear(r, teeth, 0.05, { bore: 0.025, depth: 0.03 }), 0, 0, 0, Math.PI / 2), 'x'), 0.61, y, z)); // prettier-ignore
  wheel(0.2, 28, MAIN.y, MAIN.z);
  wheel(0.16, 22, SMALL.y, SMALL.z);
  p.anchors.push([0.24, MAIN.y, MAIN.z], [0.38, SMALL.y, SMALL.z]);
}

/** Motor with gears and a position sensor under a black lid. */
export function valveactuator(p: Part): void {
  const [x, y, z] = GX33;
  const put = (g: Geometry) => Kit.at(g, x, y, z);
  const s = Kit.poly(Kit.hull([[0, 0.12, 0.24], [0.02, -0.28, 0.2], [0.16, -0.06, 0.16]]).filter((_, i) => i % 4 === 0)); // prettier-ignore
  p.add('black', put(Kit.ext(s, 0.12, { bevel: 0.02, curve: 4 }).rotateY(Math.PI / 2).translate(-0.1, 0, 0))); // prettier-ignore
  p.add('black', put(Kit.ext(Kit.poly(Kit.hull([[0, 0.12, 0.2], [0.02, -0.28, 0.16]]).filter((_, i) => i % 4 === 0)), 0.16, { bevel: 0.03, curve: 4 }).rotateY(Math.PI / 2).translate(0.03, 0, 0))); // prettier-ignore
  p.add('black', put(Kit.at(Kit.cyl(0.12, 0.26, 'x', 28), 0.08, -0.26, -0.02)), put(Kit.at(Kit.box(0.14, 0.14, 0.18, 0.014), 0.1, 0.24, 0.02))); // prettier-ignore
  for (const [dy, dz] of [
    [0.34, 0.1],
    [0.3, -0.18],
    [-0.1, 0.22],
    [-0.44, 0.12],
    [-0.44, -0.14],
    [-0.06, -0.24],
  ]) {
    // prettier-ignore
    p.add('black', put(Kit.at(Kit.cyl(0.04, 0.12, 'x', 12), -0.1, dy, dz)));
    p.add('zinc', Kit.boltAt(0.022, 0.03, x - 0.04, y + dy, z + dz, 0, 0, -Math.PI / 2));
  }
  p.anchors.push([x, y, z]);
}

const turnZ = (share: number) => new Matrix4().makeRotationZ(share * Math.PI * 2);

/** Wheel of the pump with curved blades, its shaft, the seal, and the wheel for the belt. */
export function pumpwheel(p: Part, moving: TsiMoving): void {
  const spin = turning(moving, p.addGroup(PX, PY), 0.5 * (PUMP_TEETH.cam / PUMP_TEETH.pump));
  const { z, width, loop } = PUMP_BELT;
  const at = -2.16;
  p.mesh('black', [Kit.at(Kit.ring(0.04, 0.27, 0.02, 'z', 44), 0, 0, at + 0.07), Kit.at(Kit.ring(0.13, 0.27, 0.016, 'z', 44), 0, 0, at - 0.06), Kit.at(Kit.ring(0.03, 0.07, 0.16, 'z', 24), 0, 0, at)], spin); // prettier-ignore
  p.mesh('black', Array.from({ length: 7 }, (_, i) => Kit.at(Kit.box(0.17, 0.014, 0.12, 0.003), 0.18, 0, at, 0, 0, 0.6).applyMatrix4(turnZ(i / 7))), spin); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.cyl(0.036, 0.46, 'z', 18), 0, 0, -1.99), Kit.at(Kit.ring(0.036, 0.09, 0.05, 'z', 26), 0, 0, -2.03)], spin); // prettier-ignore
  p.mesh('satin', [Kit.at(toothedWheel(loop, 0, width + 0.02, 0.036), 0, 0, z)], spin);
  p.mesh('zinc', [-1, 1].map((s) => Kit.at(Kit.ring(0.1, 0.205, 0.01, 'z', 36, 0.002), 0, 0, z + s * (width / 2 + 0.016))), spin); // prettier-ignore
  p.anchors.push([PX, PY, at]);
}

/** Toothed belt from the exhaust camshaft to the pump, with the wheel on the camshaft and the cover over both. */
export function pumpbelt(p: Part, moving: TsiMoving): void {
  const { z, width, loop } = PUMP_BELT;
  moving.pumpTeeth = beltBand(p, loop, z, width);
  const [x, y] = camCenter(-1);
  const spin = turning(moving, p.addGroup(x, y), 0.5);
  p.mesh('satin', [Kit.at(toothedWheel(loop, 1, width + 0.02, 0.215), 0, 0, z), Kit.at(Kit.ring(0.045, 0.115, 0.05, 'z', 28), 0, 0, z - 0.04)], spin); // prettier-ignore
  p.mesh('satin', Kit.circle(6, 0.16).map(([dx, dy]) => Kit.at(Kit.box(0.13, 0.045, 0.05, 0.008), dx, dy, z - 0.04, 0, 0, Math.atan2(dy, dx))), spin); // prettier-ignore
  p.mesh('bolt', [Kit.at(Kit.hex(0.075, 0.06, 'z'), 0, 0, z - 0.09)], spin);
  p.anchors.push([x, y, z], [(x + PX) / 2, 3.0, z]);
}
