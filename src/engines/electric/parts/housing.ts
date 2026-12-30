import { Path, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { caseCircles, PUMP } from '../layout';

const { housingR, jacketR, wallZ, splitZ, idler, axle } = dims;
const FRONT = 1.22;
/** Where the phase bars pass from the motor up into the inverter. */
const CHIMNEY = { x: 0.52, z0: 0.8, z1: 1.06, top: 1.45 };

/** Motor housing: the barrel around the stator, the wall to the gears, and half of the gear housing. */
export function housing(p: Part): void {
  barrel(p);
  gearSide(p);
  mounts(p);
  p.label('EDU 150', 0.62, 0.16, [1.345, 0.32, -0.1, 0, Math.PI / 2, 0], { color: '#202428', metalness: 0.4 });
  p.anchors.push([1.28, 0.45, 0.1], [0, -1.3, 0.3]);
}

function barrel(p: Part): void {
  const { x, z0, z1, top } = CHIMNEY;
  const tube = (from: number, to: number) =>
    Kit.at(Kit.ring(jacketR, housingR, to - from, 'z', 96), 0, 0, (from + to) / 2);
  p.add('case', tube(wallZ, z0), tube(z1, FRONT));
  // Open at the top for the phase bars
  const gap = Math.asin(x / housingR);
  const open = new Shape();
  open.absarc(0, 0, housingR, Math.PI / 2 + gap, Math.PI * 2.5 - gap, false);
  open.absarc(0, 0, jacketR, Math.PI * 2.5 - gap, Math.PI / 2 + gap, true);
  p.add('case', Kit.at(Kit.ext(open, z1 - z0, { bevel: 0, curve: 80 }), 0, 0, (z0 + z1) / 2));
  const frame = Kit.rect(2 * x + 0.16, z1 - z0 + 0.16, 0.07, 0, -(z0 + z1) / 2);
  frame.holes.push(Kit.rectPath(2 * x, z1 - z0, 0.05, 0, -(z0 + z1) / 2));
  p.add('case', Kit.plan(frame, 1.2, top, { bevel: 0.01 }));
  p.add('deck', Kit.plan(frame, top - 0.004, top + 0.004, { bevel: 0 }));
  // Rims with bolts, and ribs that stiffen the barrel and keep it quiet
  p.add('case', Kit.at(Kit.ring(jacketR, 1.43, 0.1, 'z', 96, 0.012), 0, 0, FRONT - 0.05));
  p.add('deck', Kit.at(Kit.ring(jacketR, 1.42, 0.006, 'z', 96, 0), 0, 0, FRONT));
  for (const z of [-0.8, -0.35, 0.1, 0.55]) p.add('case', Kit.at(Kit.ring(1.3, 1.36, 0.045, 'z', 96, 0.012), 0, 0, z));
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    if (Math.sin(a) > 0.93 || Math.sin(a) < -0.93) continue;
    const rib = Kit.box(0.07, 0.035, 2.3, 0.01);
    p.add('case', Kit.at(rib, 1.34, 0, 0).rotateZ(a).translate(0, 0, -0.02));
  }
  // Posts that carry the inverter
  for (const [px, pz] of [
    [-0.92, -1.02],
    [0.92, -1.02],
    [-0.92, 0.62],
    [0.92, 0.62],
  ])
    // prettier-ignore
    p.add(
      'case',
      Kit.loft([
        { y: 0.88, w: 0.34, d: 0.34, r: 0.08, x: px * 0.95, z: pz },
        { y: 1.36, w: 0.24, d: 0.24, r: 0.08, x: px, z: pz },
        { y: 1.45, w: 0.24, d: 0.24, r: 0.08, x: px, z: pz },
      ]),
    );
  // Coolant ports on the far side
  for (const [y, z] of [
    [0.35, 0.62],
    [-0.45, 0.62],
  ] as const)
    // prettier-ignore
    p.add('case', Kit.at(Kit.cyl(0.14, 0.2, 'x', 28), -1.36, y, z));
}

function gearSide(p: Part): void {
  const bores: readonly Vec3[] = [[0, 0, 0.36], [...idler, 0.27], [...axle, 0.4]]; // prettier-ignore
  const outline = Kit.hull([[0, 0, 1.4], ...caseCircles.slice(1), PUMP]);
  const plate = Kit.poly(outline);
  for (const [x, y, r] of bores) Kit.hole(plate, x, y, r);
  p.add('case', Kit.at(Kit.ext(plate, 0.1, { bevel: 0.012, curve: 24 }), 0, 0, wallZ));
  for (const [x, y, r] of bores) {
    p.add('case', Kit.at(Kit.ring(r, r + 0.07, 0.19, 'z', 48), x, y, wallZ + 0.02));
    p.add('deck', Kit.at(Kit.ring(r - 0.002, r + 0.035, 0.196, 'z', 48, 0), x, y, wallZ + 0.02));
  }
  const outer = Kit.hull(caseCircles);
  p.add('case', Kit.wall(outer, Kit.hull(caseCircles, -0.07), splitZ, wallZ));
  // Joint with the outer half
  const rim = Kit.hull(caseCircles, 0.1);
  p.add('case', Kit.wall(rim, Kit.hull(caseCircles, -0.07), splitZ, splitZ + 0.09, 0.012));
  p.add('deck', Kit.wall(Kit.hull(caseCircles, 0.09), Kit.hull(caseCircles, -0.06), splitZ - 0.002, splitZ + 0.002, 0));
  for (const [x, y] of Kit.along(Kit.hull(caseCircles, 0.04), 0.42))
    p.add('case', Kit.at(Kit.cyl(0.075, 0.24, 'z', 20), x, y, splitZ + 0.12));
  for (const [x, y] of Kit.along(outer, 0.21)) p.add('case', Kit.at(Kit.cyl(0.02, 0.5, 'z', 8, 0), x, y, -1.56));
  p.add('zinc', Kit.boltsOn(Kit.along(Kit.inset(outline, 0.07), 0.5).filter(aboveBarrel), wallZ + 0.05, 1, 0.03));
}

/** Bolts of the wall are only where the barrel leaves room for them. */
const aboveBarrel = ([x, y]: Vec2) => Math.hypot(x, y) > housingR + 0.1 && Math.hypot(x - PUMP[0], y - PUMP[1]) > 0.3;

/** Arms with rubber bushings that hold the unit in the car. */
function mounts(p: Part): void {
  const places = [[-1.62, 0.95, -1.02], [-1.62, -0.85, -1.02]] as const; // prettier-ignore
  for (const [x, y, z] of places) {
    const side = Math.sign(y);
    const arm = Kit.poly(Kit.hull([[x, y, 0.21], [x + 0.72, y - side * 0.35, 0.3]])); // prettier-ignore
    arm.holes.push(ringPath(x, y, 0.15), Kit.holeOf(Kit.hull([[x + 0.34, y - side * 0.16, 0.05], [x + 0.46, y - side * 0.22, 0.07]]))); // prettier-ignore
    p.add('case', Kit.at(Kit.ext(arm, 0.2, { bevel: 0.014 }), 0, 0, z));
    p.add('rubber', Kit.at(Kit.ring(0.075, 0.15, 0.24, 'z', 32), x, y, z));
    p.add('zinc', Kit.at(Kit.ring(0.04, 0.076, 0.3, 'z', 24), x, y, z));
  }
}

function ringPath(x: number, y: number, r: number): Path {
  const path = new Path();
  path.absarc(x, y, r, 0, Math.PI * 2, true);
  return path;
}
