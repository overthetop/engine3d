/* Places that several parts agree on. */
import type { BufferGeometry } from 'three';
import * as Kit from '../../modeling/kit';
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

/** x, y and radius of the oil pump and filter, and the middle of the heat exchanger, all below the motor. */
export const PUMP: Vec3 = [0.72, -1.47, 0.2];
export const FILTER: Vec3 = [0.12, -1.63, 0.18];
export const COOLER = { x: -0.72, top: -1.37, z: -0.6, w: 0.84, d: 0.66 } as const;

/** The inverter: a flat box on the far side of the gears. Its floor lies at z, and it opens toward -Z. */
export const TRAY = { x: -0.3, y: 0.08, z: -2.5, halfW: 1.42, halfH: 1.02, wall: 0.06, floor: 0.15, rim: 0.6 } as const;

/** Puts a piece of the inverter in place. It is built lying flat: x to the right, z along the engine's Y, y upward. */
export const inTray = (g: BufferGeometry): BufferGeometry => Kit.at(g, TRAY.x, TRAY.y, TRAY.z, -Math.PI / 2);

/** Middle of each phase in the inverter, and the columns of its upper and lower switches. */
export const ROWS = [-0.62, 0, 0.62] as const;
export const COLUMNS = { high: 0.44, low: 0.02 } as const;
/** z of the four modules that share one switch, from the middle of their phase. */
export const PARALLEL = [-0.21, -0.07, 0.07, 0.21] as const;
/** Height at which the phases are screwed together. */
export const TERMINAL = 0.3;
/** Where the phase bars come up through the floor of the inverter. */
export const POSTS = LEADS.map((y): Vec2 => [TUNNEL.x - TRAY.x, y - TRAY.y]);

/** An arm with a rubber bushing that holds the unit in the car. */
export function mountArm(from: Vec3, to: Vec2, z: number) {
  const [x, y] = to;
  const arm = Kit.poly(Kit.hull([from, [x, y, 0.2]])); // prettier-ignore
  Kit.hole(arm, x, y, 0.145);
  const place = (g: BufferGeometry) => Kit.at(g, x, y, z);
  return {
    arm: Kit.at(Kit.ext(arm, 0.18, { bevel: 0.014, curve: 10 }), 0, 0, z),
    rubber: place(Kit.ring(0.075, 0.146, 0.22, 'z', 32)),
    sleeve: place(Kit.ring(0.04, 0.076, 0.28, 'z', 24)),
  };
}
