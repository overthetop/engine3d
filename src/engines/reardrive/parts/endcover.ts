import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { brick, bushing, mountArm, MOUNTS } from '../layout';
import { RIM } from './motorcase';

const DOME: readonly Vec2[] = [
  [0.322, 1.12],
  [0.4, 1.12],
  [0.41, 1.21],
  [1.1, 1.205],
  [1.13, 1.18],
  [1.13, 1.2],
  [1.44, 1.2],
  [1.44, 1.27],
  [1.425, 1.285],
  [1.29, 1.29],
  [1.2, 1.33],
  [0.95, 1.38],
  [0.6, 1.41],
  [0.52, 1.43],
  [0.5, 1.53],
  [0.485, 1.545],
  [0.43, 1.545],
  [0.43, 1.32],
  [0.322, 1.31],
  [0.322, 1.12],
];

/** Domed end of the motor. It carries the rear bearing and one of the mounts. */
export function endcover(p: Part): void {
  p.add('diecast', Kit.lathe(DOME, 112, 'z'));
  // Ribs that split into two on their way out
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + 0.17;
    const at = (r: number, turn: number, z: number) => [Math.cos(a + turn) * r, Math.sin(a + turn) * r, z] as const;
    p.add(
      'diecast',
      Kit.bar([at(0.48, 0, 1.45), at(0.8, 0, 1.425)], 0.046, 0.08, () => [0, 0, 1]),
    );
    for (const turn of [-0.2, 0.2])
      p.add('diecast', Kit.bar([at(0.78, 0, 1.425), at(1.02, turn * 0.7, 1.39), at(1.28, turn, 1.31)], 0.04, 0.08, () => [0, 0, 1])); // prettier-ignore
  }
  p.add('diecast', Kit.at(Kit.ring(0.78, 0.815, 0.07, 'z', 96), 0, 0, 1.425));
  for (const [x, y] of RIM) p.add('diecast', Kit.at(Kit.cyl(0.07, 0.11, 'z', 20), x, y, 1.255));
  p.add('diecast', mountArm([-0.72, 1.12, 0.26], MOUNTS.right));
  p.anchors.push([0.8, 0.8, 1.35]);
}

/** Round lid over the position sensor, with its seal and screws. */
export function sensorlid(p: Part): void {
  const lid: Vec2[] = [[0, 1.545], [0.5, 1.545], [0.5, 1.562], [0.49, 1.572], [0.37, 1.572], [0.35, 1.605], [0.3, 1.615], [0, 1.615]]; // prettier-ignore
  p.add('plastic', Kit.lathe(lid, 64, 'z'));
  for (let i = 0; i < 12; i++)
    p.add('plastic', Kit.at(brick(0.16, 0.014, 0.014), 0.2, 0, 1.618).rotateZ((i / 12) * Math.PI * 2));
  p.add('zinc', Kit.boltsOn(Kit.circle(6, 0.435), 1.572, 1, 0.02));
  p.add('rubber', Kit.at(Kit.torus(0.405, 0.01, 'z', 56, 6), 0, 0, 1.54));
  p.anchors.push([-0.2, 0.32, 1.57]);
}

/** Bolts between the end cover and the motor housing. */
export function endbolts(p: Part): void {
  p.add('zinc', Kit.boltsOn(RIM, 1.31, 1, 0.036));
  for (const [x, y] of RIM) p.add('steel', Kit.at(Kit.cyl(0.027, 0.24, 'z', 8, 0), x, y, 1.19));
  p.anchors.push([...RIM[2], 1.34]);
}

/** Ring that seals the end cover. */
export function endseal(p: Part): void {
  p.add('rubber', Kit.at(Kit.torus(1.145, 0.013, 'z', 80, 8), 0, 0, 1.195));
  p.anchors.push([0, 1.145, 1.2]);
}

/** Bushing of the right mount, pressed into the arm of the end cover. */
export function rightbushing(p: Part): void {
  bushing(p, MOUNTS.right);
  p.anchors.push([MOUNTS.right[0], MOUNTS.right[1] + 0.1, MOUNTS.right[2] + 0.1]);
}
