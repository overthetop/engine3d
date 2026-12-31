import type { BufferGeometry } from 'three';
import { belt } from '../../../modeling/belt';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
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

/** Coolant pump and rotary valves in one housing. They decide which way the coolant goes, and how much of it. */
export function cooling(p: Part, moving: AudiMoving): void {
  const [x, y] = PUMP;
  // Volute of the pump, and the housing of the valves
  p.add('diecast', Kit.at(Kit.lathe([[0, -0.2], [0.3, -0.2], [0.34, -0.16], [0.34, 0.06], [0.3, 0.12], [0, 0.12]], 40, 'z'), x, y, -1.58)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.lathe([[0.05, -0.05], [0.34, -0.05], [0.36, -0.03], [0.36, 0.02], [0.05, 0.02], [0.05, -0.05]], 40, 'z'), x, y, -1.8)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.cyl(0.24, 0.86, 'z', 34, 0.03), VALVE.x, VALVE.y, VALVE.z), Kit.at(Kit.box(0.4, 0.4, 0.5, 0.04), x, (y + VALVE.y) / 2, -1.5)); // prettier-ignore
  for (const z of [-1.76, -1.36, -0.95]) p.add('diecast', Kit.at(Kit.ring(0.235, 0.265, 0.04, 'z', 34), VALVE.x, VALVE.y, z)); // prettier-ignore
  p.add(
    'zinc',
    Kit.boltsOn(Kit.circle(7, 0.3, 0.3), -1.85, -1, 0.024).map((g) => Kit.at(g, x, y, 0)),
  );
  // Slide valves inside: drums with windows
  const inside = p.addHidden();
  for (const z of [-1.56, -1.14]) p.mesh('nylon', [Kit.at(Kit.ring(0.13, 0.2, 0.3, 'z', 30), VALVE.x, VALVE.y, z)], inside); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.cyl(0.03, 0.8, 'z', 12), VALVE.x, VALVE.y, VALVE.z)], inside);
  // Motor with its gears under a lid
  const [mx, my, mz] = VALVE_MOTOR;
  p.add('black', Kit.at(Kit.box(0.2, 0.42, 0.5, 0.03), mx, my, mz), Kit.at(Kit.cyl(0.13, 0.2, 'x', 24), mx + 0.02, my - 0.04, mz + 0.05)); // prettier-ignore
  p.add('black', Kit.at(Kit.box(0.04, 0.44, 0.52, 0.012), mx - 0.04, my, mz));
  for (const dy of [-0.17, 0.17]) for (const dz of [-0.2, 0.2]) p.add('zinc', Kit.boltAt(0.022, 0.03, mx + 0.1, my + dy, mz + dz, 0, 0, -Math.PI / 2)); // prettier-ignore
  necks(p);
  drive(p, moving);
  // Lugs on the block
  for (const [ly, lz] of [
    [1.34, -1.72],
    [1.34, -0.98],
    [1.72, -1.0],
  ]) {
    // prettier-ignore
    p.add('diecast', Kit.at(Kit.box(0.7, 0.13, 0.16, 0.02), 0.94, ly, lz));
    p.add('zinc', Kit.boltAt(0.036, 0.05, 1.2, ly + 0.065, lz));
  }
  p.anchors.push([x, y, -1.6], [VALVE.x, VALVE.y, VALVE.z]);
}

/** Ways out: to the head, the radiator, the heater and the oil cooler. */
function necks(p: Part): void {
  const { x, y } = VALVE;
  const hose = (finish: Finish, r: number, points: [number, number, number][]) => p.add(finish, Kit.tube(points, r, 30, 20)); // prettier-ignore
  hose('diecast', 0.13, [[x, y + 0.1, -1.68], [x - 0.02, y + 0.42, -1.68], [x - 0.12, y + 0.72, -1.68], [x - 0.34, y + 0.93, -1.68], [0.9, 2.56, -1.68], [0.84, 2.56, -1.68]]); // prettier-ignore
  p.add('diecast', Kit.at(Kit.ring(0.12, 0.2, 0.05, 'x', 30), 0.865, 2.56, -1.68));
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
function drive(p: Part, moving: AudiMoving): void {
  const [bx, by] = BALANCER.intake;
  const [x, y] = PUMP;
  moving.coolantPump = [];
  const wheel = (
    wx: number,
    wy: number,
    r: number,
    ratio: number,
    pieces: Partial<Record<Finish, BufferGeometry[]>>,
  ) => {
    const spin = p.addGroup(wx, wy);
    const teeth = Math.round(r * 160);
    p.mesh('satin', [Kit.at(Kit.gear(r, teeth, 0.1, { depth: 0.02, bevel: 0 }), 0, 0, BELT_Z)], spin);
    for (const [finish, list] of Object.entries(pieces)) p.mesh(finish as Finish, list, spin);
    moving.coolantPump.push({ spin, ratio });
  };
  const ratio = (-2 * PULLEY.driver) / PULLEY.pump;
  wheel(bx, by, PULLEY.driver, -2, { bolt: [Kit.at(Kit.hex(0.05, 0.03, 'z'), 0, 0, BELT_Z - 0.06)], steel: [Kit.at(Kit.cyl(0.06, 0.24, 'z', 16), 0, 0, -1.84)] }); // prettier-ignore
  const vanes = Kit.circle(8, 0.13).map(([dx, dy]) => Kit.at(Kit.box(0.15, 0.012, 0.07, 0.002), dx, dy, -1.5, 0, 0, Math.atan2(dy, dx) + 0.6)); // prettier-ignore
  wheel(x, y, PULLEY.pump, ratio, { steel: [Kit.at(Kit.cyl(0.045, 0.5, 'z', 16), 0, 0, -1.76)], nylon: vanes });
  p.add(
    'rubber',
    belt(
      [
        { x: bx, y: by, r: PULLEY.driver },
        { x, y, r: PULLEY.pump },
      ],
      BELT_Z,
      0.09,
    ).geometry,
  );
}
