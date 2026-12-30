import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { fuelLine, INLET_UP } from '../fuel-lines';
import { bankOf, BANKS, CYLINDERS, inBank, sideOf, upright, zOf, zsOf } from '../shapes';

/** A central injector in every head, and the steel lines that feed them. */
export function injectors(p: Part): void {
  for (const c of CYLINDERS) {
    const bank = bankOf(c);
    const side = sideOf(bank);
    const z = zOf(c);
    const add = (finish: Parameters<Part['addBank']>[1], ...g: Parameters<typeof Kit.at>[0][]) =>
      p.addBank(bank, finish, ...g.map((each) => Kit.at(each, 0, 0, z)));
    const tip = dims.headY - 0.03;
    add('steel', Kit.lathe([[0, tip], [0.018, tip], [0.034, tip + 0.03], [0.034, tip + 0.13], [0.07, tip + 0.17], [0.07, 3.62]], 14)); // prettier-ignore
    add('copper', Kit.at(Kit.ring(0.034, 0.074, 0.02, 'y', 14, 0), 0, tip + 0.16, 0));
    add(
      'satin',
      Kit.lathe(
        [
          [0.07, 3.6],
          [0.085, 3.63],
          [0.085, 3.94],
          [0.06, 3.97],
          [0.06, 4.03],
          [0, 4.03],
        ],
        14,
      ),
    );
    add('zinc', Kit.at(Kit.hex(0.045, 0.06, 'x'), side * -0.11, INLET_UP, 0));
    // Clamp that holds the injector down
    add('forged', Kit.at(Kit.box(0.14, 0.05, 0.36, 0.012), 0, 3.66, 0.1));
    add('bolt', Kit.at(Kit.hex(0.034, 0.06), 0, 3.71, 0.21), Kit.at(Kit.cyl(0.02, 0.22, 'y', 10), 0, 3.56, 0.21));
    p.addBank(bank, 'steel', upright(bank, Kit.tube(fuelLine(c), 0.021, 48, 6)));
    add('rubber', Kit.at(Kit.cyl(0.03, 0.05, 'y', 12), 0, 4.05, 0));
    p.anchors.push([...inBank(3.9, 0, side), z]);
  }
  for (const bank of BANKS) {
    const zs = zsOf(bank);
    // Leak-off line across the tops
    const points = zs.flatMap((z, i): Vec3[] => (i < 5 ? [[0, 4.08, z], [0.04, 4.11, z - 0.5]] : [[0, 4.08, z]])); // prettier-ignore
    p.addBank(bank, 'rubber', Kit.tube(points, 0.018, 50, 5));
  }
}
