import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { intakePiece, onIntake } from '../shapes';

const LENGTH = 5.62;
/** The box in the frame of the intake: middle and size along the air's way and across it. */
const BOX = { along: 1.58, up: 0.06, w: 1.08, h: 0.96 };

/** Plastic plenum: the box from which all six cylinders draw their air. */
export function plenum(p: Part): void {
  const { along, up, w, h } = BOX;
  /** Outline in the plane of the intake, turned with it. */
  const section = (grow: number) => Kit.rect(h + grow, w + grow, 0.26, 0, 0);
  const put = (g: ReturnType<typeof Kit.cyl>, a = along, u = up) => intakePiece(g, a, 0, u);
  const shell = section(0);
  shell.holes.push(Kit.rectPath(h - 0.07, w - 0.07, 0.23));
  p.add('plastic', put(Kit.ext(shell, LENGTH - 0.16, { bevel: 0, curve: 9, crease: 0.7 })));
  for (const f of [-1, 1]) p.add('plastic', put(Kit.at(Kit.ext(section(0), 0.1, { bevel: 0.045, curve: 9, round: 3, crease: 0.9 }), 0, 0, (f * (LENGTH - 0.1)) / 2))); // prettier-ignore
  // Seam where the two halves are welded, and ribs that stiffen the top
  const seam = Kit.rect(h + 0.045, 0.06, 0.02);
  p.add('plastic', put(Kit.ext(seam, LENGTH - 0.3, { bevel: 0.012 }), along + 0.12));
  for (const z of [-2.35, -1.82, -0.91, 0.91, 1.82, 2.35]) {
    const rib = section(0.035);
    rib.holes.push(Kit.rectPath(h - 0.04, w - 0.04, 0.25));
    p.add('plastic', put(Kit.at(Kit.ext(rib, 0.045, { bevel: 0.012, curve: 7, crease: 0.7 }), 0, 0, z)));
  }
  // Collars that the funnels plug into
  for (const z of dims.bores) p.add('plastic', intakePiece(Kit.ring(0.29, 0.345, 0.09, 'y', 32), 1.045, z));
  inlet(p);
  // A raised panel over every funnel, on the top and on the outer side
  for (const z of dims.bores) {
    const pad = (long: number) => Kit.ext(Kit.rect(long, 0.62, 0.09), 0.04, { bevel: 0.016, curve: 4, round: 2 });
    p.add('gloss', intakePiece(Kit.at(pad(0.56), 0, 0, 0, 0, Math.PI / 2, Math.PI / 2), along, z, up + h / 2 + 0.004));
    p.add('gloss', intakePiece(Kit.at(pad(0.44), 0, 0, 0, Math.PI / 2, 0, Math.PI / 2), along + w / 2 + 0.004, z, up));
  }
  const [x, y] = onIntake(along + w / 2 + 0.027, up);
  for (const [text, z] of [['S54', 1.365], ['3.2', -1.365]] as const) p.label(text, 0.5, 0.26, [x, y, z, -Math.PI / 2, (65 * Math.PI) / 180, Math.PI / 2], { color: '#e8eef6' }); // prettier-ignore
  p.anchors.push([...onIntake(along, up), 2], [...onIntake(along, up), -2]);
}

/** Neck and hose toward the air filter, at the front. */
function inlet(p: Part): void {
  const [x, y] = onIntake(BOX.along + 0.05, BOX.up);
  const z = LENGTH / 2;
  p.add('plastic', Kit.at(Kit.lathe([[0.36, -0.02], [0.44, -0.02], [0.4, 0.06], [0.37, 0.12], [0.37, 0.3], [0.34, 0.3], [0.34, 0]], 36, 'z'), x, y, z)); // prettier-ignore
  const bellows = Array.from({ length: 13 }, (_, i) => [i % 2 ? 0.43 : 0.385, 0.2 + i * 0.035] as const);
  p.add('rubber', Kit.at(Kit.lathe([[0.372, 0.14], [0.4, 0.14], ...bellows, [0.4, 0.66], [0.4, 0.74], [0.37, 0.74]], 36, 'z'), x, y, z)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.4, 0.412, 0.04, 'z', 36, 0), x, y, z + 0.165));
  // Air mass meter at the end of the hose
  p.add('plastic', Kit.at(Kit.lathe([[0.35, 0.7], [0.4, 0.7], [0.4, 1.0], [0.43, 1.01], [0.43, 1.05], [0.35, 1.05], [0.35, 0.7]], 36, 'z'), x, y, z)); // prettier-ignore
  p.add('dark', Kit.at(Kit.cyl(0.35, 0.01, 'z', 32, 0), x, y, z + 0.92));
  for (let i = -3; i <= 3; i++) {
    const long = Math.sqrt(0.35 ** 2 - (i * 0.09) ** 2) * 2;
    p.add('zinc', Kit.at(Kit.box(0.012, long, 0.02, 0), x + i * 0.09, y, z + 1.02), Kit.at(Kit.box(long, 0.012, 0.02, 0), x, y + i * 0.09, z + 1.0)); // prettier-ignore
  }
}
