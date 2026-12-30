import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { BANKS, inBank, sideOf, zsOf } from '../shapes';

const W = 1.06;
const D = 0.955;

/** Twelve separate heads, so that one can be changed without lifting a whole bank. */
export function heads(p: Part): void {
  const { headY, headTopY: top, valveX, valveZ, valveR } = dims;
  for (const bank of BANKS) {
    const side = sideOf(bank);
    for (const z of zsOf(bank)) {
      const fire = Kit.rect(W - 0.02, D - 0.02, 0.06, 0, -z);
      const body = Kit.rect(W, D, 0.07, 0, -z);
      const roof = Kit.rect(W - 0.14, D - 0.1, 0.07, 0, -z);
      Kit.hole(fire, 0, -z, 0.05);
      Kit.hole(roof, 0, -z, 0.082);
      for (const x of [-valveX, valveX])
        for (const dz of [-valveZ, valveZ]) {
          Kit.hole(fire, x, -z + dz, valveR + 0.004);
          Kit.hole(roof, x, -z + dz, 0.05);
        }
      p.addBank(bank, 'deck', Kit.plan(fire, headY, headY + 0.03, { bevel: 0, curve: 6 }));
      p.addBank(bank, 'alu', Kit.plan(body, headY + 0.03, 2.8, { bevel: 0.012, curve: 4 }));
      p.addBank(bank, 'alu', Kit.plan(roof, 2.78, 2.86, { bevel: 0.01, curve: 4 }));
      // Cam deck, open in the middle for springs and buckets
      const deck = Kit.rect(W, D, 0.07, 0, -z);
      deck.holes.push(Kit.rectPath(W - 0.18, D - 0.12, 0.05, 0, -z));
      p.addBank(bank, 'alu', Kit.plan(deck, 2.84, top, { bevel: 0.01, curve: 4 }));
      for (const x of [-valveX, valveX])
        for (const dz of [-valveZ, valveZ]) {
          p.addBank(
            bank,
            'satin',
            Kit.at(Kit.ring(valveR - 0.02, valveR + 0.004, 0.02, 'y', 12, 0), x, headY + 0.022, z + dz),
          );
        }
      ports(p, bank, z);
      // Long studs on both sides of every cylinder
      for (const x of [-0.475, 0.475])
        for (const dz of [-0.36, 0, 0.36]) {
          p.addBank(bank, 'steel', Kit.at(Kit.cyl(0.048, 0.014, 'y', 12, 0), x, top + 0.006, z + dz));
          p.addBank(bank, 'bolt', Kit.at(Kit.hex(0.036, 0.06), x, top + 0.04, z + dz));
        }
      p.anchors.push([...inBank(headY, side * 0.2, side), z]);
    }
  }
}

/** Intake pad toward the V and exhaust pad away from it, each with its opening and four studs. */
function ports(p: Part, bank: 0 | 1, z: number): void {
  const side = sideOf(bank);
  for (const [out, dark, r] of [
    [side, 0.115, 0.036],
    [-side, 0.125, 0.036],
  ]) {
    p.addBank(
      bank,
      'deck',
      Kit.at(
        Kit.ext(Kit.rect(0.46, 0.27, 0.08), 0.05, { bevel: 0.01, curve: 4 }).rotateY(Math.PI / 2),
        out * 0.545,
        2.72,
        z,
      ),
    );
    p.addBank(bank, 'dark', Kit.at(Kit.cyl(dark - 0.02, 0.01, 'x', 16, 0), out * 0.569, 2.72, z));
    for (const dz of [-0.33, 0.33]) p.addBank(bank, 'satin', Kit.at(Kit.cyl(r, 0.02, 'x', 12, 0), out * 0.532, 2.92, z + dz)); // prettier-ignore
  }
}
