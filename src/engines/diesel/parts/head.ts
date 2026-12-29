import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';
import { gearCase, headBoltZ } from '../shapes';

/** Cylinder head. */
export function head(p: Part): void {
  const y0 = dims.headY;
  const L = 2.22;
  const hw = 0.62;
  const slab = Kit.rect(hw * 2, L * 2, 0.08);
  for (const z of dims.bores) {
    Kit.hole(slab, 0, z, 0.062);
    for (const x of [-1, 1]) for (const s of [-1, 1]) Kit.hole(slab, x * dims.valveX, z + s * dims.valveZ, 0.05);
  }
  p.add('alu', Kit.plan(slab, y0 + 0.012, 2.92, { bevel: 0.014, curve: 10 }));
  const fire = Kit.rect(hw * 2 - 0.02, L * 2 - 0.02, 0.07);
  for (const z of dims.bores) {
    Kit.hole(fire, 0, z, 0.062);
    for (const x of [-1, 1]) for (const s of [-1, 1]) Kit.hole(fire, x * dims.valveX, z + s * dims.valveZ, 0.146);
  }
  p.add('deck', Kit.plan(fire, y0, y0 + 0.012, { bevel: 0, curve: 18 }));
  const wall = Kit.rect(hw * 2, L * 2, 0.08);
  wall.holes.push(Kit.rectPath(1.12, L * 2 - 0.16, 0.05, 0, 0));
  p.add('alu', Kit.plan(wall, 2.9, 3.34, { bevel: 0.012 }));
  const lip = Kit.rect(hw * 2 + 0.05, L * 2 + 0.05, 0.1);
  lip.holes.push(Kit.rectPath(1.14, L * 2 - 0.14, 0.05, 0, 0));
  p.add('deck', Kit.plan(lip, 3.33, 3.38, { bevel: 0.008 }));
  for (const z of dims.mains)
    for (const s of [-1, 1]) {
      // lower cam bearings, half-round saddles
      const q = new Shape();
      q.moveTo(-0.15, 2.9);
      q.lineTo(0.15, 2.9);
      q.lineTo(0.15, dims.camY);
      q.lineTo(0.092, dims.camY);
      q.absarc(0, dims.camY, 0.092, 0, -Math.PI, true);
      q.lineTo(-0.15, dims.camY);
      p.add('alu', Kit.at(Kit.ext(q, 0.14, { bevel: 0.008 }), s * dims.camX, 0, z * 0.99));
    }
  for (const z of dims.bores) {
    for (const x of [-1, 1])
      for (const s of [-1, 1])
        p.add(
          'satin',
          Kit.at(Kit.ring(0.118, 0.147, 0.03, 'y', 24, 0.004), x * dims.valveX, y0 + 0.017, z + s * dims.valveZ),
        );
    // Ports: machined flange pad with dark opening, both sides
    for (const s of [-1, 1]) {
      p.add(
        'deck',
        Kit.at(Kit.ext(Kit.rect(0.52, 0.3, 0.1), 0.05, { bevel: 0.01 }).rotateY(Math.PI / 2), s * 0.63, 2.97, z),
      );
      p.add('dark', Kit.at(Kit.cyl(0.108, 0.012, 'x', 24, 0), s * 0.652, 2.97, z));
    }
    p.add('satin', Kit.at(Kit.ring(0.062, 0.09, 0.05), 0, 2.935, z));
  }
  for (const z of dims.mains)
    for (const s of [-1, 1]) {
      const zz = headBoltZ(z);
      p.add(
        'forged',
        Kit.at(Kit.cyl(0.066, 0.014, 'y', 20, 0.003), s * 0.5, 2.927, zz),
        Kit.at(
          Kit.lathe(
            [
              [0.024, 0],
              [0.05, 0],
              [0.05, 0.05],
              [0.045, 0.055],
              [0.024, 0.055],
              [0.024, 0],
            ],
            20,
          ),
          s * 0.5,
          2.934,
          zz,
        ),
      );
    }
  p.add('alu', Kit.at(Kit.ext(gearCase(false), 0.16, { bevel: 0.012 }), 0, 0, 2.29)); // cam gear housing
  for (const s of [-1, 1]) {
    p.add(
      'alu',
      Kit.at(Kit.box(0.03, 0.06, 4.3), s * 0.63, 2.66, 0),
      Kit.at(Kit.box(0.03, 0.04, 4.3), s * 0.63, 3.22, 0),
    );
    for (let i = 0; i < 9; i++)
      if (i % 2 === 0) p.add('alu', Kit.at(Kit.box(0.03, 0.72, 0.05), s * 0.63, 2.96, -2 + i * 0.5));
  }
  for (const [x, z, f] of [
    [0.64, 2.02, 1],
    [-0.64, -2.02, -1],
  ]) {
    const e = Kit.rect(0.2, 0.42, 0.09);
    Kit.hole(e, 0, 0.12, 0.055);
    p.add('zinc', Kit.at(Kit.ext(e, 0.04, { curve: 14 }).rotateY(Math.PI / 2), x + f * 0.035, 3.3, z));
    p.add(
      'bolt',
      Kit.bolt(0.035, 0.05).map((g) => Kit.at(g, x + f * 0.055, 3.16, z, 0, 0, (-f * Math.PI) / 2)),
    );
  }
  // Thermostat housing and coolant outlet at the front
  p.add(
    'alu',
    Kit.at(Kit.cyl(0.13, 0.16, 'x', 28), -0.68, 2.74, 1.98),
    Kit.at(
      Kit.tube(
        [
          [-0.7, 2.74, 1.98],
          [-0.86, 2.76, 2.0],
          [-0.96, 2.86, 2.06],
          [-0.98, 3.04, 2.1],
        ],
        0.075,
        20,
        16,
      ),
      0,
      0,
      0,
    ),
  );
  p.add('black', Kit.at(Kit.ring(0.06, 0.088, 0.09), -0.98, 3.05, 2.1, 0.15));
  p.add('brass', Kit.at(Kit.cyl(0.04, 0.05, 'y', 6), -0.72, 2.89, 1.98));
  p.add('plastic', Kit.at(Kit.cyl(0.036, 0.1), -0.72, 2.95, 1.98));
  for (const s of [-1, 1])
    p.add(
      'zinc',
      Kit.bolt(0.028, 0.04).map((g) => Kit.at(g, -0.76, 2.74 + s * 0.1, 1.98 - s * 0.05, 0, 0, Math.PI / 2)),
    );
  p.anchors.push([0, y0, 1.5], [0, y0, 0.5], [0, y0, -0.5], [0, y0, -1.5]);
}
