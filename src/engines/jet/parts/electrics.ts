import type { BufferGeometry } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { type Around, block, labelOn, mm, outward, pipe, point } from '../shapes';

const PLACE: Around = [150, 143, 0];
const BASE = 826;

/** Engine computer on the right side of the fan case. In a piece, +x points up the side of the engine. */
export function ecu(p: Part): void {
  const put = (finish: Finish, ...pieces: BufferGeometry[]) =>
    p.add(
      finish,
      pieces.map((piece) => outward(Kit.at(piece, 0, mm(BASE), 0), PLACE)),
    );
  put('anod', Kit.at(Kit.box(mm(300), mm(70), mm(250), 0.012), 0, mm(62), 0));
  put('alu', ...Array.from({ length: 11 }, (_, i) => Kit.at(block(4, 12, 226), mm(-110 + i * 22), mm(101), 0)));
  put('case', Kit.at(Kit.box(mm(312), mm(7), mm(262), 0.003), 0, mm(28), 0));
  // Rubber mounts keep out the shaking
  for (const x of [-132, 132]) {
    for (const z of [-104, 104]) {
      put('rubber', Kit.at(Kit.cyl(mm(17), mm(26), 'y', 16), mm(x), mm(13), mm(z)));
      put('forged', Kit.at(Kit.box(mm(40), mm(18), mm(40), 0.004), mm(x), mm(-8), mm(z)));
      put('bolt', Kit.at(Kit.hex(mm(7), mm(8)), mm(x + Math.sign(x) * 14), mm(35), mm(z)));
    }
  }
  const row = Array.from({ length: 6 }, (_, i) => -95 + i * 38);
  for (const [i, z] of row.entries()) {
    put('steel', Kit.at(Kit.cyl(mm(15), mm(18), 'x', 16), mm(-158), mm(60), mm(z)));
    if (i === 5) continue; // the identification plug sits here
    put(i % 2 ? 'zinc' : 'yellow', Kit.at(Kit.cyl(mm(17), mm(16), 'x', 16), mm(-174), mm(60), mm(z)));
    put('plastic', Kit.at(Kit.cyl(mm(12), mm(18), 'x', 12), mm(-190), mm(60), mm(z)));
    const s = PLACE[0] - z;
    p.add('rubber', pipe([[s, 156.5, BASE + 73], [s + 2, 159, BASE + 70], [s + 8, 161, BASE + 34], [s + 12, 162.9, BASE + 10]], 7, 7)); // prettier-ignore
  }
  p.label(['ENGINE CONTROL', 'CH A   CH B   28 V DC'], mm(180), mm(40), labelOn([150, 136, BASE + 110]), { color: '#eef2f6', metalness: 0.1, roughness: 0.5 }); // prettier-ignore
  p.anchors.push(point([150, 143, BASE + 104]));
}

/** Plug with a coded circuit that tells the computer which thrust rating this engine has. */
export function ratingplug(p: Part): void {
  const put = (finish: Finish, ...pieces: BufferGeometry[]) =>
    p.add(
      finish,
      pieces.map((piece) => outward(Kit.at(piece, mm(-174), mm(BASE + 60), mm(95)), PLACE)),
    );
  put('steel', Kit.cyl(mm(18), mm(15), 'x', 20));
  put('red', Kit.at(Kit.cyl(mm(16), mm(16), 'x', 20), mm(-15), 0, 0));
  put('zinc', Kit.at(Kit.ring(mm(4), mm(8), mm(3), 'z', 14), mm(-27), 0, 0));
  // Lanyard that keeps the plug with the airframe side of the case
  const a = ([place, up, r]: Around): Around => [place, up, BASE + r];
  p.add('steel', pipe([a([55, 155.9, 74]), a([50, 158, 62]), a([46, 160, 30]), a([48, 161, -4])], 1.8, 6));
  p.add('bolt', outward(Kit.at(Kit.hex(mm(7), mm(8)), 0, mm(BASE - 10), 0), [48, 161, 0]));
  p.anchors.push(point([55, 156, BASE + 74]));
}

/** Two boxes that store charge for the sparks, and the shielded leads to the igniters. */
export function exciters(p: Part): void {
  for (const [i, angle] of [214, 232].entries()) {
    const at: Around = [250, angle, 812];
    const put = (finish: Finish, ...pieces: BufferGeometry[]) =>
      p.add(
        finish,
        pieces.map((piece) => outward(piece, at)),
      );
    put('alu', Kit.at(Kit.box(mm(130), mm(62), mm(150), 0.01), 0, mm(46), 0));
    put('case', Kit.at(Kit.box(mm(150), mm(6), mm(164), 0.003), 0, mm(12), 0));
    put('rubber', ...[-62, 62].flatMap((x) => [-68, 68].map((z) => Kit.at(Kit.cyl(mm(9), mm(16), 'y', 12), mm(x), mm(3), mm(z))))); // prettier-ignore
    put('zinc', Kit.at(Kit.cyl(mm(13), mm(22), 'z', 16), mm(-28), mm(46), mm(-84)), Kit.at(Kit.cyl(mm(11), mm(18), 'z', 14), mm(34), mm(46), mm(82))); // prettier-ignore
    put('yellow', Kit.at(block(70, 1.5, 40), 0, mm(77.5), 0));
    // The lead runs aft, crosses the bypass behind the frame, and follows the core to its igniter
    const end = i ? 306 : 234;
    const lead: Around[] = [[346, angle + 2, 858], [450, angle + 2, 852], [560, angle + 2, 832], [900, angle + 2, 832], [945, angle + 2, 810], [958, angle + 2, 640], [965, angle + 2, 480], [990, angle + 3, 430], [1080, angle + 5, 420]]; // prettier-ignore
    const tail: Around[] = i
      ? [
          [1180, 250, 428],
          [1300, 268, 480],
          [1380, 290, 482],
          [1450, 303, 486],
          [1496, end, 482],
          [1510, end, 464],
        ]
      : [
          [1180, 222, 428],
          [1300, 226, 440],
          [1400, 231, 468],
          [1480, end, 486],
          [1508, end, 478],
          [1510, end, 464],
        ];
    p.add('copperwire', pipe([...lead, ...tail], 6.5, 7));
  }
  p.anchors.push(point([250, 214, 890]), point([250, 232, 890]));
}
