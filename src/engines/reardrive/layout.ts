/* Places that several parts agree on. */
import { BoxGeometry, type BufferGeometry } from 'three';
import * as Kit from '../../modeling/kit';
import type { Part } from '../../modeling/part';
import type { Vec2, Vec3 } from '../../types';
import { dims } from './dims';

const { idler, axle } = dims;

/** The three phases pass from the motor to the inverter through a tunnel beside the gears. */
export const TUNNEL = { x: -0.95, y: 0.42, r: 0.2 } as const;
export const LEADS = [-0.4, 0, 0.4] as const;

/** Outside of the gear housing as circles around its shafts and the tunnel. */
export const caseCircles: readonly Vec3[] = [
  [0, 0, 0.5],
  [...idler, 0.74],
  [...axle, 1.2],
  [TUNNEL.x, TUNNEL.y, TUNNEL.r + 0.07],
  [TUNNEL.x, -TUNNEL.y, TUNNEL.r + 0.07],
];
export const tunnel = (grow = 0): Vec2[] =>
  Kit.hull(
    [
      [TUNNEL.x, TUNNEL.y, TUNNEL.r],
      [TUNNEL.x, -TUNNEL.y, TUNNEL.r],
    ],
    grow,
  );

/** x, y and radius of the oil filter, the oil pump and the fill plug, all below the motor. */
export const FILTER: Vec3 = [0.88, -1.5, 0.18];
export const PUMP: Vec3 = [0.3, -1.72, 0.2];
export const FILL: Vec3 = [1.3, -1.3, 0.07];

/** The heat exchanger stands on the gear housing above the axle: its middle, lean and size. */
export const COOLER = { x: 2.1, y: 0.7, lean: -0.3, w: 0.82, h: 0.62, back: dims.motorZ + 0.06 } as const;
/** A point on the heat exchanger, from its middle. */
export function onCooler(u: number, v: number): Vec2 {
  const [c, s] = [Math.cos(COOLER.lean), Math.sin(COOLER.lean)];
  return [COOLER.x + u * c - v * s, COOLER.y + u * s + v * c];
}
/** Where oil passes between it and the gear housing, and where the coolant hoses go on. */
export const OIL_PORTS: readonly Vec2[] = [onCooler(-0.25, -0.16), onCooler(0.25, 0.16)];
export const COOLANT_PORTS: readonly Vec2[] = [onCooler(-0.26, 0.17), onCooler(0.26, -0.17)];

/** Where the cable to the car's metal is screwed on. */
export const GROUND: Vec2 = [-0.62, -1.3];

/** z at which the motor's phases are bolted to the inverter, reached through three holes in the gear housing. */
export const PHASE_Z = -2.08;
/** Outside of the gear housing at the tunnel, where the phase cover sits. */
export const PHASE_X = TUNNEL.x - TUNNEL.r - 0.07;

/** The inverter: a flat box on the far side of the gears. It opens toward them, and its outer face lies at z. */
export const TRAY = { x: -0.3, y: 0.08, z: -3.1, halfW: 1.42, halfH: 1.02, wall: 0.06, floor: 0.15, rim: 0.6 } as const;

/** Puts a piece of the inverter in place. It is built lying flat: x to the right, z along the engine's Y, y upward. */
export function inTray(g: BufferGeometry): BufferGeometry {
  // Turned to face the other way, then mirrored along Z, so that the top of the tray stays at the top
  Kit.at(g, TRAY.x, TRAY.y, -TRAY.z, -Math.PI / 2);
  for (const { array } of [g.attributes.position, g.attributes.normal]) {
    for (let i = 2; i < array.length; i += 3) array[i] *= -1;
    // A mirror turns every triangle inside out: swapping two corners turns it back
    for (let i = 3; i < array.length; i += 9)
      for (let k = i; k < i + 3; k++) [array[k], array[k + 3]] = [array[k + 3], array[k]];
  }
  return g;
}

/** Middle of each phase in the inverter, and the columns of its upper and lower switches. */
export const ROWS = [-0.62, 0, 0.62] as const;
export const COLUMNS = { high: 0.44, low: 0.02 } as const;
/** z of the four modules that share one switch, from the middle of their phase. */
export const PARALLEL = [-0.21, -0.07, 0.07, 0.21] as const;
/** Height at which the phases are screwed together. */
export const TERMINAL = 0.3;
/** Where the phase bars come up through the floor of the inverter. */
export const POSTS = LEADS.map((y): Vec2 => [TUNNEL.x - TRAY.x, y - TRAY.y]);

/** Middle of the three rubber mounts: on the left, at the rear, and on the right behind the motor. */
export const MOUNTS = { left: [0.15, 1.6, -2.74], rear: [2.45, 1.22, -1.5], right: [-1.2, 1.55, 1.29] } as const;
/** x and z of the three bolts of the left mount, and the height of its foot. */
export const MOUNT_BOLTS: readonly Vec2[] = [[-0.12, -2.02], [0.42, -2.02], [0.15, -2.32]]; // prettier-ignore
export const MOUNT_Y = 1.17;

/** Plain block with sharp edges, for pieces too small to show more. */
export const brick = (w: number, h: number, d: number): BufferGeometry => new BoxGeometry(w, h, d).toNonIndexed();

/** An arm of a housing that ends in an eye for a rubber bushing. */
export function mountArm(from: Vec3, [x, y, z]: Vec3): BufferGeometry {
  const arm = Kit.poly(Kit.hull([from, [x, y, 0.2]])); // prettier-ignore
  Kit.hole(arm, x, y, 0.145);
  return Kit.at(Kit.ext(arm, 0.18, { bevel: 0.014, curve: 10 }), 0, 0, z);
}

/** Rubber bushing with its outer and inner sleeve. */
export function bushing(p: Part, middle: Vec3): void {
  const place = (g: BufferGeometry) => Kit.at(g, ...middle);
  p.add('rubber', place(Kit.ring(0.085, 0.12, 0.17, 'z', 32)), place(Kit.ring(0.045, 0.06, 0.24, 'z', 24)));
  // The rubber is a web with openings, so that it gives way more in one direction than in the other
  for (const a of [0.5, 2.64, 3.64, 5.78]) p.add('rubber', place(Kit.at(Kit.box(0.09, 0.045, 0.16, 0.006), 0.078, 0, 0).rotateZ(a))); // prettier-ignore
  p.add('alu', place(Kit.ring(0.12, 0.146, 0.19, 'z', 36)));
  p.add('zinc', place(Kit.ring(0.03, 0.05, 0.27, 'z', 24)));
}
