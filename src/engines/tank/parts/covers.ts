import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { BANKS, coverOutline, frame, inBank, sideOf, zsOf } from '../shapes';

const LENGTH = 6.18;

/** A cast cover over the camshafts of each bank, with a well for every injector. */
export function covers(p: Part): void {
  const foot = dims.headTopY;
  for (const bank of BANKS) {
    const side = sideOf(bank);
    const middle = side * dims.stagger;
    const shell = frame(coverOutline(), 0.03);
    p.addBank(bank, 'olive', Kit.at(Kit.ext(shell, LENGTH, { bevel: 0.008, crease: 0.7 }), 0, 0, middle));
    for (const f of [1, -1]) {
      const end = Kit.at(Kit.ext(Kit.poly(coverOutline(0.012)), 0.05, { bevel: 0.014, crease: 0.7 }), 0, 0, middle + f * (LENGTH / 2)); // prettier-ignore
      p.addBank(bank, 'olive', end);
    }
    // Rail at the foot, with a bolt every quarter pitch
    for (const x of [-1, 1]) {
      p.addBank(bank, 'olive', Kit.at(Kit.box(0.09, 0.05, LENGTH, 0.012), x * 0.488, foot + 0.1, middle));
      for (let i = 0; i < 19; i++)
        p.addBank(bank, 'zinc', Kit.at(Kit.hex(0.021, 0.035), x * 0.5, foot + 0.14, middle - 2.97 + i * 0.33));
    }
    for (const z of zsOf(bank)) {
      p.addBank(bank, 'olive', Kit.at(Kit.ring(0.09, 0.125, 0.24, 'y', 24), 0, 3.5, z));
      p.addBank(bank, 'rubber', Kit.at(Kit.ring(0.074, 0.094, 0.04, 'y', 20), 0, 3.62, z));
      for (const x of [-1, 1])
        for (const dz of [-0.2, 0.2])
          p.addBank(bank, 'olive', Kit.at(Kit.box(0.2, 0.025, 0.035, 0.008), x * dims.valveX, dims.camY + 0.252, z + dz)); // prettier-ignore
    }
    // Oil filler on the right bank, breather on the left one
    const end = middle + 3 - 0.02;
    p.addBank(
      bank,
      bank ? 'black' : 'yellow',
      Kit.at(Kit.cyl(0.12, 0.1, 'y', 28), side * dims.valveX, dims.camY + 0.32, end - 0.12),
    );
    p.addBank(bank, 'olive', Kit.at(Kit.cyl(0.1, 0.12, 'y', 24), side * dims.valveX, dims.camY + 0.25, end - 0.12));
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      p.addBank(bank, bank ? 'black' : 'yellow', Kit.at(Kit.cyl(0.014, 0.09, 'y', 6, 0), side * dims.valveX + Math.cos(a) * 0.12, dims.camY + 0.32, end - 0.12 + Math.sin(a) * 0.12)); // prettier-ignore
    }
    p.anchors.push([...inBank(3.5, 0.2, side), 2.9]);
  }
}
