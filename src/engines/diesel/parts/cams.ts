/* Both camshafts, the closed frame that holds them for good. */
import { type BufferGeometry, type Group, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { CAM_GEAR, meshTurn } from '../drives';
import type { DieselMoving } from '../moving';
import { CAM_BEARINGS, CAM_Y, camCenter, FRAME_Y, HALF, HEAD_W, KINDS, lobeOutline, type Side, SIDES, TOP_Y, valveFrame } from '../shapes'; // prettier-ignore

/** z of the disc that the camshaft sensor looks at. */
export const SENSOR_Z = -1.02;
/** End of the frame behind the gears, where the adjuster is bolted on. */
export const GEAR_CASE = -2.14;

/** The belt turns this camshaft, on the exhaust side. */
export function camshaft1(p: Part, moving: DieselMoving): void {
  const spin = camshaft(p, moving, -1);
  p.mesh('steel', [Kit.at(Kit.cyl(0.11, 0.26, 'z', 26), 0, 0, 1.95)], spin);
}

/** A pair of gears turns this one the other way, through the adjuster at its end. */
export function camshaft2(p: Part, moving: DieselMoving): void {
  const spin = camshaft(p, moving, 1);
  p.mesh('forged', [Kit.at(sensorDisc(), 0, 0, SENSOR_Z)], spin);
}

function camshaft(p: Part, moving: DieselMoving, side: Side): Group {
  const [x, y] = camCenter(side);
  const spin = turning(moving, p.addGroup(x, y), -side / 2);
  p.mesh('lobe', dims.bores.flatMap((z, i) => lobes(side, i, z)), spin); // prettier-ignore
  p.mesh('satin', [
    Kit.at(Kit.ring(0.05, 0.1, 3.9, 'z', 18), 0, 0, -0.06),
    ...CAM_BEARINGS.map((z) => Kit.at(Kit.cyl(0.12, 0.11, 'z', 16), 0, 0, z)),
  ], spin); // prettier-ignore
  const turn = side < 0 ? 0 : meshTurn(CAM_GEAR, CAM_GEAR, 0);
  p.mesh('forged', [Kit.at(Kit.helicalGear(CAM_GEAR, 0.1, 0, 0.09), 0, 0, CAM_GEAR.z, 0, 0, turn)], spin);
  p.anchors.push([x, y, 0.88], [x, y, -0.88]);
  return spin;
}

/** One lobe for an intake valve and one for an exhaust valve, side by side on each shaft. */
function lobes(side: Side, cylinder: number, z: number): BufferGeometry[] {
  const turned = valveFrame(side, 0).setPosition(0, 0, 0);
  return KINDS.map(
    (kind) =>
    Kit.at(Kit.ext(Kit.poly(lobeOutline(kind, cylinder, 36)), 0.09, { bevel: 0 }).applyMatrix4(turned), 0, 0, z + kind * dims.valveZ), // prettier-ignore
  );
}

/** One wide gap for each turn tells the control unit which cylinder comes next. */
function sensorDisc(): BufferGeometry {
  const s = new Shape();
  s.absarc(0, 0, 0.185, 0, Math.PI, false);
  s.absarc(0, 0, 0.14, Math.PI + 0.05, Math.PI * 2 - 0.05, false);
  return Kit.ext(s, 0.03, { bevel: 0, curve: 14 });
}

/** Frame with closed bearings. The camshafts were joined inside it while it was hot, and cannot come out again. */
export function camframe(p: Part, moving: DieselMoving): void {
  needles(p, moving);
  const wall = Kit.rect(HEAD_W * 2, HALF * 2, 0.08);
  wall.holes.push(Kit.rectPath(HEAD_W * 2 - 0.13, HALF * 2 - 0.14, 0.05));
  p.add('alu', Kit.plan(wall, FRAME_Y + 0.004, TOP_Y - 0.02, { bevel: 0.008 }));
  p.add('deck', Kit.plan(wall, TOP_Y - 0.02, TOP_Y, { bevel: 0 }));
  // Bridges across the frame, each with an eye for either camshaft
  const inside = p.addHidden();
  for (const z of CAM_BEARINGS) {
    const end = Math.abs(z) > 1.7;
    const bridge = Kit.rect(HEAD_W * 2 - 0.1, 0.3, 0.06, 0, CAM_Y);
    for (const side of SIDES) Kit.hole(bridge, camCenter(side)[0], CAM_Y, z === CAM_BEARINGS[0] && side < 0 ? 0.172 : 0.123); // prettier-ignore
    p.mesh('alu', [Kit.at(Kit.ext(bridge, end ? 0.14 : 0.1, { bevel: 0.006, curve: 9 }), 0, 0, z)], end ? undefined : inside); // prettier-ignore
    for (const side of SIDES) p.add('zinc', Kit.at(Kit.hex(0.03, 0.035), side * 0.6, TOP_Y - 0.08, z));
  }
  // Bosses for the bolts along both sides
  for (const side of SIDES) {
    for (const z of [-1.62, -0.88, 0, 0.88, 1.62]) {
      p.add('alu', Kit.at(Kit.cyl(0.055, TOP_Y - FRAME_Y - 0.02, 'y', 14), side * (HEAD_W + 0.01), (TOP_Y + FRAME_Y) / 2, z)); // prettier-ignore
      p.add('zinc', Kit.boltAt(0.03, 0.045, side * (HEAD_W + 0.012), TOP_Y - 0.01, z));
    }
    p.add('alu', Kit.at(Kit.box(0.03, 0.05, HALF * 2 - 0.14), side * (HEAD_W + 0.002), 3.66, 0));
  }
  // Front wall with the seat of the seal, and the housing around the gears at the other end
  const [x] = camCenter(-1);
  p.add('diecast', Kit.at(Kit.ring(0.125, 0.2, 0.07, 'z', 36), x, CAM_Y, HALF + 0.02));
  p.add('rubber', Kit.at(Kit.ring(0.11, 0.126, 0.05, 'z', 32), x, CAM_Y, HALF + 0.03));
  const circles = SIDES.map((side) => [camCenter(side)[0], CAM_Y, 0.36] as const);
  const outline = (grow: number) => Kit.hull(circles, grow).filter((_, i) => i % 2 === 0);
  const depth = -HALF - GEAR_CASE;
  const middle = (GEAR_CASE - HALF) / 2;
  p.add('alu', Kit.at(Kit.ext(Kit.poly([...outline(0.05), outline(0.05)[0], outline(0)[0], ...outline(0).slice(1).toReversed(), outline(0)[0]]), depth, { bevel: 0 }), 0, 0, middle)); // prettier-ignore
  const back = Kit.poly(outline(0.05));
  Kit.hole(back, camCenter(1)[0], CAM_Y, 0.3);
  p.add('alu', Kit.at(Kit.ext(back, 0.03, { bevel: 0.008, curve: 20 }), 0, 0, GEAR_CASE - 0.004));
  const bolts = Kit.along(outline(0.07), 0.5).filter(([bx]) => bx < 0.2);
  for (const [bx, by] of bolts) p.add('alu', Kit.at(Kit.cyl(0.055, depth, 'z', 12), bx, by, middle));
  p.add('zinc', Kit.boltsOn(bolts, GEAR_CASE - 0.016, -1, 0.03));
  p.anchors.push([HEAD_W, 3.7, 1.6], [HEAD_W, 3.7, -1.6], [-HEAD_W, 3.7, 1.6], [-HEAD_W, 3.7, -1.6]);
}

/** Needles instead of a plain bearing, where the belt pulls on the camshaft. */
function needles(p: Part, moving: DieselMoving): void {
  const [x, y] = camCenter(-1);
  const z = CAM_BEARINGS[0];
  p.add('steel', Kit.at(Kit.ring(0.157, 0.17, 0.13, 'z', 40, 0), x, y, z));
  const spin = turning(moving, p.addGroup(x, y), 0.25);
  p.mesh(
    'polish',
    Kit.circle(20, 0.139).map(([dx, dy]) => Kit.at(Kit.cyl(0.017, 0.11, 'z', 5, 0), dx, dy, z)),
    spin,
  );
  const cage = Kit.circle(20, 0.139, Math.PI / 20).map(([dx, dy]): Vec2 => [dx, dy]);
  p.mesh('zinc', cage.map(([dx, dy]) => Kit.at(Kit.box(0.014, 0.008, 0.125, 0), dx, dy, z, 0, 0, Math.atan2(dy, dx))), spin); // prettier-ignore
}
