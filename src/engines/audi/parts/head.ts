import { type Group, Matrix4, Path, Shape } from 'three';
import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { camCenter, CAM_BEARINGS, COVER_Y, ductPath, FLOOR_Y, HALF, HEAD_W, PORT_IN, PORT_OUT, rowOf, type Side, SIDES, valveFrame } from '../shapes'; // prettier-ignore

const LEAN = dims.tiltDeg * RAD;
/** Openings in the one exhaust flange, one above the other. */
const OPENINGS = [-0.13, 0.13];

/** Cylinder head with the exhaust manifold cast into it: all four ports end in one flange. */
export function head(p: Part): void {
  const y0 = dims.headY;
  const inside = p.addHidden();
  const slab = Kit.rect(1.32, HALF * 2, 0.08);
  for (const z of dims.bores) Kit.hole(slab, 0, z, dims.boreR);
  p.add('deck', Kit.plan(slab, y0, y0 + 0.02, { bevel: 0, curve: 12 }));
  p.add('alu', Kit.plan(slab, y0 + 0.02, 2.31, { bevel: 0, curve: 12 }));
  p.add('alu', Kit.loft([{ y: 2.31, w: 1.32, d: HALF * 2, r: 0.08 }, { y: 2.46, w: 1.36, d: HALF * 2, r: 0.08 }, { y: FLOOR_Y - 0.1, w: HEAD_W * 2, d: HALF * 2, r: 0.08 }, { y: FLOOR_Y, w: HEAD_W * 2, d: HALF * 2, r: 0.08 }])); // prettier-ignore
  const wall = Kit.rect(HEAD_W * 2, HALF * 2, 0.08);
  wall.holes.push(Kit.rectPath(HEAD_W * 2 - 0.13, HALF * 2 - 0.14, 0.05));
  p.add('alu', Kit.plan(wall, FLOOR_Y - 0.01, COVER_Y - 0.02, { bevel: 0.008 }));
  p.add('deck', Kit.plan(wall, COVER_Y - 0.02, COVER_Y, { bevel: 0 }));
  for (const z of dims.bores) {
    p.add('satin', Kit.at(Kit.ring(0.085, 0.102, COVER_Y + 0.24 - FLOOR_Y, 'y', 20), 0, (COVER_Y + 0.24 + FLOOR_Y) / 2, z)); // prettier-ignore
    for (const side of SIDES) chamber(p, inside, side, z);
  }
  for (const side of SIDES) saddles(p, inside, side);
  intakeSide(p);
  manifold(p);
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
  const plate = Kit.at(Kit.ext(roof, 0.03, { bevel: 0, curve: 10 }), 0, 0.015, 0, -Math.PI / 2);
  const place = valveFrame(side, z).multiply(new Matrix4().makeTranslation(-x / Math.cos(LEAN), 0, 0));
  p.mesh('bowl', [plate.applyMatrix4(place)], inside);
  for (const s of [-1, 1]) {
    const frame = valveFrame(side, z + s * apart);
    const put = (g: ReturnType<typeof Kit.cyl>) => g.applyMatrix4(frame);
    p.mesh('satin', [put(Kit.at(Kit.ring(r - 0.03, r + 0.006, 0.05, 'y', 20, 0), 0, 0.03, 0))], inside);
    p.mesh('alu', [put(Kit.at(Kit.cyl(0.14, 0.12, 'y', 16, 0), 0, 0.49, 0))], inside);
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
  return Kit.ext(s, 0.004, { bevel: 0, curve: 12 });
}

function intakeSide(p: Part): void {
  const [x, y] = PORT_IN;
  const flange = Kit.rect(3.5, 0.5, 0.1);
  for (const z of dims.bores) flange.holes.push(Kit.rectPath(0.44, 0.3, 0.13, -z, 0));
  p.add('alu', Kit.at(Kit.ext(flange, 0.06, { bevel: 0.01, curve: 6 }).rotateY(Math.PI / 2), x + 0.02, y, 0));
  for (const z of dims.bores) {
    p.add('dark', Kit.at(Kit.box(0.008, 0.3, 0.44, 0), x + 0.006, y, z));
    // Lug that holds the injector, which enters between the two intake valves
    const lug = Kit.at(Kit.cyl(0.125, 0.3, 'y', 20), 0, 0, 0);
    p.add('alu', Kit.aim(lug, [0.68, 2.37, z], [0.956, 0.292, 0]));
    p.add('alu', Kit.at(Kit.box(0.1, 0.3, 0.05, 0.012), 0.78, 2.6, z + 0.22));
  }
  // Coolant leaves for the rotary valve module at the rear
  p.add('alu', Kit.at(Kit.cyl(0.13, 0.12, 'x', 22), 0.78, 2.56, -1.68));
  // Lug for the temperature sensor, and a lifting eye
  p.add('alu', Kit.at(Kit.box(0.07, 0.2, 0.22, 0.02), HEAD_W, 3.46, -1.55));
  const eye = Kit.rect(0.22, 0.4, 0.1);
  Kit.hole(eye, 0, 0.11, 0.055);
  p.add('zinc', Kit.at(Kit.ext(eye, 0.04).rotateY(Math.PI / 2), HEAD_W + 0.03, 3.42, 1.68));
  p.add('bolt', Kit.boltAt(0.035, 0.05, HEAD_W + 0.05, 3.28, 1.68, 0, 0, -Math.PI / 2));
  // Opening at the rear of the exhaust camshaft, for the vacuum pump
  p.add('dark', Kit.at(halfDisc(Math.PI), ...camCenter(-1), -HALF - 0.002));
  // Rear end, with the round plugs of the casting
  for (const [dx, dy] of [[-0.42, 2.62], [0.32, 2.62]]) p.add('satin', Kit.at(Kit.lathe([[0, 0], [0.12, 0], [0.12, 0.03], [0.1, 0.03], [0.08, 0.01], [0, 0.01]], 22, 'z'), dx, dy, -HALF, 0, Math.PI)); // prettier-ignore
}

/** The exhaust ports of cylinders 1 and 4 join inside the casting, and so do those of 2 and 3. Coolant flows around them. */
function manifold(p: Part): void {
  const [x, y] = PORT_OUT;
  // The jacket swells in the middle, where the ducts meet
  const swell = (z: number, reach: number, h: number) => ({ y: z, w: reach, d: h, r: Math.min(reach, h) * 0.4, x: -HEAD_W + 0.12 - reach / 2, z: -y }); // prettier-ignore
  const jacket = Kit.loft([swell(-1.72, 0.12, 0.3), swell(-1.62, 0.18, 0.44), swell(-1.1, 0.24, 0.5), swell(-0.5, 0.34, 0.64), swell(-0.28, 0.38, 0.68), swell(0.28, 0.38, 0.68), swell(0.5, 0.34, 0.64), swell(1.1, 0.24, 0.5), swell(1.62, 0.18, 0.44), swell(1.72, 0.12, 0.3)], { seg: 6 }); // prettier-ignore
  p.add('alu', Kit.at(jacket, 0, 0, 0, Math.PI / 2));
  dims.bores.forEach((z, i) => {
    // The ducts show as ridges on the casting
    p.add('alu', Kit.tube(ductPath(i).slice(0, -1).map(([dx, dy, dz]) => [dx - 0.03, dy, dz] as const), Math.abs(z) > 1 ? 0.17 : 0.15, 24, 14)); // prettier-ignore
  });
  const flange = Kit.rect(0.62, 0.66, 0.16);
  for (const dy of OPENINGS) flange.holes.push(Kit.rectPath(0.3, 0.19, 0.09, 0, dy));
  p.add('alu', Kit.at(Kit.box(0.14, 0.62, 0.6, 0.03), x + 0.1, y, 0));
  p.add('deck', Kit.at(Kit.ext(flange, 0.05, { bevel: 0.006, curve: 8 }).rotateY(Math.PI / 2), x + 0.025, y, 0));
  for (const dy of OPENINGS) p.add('dark', Kit.at(Kit.box(0.01, 0.19, 0.3, 0), x + 0.008, y + dy, 0));
  for (const dz of [-0.24, 0.24]) for (const dy of [-0.26, 0.26]) p.add('zinc', Kit.at(Kit.cyl(0.024, 0.2, 'x', 10), x - 0.06, y + dy, dz)); // prettier-ignore
  // Core plugs of the coolant jacket
  for (const z of [-1.38, -0.86, 0.86, 1.38]) p.add('satin', Kit.at(Kit.lathe([[0, 0], [0.09, 0], [0.09, 0.03], [0.07, 0.03], [0.06, 0.01], [0, 0.01]], 20, 'x'), -HEAD_W - 0.02, 3.18, z, 0, Math.PI)); // prettier-ignore
  p.add('alu', Kit.at(Kit.box(0.035, 0.05, HALF * 2 - 0.1), -HEAD_W - 0.005, 3.36, 0));
}
