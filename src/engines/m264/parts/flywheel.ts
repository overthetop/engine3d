import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { type M264Moving, turning } from '../moving';

/** Teeth and radius of the ring that the starter turns. */
export const RING_GEAR = { teeth: 130, r: 1.24, z: -2.24 };
/** z of the magnetic ring for the speed sensor, and its radius. */
export const TRIGGER = { z: -2.13, r: 0.96 };

/** Thin steel disc that bends a little. The torque converter of the automatic gearbox is bolted to its rim. */
export function driveplate(p: Part, moving: M264Moving): void {
  const spin = turning(moving, p.addGroup(), 1);
  const at = (g: BufferGeometry, z: number) => Kit.at(g, 0, 0, z);
  p.mesh('zinc', [at(Kit.lathe([[0.12, -0.02], [0.36, -0.02], [0.42, -0.045], [0.9, -0.045], [0.96, -0.02], [1.13, -0.02], [1.19, 0.01], [1.19, 0.03], [0.95, 0], [0.9, -0.025], [0.42, -0.025], [0.36, 0], [0.12, 0], [0.12, -0.02]], 42, 'z'), -2.17)], spin); // prettier-ignore
  p.mesh('steel', [at(Kit.gear(RING_GEAR.r, RING_GEAR.teeth, 0.1, { bore: 1.185, depth: 0.04, bevel: 0.004 }), RING_GEAR.z + 0.05)], spin); // prettier-ignore
  // Holes that save weight, and pads with the bolts for the converter
  const holes = Kit.circle(6, 0.68, 0.26).flatMap(([x, y]) => [-2.1935, -2.2155].map((z) => Kit.at(Kit.cyl(0.13, 0.002, 'z', 18, 0), x, y, z))); // prettier-ignore
  p.mesh('dark', holes, spin);
  for (const [x, y] of Kit.circle(6, 1.03, 0.78)) {
    p.mesh('forged', [Kit.at(Kit.cyl(0.085, 0.03, 'z', 16), x, y, -2.205)], spin);
    p.mesh('bolt', Kit.boltAt(0.042, 0.05, x, y, -2.165, Math.PI / 2), spin);
  }
  // Ring with magnets in the rubber for the speed sensor: 60 poles, and two of them left out
  p.mesh('rubber', [at(Kit.ring(0.84, TRIGGER.r, 0.018, 'z', 38, 0), TRIGGER.z)], spin);
  p.mesh('satin', [at(Kit.ring(0.74, 0.86, 0.014, 'z', 38, 0), TRIGGER.z - 0.008)], spin);
  const poles = Kit.circle(30, 0.9).slice(1);
  p.mesh('zinc', poles.map(([x, y]) => Kit.at(Kit.box(0.07, 0.06, 0.004, 0), x, y, TRIGGER.z + 0.01, 0, 0, Math.atan2(y, x))), spin); // prettier-ignore
  // Washer and bolts to the crankshaft
  p.mesh('steel', [at(Kit.ring(0.12, 0.32, 0.03, 'z', 32), -2.205)], spin);
  p.mesh(
    'bolt',
    Kit.circle(8, 0.23).flatMap(([x, y]) => Kit.boltAt(0.045, 0.06, x, y, -2.22, -Math.PI / 2)),
    spin,
  );
  p.anchors.push([0, 0, -2.2], [0, 1.1, -2.2]);
}
