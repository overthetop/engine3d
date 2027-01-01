import type { BufferGeometry } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';

/** Tip of a glow plug, in the edge of the combustion chamber, and the way it points out of the head. */
const TIP: Vec2 = [0.27, 2.4];
const OUT: Vec3 = [0.99, 0.141, 0];
/** It passes between the intake port of its cylinder and the exhaust valve behind that. */
const BACK = -0.02;
/** A place on the axis of a glow plug. */
export const onPlug = (along: number, z: number): Vec3 => [TIP[0] + OUT[0] * along, TIP[1] + OUT[1] * along, z + BACK];
/** Length up to the terminal. */
export const PLUG_LENGTH = 0.92;

/** Four glow plugs with sensors: pressure in the cylinder moves the heating rod, and a membrane feels that. */
export function glow(p: Part): void {
  for (const z of dims.bores) {
    const put = (finish: Finish, ...list: BufferGeometry[]) => p.add(finish, list.map((g) => Kit.aim(g, onPlug(0, z), OUT))); // prettier-ignore
    put('ceramic', Kit.lathe([[0, 0], [0.012, 0.004], [0.02, 0.02], [0.02, 0.12], [0, 0.12]], 14)); // prettier-ignore
    put('steel', Kit.lathe([[0, 0.12], [0.022, 0.12], [0.022, 0.24], [0.034, 0.27], [0.034, 0.56], [0, 0.56]], 16)); // prettier-ignore
    put('satin', ...Array.from({ length: 3 }, (_, i) => Kit.at(Kit.ring(0.032, 0.042, 0.02, 'y', 12, 0), 0, 0.42 + i * 0.04, 0))); // prettier-ignore
    put('zinc', Kit.at(Kit.hex(0.055, 0.09), 0, 0.62, 0));
    // The electronics of the sensor sit in the thick end, below the plug with four contacts
    put(
      'satin',
      Kit.lathe(
        [
          [0, 0.66],
          [0.05, 0.66],
          [0.055, 0.68],
          [0.055, 0.8],
          [0, 0.8],
        ],
        22,
      ),
    );
    put(
      'black',
      Kit.lathe(
        [
          [0, 0.8],
          [0.045, 0.8],
          [0.045, PLUG_LENGTH],
          [0, PLUG_LENGTH],
        ],
        20,
      ),
    );
    p.anchors.push(onPlug(0.02, z));
  }
}
