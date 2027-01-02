/* The timing drive: toothed belt, wheels, rollers and covers, and the engine mount in front of it. */
import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { beltBand, toothedWheel } from '../../../modeling/toothed-belt';
import { turning } from '../../../motion/wheels';
import type { Vec2, Vec3 } from '../../../types';
import { IDLER, TENSIONER, TIMING, WHEEL } from '../drives';
import type { TsiMoving } from '../moving';
import { camCenter, HALF, type Side, SIDES } from '../shapes';

/** Joint of the two covers, and the plane of their front. */
const JOINT = 2.42;
const COVER_Z = 2.3;
const BACK = HALF + 0.19;
const { z: Z, width: WIDTH, loop: LOOP } = TIMING;

export function timingbelt(p: Part, moving: TsiMoving): void {
  moving.timingTeeth = beltBand(p, LOOP, Z, WIDTH);
  p.anchors.push([0.45, 0.7, Z], [-0.4, 0.9, Z]);
}

/** Toothed wheel on the crankshaft, with a rim on the engine side that keeps the belt on it. */
export function crankwheel(p: Part, moving: TsiMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  p.mesh('satin', [Kit.at(toothedWheel(LOOP, WHEEL.crank, WIDTH + 0.02, 0.172), 0, 0, Z)], spin);
  p.mesh('zinc', [Kit.at(Kit.ring(0.172, 0.34, 0.014, 'z', 44, 0.003), 0, 0, Z - WIDTH / 2 - 0.018)], spin);
  p.mesh('steel', [Kit.at(Kit.ring(0.172, 0.215, 0.05, 'z', 32), 0, 0, Z + WIDTH / 2 + 0.03), Kit.at(Kit.box(0.05, 0.04, 0.16, 0.004), 0, 0.19, Z)], spin); // prettier-ignore
  p.anchors.push([0, 0, Z + 0.1]);
}

/** Tensioner with its spring and pointer, and the plain guide roller on the other side. */
export function tensioner(p: Part): void {
  for (const { x, y, r } of [TENSIONER, IDLER]) {
    const put = (g: ReturnType<typeof Kit.cyl>, z = Z) => Kit.at(g, x, y, z);
    p.add('black', put(Kit.lathe([[r - 0.05, -0.12], [r + 0.012, -0.12], [r + 0.012, -0.108], [r, -0.106], [r, 0.106], [r + 0.012, 0.108], [r + 0.012, 0.12], [r - 0.05, 0.12], [r - 0.05, -0.12]], 44, 'z'))); // prettier-ignore
    p.add('steel', put(Kit.ring(r - 0.085, r - 0.05, 0.12, 'z', 36)), put(Kit.ring(0.045, 0.085, 0.13, 'z', 26)));
    p.add('rubber', put(Kit.ring(0.083, r - 0.084, 0.09, 'z', 30, 0)));
    p.add('bolt', put(Kit.cyl(0.044, 0.42, 'z', 14), Z - 0.08), put(Kit.hex(0.075, 0.06, 'z'), Z + 0.13));
  }
  const { x, y, r } = TENSIONER;
  // Base plate with the fork that rests on the engine, the coil spring and the pointer
  p.add('zinc', Kit.at(Kit.cyl(r - 0.03, 0.03, 'z', 36), x, y, Z - 0.145), Kit.at(Kit.box(0.1, 0.24, 0.025, 0.004), x - 0.12, y + 0.3, Z - 0.145, 0, 0, 0.3)); // prettier-ignore
  p.add('satin', Kit.at(Kit.torus(r - 0.07, 0.016, 'z', 36, 6), x, y, Z - 0.12));
  p.add('zinc', Kit.at(Kit.box(0.04, 0.16, 0.012, 0.002), x + 0.06, y + 0.1, Z + 0.105, 0, 0, -0.5));
  p.add('yellow', Kit.at(Kit.box(0.02, 0.05, 0.014, 0.002), x + 0.1, y + 0.17, Z + 0.107, 0, 0, -0.5));
  p.anchors.push([x, y, Z + 0.1], [IDLER.x, IDLER.y, Z + 0.1]);
}

export const intakeadjuster = (p: Part, moving: TsiMoving): void => adjuster(p, moving, 1);
export const exhaustadjuster = (p: Part, moving: TsiMoving): void => adjuster(p, moving, -1);

/** Oil pressure turns the vanes, and so the camshaft, inside the toothed wheel. */
function adjuster(p: Part, moving: TsiMoving, side: Side): void {
  const [x, y] = camCenter(side);
  const spin = turning(moving, p.addGroup(x, y), 0.5);
  const put = (g: ReturnType<typeof Kit.cyl>, z = Z) => Kit.at(g, 0, 0, z);
  p.mesh('satin', [put(toothedWheel(LOOP, side > 0 ? WHEEL.intake : WHEEL.exhaust, WIDTH, 0.42))], spin);
  p.mesh('steel', [put(Kit.ring(0.12, 0.425, 0.03, 'z', 48), Z - 0.08)], spin);
  // Front plate, turned on a lathe, with five bolts
  p.mesh('satin', [put(Kit.lathe([[0.13, 0], [0.43, 0], [0.43, 0.05], [0.41, 0.065], [0.2, 0.065], [0.18, 0.05], [0.13, 0.05]], 48, 'z'), Z + 0.055)], spin); // prettier-ignore
  p.mesh('bolt', Kit.circle(5, 0.34, side * 0.3).map(([dx, dy]) => Kit.at(Kit.hex(0.034, 0.03, 'z'), dx, dy, Z + 0.135)), spin); // prettier-ignore
  p.mesh('zinc', [put(Kit.ring(0.13, 0.17, 0.03, 'z', 28), Z + 0.1), put(Kit.hex(0.105, 0.07, 'z'), Z + 0.13)], spin);
  // Only the exhaust side has a spring, which turns the adjuster back
  if (side < 0)
    p.mesh(
      'steel',
      [0.23, 0.265, 0.3].map((r) => put(Kit.torus(r, 0.01, 'z', 40, 5), Z + 0.128)),
      spin,
    );
  p.mesh('dark', [Kit.at(Kit.cyl(0.018, 0.006, 'z', 10, 0), 0, 0.49, Z + WIDTH / 2)], spin);
  p.anchors.push([x, y, Z + 0.15]);
}

/** Around the camshaft wheels above, and around the crankshaft and the rollers below. */
const UPPER: Vec3[] = [...SIDES.map((side): Vec3 => [...camCenter(side), 0.64]), [0.35, 2.3, 0.4], [-0.48, 2.2, 0.46]];
const LOWER: Vec3[] = [[0, 0, 0.42], [IDLER.x, IDLER.y, 0.27], [TENSIONER.x, TENSIONER.y, 0.36], [0.4, 2.42, 0.36], [-0.5, 2.42, 0.47]]; // prettier-ignore

/** Cut an outline at a height. */
const cut = (outline: readonly Vec2[], from: number, to: number): Vec2[] => {
  const inside = ([, y]: Vec2) => y >= from && y <= to;
  return outline.flatMap((a, i) => {
    const b = outline[(i + 1) % outline.length];
    const points: Vec2[] = inside(a) ? [a] : [];
    const crossings = [from, to]
      .filter((y) => (a[1] - y) * (b[1] - y) < 0)
      .map((y): Vec2 => [a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]), y]);
    return [...points, ...crossings.toSorted((m, n) => (m[1] - n[1]) * Math.sign(b[1] - a[1]))];
  });
};

function cover(p: Part, finish: 'plastic' | 'black', around: readonly Vec3[], from: number, to: number, hole: boolean) {
  const outer = cut(Kit.hull(around, 0.03).filter((_, i) => i % 2 === 0), from, to); // prettier-ignore
  const inner = cut(Kit.hull(around).filter((_, i) => i % 2 === 0), from, to); // prettier-ignore
  const depth = COVER_Z - BACK;
  p.add(finish, Kit.at(Kit.ext(Kit.poly([...outer, outer[0], inner[0], ...inner.slice(1).toReversed(), inner[0]]), depth - 0.02, { bevel: 0 }), 0, 0, (BACK + COVER_Z - 0.02) / 2)); // prettier-ignore
  const face = Kit.poly(outer);
  if (hole) Kit.hole(face, 0, 0, 0.235);
  p.add(finish, Kit.at(Kit.ext(face, 0.035, { bevel: 0.012, curve: 20 }), 0, 0, COVER_Z - 0.018));
  return outer;
}

/** Cover of plastic over both camshaft wheels. */
export function uppercover(p: Part): void {
  cover(p, 'plastic', UPPER, JOINT, 9, false);
  for (const side of SIDES) {
    const [x, y] = camCenter(side);
    p.add('plastic', Kit.at(Kit.cyl(0.4, 0.04, 'z', 44, 0.015), x, y, COVER_Z + 0.012), Kit.at(Kit.ring(0.2, 0.24, 0.03, 'z', 36), x, y, COVER_Z + 0.04)); // prettier-ignore
    for (let i = 0; i < 6; i++) p.add('plastic', Kit.at(Kit.box(0.17, 0.018, 0.022, 0.004), x + Math.cos(i * 1.047) * 0.3, y + Math.sin(i * 1.047) * 0.3, COVER_Z + 0.036, 0, 0, i * 1.047)); // prettier-ignore
  }
  for (const [x, y] of [
    [-1.36, 3.0],
    [1.22, 3.0],
    [-0.07, 3.93],
    [-1.2, 3.8],
    [1.06, 3.85],
  ]) {
    // prettier-ignore
    p.add('plastic', Kit.at(Kit.cyl(0.06, COVER_Z - BACK, 'z', 16), x, y, (COVER_Z + BACK) / 2));
    p.add('zinc', Kit.boltsOn([[x, y]], COVER_Z, 1, 0.03));
  }
  // Sticker with the tolerances of the crankshaft and the camshafts
  p.label(['TOLERANCES', '▮▯▮▮▯▮▯▯▮'], 0.5, 0.2, [-0.07, 2.72, COVER_Z + 0.001, 0, 0, 0], { color: '#14171c', background: '#e4e7ea', metalness: 0, roughness: 0.5 }); // prettier-ignore
  p.anchors.push([0, 3.3, COVER_Z]);
}

/** Cover over the belt down to the crankshaft. */
export function lowercover(p: Part): void {
  cover(p, 'black', LOWER, -0.36, JOINT - 0.01, true);
  p.add('black', Kit.at(Kit.ring(0.235, 0.27, 0.05, 'z', 36), 0, 0, COVER_Z + 0.005));
  for (const [y, w, x] of [[0.6, 0.72, 0.05], [1.0, 0.86, 0.04], [1.75, 1.1, -0.1], [2.1, 1.15, -0.1]]) p.add('black', Kit.at(Kit.box(w, 0.03, 0.03, 0.008), x, y, COVER_Z + 0.008)); // prettier-ignore
  for (const [x, y] of [
    [-0.62, 0.5],
    [0.66, 0.6],
    [-1.02, 1.6],
    [0.88, 1.7],
    [-0.47, -0.2],
    [0.47, -0.2],
  ]) {
    // prettier-ignore
    p.add('black', Kit.at(Kit.cyl(0.055, COVER_Z - BACK, 'z', 16), x, y, (COVER_Z + BACK) / 2));
    p.add('zinc', Kit.boltsOn([[x, y]], COVER_Z, 1, 0.028));
  }
  p.anchors.push([0, 0.9, COVER_Z]);
}

/** Aluminum bracket in front of the covers. The engine hangs on it on this side of the car. */
export function mount(p: Part): void {
  const z = COVER_Z + 0.17;
  const s = new Shape();
  for (const [i, [x, y]] of ([[0.28, 0.98], [0.98, 0.98], [1.02, 1.3], [0.96, 1.9], [1.08, 2.34], [0.74, 2.5], [0.42, 2.42], [0.36, 1.9], [0.22, 1.3]] as const).entries()) s[i ? 'lineTo' : 'moveTo'](x, y); // prettier-ignore
  for (const [x, y, r] of [
    [0.62, 1.32, 0.13],
    [0.66, 1.72, 0.1],
  ])
    Kit.hole(s, x, y, r);
  p.add('alu', Kit.at(Kit.ext(s, 0.16, { bevel: 0.025, round: 2 }), 0, 0, z));
  p.add('alu', Kit.at(Kit.box(0.7, 0.14, 0.42, 0.03), 0.74, 2.46, z + 0.1), Kit.at(Kit.box(0.05, 1.1, 0.12, 0.015), 0.94, 1.6, z + 0.1), Kit.at(Kit.box(0.05, 1.1, 0.12, 0.015), 0.34, 1.6, z + 0.1)); // prettier-ignore
  for (const [x, y] of [
    [0.4, 1.1],
    [0.9, 1.1],
    [0.82, 1.98],
  ]) {
    // prettier-ignore
    p.add('zinc', Kit.boltsOn([[x, y]], z + 0.08, 1, 0.055));
    p.add('steel', Kit.at(Kit.cyl(0.042, 0.62, 'z', 14), x, y, z - 0.36));
  }
  for (const x of [0.52, 0.96]) p.add('zinc', Kit.at(Kit.cyl(0.042, 0.3, 'y', 14), x, 2.66, z + 0.16), Kit.at(Kit.hex(0.07, 0.06), x, 2.66, z + 0.16)); // prettier-ignore
  p.anchors.push([0.66, 1.72, z]);
}
