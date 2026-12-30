import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { caseCircles, COOLER, FILTER, mountArm, PUMP, tunnel } from '../layout';

const { motorZ, splitZ, idler, axle } = dims;
const PLATE = 0.12;
/** Openings of the plate: the rotor shaft, the counter shaft and the axle. */
const BORES: readonly Vec3[] = [[0, 0, 0.362], [...idler, 0.262], [...axle, 0.382]]; // prettier-ignore

/** Motor-side half of the gear housing. Motor, oil system and mounts are all bolted to it. */
export function gearcase(p: Part): void {
  const outline = Kit.hull([[0, 0, 1.44], ...caseCircles, [PUMP[0], PUMP[1], 0.27], [FILTER[0], FILTER[1], 0.25], [COOLER.x, COOLER.top - 0.1, 0.3]]); // prettier-ignore
  const plate = Kit.poly(outline);
  for (const [x, y, r] of BORES) Kit.hole(plate, x, y, r);
  plate.holes.push(Kit.holeOf(tunnel()));
  p.add('diecast', Kit.at(Kit.ext(plate, PLATE, { bevel: 0.014, curve: 24 }), 0, 0, motorZ - PLATE / 2));
  for (const [x, y, r] of BORES) {
    p.add('diecast', Kit.at(Kit.ring(r, r + 0.07, 0.17, 'z', 48), x, y, motorZ - 0.085));
    p.add('deck', Kit.at(Kit.ring(r - 0.002, r + 0.03, 0.174, 'z', 48, 0), x, y, motorZ - 0.085));
  }
  p.add('rubber', Kit.at(Kit.ring(0.2, 0.36, 0.05, 'z', 48), ...axle, motorZ - 0.03));
  walls(p);
  // Strong webs around the mounts, and ribs that keep the plate quiet
  for (const [from, to] of [
    [
      [-0.92, 0.72, 0.22],
      [-1.42, 1.32],
    ],
    [
      [2.1, 0.75, 0.24],
      [2.45, 1.22],
    ],
  ] as const) {
    const { arm, rubber, sleeve } = mountArm(from, to, -1.5); // prettier-ignore
    p.add('diecast', arm);
    p.add('rubber', rubber);
    p.add('zinc', sleeve);
  }
  for (const [x, y] of Kit.along(Kit.inset(outline, 0.07), 0.34).filter(clearOfMotor)) {
    p.add('diecast', Kit.at(Kit.cyl(0.06, 0.05, 'z', 20), x, y, motorZ + 0.01));
    p.add('zinc', Kit.boltsOn([[x, y]], motorZ + 0.035, 1, 0.028));
  }
  p.label('GEAR 9.04 : 1', 0.66, 0.11, [1.78, 0.42, motorZ + 0.003, 0, 0, 0], { color: '#202428', metalness: 0.4 });
  p.anchors.push([1.9, 0.75, -1.4], [-0.95, 0.65, -1.5]);
}

/** Bolts are only where motor, joints and oil parts leave room for them. */
const clearOfMotor = ([x, y]: Vec2) =>
  Math.hypot(x, y) > 1.52 &&
  Math.hypot(x - axle[0], y - axle[1]) > 0.5 &&
  Math.hypot(x - PUMP[0], y - PUMP[1]) > 0.3 &&
  Math.hypot(x - FILTER[0], y - FILTER[1]) > 0.27 &&
  !(x < -0.2 && y < -1.2);

function walls(p: Part): void {
  const outer = Kit.hull(caseCircles);
  const inner = Kit.hull(caseCircles, -0.07);
  p.add('diecast', Kit.wall(outer, inner, splitZ, motorZ - 0.06));
  p.add('diecast', Kit.wall(tunnel(0.055), tunnel(), splitZ, motorZ - 0.06));
  p.add('diecast', Kit.wall(Kit.hull(caseCircles, 0.09), inner, splitZ, splitZ + 0.09, 0.012));
  p.add('deck', Kit.wall(Kit.hull(caseCircles, 0.08), Kit.hull(caseCircles, -0.06), splitZ - 0.002, splitZ + 0.002, 0));
  for (const [x, y] of Kit.along(Kit.hull(caseCircles, 0.035), 0.41))
    p.add('diecast', Kit.at(Kit.cyl(0.07, 0.24, 'z', 20), x, y, splitZ + 0.12));
  for (const [x, y] of Kit.along(outer, 0.2)) p.add('diecast', Kit.at(Kit.cyl(0.018, 0.5, 'z', 8, 0), x, y, -1.44));
}
