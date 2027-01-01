import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import {
  bushing,
  caseCircles,
  COOLER,
  FILL,
  FILTER,
  GROUND,
  mountArm,
  MOUNTS,
  OIL_PORTS,
  onCooler,
  PUMP,
  tunnel,
} from '../layout';

const { motorZ, splitZ, idler, axle } = dims;
const PLATE = 0.12;
/** Openings of the plate: the rotor shaft, the counter shaft and the axle. */
const BORES: readonly Vec3[] = [[0, 0, 0.362], [...idler, 0.262], [...axle, 0.382]]; // prettier-ignore

/** Motor-side half of the gear housing. Motor, oil system and mounts are all bolted to it. */
export function gearcase(p: Part): void {
  const outline = Kit.hull([[0, 0, 1.44], ...caseCircles, [PUMP[0], PUMP[1], 0.27], [FILTER[0], FILTER[1], 0.25], [...FILL], [...GROUND, 0.14], [...onCooler(0.34, 0.24), 0.14], [...onCooler(-0.34, 0.24), 0.12]]); // prettier-ignore
  const plate = Kit.poly(outline);
  for (const [x, y, r] of BORES) Kit.hole(plate, x, y, r);
  plate.holes.push(Kit.holeOf(tunnel()));
  p.add('diecast', Kit.at(Kit.ext(plate, PLATE, { bevel: 0.014, curve: 24 }), 0, 0, motorZ - PLATE / 2));
  for (const [x, y, r] of BORES) {
    p.add('diecast', Kit.at(Kit.ring(r, r + 0.07, 0.17, 'z', 48), x, y, motorZ - 0.085));
    p.add('deck', Kit.at(Kit.ring(r - 0.002, r + 0.03, 0.174, 'z', 48, 0), x, y, motorZ - 0.085));
  }
  walls(p);
  // Strong webs around the mounts, and ribs that keep the plate quiet
  p.add('diecast', mountArm([2.1, 0.75, 0.24], MOUNTS.rear));
  seats(p);
  for (const [x, y] of Kit.along(Kit.inset(outline, 0.07), 0.34).filter(clearOfMotor)) {
    p.add('diecast', Kit.at(Kit.cyl(0.06, 0.05, 'z', 20), x, y, motorZ + 0.01));
    p.add('zinc', Kit.boltsOn([[x, y]], motorZ + 0.035, 1, 0.028));
  }
  p.label('GEAR 9.04 : 1', 0.6, 0.1, [1.85, -1.02, motorZ + 0.003, 0, 0, 0], { color: '#202428', metalness: 0.4 });
  p.anchors.push([1.9, 0.75, -1.4], [-0.95, 0.65, -1.5]);
}

/** Seats of everything that is bolted on from the motor's side, and the neck of the breather. */
function seats(p: Part): void {
  for (const [x, y] of OIL_PORTS) p.add('diecast', Kit.at(Kit.ring(0.05, 0.1, 0.06, 'z', 28), x, y, motorZ + 0.028));
  const filter = Kit.at(Kit.ring(0.09, FILTER[2] + 0.03, 0.16, 'z', 40), FILTER[0], FILTER[1], motorZ + 0.08);
  const pump = Kit.at(Kit.ring(0.12, PUMP[2] + 0.03, 0.12, 'z', 40), PUMP[0], PUMP[1], motorZ + 0.06);
  p.add('diecast', filter, pump, Kit.at(Kit.ring(0.05, 0.09, 0.08, 'z', 28), FILL[0], FILL[1], motorZ + 0.04));
  p.add('deck', Kit.at(Kit.ring(0.1, FILTER[2] + 0.02, 0.004, 'z', 40, 0), FILTER[0], FILTER[1], motorZ + 0.161));
  p.add('diecast', Kit.at(Kit.ring(0.045, 0.085, 0.14, 'y', 28), BREATHER[0], BREATHER[1] + 0.02, BREATHER[2]));
  p.add('diecast', Kit.at(Kit.cyl(0.07, 0.06, 'z', 24), ...GROUND, motorZ + 0.03));
}

/** Foot of the breather, on top of the housing above the counter shaft. */
export const BREATHER: Vec3 = [idler[0], idler[1] + 0.74, -1.43];

/** Bushing of the rear mount, pressed into the arm of the gear housing. */
export function rearbushing(p: Part): void {
  bushing(p, MOUNTS.rear);
  p.anchors.push([MOUNTS.rear[0], MOUNTS.rear[1] + 0.1, MOUNTS.rear[2] + 0.1]);
}

/** Bead of sealing compound between both halves of the gear housing. */
export function casesealant(p: Part): void {
  const bead = (grow: number) => Kit.hull(caseCircles, grow);
  p.add('rubber', Kit.wall(bead(0.02), bead(-0.02), splitZ - 0.004, splitZ + 0.004, 0));
  p.add('rubber', Kit.wall(tunnel(0.035), tunnel(0.012), splitZ - 0.004, splitZ + 0.004, 0));
  p.anchors.push([...caseTop(1.85), splitZ], [...caseTop(-0.95), splitZ]);
}

/** Point on top of the gear housing. */
const caseTop = (at: number): Vec2 =>
  Kit.hull(caseCircles).reduce((best, [x, y]) => (y > 0 && Math.abs(x - at) < Math.abs(best[0] - at) ? [x, y] : best));

/** Seals of both wheel shafts. */
export function axleseals(p: Part): void {
  for (const z of [motorZ - 0.03, dims.coverZ - 0.05]) {
    const outer = z > splitZ ? 0.378 : 0.34;
    p.add('rubber', Kit.at(Kit.ring(0.2, outer - 0.03, 0.05, 'z', 48), ...axle, z));
    p.add('steel', Kit.at(Kit.ring(outer - 0.03, outer, 0.06, 'z', 48), ...axle, z));
    p.add('steel', Kit.at(Kit.torus(0.225, 0.008, 'z', 40, 6), ...axle, z + (z > splitZ ? 0.03 : -0.03)));
  }
  p.anchors.push([axle[0], axle[1] + 0.3, motorZ], [axle[0], axle[1] + 0.3, dims.coverZ - 0.05]);
}

/** Bolts are only where motor, joints and oil parts leave room for them. */
const clearOfMotor = ([x, y]: Vec2) =>
  Math.hypot(x, y) > 1.52 &&
  Math.hypot(x - axle[0], y - axle[1]) > 0.5 &&
  Math.hypot(x - PUMP[0], y - PUMP[1]) > 0.3 &&
  Math.hypot(x - FILTER[0], y - FILTER[1]) > 0.27 &&
  Math.hypot(x - FILL[0], y - FILL[1]) > 0.16 &&
  Math.hypot(x - GROUND[0], y - GROUND[1]) > 0.14 &&
  Math.hypot(x - COOLER.x, y - COOLER.y) > 0.62;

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
