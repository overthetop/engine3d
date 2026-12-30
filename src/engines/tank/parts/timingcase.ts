import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { GEARS } from '../dims';
import { BANKS, frame, inBank, sideOf, TIMING_CASE } from '../shapes';

/** Housing over the timing gears, split into a rim and a ribbed front. */
export function timingcase(p: Part): void {
  p.add('olive', Kit.at(Kit.ext(frame(TIMING_CASE, 0.06), 0.52, { bevel: 0.012 }), 0, 0, 3.56));
  const front = Kit.poly(TIMING_CASE);
  Kit.hole(front, 0, 0, 0.225);
  p.add('olive', Kit.at(Kit.ext(front, 0.07, { bevel: 0.024, round: 2, curve: 20 }), 0, 0, 3.83));
  p.add('dark', Kit.at(Kit.ext(frame(Kit.inset(TIMING_CASE, -0.002), 0.03), 0.008, { bevel: 0 }), 0, 0, 3.792));
  for (const [x, y] of Kit.along(Kit.inset(TIMING_CASE, 0.05), 0.31)) {
    p.add('olive', Kit.at(Kit.cyl(0.048, 0.5, 'z', 14), x, y, 3.56));
    p.add('zinc', Kit.at(Kit.hex(0.028, 0.035, 'z'), x, y, 3.878));
  }
  p.add('rubber', Kit.at(Kit.ring(0.2, 0.235, 0.05, 'z', 36), 0, 0, 3.86));
  p.add('olive', Kit.at(Kit.ring(0.232, 0.33, 0.06, 'z', 40), 0, 0, 3.88));
  // Bosses over the shafts, and ribs between them
  for (const bank of BANKS) {
    const side = sideOf(bank);
    const lean = (side * -Math.PI) / 4;
    for (const [up, r] of [
      [GEARS.large.up, 0.24],
      [GEARS.lower.up, 0.17],
      [GEARS.upper.up, 0.17],
    ]) {
      // prettier-ignore
      const [x, y] = inBank(up, 0, side);
      p.add('olive', Kit.at(Kit.cyl(r, 0.07, 'z', 32, 0.02), x, y, 3.88));
      p.add('satin', Kit.at(Kit.cyl(r * 0.62, 0.03, 'z', 28, 0.006), x, y, 3.92));
      for (const [bx, by] of Kit.circle(6, r * 0.8)) p.add('zinc', Kit.at(Kit.hex(0.018, 0.025, 'z'), x + bx, y + by, 3.925)); // prettier-ignore
    }
    for (const out of [-0.33, 0.33]) {
      const [x, y] = inBank(2.3, out, side);
      p.add('olive', Kit.at(Kit.box(0.045, 1.5, 0.05, 0.012), x, y, 3.875, 0, 0, lean));
    }
    // Round cover over the ends of both camshafts
    for (const out of [-0.215, 0.215]) {
      const [x, y] = inBank(GEARS.cam.up, out, side);
      p.add('olive', Kit.at(Kit.cyl(0.15, 0.05, 'z', 28, 0.016), x, y, 3.87));
    }
    p.anchors.push([...inBank(2.3, 0.5, side), 3.85]);
  }
  p.label('0°  V 90', 0.44, 0.13, [0, 0.62, 3.868], { color: '#c8cbb2', metalness: 0.2, roughness: 0.6 });
  p.anchors.push([0, -0.6, 3.8]);
}
