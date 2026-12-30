import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { BANKS, inBank, sideOf, zsOf } from '../shapes';

/** Wet liners: coolant touches their outside directly, between the collar at the top and the seals below. */
export function liners(p: Part): void {
  const r = dims.boreR;
  for (const bank of BANKS) {
    for (const z of zsOf(bank)) {
      p.addBank(
        bank,
        'liner',
        Kit.at(
          Kit.lathe(
            [
              [r, 0.98],
              [0.448, 1.0],
              [0.448, 1.24],
              [0.462, 1.26],
              [0.462, 1.42],
              [0.448, 1.44],
              [0.448, 2.3],
              [0.47, 2.32],
              [0.47, 2.38],
              [0.49, 2.39],
              [0.49, dims.deckY + 0.004],
              [r + 0.012, dims.deckY + 0.004],
              [r, dims.deckY - 0.01],
              [r, 0.98],
            ],
            36,
          ),
          0,
          0,
          z,
        ),
      );
      for (const y of [1.3, 1.34, 1.38])
        p.addBank(bank, 'rubber', Kit.at(Kit.torus(0.461, 0.009, 'y', 28, 4), 0, y, z));
      p.addBank(bank, 'copper', Kit.at(Kit.ring(0.418, 0.486, 0.012, 'y', 32, 0), 0, dims.deckY + 0.011, z));
      p.anchors.push([...inBank(2.4, 0, sideOf(bank)), z]);
    }
  }
}
