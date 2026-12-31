import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { CHANNEL_Y } from './cover';

/** Tip of the spark plug, just under the roof of the chamber. */
export const PLUG_Y = 2.31;
/** Middle of the plug on a coil's head. */
export const COIL_Y = CHANNEL_Y + 0.17;

/** Spark plugs with a long thread: electrodes, thread, hexagon, and the insulator with its ribs. */
export function plugs(p: Part): void {
  const y = PLUG_Y;
  for (const z of dims.bores) {
    const put = (g: BufferGeometry) => Kit.at(g, 0, 0, z);
    p.add('satin', put(Kit.lathe([[0, y + 0.02], [0.012, y + 0.02], [0.013, y + 0.05], [0.04, y + 0.055], [0.056, y + 0.06], [0.056, y + 0.24], [0.05, y + 0.25], [0, y + 0.25]], 14))); // prettier-ignore
    p.add('satin', Kit.at(Kit.box(0.014, 0.06, 0.03, 0.003), 0.042, y + 0.03, z), Kit.at(Kit.box(0.05, 0.012, 0.03, 0.002), 0.024, y + 0.004, z)); // prettier-ignore
    for (let i = 0; i < 7; i++) p.add('steel', Kit.at(Kit.ring(0.05, 0.061, 0.014, 'y', 12, 0), 0, y + 0.07 + i * 0.026, z)); // prettier-ignore
    p.add('zinc', Kit.at(Kit.hex(0.08, 0.1), 0, y + 0.33, z), Kit.at(Kit.cyl(0.07, 0.04, 'y', 20), 0, y + 0.26, z));
    p.add('porcelain', put(Kit.lathe([[0.05, y + 0.37], [0.046, y + 0.44], [0.05, y + 0.46], [0.042, y + 0.48], [0.046, y + 0.5], [0.04, y + 0.52], [0.034, y + 0.64], [0, y + 0.64]], 14))); // prettier-ignore
    p.add('brass', Kit.at(Kit.cyl(0.02, 0.06, 'y', 12), 0, y + 0.66, z));
    p.anchors.push([0, y + 0.3, z]);
  }
}

/** Four coils, each pushed over its spark plug. */
export function coils(p: Part): void {
  const y = PLUG_Y;
  const top = CHANNEL_Y + 0.05;
  const inside = p.addHidden();
  for (const z of dims.bores) {
    const put = (g: BufferGeometry) => Kit.at(g, 0, 0, z);
    p.mesh('rubber', [put(Kit.lathe([[0.05, y + 0.54], [0.066, y + 0.54], [0.062, y + 0.64], [0.066, y + 0.78], [0.05, y + 0.8]], 16))], inside); // prettier-ignore
    p.mesh('black', [put(Kit.lathe([[0.05, y + 0.78], [0.072, y + 0.78], [0.072, top - 0.06], [0.05, top - 0.06]], 20))], inside); // prettier-ignore
    p.add('rubber', put(Kit.lathe([[0.06, top - 0.06], [0.1, top - 0.03], [0.13, top - 0.02], [0.13, top + 0.02], [0, top + 0.02]], 24))); // prettier-ignore
    // The head is a flat box across the channel, screwed down at one end
    p.add('black', Kit.at(Kit.box(0.27, 0.13, 0.3, 0.02), 0, top + 0.08, z), Kit.at(Kit.box(0.2, 0.03, 0.22, 0.008), 0, top + 0.155, z)); // prettier-ignore
    p.add('black', Kit.at(Kit.box(0.15, 0.1, 0.14, 0.012), 0, top + 0.07, z + 0.21));
    p.add('black', Kit.at(Kit.cyl(0.05, 0.1, 'y', 14), 0, top + 0.05, z - 0.19));
    p.add('zinc', Kit.boltAt(0.026, 0.035, 0, top + 0.1, z - 0.19));
    p.anchors.push([0, top + 0.1, z]);
  }
}
