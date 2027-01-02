/* The timing drive: toothed belt, wheels, rollers and covers, and the engine mount in front of them. */
import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { beltBand, toothedWheel } from '../../../modeling/toothed-belt';
import { turning } from '../../../motion/wheels';
import type { Vec2, Vec3 } from '../../../types';
import { COOLANT_PUMP, HP_PUMP, IDLERS, rollerRatio, TENSIONER, TIMING, WHEEL } from '../drives';
import type { DieselMoving } from '../moving';
import { camCenter, HALF } from '../shapes';

/** Joint of the two covers, and the plane of their front. */
const JOINT = 2.36;
const COVER_Z = 2.47;
const BACK = HALF + 0.215;
const { z: Z, width: WIDTH, loop: LOOP } = TIMING;

export function timingbelt(p: Part, moving: DieselMoving): void {
  moving.timingTeeth = beltBand(p, LOOP, Z, WIDTH);
  p.anchors.push([0.5, 1.2, Z], [-0.1, 1.6, Z]);
}

/** Toothed wheel that is pressed onto the crankshaft. A rim on the engine side keeps the belt on it. */
export function crankwheel(p: Part, moving: DieselMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  p.mesh('satin', [Kit.at(toothedWheel(LOOP, WHEEL.crank, WIDTH + 0.02, 0.172), 0, 0, Z)], spin);
  p.mesh('zinc', [Kit.at(Kit.ring(0.172, 0.34, 0.014, 'z', 44, 0.003), 0, 0, Z - WIDTH / 2 - 0.018)], spin);
  p.anchors.push([0, 0, Z + 0.1]);
}

/** Large wheel on the exhaust camshaft, with holes that save weight, on a hub with long holes for its three bolts. */
export function camwheel(p: Part, moving: DieselMoving): void {
  const [x, y] = camCenter(-1);
  const spin = turning(moving, p.addGroup(x, y), 0.5);
  const disc = Kit.poly(Kit.circle(64, 0.56));
  Kit.hole(disc, 0, 0, 0.1);
  for (const [dx, dy] of Kit.circle(10, 0.4)) Kit.hole(disc, dx, dy, 0.075);
  p.mesh('satin', [Kit.at(toothedWheel(LOOP, WHEEL.cam, WIDTH, 0.53), 0, 0, Z), Kit.at(Kit.ext(disc, 0.07, { bevel: 0.01, curve: 9 }), 0, 0, Z)], spin); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.lathe([[0, -0.2], [0.12, -0.2], [0.12, -0.05], [0.24, -0.05], [0.24, 0.05], [0.14, 0.07], [0, 0.07]], 36, 'z'), 0, 0, Z + 0.01)], spin); // prettier-ignore
  p.mesh('bolt', [Kit.at(Kit.hex(0.085, 0.07, 'z'), 0, 0, Z + 0.1), ...Kit.circle(3, 0.19, 0.5).map(([dx, dy]) => Kit.at(Kit.hex(0.034, 0.035, 'z'), dx, dy, Z + 0.07))], spin); // prettier-ignore
  p.anchors.push([x, y, Z + 0.1]);
}

/** Wheel of the high-pressure pump, on a cone of its shaft. */
export function pumpwheel(p: Part, moving: DieselMoving): void {
  const [x, y] = HP_PUMP;
  const spin = turning(moving, p.addGroup(x, y), 1);
  p.mesh('satin', [Kit.at(toothedWheel(LOOP, WHEEL.pump, WIDTH, 0.235), 0, 0, Z)], spin);
  const disc = Kit.poly(Kit.circle(40, 0.245));
  for (const [dx, dy] of Kit.circle(3, 0.16)) Kit.hole(disc, dx, dy, 0.045);
  p.mesh('satin', [Kit.at(Kit.ext(disc, 0.07, { bevel: 0.008, curve: 8 }), 0, 0, Z)], spin);
  p.mesh('zinc', [Kit.at(Kit.hex(0.085, 0.08, 'z'), 0, 0, Z + 0.07), Kit.at(Kit.cyl(0.05, 0.14, 'z', 16), 0, 0, Z + 0.06)], spin); // prettier-ignore
  p.anchors.push([x, y, Z + 0.1]);
}

/** A smooth roller on the back of the belt, with its bearing and the bolt through it. */
function roller(
  p: Part,
  moving: DieselMoving,
  { x, y, r }: { x: number; y: number; r: number },
  finish: 'black' | 'satin',
) {
  const spin = turning(moving, p.addGroup(x, y), rollerRatio(r));
  const put = (g: ReturnType<typeof Kit.cyl>, z = Z) => Kit.at(g, 0, 0, z);
  p.mesh(finish, [put(Kit.lathe([[r - 0.045, -0.13], [r, -0.13], [r, 0.13], [r - 0.045, 0.13], [r - 0.045, -0.13]], 40, 'z'))], spin); // prettier-ignore
  p.mesh('steel', [put(Kit.ring(r - 0.07, r - 0.045, 0.15, 'z', 32))], spin);
  p.add('steel', Kit.at(Kit.ring(0.045, 0.08, 0.16, 'z', 24), x, y, Z));
  p.add('rubber', Kit.at(Kit.ring(0.078, r - 0.069, 0.12, 'z', 28, 0), x, y, Z));
  p.add('bolt', Kit.at(Kit.cyl(0.044, 0.5, 'z', 14), x, y, Z - 0.1), Kit.at(Kit.hex(0.07, 0.06, 'z'), x, y, Z + 0.12));
  p.anchors.push([x, y, Z + 0.1]);
}

/** Roller that a spring presses on the belt. A pointer shows whether it stands in the middle of its range. */
export function belttensioner(p: Part, moving: DieselMoving): void {
  const { x, y, r } = TENSIONER;
  roller(p, moving, TENSIONER, 'black');
  p.add('zinc', Kit.at(Kit.cyl(r - 0.03, 0.03, 'z', 36), x, y, Z - 0.155), Kit.at(Kit.box(0.1, 0.24, 0.025, 0.004), x - 0.14, y - 0.27, Z - 0.155, 0, 0, -0.4)); // prettier-ignore
  p.add('satin', Kit.at(Kit.torus(r - 0.08, 0.014, 'z', 36, 6), x, y, Z - 0.135));
  p.add('zinc', Kit.at(Kit.cyl(0.1, 0.016, 'z', 26), x, y, Z + 0.085), Kit.at(Kit.box(0.035, 0.16, 0.012, 0.002), x - 0.07, y + 0.13, Z + 0.09, 0, 0, 0.5)); // prettier-ignore
  p.add('yellow', Kit.at(Kit.box(0.02, 0.05, 0.014, 0.002), x - 0.1, y + 0.19, Z + 0.092, 0, 0, 0.5));
}

/** Two plain rollers that lead the belt further around its wheels. */
export function idlers(p: Part, moving: DieselMoving): void {
  for (const place of IDLERS) roller(p, moving, place, 'satin');
  for (const { x, y } of IDLERS) p.add('diecast', Kit.at(Kit.cyl(0.075, 0.2, 'z', 20), x, y, Z - 0.24));
}

/** Around the wheels above, and around those below. */
const UPPER: Vec3[] = [[...camCenter(-1), 0.68], [...HP_PUMP, 0.4], [IDLERS[1].x, IDLERS[1].y + 0.06, 0.26], [-0.45, 2.3, 0.36], [1.36, 2.4, 0.4]]; // prettier-ignore
const LOWER: Vec3[] = [[0, 0, 0.43], [COOLANT_PUMP.x, COOLANT_PUMP.y, 0.34], [IDLERS[0].x, IDLERS[0].y, 0.27], [1.36, 2.4, 0.37], [-0.45, 2.4, 0.33]]; // prettier-ignore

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

/** Start an outline at the end of its cut, so that the first and the last point are the two ends of the wall. */
const opened = (outline: readonly Vec2[]): readonly Vec2[] => {
  const level = (i: number) => outline[(i + outline.length) % outline.length][1];
  const start = outline.findIndex(([, y], i) => Math.abs(y - level(i - 1)) < 1e-6);
  return [...outline.slice(start), ...outline.slice(0, start)];
};

function cover(p: Part, around: readonly Vec3[], from: number, to: number, hole: boolean) {
  const outer = cut(Kit.hull(around, 0.03).filter((_, i) => i % 2 === 0), from, to); // prettier-ignore
  const inner = cut(Kit.hull(around).filter((_, i) => i % 2 === 0), from, to); // prettier-ignore
  const depth = COVER_Z - BACK;
  p.add('plastic', Kit.at(Kit.ext(Kit.poly([...opened(outer), ...opened(inner).toReversed()]), depth - 0.02, { bevel: 0 }), 0, 0, (BACK + COVER_Z - 0.02) / 2)); // prettier-ignore
  const face = Kit.poly(outer);
  if (hole) Kit.hole(face, 0, 0, 0.235);
  p.add('plastic', Kit.at(Kit.ext(face, 0.035, { bevel: 0.012, curve: 20 }), 0, 0, COVER_Z - 0.018));
}

const towers = (p: Part, places: readonly Vec2[]) => {
  for (const [x, y] of places) p.add('plastic', Kit.at(Kit.cyl(0.055, COVER_Z - BACK, 'z', 16), x, y, (COVER_Z + BACK) / 2)); // prettier-ignore
  p.add('zinc', Kit.boltsOn(places, COVER_Z, 1, 0.03));
};

/** Cover over the wheels of the camshaft and the high-pressure pump. */
export function uppercover(p: Part): void {
  cover(p, UPPER, JOINT, 9, false);
  const [x, y] = camCenter(-1);
  p.add('plastic', Kit.at(Kit.cyl(0.52, 0.03, 'z', 48, 0.012), x, y, COVER_Z + 0.01), Kit.at(Kit.ring(0.24, 0.28, 0.02, 'z', 36), x, y, COVER_Z + 0.03)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(8, 0.4)) p.add('plastic', Kit.at(Kit.box(0.2, 0.018, 0.02, 0.004), x + dx, y + dy, COVER_Z + 0.03, 0, 0, Math.atan2(dy, dx))); // prettier-ignore
  p.add('plastic', Kit.at(Kit.cyl(0.3, 0.03, 'z', 40, 0.012), ...HP_PUMP, COVER_Z + 0.01));
  for (let i = 0; i < 4; i++) p.add('plastic', Kit.at(Kit.box(1.4 - i * 0.16, 0.025, 0.025, 0.006), 0.42 + i * 0.05, 2.5 + i * 0.2, COVER_Z + 0.008)); // prettier-ignore
  towers(p, [[-0.98, 3.2], [1.78, 2.9], [0.3, 4.27], [-0.85, 4.2], [1.3, 3.5]]); // prettier-ignore
  p.anchors.push([0.4, 3.0, COVER_Z]);
}

/** Cover over the belt down to the crankshaft. It can only come off after the pulley. */
export function lowercover(p: Part): void {
  cover(p, LOWER, -9, JOINT - 0.01, true);
  p.add('plastic', Kit.at(Kit.ring(0.235, 0.27, 0.05, 'z', 36), 0, 0, COVER_Z + 0.005));
  for (const [y, w, x] of [[0.6, 0.9, 0.02], [0.95, 1.1, 0.1], [1.9, 1.9, 0.42], [2.15, 2.0, 0.45]]) p.add('plastic', Kit.at(Kit.box(w, 0.03, 0.03, 0.008), x, y, COVER_Z + 0.008)); // prettier-ignore
  towers(p, [[-0.56, 0.4], [0.6, 0.45], [-0.78, 1.6], [1.5, 1.9], [-0.44, -0.24], [0.44, -0.24]]); // prettier-ignore
  p.anchors.push([0.2, 1.5, COVER_Z]);
}

/** Aluminum bracket in front of the covers. The engine hangs on it on this side of the car. */
export function mount(p: Part): void {
  const z = COVER_Z + 0.13;
  const s = new Shape();
  for (const [i, [x, y]] of ([[-0.62, 1.34], [0.18, 1.34], [0.26, 1.7], [0.2, 2.2], [0.34, 2.62], [0.02, 2.86], [-0.42, 2.86], [-0.74, 2.62], [-0.64, 2.1]] as const).entries()) s[i ? 'lineTo' : 'moveTo'](x, y); // prettier-ignore
  for (const [x, y, r] of [[-0.2, 1.74, 0.14], [-0.22, 2.14, 0.11]]) Kit.hole(s, x, y, r); // prettier-ignore
  p.add('alu', Kit.at(Kit.ext(s, 0.14, { bevel: 0.025, round: 2 }), 0, 0, z));
  p.add('alu', Kit.at(Kit.box(0.8, 0.13, 0.4, 0.03), -0.2, 2.8, z + 0.1));
  for (const x of [-0.56, 0.16]) p.add('alu', Kit.at(Kit.box(0.05, 1.3, 0.12, 0.015), x, 2.06, z + 0.08));
  const bolts: Vec2[] = [[-0.5, 1.46], [0.06, 1.46], [-0.52, 2.44], [0.1, 2.44]]; // prettier-ignore
  p.add('zinc', Kit.boltsOn(bolts, z + 0.07, 1, 0.055));
  for (const [x, y] of bolts) p.add('steel', Kit.at(Kit.cyl(0.042, 0.6, 'z', 14), x, y, z - 0.34));
  for (const x of [-0.46, 0.06]) p.add('zinc', Kit.at(Kit.cyl(0.042, 0.3, 'y', 14), x, 2.96, z + 0.16), Kit.at(Kit.hex(0.07, 0.06), x, 2.95, z + 0.16)); // prettier-ignore
  p.anchors.push([-0.2, 2.4, z]);
}
