import type { BufferGeometry } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { type Around, block, labelOn, mm, outward, pipe, point } from '../shapes';

const PLACE: Around = [180, 34, 0];
const BASE = 824;

/** Engine computer on the fan case, with its plugs and cables. In a piece, -x points up the side of the engine. */
export function ecu(p: Part): void {
  const put = (finish: Finish, ...pieces: BufferGeometry[]) =>
    p.add(
      finish,
      pieces.map((piece) => outward(Kit.at(piece, 0, mm(BASE), 0), PLACE)),
    );
  put('anod', Kit.at(Kit.box(mm(300), mm(64), mm(250), 0.012), 0, mm(46), 0));
  put('alu', ...Array.from({ length: 11 }, (_, i) => Kit.at(block(4, 12, 226), mm(-110 + i * 22), mm(82), 0)));
  put('case', Kit.at(Kit.box(mm(312), mm(7), mm(262), 0.003), 0, mm(16), 0));
  // Rubber mounts keep out the shaking
  for (const x of [-132, 132]) {
    for (const z of [-104, 104]) {
      put('rubber', Kit.at(Kit.cyl(mm(17), mm(26), 'y', 20), mm(x), mm(3), mm(z)));
      put('forged', Kit.at(Kit.box(mm(40), mm(12), mm(40), 0.004), mm(x), mm(-14), mm(z)));
      put('bolt', Kit.at(Kit.hex(mm(7), mm(8)), mm(x + Math.sign(x) * 16), mm(23), mm(z)));
    }
  }
  const row = Array.from({ length: 6 }, (_, i) => -95 + i * 38);
  for (const [i, z] of row.entries()) {
    put('steel', Kit.at(Kit.cyl(mm(15), mm(18), 'x', 20), mm(158), mm(46), mm(z)));
    put(i % 2 ? 'zinc' : 'yellow', Kit.at(Kit.cyl(mm(17), mm(16), 'x', 20), mm(174), mm(46), mm(z)));
    put('plastic', Kit.at(Kit.cyl(mm(12), mm(18), 'x', 16), mm(190), mm(46), mm(z)));
    const s = 180 - z;
    const angle = 34 - 13;
    p.add('rubber', pipe([[s, angle, BASE + 58], [s + 2, angle - 3, BASE + 60], [s + 14, angle - 5.5, BASE + 44], [330, 16.5, BASE - 2]], 8, 8)); // prettier-ignore
  }
  p.label(['ENGINE CONTROL', 'CH A   CH B   28 V DC'], mm(180), mm(40), labelOn([180, 25.2, BASE + 90]), {
    color: '#eef2f6',
    metalness: 0.1,
    roughness: 0.5,
  });
  p.anchors.push(point([180, 34, BASE + 88]));
}
