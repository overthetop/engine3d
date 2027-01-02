import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { CRANK_SENSOR, MOUNT, SEATS, SIDE_X } from './block';
import { boltAt, box } from '../shapes';

const SIDES = [[0, 1], [1, -1]] as const; // prettier-ignore
/** Axis of the mounts, from the middle of the engine, and the face on which the console rests. */
const AXIS = SIDE_X + 0.5;
const FACE = MOUNT.y - 0.66;

/** A console of black plastic on each side of the block, held by four bolts. Plastic is light and passes on less noise. */
export function mounts(p: Part): void {
  const { y, z } = MOUNT;
  for (const [bank, s] of SIDES) {
    const at = (g: BufferGeometry, out: number, dy: number, dz = 0, rx = 0, rz = 0) => Kit.at(g, s * out, y + dy, z + dz, rx, 0, s * rz); // prettier-ignore
    // Shell that grows from a flat top to a deep foot
    const ring = (up: number, d: number, w: number) => ({ y: y + up, w: d, d: w, r: 0.1, x: s * (SIDE_X + 0.06 + d / 2), z }); // prettier-ignore
    p.addBank(bank, 'black', Kit.loft([ring(-0.64, 0.66, 0.84), ring(-0.58, 0.72, 0.9), ring(-0.3, 0.7, 0.96), ring(0.1, 0.44, 1.02), ring(0.56, 0.24, 1.08), ring(0.74, 0.2, 1.02), ring(0.78, 0.14, 0.96)])); // prettier-ignore
    for (const dz of [-0.3, 0, 0.3]) p.addBank(bank, 'black', at(box(0.1, 0.84, 0.04, 0.012), SIDE_X + 0.54, 0.04, dz, 0, 0.5)); // prettier-ignore
    p.addBank(bank, 'black', at(box(0.3, 0.05, 0.5, 0.014), SIDE_X + 0.6, -0.16));
    for (const [dy, dz] of SEATS) {
      const reach = dy > 0 ? 0.3 : 0.24;
      p.addBank(bank, 'black', at(Kit.cyl(0.12, reach, 'x', 14), SIDE_X + 0.05 + reach / 2, dy, dz * 1.12));
      p.addBank(bank, 'zinc', ...boltAt(0.06, 0.07, s * (SIDE_X + 0.05 + reach), y + dy, z + dz * 1.12, 0, 0, (-s * Math.PI) / 2)); // prettier-ignore
    }
    // Threads of brass for the holders of hoses and cables
    for (const dz of [-0.2, 0.2])
      p.addBank(bank, 'brass', at(Kit.ring(0.03, 0.055, 0.04, 'x', 10), SIDE_X + 0.765, -0.44, dz));
    p.anchors.push([s * (SIDE_X + 0.4), y + 0.3, z]);
  }
}

/** Mounts of rubber with a chamber of fluid, which stand on the front axle carrier and hold the consoles from below. */
export function rubbermounts(p: Part): void {
  const { z } = MOUNT;
  for (const [bank, s] of SIDES) {
    const foot = (g: BufferGeometry, dy = 0, dz = 0) => Kit.at(g, s * AXIS, FACE + dy, z + dz);
    p.addBank(bank, 'zinc', foot(Kit.cyl(0.055, 0.2, 'y', 10), 0.02), foot(Kit.cyl(0.13, 0.05, 'y', 14), -0.03));
    p.addBank(bank, 'rubber', foot(Kit.lathe([[0, -0.05], [0.14, -0.05], [0.2, -0.12], [0.27, -0.22], [0.28, -0.27], [0, -0.27]], 27))); // prettier-ignore
    p.addBank(bank, 'diecast', foot(Kit.lathe([[0, -0.62], [0.24, -0.62], [0.28, -0.58], [0.31, -0.3], [0.33, -0.28], [0.33, -0.22], [0.27, -0.22], [0, -0.24]], 28))); // prettier-ignore
    p.addBank(bank, 'diecast', foot(box(0.3, 0.05, 0.86, 0.015), -0.58));
    for (const [dx, dz] of Kit.circle(8, 0.315)) p.addBank(bank, 'diecast', Kit.at(box(0.03, 0.28, 0.05, 0.006), s * AXIS + dx, FACE - 0.44, z + dz, 0, Math.atan2(dx, dz) + Math.PI / 2)); // prettier-ignore
    for (const dz of [-0.36, 0.36]) p.addBank(bank, 'bolt', ...boltAt(0.045, 0.06, s * AXIS, FACE - 0.55, z + dz));
    p.anchors.push([s * (AXIS + 0.3), FACE - 0.3, z]);
  }
}

/** Pressed sheet of aluminum over the speed sensor, and the plate that holds it. They keep the heat of the exhaust away. */
export function sensorshield(p: Part): void {
  const [, y, z] = CRANK_SENSOR;
  const x = -SIDE_X - 0.24;
  const turn = (g: BufferGeometry, dy: number, dz: number, out = 0) => Kit.at(g.rotateY(-Math.PI / 2), x - out, y + dy, z + dz); // prettier-ignore
  const dome = Kit.hull([[0.1, -0.1, 0.42], [0.62, 0.04, 0.34], [0.3, -0.2, 0.44]]).filter((_, i) => i % 2 === 0); // prettier-ignore
  p.add('skin', turn(Kit.ext(Kit.poly(dome), 0.03, { bevel: 0.012, curve: 1 }), 0, 0));
  p.add('skin', turn(Kit.ext(Kit.poly(Kit.inset(dome, 0.1)), 0.05, { bevel: 0.022, curve: 1, round: 2 }), 0, 0, 0.03));
  p.add('skin', Kit.at(box(0.04, 0.5, 0.06, 0.014), x - 0.06, y + 0.02, z + 0.3, 0.5), Kit.at(box(0.04, 0.4, 0.06, 0.014), x - 0.06, y - 0.06, z + 0.66, -0.4)); // prettier-ignore
  // Its edge is turned in at the rear. The cable leaves through the open front
  const arc = (r: number) => Array.from({ length: 19 }, (_, i): Vec2 => [0.1 + r * Math.cos(1 + i * 0.2), r * Math.sin(1 + i * 0.2) - 0.1]); // prettier-ignore
  p.add('skin', turn(Kit.ext(Kit.poly([...arc(0.418), ...arc(0.398).toReversed()]), 0.14, { bevel: 0 }), 0, 0, -0.07));
  // Plate with two studs in the block
  const plate = Kit.poly([[0.16, 0.34], [0.46, 0.3], [0.82, 0.66], [0.78, 0.84], [0.66, 0.98], [0.56, 0.9], [0.24, 1.34], [0.14, 1.36], [0.06, 1.24]]); // prettier-ignore
  p.add('zinc', turn(Kit.ext(plate, 0.03, { bevel: 0.006, curve: 3 }), 0, 0, 0.02));
  for (const [dy, dz] of [
    [1.0, 0.22],
    [0.42, 0.28],
  ]) {
    p.add('steel', Kit.at(Kit.cyl(0.035, 0.34, 'x', 8), x + 0.1, y + dy, z + dz));
    p.add('copper', Kit.at(Kit.hex(0.065, 0.06, 'x'), x - 0.06, y + dy, z + dz), Kit.at(Kit.cyl(0.1, 0.014, 'x', 14), x - 0.035, y + dy, z + dz)); // prettier-ignore
  }
  p.anchors.push([x - 0.06, y - 0.1, z + 0.4]);
}
