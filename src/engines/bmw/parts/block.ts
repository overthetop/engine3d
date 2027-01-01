import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { BmwMoving } from '../moving';
import { BOLT_X, HALF } from '../shapes';

const CAST = { color: '#7f8891', metalness: 0.6, roughness: 0.6 };
/** Between the bores, front to rear. */
const WEBS = dims.mains.slice(1, -1);

/** Cast iron block: seven bulkheads, and six bores so close together that their walls join. */
export function block(p: Part, moving: BmwMoving): void {
  barrels(p);
  crankcase(p);
  outside(p);
  moving.liners = p.addGroup();
  const liner = () =>
    Kit.lathe([[dims.boreR, 0.78], [0.46, 0.78], [0.46, 2.05], [0.472, 2.05], [0.472, 2.14], [dims.boreR + 0.01, 2.14], [dims.boreR, 2.125], [dims.boreR, 0.78]], 34); // prettier-ignore
  p.mesh('liner', dims.bores.map((z) => Kit.at(liner(), 0, 0, z)), moving.liners); // prettier-ignore
  for (const z of dims.bores) p.anchors.push([0, 2.13, z]);
}

function barrels(p: Part): void {
  const side: Vec2[] = Array.from({ length: 85 }, (_, i) => {
    const z = -HALF + (2 * HALF * i) / 84;
    const nearest = Math.min(...dims.bores.map((c) => Math.abs(z - c)));
    return [nearest < 0.585 ? Math.max(0.5, Math.sqrt(0.585 ** 2 - nearest ** 2)) : 0.5, z];
  });
  const barrel = Kit.poly([...side, ...side.map(([x, z]): Vec2 => [-x, z]).reverse()]);
  const deck = Kit.rect(1.3, HALF * 2, 0.08);
  const face = Kit.rect(1.28, HALF * 2 - 0.02, 0.07);
  for (const z of dims.bores) {
    Kit.hole(barrel, 0, z, 0.46);
    Kit.hole(deck, 0, z, 0.46);
    Kit.hole(face, 0, z, 0.47);
  }
  for (const z of dims.mains) for (const x of [-BOLT_X, BOLT_X]) Kit.hole(face, x, z * 0.99, 0.045);
  p.add('iron', Kit.plan(barrel, 0.84, 2.02, { bevel: 0, curve: 10, crease: 0.5 }));
  p.add('iron', Kit.plan(deck, 1.99, 2.122, { bevel: 0.012, curve: 10 }));
  p.add('deck', Kit.plan(face, 2.122, dims.deckY, { bevel: 0, curve: 14 }));
  // Coolant passages in the deck
  for (const z of dims.bores)
    for (const x of [-0.53, 0.53])
      for (const dz of [-0.17, 0.17]) p.add('dark', Kit.at(Kit.cyl(0.03, 0.004, 'y', 8, 0), x, 2.136, z + dz));
}

function crankcase(p: Part): void {
  const inside = p.addHidden();
  const wall: Vec2[] = [[0.5, 1.02], [0.6, 1.0], [0.93, 0.62], [0.93, -0.4], [1.0, -0.43], [1.0, -0.5], [0.83, -0.5], [0.83, 0.52], [0.5, 0.86]]; // prettier-ignore
  p.add('iron', Kit.ext(Kit.poly(wall.toReversed()), HALF * 2, { bevel: 0.012 }));
  p.add('iron', Kit.ext(Kit.poly(wall.map(([x, y]) => [-x, y])), HALF * 2, { bevel: 0.012 }));
  for (const z of dims.mains) {
    const end = Math.abs(z) > 2.7;
    const s = Kit.poly([[-0.84, 0.54], [-0.84, 0], [-0.33, 0]]); // prettier-ignore
    s.absarc(0, 0, 0.33, Math.PI, 0, true);
    for (const [x, y] of [[0.84, 0], [0.84, 0.54], [0.5, 0.88], [-0.5, 0.88]]) s.lineTo(x, y); // prettier-ignore
    p.mesh(
      'iron',
      [Kit.at(Kit.ext(s, end ? 0.3 : 0.2, { curve: 14 }), 0, 0, end ? z + Math.sign(z) * 0.04 : z)],
      inside,
    );
  }
}

function outside(p: Part): void {
  for (const x of [-1, 1]) {
    // Webs between the barrels, ribs on the crankcase, oil gallery
    for (const z of WEBS) {
      p.add('iron', Kit.at(Kit.box(0.09, 1.14, 0.06), x * 0.52, 1.5, z));
      p.add('iron', Kit.at(Kit.cyl(0.05, 0.5, 'y', 12), x * 0.57, 1.8, z));
    }
    for (const z of [-2.6, -1.82, -1.36, -0.91, 0, 0.91, 1.36, 1.82, 2.6]) {
      p.add('iron', Kit.at(Kit.box(0.045, 0.52, 0.05, 0.012), x * 0.78, 0.8, z, 0, 0, x * 0.71));
      p.add('iron', Kit.at(Kit.box(0.05, 0.86, 0.05, 0.012), x * 0.935, 0.12, z));
    }
    p.add('iron', Kit.at(Kit.box(0.05, 0.06, HALF * 2 - 0.1), x * 0.935, 0.24, 0));
    p.add('iron', Kit.at(Kit.box(0.05, 0.055, HALF * 2 - 0.1), x * 0.6, 1.9, 0));
    p.add('iron', Kit.at(Kit.cyl(0.075, HALF * 2 - 0.04, 'z', 16), x * 0.6, 1.1, 0));
    for (const z of [-HALF, HALF]) p.add('brass', Kit.at(Kit.hex(0.045, 0.03, 'z'), x * 0.6, 1.1, z));
    // Pads for the engine mounts
    p.add('iron', Kit.at(Kit.box(0.16, 0.4, 0.5), x * 0.97, 0.3, 0.45));
    for (const dy of [-0.12, 0.12])
      for (const dz of [-0.16, 0.16]) p.add('dark', Kit.at(Kit.cyl(0.036, 0.01, 'x', 12, 0), x * 1.052, 0.3 + dy, 0.45 + dz)); // prettier-ignore
    // Core plugs
    for (const z of dims.bores) {
      const plug = Kit.lathe([[0, 0], [0.13, 0], [0.13, 0.03], [0.11, 0.03], [0.09, 0.01], [0, 0.01]], 14, 'x'); // prettier-ignore
      p.add('satin', Kit.at(plug, x * 0.572, 1.48, z, 0, x > 0 ? 0 : Math.PI));
    }
  }
  p.label('S54 B32', 0.9, 0.17, [-0.957, 0.02, -0.9, 0, -Math.PI / 2, 0], CAST);
  p.label('87.0 × 91.0', 0.62, 0.1, [0.957, 0.0, -1.1, 0, Math.PI / 2, 0], CAST);
}

/** Six nozzles on the oil gallery that spray the undersides of the pistons. */
export function jets(p: Part): void {
  for (const z of dims.bores) {
    const at = z + 0.215;
    p.add('steel', Kit.at(Kit.box(0.05, 0.13, 0.12, 0.012), 0.68, 0.69, at, 0, 0, 0.71));
    p.add('bolt', Kit.boltAt(0.036, 0.045, 0.655, 0.655, at, 0, 0, Math.PI / 2 + 0.71));
    p.add('brass', Kit.tube([[0.66, 0.72, at], [0.56, 0.7, at], [0.47, 0.685, at], [0.42, 0.72, at]], 0.014, 10, 7)); // prettier-ignore
    p.anchors.push([0.6, 0.7, at]);
  }
}

/** Cover at the rear end of the crankcase, with the ring that seals the crankshaft. */
export function rearseal(p: Part): void {
  const s = Kit.poly([[-0.8, -0.46], [0.8, -0.46], [0.8, 0.48], [0.45, 0.82], [-0.45, 0.82], [-0.8, 0.48]]); // prettier-ignore
  Kit.hole(s, 0, 0, 0.38);
  const z = -HALF - 0.022;
  p.add('satin', Kit.at(Kit.ext(s, 0.005, { bevel: 0, curve: 10 }), 0, 0, -HALF - 0.0025));
  p.add('alu', Kit.at(Kit.ext(s, 0.034, { curve: 20 }), 0, 0, z));
  p.add('alu', Kit.at(Kit.ring(0.375, 0.43, 0.06, 'z', 40), 0, 0, z - 0.012));
  p.add('rubber', Kit.at(Kit.lathe([[0.335, -0.05], [0.38, -0.05], [0.38, 0.05], [0.35, 0.05], [0.345, 0], [0.335, -0.05]], 40, 'z'), 0, 0, z)); // prettier-ignore
  p.add('zinc', Kit.boltsOn([[-0.72, -0.38], [0.72, -0.38], [-0.72, 0.4], [0.72, 0.4], [-0.44, 0.74], [0.44, 0.74]], z - 0.018, -1, 0.03)); // prettier-ignore
  p.anchors.push([0.4, 0.4, z]);
}

/** z of the arms along the engine. */
const ARM = 0.45;

/** Cast arms on both sides of the block, each on a mount of rubber and liquid. */
export function mounts(p: Part): void {
  for (const [c, side] of [1, -1].entries()) {
    const x = side * 1.82;
    const arm: Vec2[] = [[1.05, 0.46], [1.2, 0.46], [1.6, 0.0], [2.04, -0.08], [2.04, -0.18], [1.58, -0.18], [1.05, 0.12]]; // prettier-ignore
    const shape = Kit.poly(side > 0 ? arm.toReversed() : arm.map(([px, y]): Vec2 => [-px, y]));
    for (const dz of [-0.19, 0.19]) p.addBank(c, 'alu', Kit.at(Kit.ext(shape, 0.05, { bevel: 0.01 }), 0, 0, ARM + dz));
    p.addBank(c, 'alu', Kit.at(Kit.box(0.05, 0.4, 0.5, 0.02), side * 1.08, 0.3, ARM), Kit.at(Kit.box(0.48, 0.06, 0.42, 0.02), x, -0.15, ARM)); // prettier-ignore
    p.addBank(c, 'alu', Kit.at(Kit.box(0.62, 0.05, 0.38, 0.014), side * 1.36, 0.14, ARM, 0, 0, side * -0.8));
    for (const dz of [-0.16, 0.16]) for (const y of [0.18, 0.42]) p.addBank(c, 'zinc', Kit.boltAt(0.045, 0.06, side * 1.105, y, ARM + dz * 0.72, 0, 0, (-side * Math.PI) / 2)); // prettier-ignore
    // Mount with its stud and nut
    p.addBank(c, 'gloss', Kit.at(Kit.lathe([[0, -0.42], [0.2, -0.42], [0.25, -0.38], [0.25, -0.18], [0.27, -0.17], [0.27, -0.14], [0.2, -0.12], [0, -0.12]], 30), x, -0.18, ARM)); // prettier-ignore
    p.addBank(c, 'rubber', Kit.at(Kit.lathe([[0, -0.13], [0.19, -0.13], [0.15, -0.05], [0.1, 0], [0, 0]], 28), x, -0.18, ARM)); // prettier-ignore
    p.addBank(c, 'zinc', Kit.at(Kit.cyl(0.05, 0.2, 'y', 14), x, -0.12, ARM), Kit.at(Kit.hex(0.075, 0.06), x, -0.08, ARM)); // prettier-ignore
    p.anchors.push([side * 1.3, 0.2, ARM], [x, -0.4, ARM]);
  }
}
