import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { intakePiece, onIntake } from '../shapes';
import { THROTTLE_END } from './throttles';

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
  p.add('plastic', put(Kit.ext(shell, LENGTH - 0.16, { bevel: 0, curve: 8, crease: 0.7 })));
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
  neck(p);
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

/** Middle of the opening at the front. */
const [NECK_X, NECK_Y] = onIntake(BOX.along + 0.05, BOX.up);
const NECK: Vec3 = [NECK_X, NECK_Y, LENGTH / 2];

function neck(p: Part): void {
  p.add('plastic', Kit.at(Kit.lathe([[0.36, -0.02], [0.44, -0.02], [0.4, 0.06], [0.37, 0.12], [0.37, 0.3], [0.34, 0.3], [0.34, 0]], 36, 'z'), ...NECK)); // prettier-ignore
}

/** Bellows between plenum and air mass meter, with their two clamps. */
export function inlet(p: Part): void {
  const [x, y, z] = NECK;
  const bellows = Array.from({ length: 13 }, (_, i) => [i % 2 ? 0.43 : 0.385, 0.2 + i * 0.035] as const);
  p.add('rubber', Kit.at(Kit.lathe([[0.372, 0.14], [0.4, 0.14], ...bellows, [0.4, 0.66], [0.4, 0.78], [0.372, 0.78]], 36, 'z'), x, y, z)); // prettier-ignore
  for (const dz of [0.165, 0.73]) {
    p.add('zinc', Kit.at(Kit.ring(0.4, 0.412, 0.04, 'z', 36, 0), x, y, z + dz));
    p.add('zinc', Kit.at(Kit.box(0.09, 0.05, 0.05, 0.008), x, y + 0.43, z + dz));
  }
  p.anchors.push([x, y, z + 0.4]);
}

/** Air mass meter at the end of the bellows, with a grid in front of its hot film. */
export function airmeter(p: Part): void {
  const [x, y, z] = NECK;
  p.add('plastic', Kit.at(Kit.lathe([[0.34, 0.7], [0.371, 0.7], [0.371, 0.8], [0.4, 0.81], [0.4, 1.0], [0.43, 1.01], [0.43, 1.05], [0.35, 1.05], [0.34, 0.7]], 36, 'z'), x, y, z)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.box(0.05, 0.5, 0.12, 0.012), x, y + 0.1, z + 0.88));
  p.add('dark', Kit.at(Kit.cyl(0.345, 0.01, 'z', 32, 0), x, y, z + 0.74));
  for (let i = -3; i <= 3; i++) {
    const long = Math.sqrt(0.35 ** 2 - (i * 0.09) ** 2) * 2;
    p.add('zinc', Kit.at(Kit.box(0.012, long, 0.02, 0), x + i * 0.09, y, z + 1.02), Kit.at(Kit.box(long, 0.012, 0.02, 0), x, y + i * 0.09, z + 1.0)); // prettier-ignore
  }
  p.anchors.push([x, y + 0.4, z + 0.9]);
}

const FUNNEL_END = 1.62;

/** Six funnels inside the plenum that lead the air toward the throttles. */
export function funnels(p: Part): void {
  const foot = THROTTLE_END + 0.02;
  for (const z of dims.bores) {
    const put = (g: ReturnType<typeof Kit.cyl>) => intakePiece(g, 0, z);
    p.add('polish', put(Kit.lathe([[0.25, foot], [0.285, foot], [0.285, 1.1], [0.265, 1.12], [0.262, 1.36], [0.275, 1.46], [0.31, 1.54], [0.375, 1.6], [0.4, 1.6], [0.408, FUNNEL_END - 0.008], [0.398, FUNNEL_END], [0.36, FUNNEL_END - 0.004], [0.3, 1.565], [0.262, 1.49], [0.25, 1.36], [0.25, foot]], 22))); // prettier-ignore
    p.anchors.push([...onIntake(1.4), z]);
  }
}

/** Rubber sleeves between plenum and throttles, with clamps that can be used only once. */
export function boots(p: Part): void {
  for (const z of dims.bores) {
    const put = (g: ReturnType<typeof Kit.cyl>, along = 0) => intakePiece(g, along, z);
    p.add('rubber', put(Kit.lathe([[0.288, 0.74], [0.325, 0.74], [0.33, 0.78], [0.318, 0.83], [0.336, 0.87], [0.318, 0.91], [0.33, 0.96], [0.325, 1.0], [0.288, 1.0], [0.288, 0.74]], 22))); // prettier-ignore
    for (const along of [0.785, 0.955]) {
      p.add('zinc', put(Kit.ring(0.328, 0.338, 0.036, 'y', 22, 0), along));
      p.add('zinc', put(Kit.at(Kit.box(0.03, 0.036, 0.06, 0.004), 0.345, 0, 0), along));
    }
    p.anchors.push([...onIntake(0.87, 0.33), z]);
  }
}
