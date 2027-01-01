import type { BufferGeometry } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { WHEEL } from '../gears';
import { type Around, byWheel, labelOn, mm, onWheel, outward, pipe, point, zAt } from '../shapes';

const PLACE: Around = [392, 184, 0];
const BASE = 822;

/** Oil tank on the right side of the fan case. In a piece, +x points up the side of the engine and +y outward. */
export function oiltank(p: Part): void {
  const put = (finish: Finish, ...pieces: BufferGeometry[]) =>
    p.add(
      finish,
      pieces.map((piece) => outward(Kit.at(piece, 0, mm(BASE), 0), PLACE)),
    );
  // Curved like the case, so that it stays thin
  const body = Kit.ext(Kit.rect(mm(360), mm(120), mm(50)), mm(200), { bevel: mm(16), round: 3, curve: 8, crease: 0.7 });
  const positions = body.getAttribute('position');
  for (let i = 0; i < positions.count; i++) positions.setY(i, positions.getY(i) - positions.getX(i) ** 2 * 0.33);
  put('satin', Kit.at(Kit.crease(body, 0.7), 0, mm(84), 0));
  // Straps that hold it, with their feet on the case
  for (const z of [-56, 56]) {
    for (const x of [-196, 196]) {
      put('forged', Kit.at(Kit.box(mm(22), mm(66), mm(26), 0.005), mm(x), mm(8), mm(z)));
      put('bolt', Kit.at(Kit.hex(mm(7), mm(10)), mm(x), mm(44), mm(z)));
    }
    const strap = Array.from({ length: 11 }, (_, i) => {
      const x = -180 + i * 36;
      return [mm(x), mm(146.5) - mm(x) ** 2 * 0.33, mm(z)] as const;
    });
    put('steel', Kit.bar([[mm(-196), mm(34), mm(z)], [mm(-192), mm(96), mm(z)], ...strap, [mm(192), mm(96), mm(z)], [mm(196), mm(34), mm(z)]], mm(18), mm(3), () => [0, 0, 1])); // prettier-ignore
  }
  // Filler with its cap, sight glass and level mark
  put('case', Kit.at(Kit.cyl(mm(24), mm(30), 'y', 24), mm(112), mm(138), 0));
  put('yellow', Kit.at(Kit.cyl(mm(29), mm(12), 'y', 24), mm(112), mm(158), 0), Kit.at(Kit.box(mm(11), mm(9), mm(46), 0.003), mm(112), mm(167), 0)); // prettier-ignore
  put('steel', Kit.at(Kit.ring(mm(16), mm(24), mm(8), 'y', 24), mm(20), mm(146), 0));
  put('bronze', Kit.at(Kit.cyl(mm(16), mm(6), 'y', 24), mm(20), mm(146), 0));
  // Lines to the lube unit: around the bottom of the case
  put('zinc', Kit.at(Kit.hex(mm(15), mm(22), 'x'), mm(-198), mm(56), mm(-24)), Kit.at(Kit.hex(mm(12), mm(22), 'x'), mm(-198), mm(56), mm(24))); // prettier-ignore
  const line = (place: number, to: number, r: number) =>
    pipe([[place, 196, 876], [place, 204, 850], [place, 216, 832], [place, 262, 832], [place, 300, 832], [place, 322, 838], [to, 340, 880], [to, 343, 900]], r, 10); // prettier-ignore
  p.add('steel', line(416, 395, 10), line(368, 347, 8));
  p.label(['OIL', 'TYPE II'], mm(80), mm(56), labelOn([392, 179, BASE + 148.5]), { color: '#16181c', metalness: 0.2, roughness: 0.5 }); // prettier-ignore
  p.anchors.push(point([392, 184, BASE + 146]));
}

/** Heat exchanger behind the gearbox, in which hot oil warms the fuel. */
export function oilcooler(p: Part): void {
  const put = (finish: Finish, ...pieces: BufferGeometry[]) =>
    p.add(
      finish,
      pieces.map((piece) => onWheel(piece, WHEEL.fuel)),
    );
  const x = mm(-112);
  put('satin', Kit.at(Kit.cyl(mm(42), mm(156), 'z', 32), x, mm(-6), zAt(622)));
  put('alu', ...[540, 704].map((s) => Kit.at(Kit.cyl(mm(48), mm(20), 'z', 32), x, mm(-6), zAt(s))));
  put('case', Kit.at(Kit.cyl(mm(36), mm(14), 'z', 28), x, mm(-6), zAt(721)), Kit.at(Kit.cyl(mm(36), mm(12), 'z', 28), x, mm(-6), zAt(525))); // prettier-ignore
  put('bolt', ...Kit.circle(10, mm(43)).map(([a, b]) => Kit.at(Kit.hex(mm(3.5), mm(26), 'z'), x + a, mm(-6) + b, zAt(704)))); // prettier-ignore
  // Oil in and out, and the valve that lets cold oil pass beside the core
  for (const s of [570, 672]) put('zinc', Kit.at(Kit.hex(mm(13), mm(18)), x, mm(-54), zAt(s)));
  put('steel', Kit.at(Kit.cyl(mm(14), mm(46), 'y', 16), mm(-86), mm(-52), zAt(622)));
  put('zinc', Kit.at(Kit.hex(mm(15), mm(8)), mm(-86), mm(-78), zAt(622)));
  p.anchors.push(byWheel(WHEEL.fuel, [-112, -48, 640]));
}
