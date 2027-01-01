import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { CHANNEL_Y } from './cover';

/** Tip of the spark plug, just under the roof of the chamber. */
export const PLUG_Y = 2.255;

/** Six spark plugs in tubes between the camshafts, each with two ground electrodes. */
export function plugs(p: Part): void {
  const y = PLUG_Y;
  for (const z of dims.bores) {
    const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, 0, 0, z);
    p.add('satin', put(Kit.lathe([[0, y + 0.02], [0.012, y + 0.02], [0.013, y + 0.05], [0.04, y + 0.055], [0.056, y + 0.06], [0.056, y + 0.2], [0.05, y + 0.21], [0, y + 0.21]], 12))); // prettier-ignore
    for (const s of [-1, 1]) p.add('satin', Kit.at(Kit.box(0.014, 0.06, 0.03, 0.003), s * 0.042, y + 0.03, z), Kit.at(Kit.box(0.034, 0.012, 0.03, 0.002), s * 0.031, y + 0.004, z)); // prettier-ignore
    p.add(
      'steel',
      put(
        Kit.lathe(
          Array.from({ length: 11 }, (_, i): [number, number] => [i % 2 ? 0.063 : 0.055, y + 0.062 + i * 0.013]),
          12,
        ),
      ),
    );
    p.add('zinc', Kit.at(Kit.hex(0.08, 0.1), 0, y + 0.29, z), Kit.at(Kit.cyl(0.07, 0.04, 'y', 14), 0, y + 0.22, z));
    p.add('porcelain', put(Kit.lathe([[0.05, y + 0.33], [0.046, y + 0.4], [0.05, y + 0.42], [0.042, y + 0.44], [0.046, y + 0.46], [0.04, y + 0.48], [0.034, y + 0.6], [0, y + 0.6]], 12))); // prettier-ignore
    p.add('brass', Kit.at(Kit.cyl(0.02, 0.06, 'y', 10), 0, y + 0.62, z));
    p.anchors.push([0, y + 0.3, z]);
  }
}

/** Six pencil coils, each pushed over its spark plug. A latch on top locks the connector. */
export function coils(p: Part): void {
  const y = PLUG_Y;
  const top = CHANNEL_Y + 0.045;
  for (const z of dims.bores) {
    const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, 0, 0, z);
    // Rubber boot, windings in a steel sleeve, and the head with its connector
    p.add('rubber', put(Kit.lathe([[0.05, y + 0.5], [0.066, y + 0.5], [0.062, y + 0.6], [0.066, y + 0.74], [0.05, y + 0.76]], 16))); // prettier-ignore
    p.add('satin', put(Kit.lathe([[0.05, y + 0.74], [0.072, y + 0.74], [0.072, top - 0.08], [0.05, top - 0.08]], 20))); // prettier-ignore
    p.add('black', put(Kit.lathe([[0.06, top - 0.09], [0.08, top - 0.09], [0.08, top - 0.02], [0.13, top], [0.13, top + 0.03], [0.1, top + 0.045], [0, top + 0.045]], 20))); // prettier-ignore
    p.add('black', Kit.at(Kit.box(0.17, 0.09, 0.3, 0.02), 0, top + 0.075, z - 0.03), Kit.at(Kit.box(0.13, 0.07, 0.14, 0.014), 0, top + 0.08, z + 0.18)); // prettier-ignore
    p.add('wireGray', Kit.at(Kit.box(0.15, 0.022, 0.1, 0.008), 0, top + 0.122, z + 0.1, -0.12));
    p.anchors.push([0, top + 0.1, z]);
  }
}
