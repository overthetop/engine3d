import { type Group, Matrix4, Path, Shape } from 'three';
import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims, PLUG } from '../dims';
import { camCenter, CAM_BEARINGS, COVER_Y, FLOOR_Y, HALF, HEAD_W, PORT_IN, PORT_OUT, rowOf, type Side, SIDES, valveFrame } from '../shapes'; // prettier-ignore

const LEAN = dims.tiltDeg * RAD;
/** Studs of the exhaust manifold, as height from the middle of the ports, and z. */
export const STUDS = [0, 0.9, -0.9, 1.72, -1.72].flatMap((z) => [-0.2, 0.2].map((dy) => [dy, z] as const));

/** Cylinder head of aluminum and silicon. The injectors stand in the middle, and the spark plugs lean beside them. */
export function head(p: Part): void {
  const y0 = dims.headY;
  const inside = p.addHidden();
  const slab = Kit.rect(1.48, HALF * 2, 0.08);
  for (const z of dims.bores) Kit.hole(slab, 0, z, dims.boreR);
  p.add('deck', Kit.plan(slab, y0, y0 + 0.02, { bevel: 0, curve: 9 }));
  p.add('alu', Kit.plan(slab, y0 + 0.02, 2.31, { bevel: 0, curve: 9 }));
  p.add('alu', Kit.loft([{ y: 2.31, w: 1.48, d: HALF * 2, r: 0.08 }, { y: 2.46, w: 1.52, d: HALF * 2, r: 0.08 }, { y: FLOOR_Y - 0.1, w: HEAD_W * 2, d: HALF * 2, r: 0.08 }, { y: FLOOR_Y, w: HEAD_W * 2, d: HALF * 2, r: 0.08 }])); // prettier-ignore
  const wall = Kit.rect(HEAD_W * 2, HALF * 2, 0.08);
  wall.holes.push(Kit.rectPath(HEAD_W * 2 - 0.13, HALF * 2 - 0.14, 0.05));
  p.add('alu', Kit.plan(wall, FLOOR_Y - 0.01, COVER_Y - 0.02, { bevel: 0.008 }));
  p.add('deck', Kit.plan(wall, COVER_Y - 0.02, COVER_Y, { bevel: 0 }));
  for (const z of dims.bores) {
    // Shafts for the injector and for the spark plug with its coil
    p.add('alu', Kit.at(Kit.ring(0.1, 0.125, COVER_Y - FLOOR_Y, 'y', 18), 0, (COVER_Y + FLOOR_Y) / 2, z));
    p.add('alu', Kit.aim(Kit.ring(0.1, 0.122, 0.78, 'y', 18), [PLUG.tip[0] + PLUG.up[0] * 1.16, PLUG.tip[1] + PLUG.up[1] * 1.16, z], [...PLUG.up, 0])); // prettier-ignore
    for (const side of SIDES) chamber(p, inside, side, z);
  }
  for (const side of SIDES) saddles(p, inside, side);
  intakeSide(p);
  exhaustSide(p);
  p.anchors.push(...dims.bores.map((z) => [0, y0, z] as const));
}

/** One half of a chamber's roof with its two valve seats, and the guides above it. */
function chamber(p: Part, inside: Group, side: Side, z: number): void {
  const { x, r, z: apart } = rowOf(side);
  const roof = new Shape();
  roof.absellipse(0, 0, dims.boreR / Math.cos(LEAN), dims.boreR, -Math.PI / 2, Math.PI / 2, false, 0);
  for (const s of [-1, 1]) {
    const seat = new Path();
    seat.absarc(x / Math.cos(LEAN), s * apart, r - 0.002, 0, Math.PI * 2, true);
    roof.holes.push(seat);
  }
  const plate = Kit.at(Kit.ext(roof, 0.03, { bevel: 0, curve: 8 }), 0, 0.015, 0, -Math.PI / 2);
  const place = valveFrame(side, z).multiply(new Matrix4().makeTranslation(-x / Math.cos(LEAN), 0, 0));
  p.mesh('bowl', [plate.applyMatrix4(place)], inside);
  for (const s of [-1, 1]) {
    const frame = valveFrame(side, z + s * apart);
    const put = (g: ReturnType<typeof Kit.cyl>) => g.applyMatrix4(frame);
    p.mesh('alu', [put(Kit.at(Kit.cyl(0.14, 0.12, 'y', 14, 0), 0, 0.49, 0))], inside);
    p.mesh('bronze', [put(Kit.at(Kit.ring(0.031, 0.05, 0.16, 'y', 12), 0, 0.5, 0))], inside);
  }
}

/** Lower halves of the camshaft bearings. The cover carries the upper ones. */
function saddles(p: Part, inside: Group, side: Side): void {
  const [x, y] = camCenter(side);
  for (const z of CAM_BEARINGS) {
    const s = Kit.poly([[-0.17, FLOOR_Y - y], [0.17, FLOOR_Y - y], [0.17, 0], [0.122, 0]]); // prettier-ignore
    s.absarc(0, 0, 0.122, 0, -Math.PI, true);
    s.lineTo(-0.17, 0);
    p.mesh('alu', [Kit.at(Kit.ext(s, 0.085, { bevel: 0.008, curve: 6 }), x, y, z)], inside);
  }
}

/** Dark half of the opening around the rear end of a camshaft. */
export function halfDisc(from: number) {
  const s = new Shape();
  s.absarc(0, 0, 0.2, from, from + Math.PI, false);
  return Kit.ext(s, 0.004, { bevel: 0, curve: 9 });
}

function intakeSide(p: Part): void {
  const [x, y] = PORT_IN;
  const flange = Kit.rect(3.56, 0.46, 0.1);
  for (const z of dims.bores) flange.holes.push(Kit.rectPath(0.5, 0.27, 0.12, -z, 0));
  p.add('alu', Kit.at(Kit.ext(flange, 0.06, { bevel: 0.01, curve: 6 }).rotateY(Math.PI / 2), x + 0.02, y, 0));
  for (const z of dims.bores) p.add('dark', Kit.at(Kit.box(0.008, 0.27, 0.5, 0), x + 0.006, y, z));
  // Ribs below the ports
  for (const z of [1.72, 0.9, 0, -0.9, -1.72]) p.add('alu', Kit.at(Kit.box(0.2, 0.3, 0.045, 0.012), 0.8, 2.47, z));
  // Lug for the temperature sensor, and a lifting eye
  p.add('alu', Kit.at(Kit.box(0.07, 0.2, 0.22, 0.02), HEAD_W, 3.2, -1.72));
  const eye = Kit.rect(0.22, 0.4, 0.1);
  Kit.hole(eye, 0, 0.11, 0.055);
  p.add('zinc', Kit.at(Kit.ext(eye, 0.04).rotateY(Math.PI / 2), HEAD_W + 0.03, 3.3, 1.68));
  p.add('bolt', Kit.boltAt(0.035, 0.05, HEAD_W + 0.05, 3.16, 1.68, 0, 0, -Math.PI / 2));
  // Openings behind the camshafts, for the two pumps
  for (const side of SIDES) p.add('dark', Kit.at(halfDisc(Math.PI), ...camCenter(side), -HALF - 0.002));
  // Rear end, with the round plugs of the casting
  for (const [dx, dy] of [[-0.42, 2.62], [0.32, 2.62]]) p.add('satin', Kit.at(Kit.lathe([[0, 0], [0.12, 0], [0.12, 0.03], [0.1, 0.03], [0.08, 0.01], [0, 0.01]], 18, 'z'), dx, dy, -HALF, 0, Math.PI)); // prettier-ignore
}

/** Four round ports in one long flange, with the studs for the manifold. */
function exhaustSide(p: Part): void {
  const [x, y] = PORT_OUT;
  const flange = Kit.rect(3.64, 0.56, 0.14);
  for (const z of dims.bores) Kit.hole(flange, -z, 0, 0.145);
  p.add('alu', Kit.at(Kit.box(0.2, 0.5, 3.56, 0.03), x + 0.12, y, 0));
  p.add('deck', Kit.at(Kit.ext(flange, 0.05, { bevel: 0.006, curve: 8 }).rotateY(Math.PI / 2), x + 0.025, y, 0));
  for (const z of dims.bores) p.add('dark', Kit.at(Kit.cyl(0.145, 0.01, 'x', 20, 0), x + 0.008, y, z));
  for (const [dy, z] of STUDS) p.add('zinc', Kit.at(Kit.cyl(0.024, 0.2, 'x', 10), x - 0.06, y + dy, z));
  // Core plugs of the coolant jacket
  for (const z of [-0.9, 0, 0.9]) p.add('satin', Kit.at(Kit.lathe([[0, 0], [0.09, 0], [0.09, 0.03], [0.07, 0.03], [0.06, 0.01], [0, 0.01]], 16, 'x'), -HEAD_W - 0.002, 3.1, z, 0, Math.PI)); // prettier-ignore
  p.add('alu', Kit.at(Kit.box(0.035, 0.05, HALF * 2 - 0.1), -HEAD_W - 0.005, 3.3, 0));
}
