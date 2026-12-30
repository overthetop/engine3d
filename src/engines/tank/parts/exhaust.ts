import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { BANKS, inBank, sideOf, upright, zsOf } from '../shapes';

const UP = 2.66;
const OUT = 0.93;

/** A thin tube in waves, as long as the gap it spans. */
const BELLOWS = Kit.lathe(
  Array.from({ length: 14 }, (_, i): Vec2 => [i % 2 ? 0.176 : 0.14, -0.13 + i * 0.02]),
  26,
  'z',
);

/** Exhaust manifolds under the banks. Bellows between the sections take up their growth when hot. */
export function exhaust(p: Part): void {
  for (const bank of BANKS) {
    const side = sideOf(bank);
    const zs = zsOf(bank);
    const x = side * OUT;
    for (const z of zs) {
      p.addBank(
        bank,
        'heat',
        Kit.at(
          Kit.ext(Kit.rect(0.46, 0.27, 0.08), 0.05, { bevel: 0.01, curve: 4 }).rotateY(Math.PI / 2),
          side * 0.596,
          2.72,
          z,
        ),
        Kit.tube([[side * 0.6, 2.72, z], [side * 0.7, 2.72, z], [side * 0.82, 2.7, z - 0.03], [x, UP, z - 0.1]], 0.108, 10, 14), // prettier-ignore
      );
      for (const dy of [-0.09, 0.09])
        for (const dz of [-0.18, 0.18])
          p.addBank(bank, 'bolt', Kit.at(Kit.hex(0.024, 0.04, 'x'), side * 0.632, 2.72 + dy, z + dz));
      p.anchors.push([...inBank(2.72, 0.8, side), z]);
    }
    // A section for every two cylinders, joined by bellows
    for (const [i, from] of [zs[0], zs[2], zs[4]].entries()) {
      p.addBank(bank, 'heat', Kit.at(Kit.cyl(0.15, 1.62, 'z', 26, i ? 0.02 : 0.06), x, UP, from - 0.53));
      if (i < 2) {
        p.addBank(bank, 'satin', Kit.at(BELLOWS.clone(), x, UP, from - 1.5));
        for (const f of [-1.36, -1.64]) p.addBank(bank, 'forged', Kit.at(Kit.ring(0.145, 0.19, 0.04, 'z', 26), x, UP, from + f)); // prettier-ignore
      }
    }
    // Up to the turbine, written in engine coordinates
    const [mx, my] = inBank(UP, OUT);
    const end = zs[5] - 0.5;
    const route: Vec3[] = [[mx, my, end], [mx, my, end - 0.12], [mx - 0.14, my - 0.02, -3.34], [2.0, 1.27, -3.46], [1.7, 1.42, -3.44], [1.62, 1.62, -3.4425], [1.62, 1.86, -3.4425]]; // prettier-ignore
    p.addBank(
      bank,
      'heat',
      upright(
        bank,
        Kit.tube(
          route.map(([a, b, c]) => [side * a, b, c] as const),
          0.145,
          44,
          20,
        ),
      ),
    );
    p.addBank(bank, 'forged', upright(bank, Kit.at(Kit.ring(0.13, 0.22, 0.05, 'y', 28), side * 1.62, 1.828, -3.4425)));
    // Heat shield above the manifold
    for (const z of [2.0, 0, -2.0]) {
      const shield = Kit.ext(Kit.poly([[-0.02, 0.21], [0.2, 0.16], [0.28, -0.05], [0.265, -0.055], [0.19, 0.145], [-0.02, 0.193]].reverse() as [number, number][]), 1.5, { bevel: 0 }); // prettier-ignore
      if (side < 0) shield.rotateY(Math.PI);
      const middle = z + side * 0.1 - 0.1;
      p.addBank(bank, 'satin', Kit.at(shield, x, UP, middle));
      // Pressed ribs, which keep the sheet from ringing, and its screws
      for (const dz of [-0.45, 0, 0.45]) {
        p.addBank(bank, 'satin', Kit.at(Kit.box(0.014, 0.13, 0.06, 0), x + side * 0.238, UP + 0.047, middle + dz, 0, 0, side * 0.42)); // prettier-ignore
        p.addBank(bank, 'bolt', Kit.at(Kit.hex(0.02, 0.03), x + side * 0.09, UP + 0.195, middle + dz * 1.4, 0, 0, side * -0.22)); // prettier-ignore
      }
    }
  }
}
