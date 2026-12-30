import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { bolts, onBothSides } from '../shapes';
import { doorZ, FRAME } from './block';

/** Doors over the openings of both crankcases and of the vertical drive. */
export function covers(p: Part): void {
  onBothSides((s, bank) => {
    const add = (...args: Parameters<typeof p.add>) => p.addBank(bank, ...args);
    const door = (x: number, y: number, z: number, w: number, h: number) => {
      const lie = (g: ReturnType<typeof Kit.ext>, out: number) => Kit.at(g.rotateY(Math.PI / 2), s * (x + out), y, z);
      add('rubber', lie(Kit.ext(Kit.rect(w + 0.07, h + 0.07, 0.13), 0.008, { bevel: 0, curve: 3 }), 0.004));
      add('aluDark', lie(Kit.ext(Kit.rect(w + 0.08, h + 0.08, 0.13), 0.024, { bevel: 0.007, curve: 5 }), 0.02));
      add('aluDark', lie(Kit.ext(Kit.rect(w - 0.12, h - 0.1, 0.07), 0.026, { bevel: 0.01, curve: 4 }), 0.036));
      const edge = Kit.rect(w + 0.025, h + 0.025, 0.11)
        .getPoints(4)
        .map(({ x: a, y: b }): [number, number] => [a, b]);
      add(
        'zinc',
        ...bolts(
          Kit.along(edge, 0.3).map(([a, b]): Vec3 => [s * (x + 0.032), y + b, z + a]),
          [s, 0, 0],
          0.015,
        ),
      );
      add('satin', Kit.at(Kit.cyl(0.01, 0.16, 'z', 10), s * (x + 0.075), y, z));
      for (const o of [-0.07, 0.07]) add('satin', Kit.at(Kit.cyl(0.009, 0.04, 'x', 8, 0), s * (x + 0.055), y, z + o));
    };
    for (const z of doorZ) for (const { y, h } of FRAME.doors) door(FRAME.wide, y, z, FRAME.doorW, h);
    door(0.448, 1.6, (FRAME.rear + FRAME.back) / 2, 0.52, 0.62);
    // Every lower door carries a relief valve that opens if oil mist ignites
    for (const z of doorZ) {
      add('red', Kit.aim(Kit.lathe([[0, 0], [0.1, 0], [0.1, 0.012], [0.03, 0.036], [0, 0.036]], 18), [s * (FRAME.wide + 0.048), 0.17, z + 0.26], [s, 0, 0])); // prettier-ignore
      add('zinc', Kit.at(Kit.hex(0.02, 0.03, 'x'), s * (FRAME.wide + 0.09), 0.17, z + 0.26));
    }
    p.anchors.push([s * (FRAME.wide + 0.04), 0.17, 1.05], [s * (FRAME.wide + 0.04), 2.95, 1.05]);
  });
}
