import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { HPC_BLADES, HPC_TIP, HPC_VANES, radiusAlong } from '../dims';
import { hiddenGroup, type JetMoving, movingGroup } from '../moving';
import {
  around,
  type Bend,
  blades,
  block,
  boss,
  halves,
  mm,
  outward,
  pipe,
  point,
  rib,
  ring,
  turned,
  zAt,
} from '../shapes';

const WALL = 13;
/** Rings of vanes that turn on pins as the engine speeds up. */
const VARIABLE = 4;
/** Places of the stiffening ribs, between the rows of levers. */
const RIBS = [1190, 1228, 1272, 1312, 1350];

/** Compressor case, split along the middle, with the fixed and the variable vanes. */
export function hpccase(p: Part, moving: JetMoving): void {
  const sides = (moving.cases = [movingGroup(p), movingGroup(p)]);
  const add: Add = (finish, ...pieces) => halves(pieces.flat()).forEach((half, i) => p.mesh(finish, half, sides[i]));
  const hidden = sides.map((side) => hiddenGroup(p, side));
  const addInside: Add = (finish, ...pieces) =>
    halves(pieces.flat()).forEach((half, i) => p.mesh(finish, half, hidden[i]));

  const inner = HPC_TIP.filter(([s]) => s > 890 && s < 1400);
  const line: readonly Vec2[] = [[899, 269], ...inner, [1392, 236.3]];
  const outer = line.map(([s, r]): Vec2 => [s, r + WALL]);
  add('titanium', turned([[899, 300], [908, 300], [909, 281], ...outer.slice(1, -1), [1382, 250], [1383, 280], [1392, 280], ...[...line].reverse(), [899, 300]], 72)); // prettier-ignore
  add(
    'titanium',
    RIBS.map((s) => rib(s - 3, s + 3, radiusAlong(HPC_TIP, s) + WALL - 1, radiusAlong(HPC_TIP, s) + WALL + 13, 72)),
  );
  HPC_VANES.forEach((row, i) => {
    const bend: Bend = i ? { root: [-46, -12], tip: [-40, -12] } : { root: [0, 14], tip: [0, 14] };
    addInside(i < 5 ? 'satin' : 'nickel', blades(row, { ...bend, thickness: 0.1 }, 0, 3));
    if (i) addInside('nickel', rib(row.from - 1, row.to + 1, row.hub - 4, row.hub + 1, 64));
  });
  for (const { from, to, tip } of HPC_BLADES) addInside('filter', ring(from - 1.5, to + 1.5, tip - 0.5, tip + 3, 72));

  addSplitLine(add);
  for (let i = 0; i < VARIABLE; i++) addLevers(add, i);
  addActuators(add);
  // Ports to look inside with a borescope
  for (const [i, s] of [1190, 1250, 1296].entries()) add('steel', boss([s + 14, 52, 246], 9, 20 - i, 6));
  p.anchors.push(point([1100, 90, 275]));
}

type Add = (finish: Parameters<Part['mesh']>[0], ...pieces: (BufferGeometry | BufferGeometry[])[]) => void;

/** Flanges along both sides, where the halves are bolted together. */
function addSplitLine(add: Add): void {
  for (const side of [0, 180]) {
    for (const up of [1, -1]) {
      add('titanium', Kit.at(Kit.box(mm(30), mm(9), mm(468), 0.004), mm(280) * (side ? -1 : 1), mm(5) * up, zAt(1146)));
    }
    for (let i = 0; i < 15; i++) {
      const x = mm(286) * (side ? -1 : 1);
      add(
        'bolt',
        Kit.at(Kit.hex(mm(6), mm(7)), x, mm(13), zAt(926 + i * 31)),
        Kit.at(Kit.hex(mm(6), mm(7)), x, mm(-13), zAt(926 + i * 31)),
      );
    }
  }
}

/** One ring of variable vanes: a pin and lever for each vane, and the ring that turns them all together. */
function addLevers(add: Add, i: number): void {
  const { from, to } = HPC_VANES[i];
  const s = (from + to) / 2;
  const r = radiusAlong(HPC_TIP, s) + WALL;
  const count = 30 + i * 4;
  const lever = [boss([s, 90, r - 1], 6.5, 14, 8), Kit.at(block(8, 3, 30), 0, mm(r + 14.5), zAt(s + 13))];
  add(
    'steel',
    lever.flatMap((piece) => around(piece, count, 0.5 / count)),
  );
  add('bolt', around(Kit.at(Kit.hex(mm(5), mm(5)), 0, mm(r + 18), zAt(s)), count, 0.5 / count));
  add('zinc', rib(s + 23, s + 32, r + 16, r + 24, 72));
}

/** A hydraulic cylinder on each side pushes a beam that shifts all four rings. */
function addActuators(add: Add): void {
  for (const angle of [32, 212]) {
    const beam = Kit.at(Kit.box(mm(16), mm(12), mm(238), 0.004), 0, mm(40), 0);
    add('forged', outward(beam, [1036, angle, 272]));
    add('steel', outward(Kit.at(Kit.cyl(mm(17), mm(88), 'z', 20), 0, mm(42), 0), [1212, angle, 262]));
    add('satin', outward(Kit.at(Kit.cyl(mm(6), mm(60), 'z', 12), 0, mm(42), 0), [1136, angle, 264]));
    add('forged', outward(Kit.at(Kit.box(mm(40), mm(34), mm(26), 0.006), 0, mm(16), 0), [1250, angle, 252]));
    add('steel', pipe([[1240, angle + 4, 312], [1300, angle + 6, 304], [1340, angle + 14, 296], [1380, angle + 16, 300]], 4)); // prettier-ignore
  }
}
