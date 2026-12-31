import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { HEAD_W, LOG, PORT_Y, SCROLL, TURBO } from '../shapes';
import { STUDS } from './head';

/** Joint of the manifold with the turbocharger. */
export const FLANGE_Y = TURBO.y + 0.45;

/** Cast manifold that gathers the exhaust of all four cylinders for the turbocharger below it. */
export function exhaust(p: Part): void {
  const { x, y, down } = LOG;
  p.add('heat', Kit.tube([[x, y, 1.5], [x, y, 0.75], [x, y, 0], [x, y, -0.75], [x, y, -1.4]], 0.17, 24, 20)); // prettier-ignore
  p.add('heat', Kit.at(Kit.cyl(0.171, 0.05, 'z', 28), x, y, -1.4));
  // Flange for the pipe to the cooler of the recirculated exhaust
  p.add('heat', Kit.at(Kit.ext(Kit.rect(0.42, 0.3, 0.12), 0.05, { bevel: 0.01 }), x, y, 1.5));
  for (const s of [-1, 1]) p.add('zinc', Kit.at(Kit.hex(0.034, 0.05, 'z'), x + s * 0.16, y, 1.55));
  for (const z of dims.bores) {
    const flange = Kit.rect(0.46, 0.52, 0.12);
    p.add('heat', Kit.at(Kit.ext(flange, 0.07, { bevel: 0.012 }).rotateY(Math.PI / 2), -HEAD_W - 0.085, PORT_Y, z));
    p.add('satin', Kit.at(Kit.ext(Kit.rect(0.48, 0.54, 0.12), 0.01, { bevel: 0 }).rotateY(Math.PI / 2), -HEAD_W - 0.045, PORT_Y, z)); // prettier-ignore
    const lean = Math.sign(down - z) * 0.1;
    p.add('heat', Kit.tube([[-HEAD_W - 0.08, PORT_Y, z], [-HEAD_W - 0.16, PORT_Y + 0.02, z + lean * 0.3], [x + 0.02, y, z + lean]], 0.155, 10, 18)); // prettier-ignore
  }
  // Each of the two steel gaskets serves two ports
  for (const s of [-1, 1]) p.add('satin', Kit.at(Kit.box(0.01, 0.1, 0.5, 0), -HEAD_W - 0.045, PORT_Y, s * 0.91));
  for (const [sy, z] of STUDS) p.add('copper', Kit.at(Kit.hex(0.046, 0.055, 'x'), -HEAD_W - 0.145, sy, z));
  // Neck and flange of the turbocharger
  const neck = TURBO.x + SCROLL;
  p.add('heat', Kit.tube([[x, y, down], [(x + neck) / 2, y - 0.1, down], [neck, FLANGE_Y + 0.03, down]], 0.18, 12, 22)); // prettier-ignore
  p.add('heat', Kit.at(Kit.box(0.52, 0.06, 0.46, 0.016), neck, FLANGE_Y + 0.03, down));
  for (const [dx, dz] of [[-0.2, -0.17], [0.2, -0.17], [-0.2, 0.17], [0.2, 0.17]]) p.add('bolt', Kit.at(Kit.hex(0.042, 0.05), neck + dx, FLANGE_Y + 0.085, down + dz)); // prettier-ignore
  p.anchors.push(...dims.bores.map((z) => [x, y, z] as const));
}

/** Bent sheet over the manifold and the hot side of the turbocharger. */
export function heatshield(p: Part): void {
  const shape = (away: number): Vec2[] => [[-0.86, 3.13], [-1.12, 3.08], [-1.3, 2.95], [-1.36, 2.72], [-1.42, 2.56], [-1.68, 2.42], [-1.9, 2.3]].map(([x, y]): Vec2 => [x + away * 0.5, y + away]); // prettier-ignore
  const sheet = (from: number, to: number, cut: number) => {
    const [top, below] = [shape(0), shape(-0.012)].map((list) => list.slice(0, cut));
    return Kit.at(Kit.ext(Kit.poly([...top, ...below.toReversed()].toReversed()), to - from, { bevel: 0, crease: 0.9 }), 0, 0, (from + to) / 2); // prettier-ignore
  };
  p.add('satin', sheet(-1.45, -0.62, 4), sheet(-0.62, 0.36, 7), sheet(0.36, 1.3, 4));
  // Pressed grooves keep the sheet from ringing
  for (const z of [-1.2, -0.85, 0.6, 0.95]) p.add('satin', Kit.at(Kit.box(0.2, 0.014, 0.05, 0.005), -1.2, 3.035, z, 0, 0, 0.58)); // prettier-ignore
  for (const z of [-1.3, 0, 1.1]) {
    p.add('zinc', Kit.boltAt(0.034, 0.045, -0.93, 3.13, z, 0, 0, 0.2));
    p.add('satin', Kit.at(Kit.box(0.14, 0.014, 0.1, 0.004), -0.8, 3.13, z));
  }
  p.anchors.push([-1.3, 2.95, 0.8], [-1.6, 2.46, 0]);
}

/** First catalytic converter, right behind the turbine, with its stays and the start of the exhaust pipe. */
export function catalyst(p: Part): void {
  const { x: X, y: Y } = TURBO;
  const from = TURBO.turbine - 0.3;
  const put = (g: BufferGeometry, y: number) => Kit.at(g, X, y, from - 0.72);
  p.add('satin', Kit.at(Kit.ring(0.262, 0.3, 0.06, 'z', 40), X, Y, from + 0.02));
  for (const [dx, dy] of Kit.circle(3, 0.3, 0.5)) p.add('zinc', Kit.at(Kit.hex(0.034, 0.05, 'z'), X + dx, Y + dy, from - 0.03)); // prettier-ignore
  p.add('heat', Kit.tube([[X, Y, from], [X, Y, from - 0.16], [X, Y - 0.05, from - 0.42], [X, Y - 0.22, from - 0.63], [X, Y - 0.42, from - 0.72]], 0.235, 20, 24)); // prettier-ignore
  p.add('heat', put(Kit.lathe([[0, 0.5], [0.16, 0.5], [0.2, 0.56], [0.34, 0.68], [0.345, 0.7], [0.345, 1.36], [0.34, 1.38], [0.235, 1.62], [0, 1.62]], 40), 0)); // prettier-ignore
  for (const y of [0.74, 1.3]) p.add('heat', put(Kit.torus(0.342, 0.012, 'y', 40, 6), y));
  const z = from - 0.72;
  p.add('heat', Kit.tube([[X, 0.56, z], [X, 0.36, z], [X - 0.04, 0.12, z - 0.12], [X - 0.08, -0.04, z - 0.36], [X - 0.1, -0.1, z - 0.7]], 0.165, 22, 22)); // prettier-ignore
  p.add('dark', Kit.aim(Kit.cyl(0.14, 0.008, 'y', 26, 0), [X - 0.1, -0.1002, z - 0.703], [-0.02, -0.06, -0.34]));
  p.add('satin', Kit.at(Kit.ring(0.166, 0.186, 0.09, 'z', 30), X - 0.093, -0.09, z - 0.6));
  // Flat stays to the block
  for (const dz of [-0.16, 0.2]) p.add('satin', Kit.bar([[X + 0.3, 0.72, z + dz], [X + 0.4, 0.62, z + dz], [-0.99, 0.5, z + dz]], 0.07, 0.016, () => [0.3, 1, 0]), Kit.at(Kit.hex(0.03, 0.04, 'x'), -0.985, 0.5, z + dz)); // prettier-ignore
  // Honeycomb inside, with the coat that cleans the exhaust
  p.mesh('coating', [put(Kit.cyl(0.32, 0.6, 'y', 36), 1.03)], p.addHidden());
  p.anchors.push([X, 1.0, z], [X, Y, from]);
}
