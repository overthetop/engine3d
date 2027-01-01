import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { LEADS, PHASE_X, PHASE_Z, TUNNEL } from '../layout';

const at = (g: BufferGeometry, x: number, y: number) => Kit.at(g, PHASE_X + x, y, PHASE_Z);

/** Orange cover over the three phase bolts, with a plug for each hole and its warning sign. */
export function phasecover(p: Part): void {
  const plate = Kit.poly(Kit.hull([[0, -0.4, 0.125], [0, 0.4, 0.125]])); // prettier-ignore
  for (const u of [-0.2, 0.2]) Kit.hole(plate, 0, u, 0.032);
  p.add('orange', at(Kit.ext(plate, 0.05, { bevel: 0.01 }).rotateY(Math.PI / 2), -0.065, 0));
  for (const y of LEADS) {
    p.add('orange', at(Kit.cyl(0.082, 0.16, 'x', 32), 0.03, y));
    p.add('orange', at(Kit.ring(0.06, 0.1, 0.03, 'x', 32), -0.1, y));
  }
  for (const y of [-0.2, 0.2]) {
    p.add('steel', at(Kit.ring(0.03, 0.045, 0.06, 'x', 20), -0.065, y));
    p.add('zinc', Kit.boltAt(0.03, 0.035, PHASE_X - 0.095, y, PHASE_Z, 0, 0, Math.PI / 2));
  }
  p.label(['HIGH VOLTAGE', 'DO NOT OPEN'], 0.5, 0.13, [PHASE_X - 0.117, 0, PHASE_Z, Math.PI / 2, -Math.PI / 2, 0], {
    background: '#e0a100',
    color: '#15130a',
    metalness: 0,
    roughness: 0.5,
  });
  p.anchors.push([PHASE_X - 0.1, 0.3, PHASE_Z]);
}

/** Six rings, two on every plug of the phase cover. */
export function phaseseals(p: Part): void {
  for (const y of LEADS) for (const x of [0.03, 0.08]) p.add('rubber', at(Kit.torus(0.083, 0.008, 'x', 32, 8), x, y));
  p.anchors.push([PHASE_X, LEADS[2] + 0.08, PHASE_Z]);
}

/** Three bolts that join the bars of the motor to those of the inverter. */
export function phasebolts(p: Part): void {
  const x = TUNNEL.x - 0.055;
  for (const y of LEADS) {
    p.add('zinc', Kit.boltAt(0.034, 0.05, x, y, PHASE_Z, 0, 0, Math.PI / 2));
    p.add('steel', Kit.at(Kit.cyl(0.025, 0.13, 'x', 12, 0), x + 0.06, y, PHASE_Z));
  }
  p.anchors.push([x - 0.05, LEADS[2], PHASE_Z]);
}
