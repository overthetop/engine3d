import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims, GEARS } from '../dims';
import { BANKS, inBank, sideOf, upright, zsOf } from '../shapes';

/** A coolant pump for each bank on the end of a timing gear, and the pipe that feeds the cylinders. */
export function waterpumps(p: Part): void {
  for (const bank of BANKS) {
    const side = sideOf(bank);
    const add = (finish: Parameters<Part['addBank']>[1], g: Parameters<typeof Kit.at>[0]) => p.addBank(bank, finish, g);
    const up = GEARS.large.up;
    // Volute in the plane of the timing case, with its outlet pointing away from the V
    const volute = Kit.volute(0.17, 0.05, 0.1, 0.34, 44, 12).rotateY(Math.PI / 2);
    add('aluDark', Kit.at(side > 0 ? volute : volute.rotateY(Math.PI), 0, up, 4.05));
    add('aluDark', Kit.at(Kit.lathe([[0, -0.1], [0.24, -0.1], [0.27, -0.06], [0.24, 0.02], [0.16, 0.08], [0.13, 0.12], [0.13, 0.3], [0.1, 0.3], [0, 0.12]], 32, 'z'), 0, up, 4.05)); // prettier-ignore
    add('dark', Kit.at(Kit.cyl(0.1, 0.01, 'z', 20, 0), 0, up, 4.335));
    add('rubber', Kit.at(Kit.ring(0.128, 0.155, 0.16, 'z', 24), 0, up, 4.28));
    add('zinc', Kit.at(Kit.ring(0.154, 0.166, 0.025, 'z', 24, 0.003), 0, up, 4.28));
    for (const [x, y] of Kit.circle(6, 0.22)) add('zinc', Kit.at(Kit.hex(0.02, 0.04, 'z'), x, up + y, 4.11));
    const y = up + 0.255; // height of the outlet
    const rail = 1.4;
    const x = side * 0.74;
    add('satin', Kit.tube([[side * 0.33, y, 4.05], [side * 0.62, y, 4.05], [side * 0.88, y + 0.01, 3.98], [side * 0.97, y + 0.03, 3.7], [side * 0.95, y + 0.06, 3.36], [x, rail, 3.05], [x, rail, 2.7]], 0.095, 50, 18)); // prettier-ignore
    add('satin', Kit.at(Kit.cyl(0.095, 5.7, 'z', 22, 0.03), x, rail, side * dims.stagger - 0.05));
    for (const z of zsOf(bank)) {
      add('satin', Kit.tube([[x, rail, z - 0.38], [x, rail + 0.13, z - 0.38], [side * 0.68, rail + 0.21, z - 0.38], [side * 0.55, rail + 0.22, z - 0.38]], 0.05, 10, 10)); // prettier-ignore
      p.anchors.push([...inBank(rail, 0.74, side), z]);
    }
    for (const z of [2, 0, -2]) {
      add('zinc', Kit.at(Kit.ring(0.094, 0.11, 0.05, 'z', 22), x, rail, z));
      add('zinc', Kit.at(Kit.box(0.2, 0.03, 0.05, 0.006), side * 0.64, rail, z));
    }
    // Hose clamp where the pipe leaves the pump
    p.addBank(bank, 'rubber', Kit.at(Kit.ring(0.093, 0.122, 0.14, 'x', 22), side * 0.5, y, 4.05));
    p.anchors.push([...inBank(up, 0, side), 4.2]);
  }
  // Drain cock at the lowest point, on the right
  p.addBank(0, 'brass', upright(0, Kit.at(Kit.hex(0.045, 0.09), ...inBank(1.4, 0.74), -2.9)));
}
