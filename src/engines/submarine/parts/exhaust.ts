import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { band, bolts, boltsAround, boltsFacing, edge, onBothSides, perCylinder, slab } from '../shapes';
import { FRAME } from './block';

const Y = 1.335;
const X = 0.6;
const WALL = FRAME.wide;
const PITCH = dims.cylinders[0] - dims.cylinders[1];
/** z of the outlet, ahead of the first cylinder. */
const OUT_Z = 4.34;

/** Water-cooled exhaust manifolds inside the frame, one section for each cylinder. */
export function exhaust(p: Part): void {
  onBothSides((s, bank) => {
    const add = (...args: Parameters<Part['add']>) => p.addBank(bank, ...args);
    for (const z of dims.cylinders) {
      const tube = Kit.rect(0.42, 0.5, 0.07);
      tube.holes.push(Kit.rectPath(0.34, 0.42, 0.05));
      add('heat', Kit.at(Kit.ext(tube, PITCH - 0.02, { bevel: 0, curve: 2 }), s * X, Y, z));
      // Wall toward the outside, in which the hand covers sit
      add('enamel', Kit.at(Kit.ext(Kit.rect(PITCH - 0.012, 0.6, 0.02), 0.035, { bevel: 0.006, curve: 2 }).rotateY(Math.PI / 2), s * (WALL + 0.006), Y, z)); // prettier-ignore
    }
    add('zinc', ...perCylinder((z) => bolts([-0.24, 0, 0.24].flatMap((o) => [-0.275, 0.275].map((y): Vec3 => [s * (WALL + 0.023), Y + y, z + o])), [s, 0, 0], 0.013))); // prettier-ignore
    add('heat', Kit.at(slab(0.42, 0.5, 0.03, 0.01), s * X, Y, dims.cylinders[9] - PITCH / 2));
    // Elbow to the opening in the side wall
    add('heat', Kit.at(slab(0.42, 0.5, OUT_Z - 4.04 + 0.19, 0.03), s * X, Y, (4.06 + OUT_Z + 0.19) / 2));
    p.anchors.push([s * (WALL + 0.02), Y + 0.24, dims.mains[2]], [s * (WALL + 0.02), Y + 0.24, dims.mains[7]]);
  });
}

/** Round hand covers on the manifolds, for cleaning the ports and looking at the rings. */
export function exhaustcovers(p: Part): void {
  onBothSides((s, bank) => {
    const x = WALL + 0.025;
    for (const z of dims.cylinders) {
      p.addBank(bank, 'copper', Kit.at(band(0.19, 0.006, 18), s * (x + 0.002), Y, z));
      p.addBank(bank, 'heat', Kit.aim(Kit.lathe([[0, 0], [0.2, 0], [0.2, 0.024], [0.19, 0.03], [0.135, 0.03], [0.12, 0.048], [0, 0.052]], 18), [s * (x + 0.005), Y, z], [s, 0, 0])); // prettier-ignore
    }
    p.addBank(bank, 'bolt', ...perCylinder((z) => boltsFacing(6, 0.165, [s * (x + 0.035), Y, z], s, 0.016)));
    p.anchors.push([s * (x + 0.06), Y, dims.cylinders[1]], [s * (x + 0.06), Y, dims.cylinders[7]]);
  });
}

/** Exhaust belts: cast rings around the ports of each liner, with a passage to the manifold on either side. */
export function belts(p: Part): void {
  for (const z of dims.cylinders) {
    const ring = (y0: number, y1: number, r0: number, r1: number) => Kit.at(Kit.ring(r0, r1, y1 - y0, 'y', 14, 0), 0, (y0 + y1) / 2, z); // prettier-ignore
    p.add('heat', ring(1.02, 1.12, 0.265, 0.35), ring(1.62, 1.655, 0.24, 0.35), ring(1.12, 1.18, 0.265, 0.3));
    // Floor and roof of both passages
    onBothSides((s) => {
      p.add('heat', Kit.at(slab(0.17, 0.03, 0.4, 0.005), s * 0.305, 1.25, z, 0, 0, -s * 0.9));
      p.add('heat', Kit.at(slab(0.14, 0.03, 0.4, 0.005), s * 0.325, 1.615, z, 0, 0, s * 0.1));
      for (const o of [-0.2, 0.2]) p.add('heat', Kit.at(Kit.ext(Kit.poly([[0.25, 1.35], [0.385, 1.13], [0.385, 1.62], [0.25, 1.62]].map(([x, y]) => [s * x, y] as const)), 0.025, { bevel: 0 }), 0, 0, z + o)); // prettier-ignore
      p.add('bolt', ...bolts([-0.16, 0.16].flatMap((o) => [1.14, 1.58].map((y): Vec3 => [s * 0.378, y, z + o])), [-s, 0, 0], 0.014)); // prettier-ignore
    });
  }
  for (const i of [1, 4, 8]) p.anchors.push([0.35, 1.4, dims.cylinders[i]]);
}

/** Cooled outlet elbows at the control end. Both lead up to the exhaust pipe of the boat. */
export function elbows(p: Part): void {
  onBothSides((s, bank) => {
    const add = (...args: Parameters<Part['add']>) => p.addBank(bank, ...args);
    const x = 1.2;
    const flange = (w: number, h: number, t: number, at: number) => Kit.at(Kit.ext(Kit.rect(w, h, 0.05), t, { bevel: 0.006, curve: 4 }).rotateY(Math.PI / 2), s * at, Y, OUT_Z); // prettier-ignore
    add('heat', flange(0.48, 0.56, 0.035, WALL + 0.02));
    add('bolt', ...bolts(edge(0.42, 0.5, 0.04, 0.17).map(([a, b]): Vec3 => [s * (WALL + 0.038), Y + b, OUT_Z + a]), [s, 0, 0], 0.015)); // prettier-ignore
    add('heat', Kit.tube([[s * (WALL + 0.02), Y, OUT_Z], [s * 0.98, Y + 0.005, OUT_Z], [s * 1.12, Y + 0.07, OUT_Z], [s * x, Y + 0.26, OUT_Z], [s * x, 1.9, OUT_Z], [s * x, 2.24, OUT_Z]], 0.185, 22, 18)); // prettier-ignore
    add('heat', Kit.at(Kit.ring(0.15, 0.26, 0.045, 'y', 36), s * x, 2.24, OUT_Z), Kit.at(Kit.ring(0.18, 0.205, 0.04, 'y', 32), s * x, 1.8, OUT_Z)); // prettier-ignore
    add('dark', Kit.at(Kit.cyl(0.15, 0.01, 'y', 28, 0), s * x, 2.235, OUT_Z));
    add('bolt', ...boltsAround(10, 0.228, [s * x, 2.263, OUT_Z], 1, 0.018));
    // Boss of the cooling water
    add('heat', Kit.at(Kit.cyl(0.08, 0.14, 'y', 20), s * x, Y - 0.1, OUT_Z + 0.03));
    p.anchors.push([s * x, 1.9, OUT_Z]);
  });
}
