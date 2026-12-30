import type { BufferGeometry } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { type Around, labelOn, mm, outward, pipe, point } from '../shapes';

const PLACE: Around = [396, -26, 0];
const BASE = 822;

/** Oil tank on the side of the fan case. In a piece, -x points up the side of the engine and +y outward. */
export function oil(p: Part): void {
  const put = (finish: Finish, ...pieces: BufferGeometry[]) =>
    p.add(
      finish,
      pieces.map((piece) => outward(Kit.at(piece, 0, mm(BASE), 0), PLACE)),
    );
  const body = Kit.ext(Kit.rect(mm(330), mm(112), mm(46)), mm(190), {
    bevel: mm(16),
    round: 4,
    curve: 10,
    crease: 0.7,
  });
  put('satin', Kit.at(body, 0, mm(62), 0));
  // Straps that hold it, with their feet on the case
  for (const z of [-52, 52]) {
    put('steel', Kit.at(Kit.ext(strap(), mm(16), { bevel: mm(1), curve: 10 }), 0, mm(62), mm(z)));
    for (const x of [-150, 150]) put('forged', Kit.at(Kit.box(mm(30), mm(34), mm(26), 0.005), mm(x), mm(-14), mm(z)));
  }
  // Filler with its cap, sight glass and level mark
  put('case', Kit.at(Kit.cyl(mm(26), mm(26), 'y', 28), mm(-104), mm(124), mm(-4)));
  put(
    'yellow',
    Kit.at(Kit.cyl(mm(31), mm(14), 'y', 28), mm(-104), mm(142), mm(-4)),
    Kit.at(Kit.box(mm(12), mm(10), mm(50), 0.003), mm(-104), mm(151), mm(-4)),
  );
  put('steel', Kit.at(Kit.ring(mm(17), mm(25), mm(6), 'y', 28), mm(-30), mm(88), mm(0)));
  put('bronze', Kit.at(Kit.cyl(mm(17), mm(5), 'y', 28), mm(-30), mm(119), mm(0)));
  // Lines to the pumps and back
  put(
    'zinc',
    Kit.at(Kit.hex(mm(16), mm(18), 'x'), mm(172), mm(60), mm(-40)),
    Kit.at(Kit.hex(mm(13), mm(18), 'x'), mm(172), mm(60), mm(36)),
  );
  p.add('steel', pipe([[436, -38.5, 884], [440, -44, 868], [470, -52, 842], [540, -60, 836], [640, -64, 840]], 11, 12)); // prettier-ignore
  p.add('steel', pipe([[360, -38.5, 884], [362, -46, 866], [420, -55, 836], [520, -64, 832], [600, -68, 836]], 8, 12)); // prettier-ignore
  p.label(['OIL', 'TYPE II'], mm(80), mm(60), labelOn([396, -27, BASE + 119]), {
    color: '#16181c',
    metalness: 0.2,
    roughness: 0.5,
  });
  p.anchors.push(point([396, -26, BASE + 118]));
}

/** Band around the body of the tank. */
function strap() {
  const outer = Kit.rect(mm(338), mm(88), mm(50));
  outer.holes.push(Kit.rectPath(mm(328), mm(110), mm(45)));
  return outer;
}
