import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { brick, LEADS, PHASE_Z, TRAY, TUNNEL } from '../layout';

const { x } = TUNNEL;
/** z of the lugs at the motor, and of the bars inside the inverter. */
export const START = dims.motorZ - 0.04;
export const END = TRAY.z + 0.34;

/** Copper bars that carry the three phases from the windings past the gears. */
export function phasebars(p: Part): void {
  for (const y of LEADS) {
    const points: Vec3[] = [
      [x + 0.026, y, START + 0.1],
      [x + 0.026, y, START - 0.08],
      [x, y, START - 0.16],
      [x, y, PHASE_Z - 0.06],
    ];
    p.add(
      'copper',
      Kit.bar(points, 0.14, 0.032, () => [1, 0, 0]),
    );
    p.add('zinc', Kit.boltAt(0.03, 0.035, x + 0.042, y, START + 0.05, 0, 0, -Math.PI / 2));
    p.add('orange', Kit.at(Kit.box(0.056, 0.17, 0.56, 0.012), x, y, -1.68));
    // Thread for the phase bolt
    p.add('zinc', Kit.at(Kit.hex(0.042, 0.04, 'x'), x + 0.034, y, PHASE_Z));
  }
  // Plastic frame that holds the bars apart and seals the tunnel
  const outline = (r: number) => Kit.hull([[x, TUNNEL.y, r], [x, -TUNNEL.y, r]]); // prettier-ignore
  const plug = Kit.poly(outline(0.19));
  for (const y of LEADS) plug.holes.push(Kit.rectPath(0.05, 0.16, 0.006, x, y));
  for (const z of [-1.5, -1.88]) {
    p.add('nylon', Kit.at(Kit.ext(plug, 0.05, { bevel: 0.006 }), 0, 0, z));
    p.add('rubber', Kit.wall(outline(0.197), outline(0.186), z - 0.012, z + 0.012, 0));
  }
  p.anchors.push([x, LEADS[2], -1.65]);
}

/** Iron rings around two of the bars, each with a small sensor in its gap. */
export function currentsensors(p: Part): void {
  const z = TRAY.z + 0.53;
  for (const y of [LEADS[0], LEADS[2]]) {
    const ring = Kit.rect(0.2, 0.29, 0.03, x - 0.03, y);
    ring.holes.push(Kit.rectPath(0.09, 0.18, 0.01, x - 0.03, y));
    p.add('dark', Kit.at(Kit.ext(ring, 0.07, { bevel: 0.006 }), 0, 0, z));
    p.add('pcb', Kit.at(brick(0.02, 0.09, 0.09), x + 0.085, y, z));
  }
  p.anchors.push([x - 0.1, LEADS[2] + 0.1, z]);
}
