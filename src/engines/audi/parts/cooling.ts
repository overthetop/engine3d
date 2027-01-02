import { Shape } from 'three';
import { belt } from '../../../modeling/belt';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { BALANCER } from '../chain';
import type { AudiMoving } from '../moving';

/** Shaft of the coolant pump, and the plane of its small toothed belt behind the block. */
const PUMP: Vec2 = [1.42, 1.1];
const BELT_Z = -1.99;
const PULLEY = { driver: 0.1, pump: 0.13 };
/** The two rotary slide valves turn on this shaft, above the pump. */
const VALVE = { x: 1.42, y: 1.62, z: -1.35 };
/** Motor that turns them. */
export const VALVE_MOTOR = [VALVE.x + 0.33, VALVE.y + 0.04, VALVE.z + 0.22] as const;

/** One housing for the pump and the valves. They decide which way the coolant goes, and how much of it. */
export function coolantmodule(p: Part): void {
  const [x, y] = PUMP;
  // Volute of the pump, and the housing of the valves
  p.add('plastic', Kit.at(Kit.lathe([[0.3, -0.2], [0.33, -0.2], [0.34, -0.16], [0.34, 0.06], [0.3, 0.12], [0, 0.12], [0, 0.08], [0.28, 0.08], [0.3, 0.04], [0.3, -0.2]], 40, 'z'), x, y, -1.58)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.ring(0.205, 0.24, 0.86, 'z', 36), VALVE.x, VALVE.y, VALVE.z), Kit.at(Kit.cyl(0.24, 0.03, 'z', 34), VALVE.x, VALVE.y, VALVE.z + 0.42), Kit.at(Kit.cyl(0.24, 0.03, 'z', 34), VALVE.x, VALVE.y, VALVE.z - 0.42)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.box(0.12, 0.34, 0.5, 0.03), x - 0.24, (y + VALVE.y) / 2 + 0.02, -1.45), Kit.at(Kit.box(0.12, 0.34, 0.5, 0.03), x + 0.24, (y + VALVE.y) / 2 + 0.02, -1.45)); // prettier-ignore
  for (const z of [-1.76, -1.36, -0.95]) p.add('plastic', Kit.at(Kit.ring(0.235, 0.265, 0.04, 'z', 34), VALVE.x, VALVE.y, z)); // prettier-ignore
  necks(p);
  // Emergency thermostat below the valves: wax opens a way to the radiator if the drums are stuck
  p.add('plastic', Kit.at(Kit.cyl(0.11, 0.24, 'y', 24), VALVE.x + 0.26, VALVE.y - 0.28, -1.14));
  // Lugs on the block
  for (const [ly, lz] of [
    [1.34, -1.72],
    [1.34, -0.98],
    [1.72, -1.0],
  ]) {
    // prettier-ignore
    p.add('plastic', Kit.at(Kit.box(0.6, 0.13, 0.16, 0.02), 0.89, ly, lz));
    p.add('zinc', Kit.boltAt(0.036, 0.05, 1.12, ly + 0.065, lz));
  }
  p.anchors.push([x, y, -1.45], [VALVE.x, VALVE.y, VALVE.z]);
}

/** Two drums with windows. A small gear like a lantern couples them, so one motor turns both. */
export function rotaryvalves(p: Part): void {
  const { x, y } = VALVE;
  for (const [z, turn] of [
    [-1.56, 0.3],
    [-1.12, 1.5],
  ]) {
    // Two hoops, and the walls between the windows
    for (const dz of [-0.13, 0.13]) p.add('nylon', Kit.at(Kit.ring(0.145, 0.198, 0.05, 'z', 36), x, y, z + dz));
    for (const [from, to] of [
      [0, 1.3],
      [2.2, 3.4],
      [4.3, 5.2],
    ]) {
      const wall = new Shape();
      wall.absarc(0, 0, 0.198, from + turn, to + turn, false);
      wall.absarc(0, 0, 0.165, to + turn, from + turn, true);
      p.add('nylon', Kit.at(Kit.ext(wall, 0.22, { bevel: 0, curve: 10 }), x, y, z));
    }
    p.add('nylon', Kit.at(Kit.box(0.3, 0.03, 0.05, 0.004), x, y, z, 0, 0, turn), Kit.at(Kit.box(0.03, 0.3, 0.05, 0.004), x, y, z, 0, 0, turn)); // prettier-ignore
    p.add('rubber', Kit.at(Kit.torus(0.1, 0.014, 'x', 24, 6), x + 0.19, y, z));
    p.anchors.push([x, y, z]);
  }
  p.add('steel', Kit.at(Kit.cyl(0.03, 0.8, 'z', 14), x, y, VALVE.z));
  p.add('satin', Kit.at(Kit.gear(0.07, 10, 0.08, { depth: 0.02, bevel: 0 }), x, y + 0.09, -1.34));
}

/** Motor with its gears under a lid. It also measures the angle of the drums. */
export function valveactuator(p: Part): void {
  const [mx, my, mz] = VALVE_MOTOR;
  p.add('black', Kit.at(Kit.box(0.2, 0.42, 0.5, 0.03), mx, my, mz), Kit.at(Kit.cyl(0.13, 0.2, 'x', 24), mx + 0.02, my - 0.04, mz + 0.05)); // prettier-ignore
  p.add('black', Kit.at(Kit.box(0.04, 0.44, 0.52, 0.012), mx - 0.04, my, mz));
  for (const dy of [-0.17, 0.17]) for (const dz of [-0.2, 0.2]) p.add('zinc', Kit.boltAt(0.022, 0.03, mx + 0.1, my + dy, mz + dz, 0, 0, -Math.PI / 2)); // prettier-ignore
  p.anchors.push([mx, my, mz]);
}

/** Ways out: to the head, the radiator, the heater and the oil cooler. */
function necks(p: Part): void {
  const { x, y } = VALVE;
  const hose = (finish: Finish, r: number, points: [number, number, number][]) => p.add(finish, Kit.tube(points, r, 22, 16)); // prettier-ignore
  hose('plastic', 0.13, [[x, y + 0.1, -1.68], [x - 0.02, y + 0.42, -1.68], [x - 0.12, y + 0.72, -1.68], [x - 0.34, y + 0.93, -1.68], [0.9, 2.56, -1.68], [0.84, 2.56, -1.68]]); // prettier-ignore
  p.add('plastic', Kit.at(Kit.ring(0.12, 0.2, 0.05, 'x', 30), 0.865, 2.56, -1.68));
  // Radiator, supply and return
  hose('plastic', 0.155, [[x + 0.1, y - 0.2, -0.98], [x + 0.2, y - 0.24, -0.86], [x + 0.3, y - 0.27, -0.66], [x + 0.3, y - 0.28, -0.46]]); // prettier-ignore
  hose('plastic', 0.155, [[PUMP[0] + 0.2, PUMP[1] - 0.1, -1.56], [PUMP[0] + 0.4, PUMP[1] - 0.12, -1.5], [PUMP[0] + 0.48, PUMP[1] - 0.13, -1.32], [PUMP[0] + 0.48, PUMP[1] - 0.14, -1.1]]); // prettier-ignore
  for (const [hx, hy, hz] of [
    [x + 0.3, y - 0.28, -0.46],
    [PUMP[0] + 0.48, PUMP[1] - 0.14, -1.1],
  ]) {
    // prettier-ignore
    p.add('plastic', Kit.at(Kit.ring(0.15, 0.178, 0.04, 'z', 28), hx, hy, hz));
    p.add('zinc', Kit.at(Kit.ring(0.156, 0.17, 0.035, 'z', 28), hx, hy, hz - 0.07));
    p.add('dark', Kit.at(Kit.cyl(0.145, 0.008, 'z', 24, 0), hx, hy, hz + 0.018));
  }
  hose('plastic', 0.07, [
    [x + 0.1, y + 0.18, -1.0],
    [x + 0.14, y + 0.34, -0.98],
    [x + 0.14, y + 0.46, -0.98],
  ]);
  p.add('dark', Kit.at(Kit.cyl(0.055, 0.008, 'y', 16, 0), x + 0.14, y + 0.46, -0.98));
  hose('rubber', 0.075, [[x - 0.12, y, -0.94], [x - 0.12, y, -0.76], [x - 0.14, y - 0.04, -0.4], [x - 0.18, y - 0.12, 0.06], [1.24, 1.44, 0.44]]); // prettier-ignore
}

/** The rear end of a balance shaft drives the pump, so it turns faster than the crankshaft. */
const RATIO = (-2 * PULLEY.driver) / PULLEY.pump;
const toothed = (r: number) => Kit.at(Kit.gear(r, Math.round(r * 160), 0.1, { depth: 0.02, bevel: 0 }), 0, 0, BELT_Z);

/** Cover with the seal, the shaft, and the wheel with its curved vanes. This much is changed when the pump leaks. */
export function pumpwheel(p: Part, moving: AudiMoving): void {
  const [x, y] = PUMP;
  p.add('plastic', Kit.at(Kit.lathe([[0.05, -0.05], [0.34, -0.05], [0.36, -0.03], [0.36, 0.02], [0.05, 0.02], [0.05, -0.05]], 40, 'z'), x, y, -1.8)); // prettier-ignore
  p.add('rubber', Kit.at(Kit.torus(0.315, 0.012, 'z', 40, 6), x, y, -1.775));
  p.add(
    'zinc',
    Kit.boltsOn(Kit.circle(7, 0.3, 0.3), -1.85, -1, 0.024).map((g) => Kit.at(g, x, y, 0)),
  );
  const spin = turning(moving, p.addGroup(x, y), RATIO);
  p.mesh('steel', [Kit.at(Kit.cyl(0.045, 0.5, 'z', 16), 0, 0, -1.76)], spin);
  p.mesh('nylon', [Kit.at(Kit.ring(0.045, 0.23, 0.02, 'z', 36), 0, 0, -1.6), Kit.at(Kit.lathe([[0.04, -0.08], [0.09, -0.08], [0.06, 0.08], [0.04, 0.08]], 20, 'z'), 0, 0, -1.55)], spin); // prettier-ignore
  p.mesh('nylon', Kit.circle(8, 0.14).map(([dx, dy]) => Kit.at(Kit.box(0.17, 0.014, 0.1, 0.002), dx, dy, -1.55, 0, 0, Math.atan2(dy, dx) + 0.6)), spin); // prettier-ignore
  p.anchors.push([x, y, -1.8]);
}

/** Small toothed belt with the wheel on the balance shaft and the one on the pump. */
export function pumpbelt(p: Part, moving: AudiMoving): void {
  const [bx, by] = BALANCER.intake;
  const [x, y] = PUMP;
  const driver = turning(moving, p.addGroup(bx, by), -2);
  p.mesh('satin', [toothed(PULLEY.driver)], driver);
  p.mesh('steel', [Kit.at(Kit.cyl(0.06, 0.24, 'z', 16), 0, 0, -1.84)], driver);
  // Its bolt turns the wrong way, so that the drive cannot loosen it
  p.mesh('bolt', [Kit.at(Kit.hex(0.05, 0.02, 'z'), 0, 0, BELT_Z - 0.055)], driver);
  p.mesh('satin', [toothed(PULLEY.pump)], turning(moving, p.addGroup(x, y), RATIO));
  p.add('rubber', belt([{ x: bx, y: by, r: PULLEY.driver }, { x, y, r: PULLEY.pump }], BELT_Z, 0.09).geometry); // prettier-ignore
  p.anchors.push([(x + bx) / 2, (y + by) / 2, BELT_Z]);
}

/** Cover over the small belt. */
export function beltcover(p: Part): void {
  const around = (grow: number) => Kit.hull([[...BALANCER.intake, 0.15], [...PUMP, 0.18]], grow).filter((_, i) => i % 2 === 0); // prettier-ignore
  p.add('plastic', Kit.at(Kit.ext(Kit.poly(around(0)), 0.016, { bevel: 0.003, curve: 1 }), 0, 0, -2.082));
  p.add('plastic', Kit.wall(around(0), around(-0.014), -2.08, -1.94, 0));
  const [[ax, ay], [bx, by]] = [BALANCER.intake, PUMP];
  const slope = Math.atan2(by - ay, bx - ax);
  for (const s of [-1, 1]) {
    const [x, y] = [(ax + bx) / 2 - Math.sin(slope) * s * 0.21, (ay + by) / 2 + Math.cos(slope) * s * 0.21];
    p.add('plastic', Kit.at(Kit.cyl(0.05, 0.14, 'z', 16), x, y, -1.98));
    p.add('zinc', Kit.at(Kit.hex(0.03, 0.02, 'z'), x, y, -2.06));
  }
  p.anchors.push([1.13, 0.92, -2.08]);
}
