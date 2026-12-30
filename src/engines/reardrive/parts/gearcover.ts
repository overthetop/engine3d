import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { caseCircles, inTray, TRAY, tunnel } from '../layout';
import { trayBolts, trayOutline } from './invertercase';

const { splitZ, coverZ, idler, axle } = dims;

/** Inverter-side half of the gear housing, with the frame that the inverter is bolted to. */
export function gearcover(p: Part): void {
  const outer = Kit.hull(caseCircles);
  const inner = Kit.hull(caseCircles, -0.07);
  p.add('diecast', Kit.wall(outer, inner, coverZ + 0.04, splitZ));
  p.add('diecast', Kit.wall(Kit.hull(caseCircles, 0.09), inner, splitZ - 0.09, splitZ, 0.012));
  p.add('diecast', Kit.wall(tunnel(0.055), tunnel(), coverZ + 0.04, splitZ));
  const face = Kit.poly(outer);
  Kit.hole(face, ...axle, 0.34);
  face.holes.push(Kit.holeOf(tunnel()));
  p.add('diecast', Kit.at(Kit.ext(face, 0.08, { bevel: 0.024, round: 2, curve: 24 }), 0, 0, coverZ + 0.04));

  const holes = Kit.along(Kit.hull(caseCircles, 0.035), 0.41);
  for (const [x, y] of holes) p.add('diecast', Kit.at(Kit.cyl(0.07, 0.2, 'z', 20), x, y, splitZ - 0.1));
  p.add('zinc', Kit.boltsOn(holes, splitZ - 0.2, -1, 0.034));
  for (const [x, y] of Kit.along(outer, 0.2)) p.add('diecast', Kit.at(Kit.cyl(0.018, 0.5, 'z', 8, 0), x, y, -2.06));
  seats(p);
  frame(p);
  p.anchors.push([1.9, 0.75, -2.1], [2.4, -0.9, coverZ]);
}

function seats(p: Part): void {
  p.add('diecast', Kit.at(Kit.ring(0.251, 0.31, 0.6, 'z', 48), 0, 0, -2.07));
  p.add('diecast', Kit.at(Kit.ring(0.262, 0.33, 0.2, 'z', 48), ...idler, coverZ + 0.15));
  p.add('diecast', Kit.at(Kit.ring(0.342, 0.41, 0.2, 'z', 48), ...axle, coverZ + 0.15));
  // Open seat of the axle, with its oil seal
  p.add('diecast', Kit.at(Kit.ring(0.34, 0.47, 0.12, 'z', 56), ...axle, coverZ - 0.05));
  p.add('rubber', Kit.at(Kit.ring(0.2, 0.34, 0.05, 'z', 48), ...axle, coverZ - 0.05));
  p.add('steel', Kit.at(Kit.torus(0.27, 0.011, 'z', 40, 6), ...axle, coverZ - 0.08));
  // Ribs from the axle to the rim, where the inverter leaves the face free
  for (const a of [-2.0, -1.5, -1.0, -0.5, 0, 0.5, 1.0]) {
    const rib = Kit.loft([
      { y: 0.45, w: 0.042, d: 0.12, r: 0.012, z: -0.04 },
      { y: 1.17, w: 0.034, d: 0.05, r: 0.012, z: -0.02 },
    ]);
    p.add('diecast', rib.rotateZ(a - Math.PI / 2).translate(...axle, coverZ));
  }
  for (const [x, y] of [
    [2.55, -0.62],
    [1.75, -1.32],
  ] as const) {
    p.add('diecast', Kit.at(Kit.cyl(0.11, 0.07, 'z', 28), x, y, coverZ - 0.03)); // prettier-ignore
    p.add('zinc', Kit.at(Kit.cyl(0.085, 0.03, 'z', 28), x, y, coverZ - 0.075));
    p.add('zinc', Kit.at(Kit.hex(0.055, 0.05, 'z'), x, y, coverZ - 0.1));
  }
}

/** Machined frame that closes the coolant channel below the inverter. */
function frame(p: Part): void {
  const deep = TRAY.z - coverZ;
  const plate = Kit.poly(trayOutline(0.06));
  plate.holes.push(Kit.holeOf(tunnel().map(([x, y]): Vec2 => [x - TRAY.x, y - TRAY.y])));
  p.add('diecast', Kit.at(Kit.ext(plate, -deep, { bevel: 0.01 }), TRAY.x, TRAY.y, (TRAY.z + coverZ) / 2));
  for (const [x, z] of trayBolts) p.add('diecast', inTray(Kit.at(Kit.cyl(0.062, 0.2, 'y', 20), x, -0.1, z)));
  // Gussets below the overhang on the motor side
  for (const y of [-0.62, -0.2, 0.22, 0.64]) {
    const gusset = Kit.poly([
      [-1.2, 0],
      [-1.76, 0],
      [-1.76, 0.03],
      [-1.2, 0.42],
    ]);
    p.add('diecast', Kit.at(Kit.ext(gusset, 0.045, { bevel: 0.008 }), 0, 0, 0, Math.PI / 2).translate(0, y, coverZ));
  }
}
