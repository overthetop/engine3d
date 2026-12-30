import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { LEADS, TERMINAL, TRAY, TUNNEL } from '../layout';

/** z of the lugs at the motor, and of the terminals in the inverter. */
export const START = dims.motorZ - 0.04;
export const END = TRAY.z - TERMINAL + 0.02;

/** Copper bars that carry the three phases past the gears, and the sensors that measure two of them. */
export function phasebars(p: Part): void {
  const { x } = TUNNEL;
  LEADS.forEach((y, i) => {
    const points: Vec3[] = [
      [x + 0.026, y, START + 0.1],
      [x + 0.026, y, START - 0.08],
      [x, y, START - 0.16],
      [x, y, END + 0.04],
      [x + 0.012, y, END + 0.008],
      [x + 0.04, y, END],
      [x + 0.14, y, END],
    ];
    const face = (k: number): Vec3 => (k < 4 ? [1, 0, 0] : k === 4 ? [1, 0, -1] : [0, 0, -1]);
    p.add('copper', Kit.bar(points, 0.15, 0.032, face));
    p.add('zinc', Kit.boltAt(0.03, 0.035, x + 0.042, y, START + 0.05, 0, 0, -Math.PI / 2));
    p.add('orange', Kit.at(Kit.box(0.056, 0.18, 0.86, 0.012), x, y, -1.9));
    if (i !== 1) sensor(p, y);
  });
  // Plastic frame that holds the bars apart and seals the tunnel
  const plug = Kit.poly(Kit.hull([[x, TUNNEL.y, 0.19], [x, -TUNNEL.y, 0.19]])); // prettier-ignore
  for (const y of LEADS) plug.holes.push(Kit.rectPath(0.05, 0.17, 0.006, x, y));
  for (const z of [-1.62, -2.2]) p.add('nylon', Kit.at(Kit.ext(plug, 0.05, { bevel: 0.006 }), 0, 0, z));
  for (const z of [-1.62, -2.2]) {
    const outline = (r: number) => Kit.hull([[x, TUNNEL.y, r], [x, -TUNNEL.y, r]]); // prettier-ignore
    p.add('rubber', Kit.wall(outline(0.197), outline(0.186), z - 0.012, z + 0.012, 0));
  }
  p.anchors.push([x, LEADS[2], -1.9], [x, LEADS[1], -1.3]);
}

/** Iron ring around a bar, with a small sensor in its gap. */
function sensor(p: Part, y: number): void {
  const { x } = TUNNEL;
  const ring = Kit.rect(0.2, 0.3, 0.03, x, y);
  ring.holes.push(Kit.rectPath(0.1, 0.2, 0.01, x, y));
  p.add('dark', Kit.at(Kit.ext(ring, 0.07, { bevel: 0.006 }), 0, 0, -2.64));
  p.add('pcb', Kit.at(Kit.box(0.05, 0.09, 0.09, 0.002), x + 0.12, y, -2.64));
}
