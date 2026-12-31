import type { BufferGeometry } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';

/** Tip of a glow plug, in the edge of the combustion chamber, and the way it points out of the head. */
const TIP: Vec2 = [0.27, 2.293];
const OUT: Vec3 = [0.948, 0.318, 0];
/** A place on the axis of a glow plug. */
export const onPlug = (along: number, z: number): Vec3 => [TIP[0] + OUT[0] * along, TIP[1] + OUT[1] * along, z];
/** Length up to the terminal. */
export const PLUG_LENGTH = 0.86;

/** Four glow plugs between the two intake valves of each cylinder. */
export function glow(p: Part): void {
  for (const z of dims.bores) {
    const put = (finish: Finish, ...list: BufferGeometry[]) => p.add(finish, list.map((g) => Kit.aim(g, onPlug(0, z), OUT))); // prettier-ignore
    put('ceramic', Kit.lathe([[0, 0], [0.012, 0.004], [0.02, 0.02], [0.02, 0.12], [0, 0.12]], 14)); // prettier-ignore
    put('steel', Kit.lathe([[0, 0.12], [0.022, 0.12], [0.022, 0.24], [0.034, 0.27], [0.034, 0.58], [0, 0.58]], 16)); // prettier-ignore
    put('satin', ...Array.from({ length: 5 }, (_, i) => Kit.at(Kit.ring(0.032, 0.042, 0.016, 'y', 16), 0, 0.42 + i * 0.024, 0))); // prettier-ignore
    put('zinc', Kit.at(Kit.hex(0.052, 0.09), 0, 0.64, 0));
    put('satin', Kit.at(Kit.cyl(0.034, 0.08), 0, 0.72, 0));
    put('black', Kit.at(Kit.cyl(0.04, 0.03), 0, 0.76, 0));
    put('brass', Kit.at(Kit.cyl(0.02, 0.1), 0, PLUG_LENGTH - 0.05, 0));
    p.anchors.push([TIP[0], TIP[1], z]);
  }
}
