/* Oil pump on the rear of the gear chest, with its gears and valves, and the oil filter in front. */
import type { BufferGeometry, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2, Vec3 } from '../../../types';
import type { VTwinMoving } from '../moving';
import { across, PUMP } from '../shapes';

const { y: SHAFT_Y, idlerY, z: Z, face, joint, back } = PUMP;
const GEAR = { r: (SHAFT_Y - idlerY) / 2 + 0.018, teeth: 9 };
const DEPTH = 0.036;
/** Outline of body and cover, as z and y. */
const outline = (): Shape => Kit.rect(0.54, 1.0, 0.07, Z, -0.19);
/** Bolts through cover and body, and the two at the top of the body, as z and y. */
const BOLTS: readonly Vec2[] = [[Z - 0.21, -0.62], [Z + 0.21, -0.62], [Z - 0.21, -0.08], [Z + 0.21, -0.08]]; // prettier-ignore
/** Check valve and relief valve stand in the body side by side. */
const VALVES = { x: -0.9, check: Z - 0.12, relief: Z + 0.12, top: 0.42 };

const along = (g: BufferGeometry, x: number, z: number, y: number) => Kit.at(g, x, y, z);

/** Body with the cavity of the return gears. */
export function oilpump(p: Part): void {
  const cavity = Kit.hull([[Z, SHAFT_Y, GEAR.r + 0.011], [Z, idlerY, GEAR.r + 0.011]]); // prettier-ignore
  const closed = Kit.hole(outline(), Z, SHAFT_Y, 0.052);
  const open = outline();
  open.holes.push(Kit.holeOf(cavity));
  for (const s of [closed, open]) for (const [z, y] of BOLTS) Kit.hole(s, z, y, 0.022);
  p.add('alu', across(closed, face - 0.012, -0.83, { bevel: 0.006, curve: 16 }), across(open, -0.83, joint, { bevel: 0.006, curve: 16 })); // prettier-ignore
  // Towers of the two valves, and the inclined boss of the feed line
  for (const z of [VALVES.check, VALVES.relief]) p.add('alu', along(Kit.ring(0.066, 0.105, 0.3, 'y', 22), VALVES.x, z, 0.3)); // prettier-ignore
  p.add('alu', along(Kit.box(0.24, 0.16, 0.46, 0.03), VALVES.x, Z, 0.36));
  p.add('friction', across(Kit.rect(0.545, 1.005, 0.07, Z, -0.19), face - 0.001, face - 0.011, { bevel: 0 }));
  p.add('rubber', along(Kit.ring(0.045, 0.075, 0.03, 'x', 22), -0.826, Z, SHAFT_Y));
  p.anchors.push([-0.9, 0.2, 1.32]);
}

/** Two pairs of gears on the same shafts: the wide pair returns the oil, the narrow pair feeds the engine. */
export function pumpgears(p: Part, moving: VTwinMoving): void {
  const drive = turning(moving, p.addGroup(0, SHAFT_Y, Z), 1 / 6, 'x');
  const idle = turning(moving, p.addGroup(0, idlerY, Z), -1 / 6, 'x');
  const turn = Kit.meshed({ teeth: GEAR.teeth }, GEAR.teeth, -Math.PI / 2);
  for (const [x, width] of [
    [-0.95, 0.22],
    [-1.13, 0.1],
  ] as const) {
    const wheel = (bore: number, angle: number) => Kit.at(Kit.gear(GEAR.r, GEAR.teeth, width, { bore, depth: DEPTH, bevel: 0.004 }).rotateZ(angle), x, 0, 0, 0, -Math.PI / 2); // prettier-ignore
    p.mesh('satin', [wheel(0.045, 0)], drive);
    p.mesh('satin', [wheel(0.04, turn)], idle);
  }
  p.add('steel', Kit.at(Kit.cyl(0.039, 0.4, 'x', 16), -1.02, idlerY, Z));
  p.add('zinc', Kit.at(Kit.ring(0.042, 0.062, 0.01, 'x', 18, 0), -1.19, SHAFT_Y, Z));
  p.anchors.push([-0.95, -0.42, 1.1]);
}

/** A ball keeps oil from running back out of the tank, and a plunger limits the pressure. */
export function pumpvalves(p: Part): void {
  const { x, check, relief, top } = VALVES;
  const screw = (z: number) => {
    p.add('zinc', along(Kit.cyl(0.063, 0.1, 'y', 20), x, z, top), along(Kit.cyl(0.088, 0.05, 'y', 22), x, z, top + 0.065)); // prettier-ignore
    p.add('dark', along(Kit.box(0.13, 0.006, 0.016, 0.001), x, z, top + 0.091));
    p.add('rubber', along(Kit.ring(0.06, 0.084, 0.012, 'y', 22), x, z, top + 0.035));
  };
  screw(check);
  screw(relief);
  const ball = Array.from({ length: 9 }, (_, i): Vec2 => [Math.cos((i / 8 - 0.5) * Math.PI) * 0.047, Math.sin((i / 8 - 0.5) * Math.PI) * 0.047]); // prettier-ignore
  p.add('steel', along(Kit.lathe(ball, 18), x, check, 0.14));
  p.add('satin', along(Kit.coil(0.036, 0.006, 0.18, 6, 60, 5), x, check, 0.19));
  p.add('steel', along(Kit.lathe([[0, 0], [0.058, 0], [0.058, 0.13], [0.045, 0.13], [0.045, 0.02], [0, 0.02]], 22), x, relief, 0.06)); // prettier-ignore
  p.add('satin', along(Kit.coil(0.036, 0.007, 0.28, 8, 80, 5), x, relief, 0.09));
  p.anchors.push([x, top + 0.09, check], [x, top + 0.09, relief]);
}

/** Fittings on the cover: from the tank, and back to it through the filter. */
const FITTINGS: Record<'feed' | 'back', Vec3> = { feed: [back, 0.12, Z - 0.13], back: [back, -0.34, Z + 0.1] };

/** Cover with the feed gears, its gaskets and the fittings of the oil lines. */
export function pumpcover(p: Part): void {
  const sheet = outline();
  sheet.holes.push(Kit.holeOf(Kit.hull([[Z, SHAFT_Y, GEAR.r], [Z, idlerY, GEAR.r]]))); // prettier-ignore
  p.add('friction', across(sheet, joint, joint - 0.008, { bevel: 0, curve: 14 }));
  const shell = outline();
  shell.holes.push(Kit.holeOf(Kit.hull([[Z, SHAFT_Y, GEAR.r + 0.011], [Z, idlerY, GEAR.r + 0.011]]))); // prettier-ignore
  p.add('polish', across(shell, joint - 0.01, -1.19, { bevel: 0.006, curve: 14 }), across(outline(), -1.19, back, { bevel: 0.016, round: 2 })); // prettier-ignore
  for (const [z, y] of BOLTS) {
    p.add('zinc', along(Kit.cyl(0.036, 0.05, 'x', 14), back - 0.024, z, y), along(Kit.cyl(0.02, 0.5, 'x', 8, 0), back + 0.25, z, y)); // prettier-ignore
    p.add('dark', along(Kit.cyl(0.018, 0.004, 'x', 6, 0), back - 0.05, z, y));
  }
  for (const [x, y, z] of Object.values(FITTINGS)) {
    p.add('brass', Kit.at(Kit.hex(0.075, 0.07, 'x'), x - 0.03, y, z), Kit.at(Kit.cyl(0.046, 0.18, 'x', 16), x - 0.14, y, z)); // prettier-ignore
  }
  p.anchors.push([back, -0.2, Z + 0.25]);
}

/** Center of the filter's mount on the front of the engine. Its axis runs forward. */
const FILTER = { x: 1.62, y: -0.48, z: -0.02 };

/** Hoses from the tank to the pump, and from the pump through the filter back to the tank. They end where the motorcycle begins. */
export function oillines(p: Part): void {
  const hose = (points: Vec3[], seg = 44) => p.add('rubber', Kit.tube(points, 0.062, seg, 12));
  const clamp = (x: number, y: number, z: number, axis: 'x' | 'y' = 'x') => p.add('zinc', Kit.at(Kit.ring(0.061, 0.07, 0.04, axis, 20), x, y, z)); // prettier-ignore
  const { feed, back: out } = FITTINGS;
  hose([[feed[0] - 0.1, feed[1], feed[2]], [feed[0] - 0.3, feed[1] + 0.03, feed[2]], [-1.72, 0.45, 0.95], [-1.78, 1.05, 0.95]]); // prettier-ignore
  clamp(feed[0] - 0.14, feed[1], feed[2]);
  hose([[out[0] - 0.1, out[1], out[2]], [-1.52, -0.42, out[2]], [-1.6, -0.9, 1.02], [-1.25, -1.33, 0.9], [-0.4, -1.38, 0.62], [0.7, -1.36, 0.4], [1.3, -1.1, 0.3], [1.5, -0.72, 0.24], [FILTER.x - 0.08, FILTER.y - 0.05, FILTER.z + 0.2]], 90); // prettier-ignore
  clamp(out[0] - 0.14, out[1], out[2]);
  hose([[FILTER.x - 0.08, FILTER.y - 0.05, FILTER.z - 0.2], [1.44, -0.86, -0.34], [1.3, -1.2, -0.44], [0.6, -1.42, -0.46], [-0.5, -1.4, -0.45], [-1.2, -1.28, -0.4], [-1.75, -1.2, -0.4]], 80); // prettier-ignore
  for (const [x, y, z] of [[-1.78, 1.05, 0.95], [-1.75, -1.2, -0.4]] as const) p.add('dark', Kit.at(Kit.cyl(0.045, 0.004, y > 0 ? 'y' : 'x', 16, 0), x, y, z)); // prettier-ignore
  p.anchors.push([-1.72, 0.45, 0.95], [-0.4, -1.38, 0.62], [0.5, -1.4, -0.45]);
}

/** Screw-on filter in front of the engine, on a mount that belongs to the motorcycle. */
export function oilfilter(p: Part): void {
  const { x, y, z } = FILTER;
  p.add('case', Kit.at(Kit.cyl(0.235, 0.12, 'x', 36), x, y, z), Kit.at(Kit.box(0.1, 0.16, 0.62, 0.02), x - 0.08, y - 0.03, z)); // prettier-ignore
  p.add('case', Kit.at(Kit.box(0.09, 0.28, 0.3, 0.02), x - 0.1, y + 0.18, z - 0.02)); // up to the front mount of the engine
  p.add('rubber', Kit.at(Kit.ring(0.19, 0.228, 0.022, 'x', 36), x + 0.07, y, z));
  p.add('chrome', Kit.at(Kit.lathe([[0, 0], [0.225, 0], [0.24, 0.02], [0.24, 0.46], [0.226, 0.53], [0.18, 0.56], [0, 0.565]], 48, 'x'), x + 0.08, y, z)); // prettier-ignore
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    p.add('chrome', Kit.at(Kit.box(0.12, 0.022, 0.035, 0.006), x + 0.52, y + Math.cos(a) * 0.236, z + Math.sin(a) * 0.236, Math.PI / 2 - a)); // prettier-ignore
  }
  p.anchors.push([x + 0.4, y, z + 0.2]);
}
