/* The cylinder head with its gasket and bolts, and the valves with what opens and closes them. */
import { type Group, Matrix4, Path, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { RAD } from '../../../math';
import { dims, FINGER } from '../dims';
import type { TsiMoving } from '../moving';
import { SPRING } from '../pose';
import { BOLT_X, ductPath, FLOOR_Y, fromValve, HALF, HEAD_MID, HEAD_W, HEAD_X, JOINT_Y, PLUG_X, PORT_IN, PORT_OUT, RIDGE_X, rowOf, type Side, SIDES, valveFrame } from '../shapes'; // prettier-ignore
import { BOLT_Z } from './block';

/** Steel gasket in layers, with a bead around each bore. */
export function gasket(p: Part): void {
  const { deckY, headY, boreR } = dims;
  const s = Kit.rect(1.3, HALF * 2 - 0.02, 0.08);
  for (const z of dims.bores) Kit.hole(s, 0, z, boreR + 0.012);
  for (const z of BOLT_Z) for (const x of [-BOLT_X, BOLT_X]) Kit.hole(s, x, z, 0.055);
  for (const z of dims.bores) for (const x of [-0.5, 0.5]) for (const dz of [-0.13, 0.13]) Kit.hole(s, x, z + dz, 0.03);
  p.add('blued', Kit.plan(s, deckY, headY, { bevel: 0, curve: 18 }));
  for (const z of dims.bores) p.add('steel', Kit.at(Kit.ring(boreR + 0.008, boreR + 0.03, headY - deckY + 0.003, 'y', 48, 0.002), 0, (headY + deckY) / 2, z)); // prettier-ignore
  p.add('blued', Kit.at(Kit.box(0.14, 0.008, 0.2, 0.002), 0.7, (headY + deckY) / 2, 1.3));
  p.anchors.push([0.6, headY, 1.6], [-0.6, headY, -1.6]);
}

/** Ten long bolts that press the head on the block. */
export function headbolts(p: Part): void {
  for (const z of BOLT_Z)
    for (const x of [-BOLT_X, BOLT_X]) {
      const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, x, FLOOR_Y, z);
      p.add('zinc', put(Kit.ring(0.045, 0.09, 0.018, 'y', 20)));
      p.add('bolt', put(Kit.lathe([[0, 0.009], [0.08, 0.009], [0.08, 0.03], [0.066, 0.04], [0.066, 0.11], [0.035, 0.11], [0.03, 0.06], [0, 0.06]], 12))); // prettier-ignore
      p.add('bolt', put(Kit.lathe([[0, -1.42], [0.038, -1.42], [0.042, -1.4], [0.042, -0.98], [0.036, -0.95], [0.036, 0.01], [0, 0.01]], 10))); // prettier-ignore
      for (let i = 0; i < 4; i++) p.add('steel', put(Kit.at(Kit.ring(0.036, 0.047, 0.02, 'y', 10, 0), 0, -1.36 + i * 0.08, 0))); // prettier-ignore
    }
  p.anchors.push([BOLT_X, FLOOR_Y, 1.6], [-BOLT_X, FLOOR_Y, -1.6]);
}

/** Aluminum head. The exhaust ports of all cylinders join inside the casting and leave through one flange. */
export function head(p: Part): void {
  const y0 = dims.headY;
  const inside = p.addHidden();
  const slab = Kit.rect(1.32, HALF * 2, 0.08);
  for (const z of dims.bores) Kit.hole(slab, 0, z, dims.boreR);
  p.add('deck', Kit.plan(slab, y0, y0 + 0.02, { bevel: 0, curve: 18 }));
  p.add('alu', Kit.plan(slab, y0 + 0.02, 2.22, { bevel: 0, curve: 18 }));
  const ring = (y: number, from: number, to: number) => ({ y, w: to - from, d: HALF * 2, r: 0.07, x: (from + to) / 2 });
  p.add('alu', Kit.loft([ring(2.22, -0.66, 0.66), ring(2.34, -0.72, 0.7), ring(2.46, -0.98, 0.9), ring(FLOOR_Y, HEAD_X.out, HEAD_X.in)])); // prettier-ignore
  const wall = Kit.rect(HEAD_W, HALF * 2, 0.08, HEAD_MID);
  wall.holes.push(Kit.rectPath(HEAD_W - 0.13, HALF * 2 - 0.13, 0.05, HEAD_MID));
  p.add('alu', Kit.plan(wall, FLOOR_Y - 0.01, JOINT_Y - 0.02, { bevel: 0.008 }));
  p.add('deck', Kit.plan(wall, JOINT_Y - 0.02, JOINT_Y, { bevel: 0 }));
  for (const z of dims.bores) {
    p.add('satin', Kit.at(Kit.ring(0.09, 0.108, JOINT_Y - FLOOR_Y, 'y', 22), PLUG_X, (JOINT_Y + FLOOR_Y) / 2, z));
    for (const side of SIDES) chamber(p, inside, side, z);
  }
  intakeSide(p);
  manifold(p);
  // Both ends: round plugs of the casting, and the openings for the coolant at the rear
  for (const dx of [-0.36, 0.3]) p.add('satin', Kit.at(Kit.lathe([[0, 0], [0.11, 0], [0.11, 0.03], [0.09, 0.03], [0.07, 0.01], [0, 0.01]], 22, 'z'), dx, 2.56, HALF)); // prettier-ignore
  for (const [dx, dy, r] of [[0.32, 2.62, 0.13], [0.02, 2.5, 0.09]]) p.add('dark', Kit.at(Kit.cyl(r, 0.01, 'z', 24, 0), dx, dy, -HALF - 0.003)); // prettier-ignore
  p.anchors.push(...dims.bores.map((z) => [0, y0, z] as const));
}

/** One half of a chamber's roof with its two valve seats, and the guides above it. */
function chamber(p: Part, inside: Group, side: Side, z: number): void {
  const { x, r, z: apart, tiltDeg } = rowOf(side);
  const lean = Math.cos(tiltDeg * RAD);
  // The halves meet beside the middle of the bore
  const ridge = side * RIDGE_X;
  const from = Math.acos(ridge / dims.boreR);
  const roof = new Shape();
  roof.absellipse(0, 0, dims.boreR / lean, dims.boreR, -from, from, false, 0);
  for (const s of [-1, 1]) {
    const seat = new Path();
    seat.absarc(x / lean, s * apart, r - 0.002, 0, Math.PI * 2, true);
    roof.holes.push(seat);
  }
  const plate = Kit.at(Kit.ext(roof, 0.03, { bevel: 0, curve: 14 }), 0, 0.015, 0, -Math.PI / 2);
  const place = valveFrame(side, z).multiply(new Matrix4().makeTranslation(-x / lean, 0, 0));
  p.mesh('bowl', [plate.applyMatrix4(place)], inside);
  for (const s of [-1, 1]) {
    const frame = valveFrame(side, z + s * apart);
    const put = (g: ReturnType<typeof Kit.cyl>) => g.applyMatrix4(frame);
    p.mesh('satin', [put(Kit.at(Kit.ring(r - 0.026, r + 0.006, 0.05, 'y', 20, 0), 0, 0.03, 0))], inside);
    p.mesh('alu', [put(Kit.at(Kit.cyl(0.12, 0.1, 'y', 14, 0), 0, SPRING.y - 0.05, 0))], inside);
    p.mesh('bronze', [put(Kit.at(Kit.ring(0.026, 0.045, 0.34, 'y', 12), 0, SPRING.y - 0.12, 0))], inside);
    // Seal on the guide, which lets only a trace of oil down the stem
    p.mesh('wireGreen', [put(Kit.at(Kit.ring(0.026, 0.055, 0.07, 'y', 12), 0, SPRING.y + 0.08, 0))], inside);
  }
}

function intakeSide(p: Part): void {
  const [x, y] = PORT_IN;
  const flange = Kit.rect(3.4, 0.38, 0.1);
  for (const z of dims.bores) flange.holes.push(Kit.rectPath(0.4, 0.24, 0.11, -z, 0));
  p.add('alu', Kit.at(Kit.ext(flange, 0.05, { bevel: 0.01, curve: 6 }).rotateY(Math.PI / 2), x + 0.01, y, 0));
  for (const z of dims.bores) {
    p.add('dark', Kit.at(Kit.box(0.008, 0.24, 0.4, 0), x + 0.002, y, z));
    // Lug that holds the injector
    p.add('alu', Kit.aim(Kit.cyl(0.1, 0.22, 'y', 18), [0.69, 2.226, z], [Math.cos(0.248), Math.sin(0.248), 0]));
  }
  for (const z of [1.64, 0.82, 0, -0.82, -1.64]) p.add('alu', Kit.at(Kit.cyl(0.045, 0.34, 'y', 12), x - 0.01, 2.98, z));
  // Lifting eye
  const eye = Kit.rect(0.2, 0.34, 0.09);
  Kit.hole(eye, 0, 0.09, 0.05);
  p.add('zinc', Kit.at(Kit.ext(eye, 0.035).rotateY(Math.PI / 2), x + 0.02, 3.0, 1.62), ...Kit.boltAt(0.034, 0.045, x + 0.035, 2.9, 1.62, 0, 0, -Math.PI / 2)); // prettier-ignore
}

/** The ducts of all four cylinders meet in the casting, with coolant around them. */
function manifold(p: Part): void {
  const [x, y] = PORT_OUT;
  // The jacket swells in the middle, where the ducts meet
  const swell = (z: number, reach: number, h: number) => ({ y: z, w: reach, d: h, r: Math.min(reach, h) * 0.4, x: HEAD_X.out + 0.12 - reach / 2, z: -y - 0.03 }); // prettier-ignore
  p.add('alu', Kit.at(Kit.loft([swell(-1.6, 0.14, 0.26), swell(-1.5, 0.2, 0.36), swell(-1.0, 0.24, 0.42), swell(-0.45, 0.3, 0.5), swell(-0.25, 0.34, 0.52), swell(0.25, 0.34, 0.52), swell(0.45, 0.3, 0.5), swell(1.0, 0.24, 0.42), swell(1.5, 0.2, 0.36), swell(1.6, 0.14, 0.26)], { seg: 6 }), 0, 0, 0, Math.PI / 2)); // prettier-ignore
  // The ducts show as ridges on the casting
  dims.bores.forEach((_, i) => p.add('alu', Kit.tube(ductPath(i).slice(1, -1).map(([dx, dy, dz]) => [dx - 0.04, dy, dz] as const), 0.15, 18, 12))); // prettier-ignore
  const flange = starFlange();
  Kit.hole(flange, 0, 0, 0.17);
  p.add('deck', Kit.at(Kit.ext(flange, 0.05, { bevel: 0.006, curve: 12 }).rotateY(Math.PI / 2), x + 0.03, y, 0));
  p.add('dark', Kit.at(Kit.cyl(0.17, 0.01, 'x', 28, 0), x + 0.02, y, 0));
  for (const [dz, dy] of FLANGE_BOLTS) p.add('zinc', Kit.at(Kit.cyl(0.026, 0.2, 'x', 10), x - 0.06, y + dy, dz));
  for (const z of [-1.3, -0.8, 0.8, 1.3]) p.add('satin', Kit.at(Kit.lathe([[0, 0], [0.08, 0], [0.08, 0.03], [0.06, 0.03], [0.05, 0.01], [0, 0.01]], 18, 'x'), HEAD_X.out, 3.0, z, 0, Math.PI)); // prettier-ignore
}

/** Four studs around the single opening for the exhaust. */
export const FLANGE_BOLTS = Kit.circle(4, 0.31, Math.PI / 4);

/** Flange with an ear for each stud. */
export function starFlange(): Shape {
  const points = Array.from({ length: 72 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2;
    const near = Math.abs(Math.cos(2 * a - Math.PI / 2));
    const r = 0.235 + 0.145 * near ** 5;
    return [Math.cos(a) * r, Math.sin(a) * r] as const;
  });
  return Kit.poly(points);
}

/** End of the stem: the round end of the finger rests on it. */
const TIP = FINGER.pivot[1] - FINGER.tipR;
const STEM = 0.025;

const valve = (r: number) => [
  Kit.lathe([[0, 0], [r - 0.008, 0], [r, 0.01], [r, 0.02], [r * 0.82, 0.04], [r * 0.45, 0.08], [0.032, 0.14], [STEM, 0.2], [STEM, TIP - 0.05], [STEM - 0.004, TIP - 0.045], [STEM - 0.004, TIP - 0.035], [STEM, TIP - 0.03], [STEM, TIP], [0, TIP]], 20), // prettier-ignore
];

/** Eight valves in each row. The hollow ones for the exhaust hold sodium. */
export const intakevalves = (p: Part, moving: TsiMoving): void => valves(p, moving, 1);
export const exhaustvalves = (p: Part, moving: TsiMoving): void => valves(p, moving, -1);

function valves(p: Part, moving: TsiMoving, side: Side): void {
  const { r, z: apart } = rowOf(side);
  moving.valves ??= {} as TsiMoving['valves'];
  moving.valves[side > 0 ? 'intake' : 'exhaust'] = p.instanced(side > 0 ? 'steel' : 'exvalve', valve(r), dims.bores.length * 2); // prettier-ignore
  const [x, y] = fromValve(side, [0, 0.4]);
  p.anchors.push(...dims.bores.map((z) => [x, y, z + apart] as const));
}

/** One spring for each valve, with its retainer and two keepers. The retainer follows the valve with the spring. */
export function springs(p: Part, moving: TsiMoving): void {
  const top = SPRING.length;
  moving.springs = p.instanced(
    {
      satin: [Kit.coil(0.095, 0.015, top, 5, 40, 4)],
      forged: [Kit.at(Kit.lathe([[STEM + 0.012, -0.03], [0.062, -0.03], [0.07, -0.005], [0.112, 0], [0.112, 0.02], [0.056, 0.03], [STEM + 0.012, 0.03]], 18), 0, top, 0)], // prettier-ignore
      brass: [Kit.at(Kit.ring(STEM, STEM + 0.012, 0.056, 'y', 14, 0.002), 0, top + 0.004, 0)],
      steel: [Kit.at(Kit.ring(0.06, 0.112, 0.012, 'y', 18), 0, 0.002, 0)],
    },
    dims.bores.length * 4,
  );
  for (const side of SIDES) {
    const [x, y] = fromValve(side, [0, SPRING.y + 0.2]);
    p.anchors.push(...dims.bores.map((z) => [x, y, z + rowOf(side).z] as const));
  }
}

/** Fingers with rollers, and the hydraulic elements on which they rock. */
export function fingers(p: Part, moving: TsiMoving): void {
  moving.fingers = p.instanced({ satin: finger(), steel: roller() }, dims.bores.length * 4);
  const [u, v] = FINGER.pivot;
  for (const side of SIDES)
    for (const z of dims.bores)
      for (const s of [-1, 1]) {
        const at = z + s * rowOf(side).z;
        const element = [
          Kit.lathe([[0, v - 0.36], [0.056, v - 0.36], [0.06, v - 0.35], [0.06, v - 0.13], [0.05, v - 0.12], [0, v - 0.12]], 14), // prettier-ignore
          Kit.lathe([[0, v - 0.12], [0.03, v - 0.12], [0.03, v - 0.05], [0.04, v - 0.02], [0.034, v + 0.012], [0, v + 0.024]], 12), // prettier-ignore
        ];
        p.add('steel', element.map((g) => g.translate(u, 0, 0).applyMatrix4(valveFrame(side, at)))); // prettier-ignore
        if (s > 0) p.anchors.push([...fromValve(side, [0.16, v]), at]);
      }
}

/** Pressed from sheet metal: two side walls, a cap over the ball, and the round end on the stem. It points inward. */
function finger() {
  const { tip, tipR, roller: axle } = FINGER;
  const to = -axle[0];
  const side = Kit.poly([[0.055, 0], [0.045, 0.055], [-0.05, 0.06], [-0.12, 0.045], [-to, 0.06], [-0.28, 0.045], [-tip - 0.045, 0.02], [-tip - 0.05, -0.01], [-tip, -tipR + 0.012], [-0.28, -0.045], [-to, -0.04], [-0.06, -0.036], [0.02, -0.03]]); // prettier-ignore
  return [
    ...[-0.042, 0.042].map((z) => Kit.at(Kit.ext(side, 0.014, { bevel: 0 }), 0, 0, z)),
    Kit.at(Kit.box(0.09, 0.03, 0.08, 0.006), 0, 0.045, 0),
    Kit.at(Kit.cyl(tipR, 0.076, 'z', 14), -tip, 0, 0),
    Kit.at(Kit.box(0.05, 0.02, 0.08, 0.004), -0.095, 0, 0),
  ];
}

const roller = () => [
  Kit.at(Kit.ring(0.04, FINGER.rollerR, 0.054, 'z', 18, 0), ...FINGER.roller, 0),
  Kit.at(Kit.cyl(0.032, 0.104, 'z', 12), ...FINGER.roller, 0),
];
