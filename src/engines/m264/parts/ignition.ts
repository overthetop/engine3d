import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims, PLUG } from '../dims';
import { LEDGE, onPlug } from './cover';
import { box } from '../shapes';

const AXIS: Vec3 = [...PLUG.up, 0];
/** Turn that lays a piece built upright onto the axis of a plug. */
const LEAN = Math.atan2(-PLUG.up[0], PLUG.up[1]);
/** Distance from the tip of a plug to the middle of its coil's head. */
export const COIL_HEAD = LEDGE + 0.12;

/** Spark plugs: electrodes, thread, hexagon, and the insulator. Their thread starts at a fixed angle. */
export function plugs(p: Part): void {
  for (const z of dims.bores) {
    const put = (g: BufferGeometry) => Kit.aim(g, onPlug(0, z), AXIS);
    p.add('satin', put(Kit.lathe([[0, 0.02], [0.012, 0.02], [0.013, 0.05], [0.04, 0.055], [0.056, 0.06], [0.056, 0.24], [0.05, 0.25], [0, 0.25]], 12))); // prettier-ignore
    p.add('satin', put(Kit.at(box(0.014, 0.06, 0.03, 0.003), 0.042, 0.03, 0)), put(Kit.at(box(0.05, 0.012, 0.03, 0.002), 0.024, 0.004, 0))); // prettier-ignore
    for (let i = 0; i < 5; i++) p.add('steel', put(Kit.at(Kit.ring(0.05, 0.061, 0.018, 'y', 12, 0), 0, 0.075 + i * 0.036, 0))); // prettier-ignore
    p.add('zinc', put(Kit.at(Kit.hex(0.078, 0.1), 0, 0.33, 0)), put(Kit.at(Kit.cyl(0.07, 0.04, 'y', 10), 0, 0.26, 0)));
    p.add('porcelain', put(Kit.lathe([[0.05, 0.37], [0.046, 0.44], [0.05, 0.46], [0.042, 0.48], [0.046, 0.5], [0.04, 0.52], [0.034, 0.64], [0, 0.64]], 12))); // prettier-ignore
    p.add('brass', put(Kit.at(Kit.cyl(0.02, 0.06, 'y', 8), 0, 0.66, 0)));
    p.anchors.push(onPlug(0.3, z));
  }
}

/** Four coils, each pushed over its spark plug from the slanted ledge of the cover. */
export function coils(p: Part): void {
  const inside = p.addHidden();
  const top = LEDGE + 0.05;
  for (const z of dims.bores) {
    const put = (g: BufferGeometry, up = 0, across = 0, dz = 0) => Kit.at(Kit.at(g, across, up, dz), ...onPlug(0, z), 0, 0, LEAN); // prettier-ignore
    p.mesh('rubber', [put(Kit.lathe([[0.05, 0.54], [0.066, 0.54], [0.062, 0.64], [0.066, 0.78], [0.05, 0.8]], 14))], inside); // prettier-ignore
    p.mesh(
      'black',
      [
        put(
          Kit.lathe(
            [
              [0.05, 0.78],
              [0.072, 0.78],
              [0.072, 1.16],
              [0.05, 1.16],
            ],
            16,
          ),
        ),
      ],
      inside,
    );
    // Long boot, which can be seen in the recesses of the head above the exhaust manifold
    p.add('black', put(Kit.lathe([[0.07, 1.16], [0.14, 1.18], [0.145, top - 0.08], [0.1, top - 0.04], [0.07, top - 0.04]], 20))); // prettier-ignore
    p.add('rubber', put(Kit.lathe([[0.06, top - 0.04], [0.1, top - 0.02], [0.13, top - 0.01], [0.13, top + 0.02], [0, top + 0.02]], 18))); // prettier-ignore
    p.add('black', put(box(0.25, 0.13, 0.3, 0.02), top + 0.08), put(box(0.19, 0.03, 0.22, 0.008), top + 0.155));
    p.add('black', put(box(0.14, 0.1, 0.14, 0.012), top + 0.07, 0, 0.21));
    p.add('black', put(Kit.cyl(0.05, 0.1, 'y', 8), top + 0.05, 0, -0.19));
    p.add(
      'zinc',
      Kit.bolt(0.026, 0.035).map((g) => put(g, top + 0.1, 0, -0.19)),
    );
    p.anchors.push(onPlug(top + 0.1, z));
  }
}
