import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { HPC_BLADES, HPC_TIP, HPC_VANES, radiusAlong } from '../dims';
import type { JetMoving } from '../moving';
import { around, type Bend, blades, block, boss, halves, mm, outward, pipe, point, rib, turned, zAt } from '../shapes'; // prettier-ignore

const WALL = 13;
/** Rings of vanes that turn on pins as the engine speeds up: the inlet vanes and those of the first three stages. */
const VARIABLE = 4;
/** Places of the stiffening ribs, behind the rows of levers. */
const RIBS = [1190, 1228, 1272, 1312, 1350];

type Add = (finish: Parameters<Part['mesh']>[0], ...pieces: (BufferGeometry | BufferGeometry[])[]) => void;

/** Two halves that open up and down together with the case. */
function inHalves(p: Part, moving: JetMoving): Add {
  const sides = [p.addGroup(), p.addGroup()] as const;
  (moving.cases ??= {})[p.id] = sides;
  return (finish, ...pieces) => halves(pieces.flat()).forEach((half, i) => p.mesh(finish, half, sides[i]));
}

/** Compressor case, split along the middle. */
export function hpccase(p: Part, moving: JetMoving): void {
  const add = inHalves(p, moving);
  const inner = HPC_TIP.filter(([s]) => s > 890 && s < 1400).map(([s, r]): Vec2 => [s, r + 4]);
  const line: readonly Vec2[] = [[899, 273], ...inner, [1392, 240.3]];
  const outer = line.map(([s, r]): Vec2 => [s, r + WALL - 4]);
  add('titanium', turned([[899, 300], [908, 300], [909, 281], ...outer.slice(1, -1), [1382, 250], [1383, 280], [1392, 280], ...[...line].reverse(), [899, 300]], 60)); // prettier-ignore
  add(
    'titanium',
    RIBS.map((s) => rib(s - 3, s + 3, radiusAlong(HPC_TIP, s) + WALL - 1, radiusAlong(HPC_TIP, s) + WALL + 13, 60)),
  );
  // Rings the blade tips run against
  for (const { from, to, tip } of HPC_BLADES) add('filter', rib(from - 1.5, to + 1.5, tip + 4.5, tip - 0.5, 44));
  addSplitLine(add);
  // Ports to look inside with a borescope
  for (const [i, s] of [1204, 1264, 1310, 1352].entries()) add('steel', boss([s, 52, 246], 9, 20 - i, 6));
  p.anchors.push(point([1270, 90, 258]));
}

/** Flanges along both sides, where the halves are bolted together. */
function addSplitLine(add: Add): void {
  for (const side of [1, -1]) {
    for (const up of [1, -1]) {
      add('titanium', Kit.at(Kit.box(mm(30), mm(9), mm(468), 0.004), mm(280) * side, mm(5) * up, zAt(1146)));
      for (let i = 0; i < 15; i++) add('bolt', Kit.at(Kit.hex(mm(6), mm(7)), mm(286) * side, mm(13) * up, zAt(926 + i * 31))); // prettier-ignore
    }
  }
}

/** The inlet vanes and the first three rings, each vane with its pin and lever, and the rings that turn them. */
export function variablevanes(p: Part, moving: JetMoving): void {
  const add = inHalves(p, moving);
  for (let i = 0; i < VARIABLE; i++) {
    const row = HPC_VANES[i];
    const bend: Bend = i ? { root: [-46, -12], tip: [-40, -12] } : { root: [0, 14], tip: [0, 14] };
    add('satin', blades(row, { ...bend, thickness: 0.1 }, 0, 3));
    if (i) add('nickel', rib(row.from - 1, row.to + 1, row.hub - 4, row.hub + 1, 40));
    const s = (row.from + row.to) / 2;
    const r = radiusAlong(HPC_TIP, s) + WALL;
    const count = 30 + i * 4;
    const lever = [boss([s, 90, r - 1], 6.5, 14, 5), Kit.at(block(8, 3, 30), 0, mm(r + 14.5), zAt(s + 13))];
    add('steel', lever.flatMap((piece) => around(piece, count, 0.5 / count))); // prettier-ignore
    add('bolt', around(Kit.at(Kit.hex(mm(5), mm(5)), 0, mm(r + 18), zAt(s)), count, 0.5 / count));
    add('zinc', rib(s + 23, s + 32, r + 16, r + 24, 52));
  }
  p.anchors.push(point([1000, 90, 300]));
}

/** A cylinder on each side, worked by fuel under pressure. It pushes the beam that shifts all four rings. */
export function vsvactuators(p: Part): void {
  for (const angle of [118, 298]) {
    const beam = Kit.at(Kit.box(mm(16), mm(12), mm(238), 0.004), 0, mm(40), 0);
    p.add('forged', outward(beam, [1036, angle, 272]));
    // Forks that grip the four rings
    for (let i = 0; i < VARIABLE; i++) {
      const s = (HPC_VANES[i].from + HPC_VANES[i].to) / 2 + 27.5;
      const r = radiusAlong(HPC_TIP, s) + WALL + 20;
      const height = 308 - r;
      p.add('steel', outward(Kit.at(Kit.cyl(mm(5), mm(height), 'y', 8), 0, mm(height / 2), 0), [s, angle, r]));
    }
    p.add('steel', outward(Kit.at(Kit.cyl(mm(17), mm(88), 'z', 20), 0, mm(42), 0), [1212, angle, 262]));
    p.add('satin', outward(Kit.at(Kit.cyl(mm(6), mm(60), 'z', 12), 0, mm(42), 0), [1136, angle, 264]));
    p.add('forged', outward(Kit.at(Kit.box(mm(40), mm(34), mm(26), 0.006), 0, mm(16), 0), [1250, angle, 252]));
    for (const s of [1172, 1252]) p.add('zinc', outward(Kit.at(Kit.hex(mm(8), mm(12)), 0, mm(62), 0), [s, angle, 262]));
    p.add('steel', pipe([[1252, angle, 330], [1262, angle - 8, 330], [1250, angle - 26, 316], [1150, angle - 32, 316], [1040, angle - 32, 326]], 4, 7)); // prettier-ignore
  }
  p.anchors.push(point([1212, 118, 320]));
}

/** Rings of vanes that stand still, behind stages 4 to 9. */
export function fixedvanes(p: Part, moving: JetMoving): void {
  const add = inHalves(p, moving);
  for (const row of HPC_VANES.slice(VARIABLE)) {
    add('nickel', blades(row, { root: [-46, -12], tip: [-40, -12], thickness: 0.1 }, 0, 3));
    add('nickel', rib(row.from - 1, row.to + 1, row.hub - 4, row.hub + 1, 40), rib(row.from - 2, row.to + 2, row.tip + 3.5, row.tip - 0.2, 48)); // prettier-ignore
  }
  p.anchors.push(point([1230, 90, 230]));
}
