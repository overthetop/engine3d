import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { BmwMoving } from '../moving';
import { HALF } from '../shapes';

const CAST = { color: '#7f8891', metalness: 0.6, roughness: 0.6 };
/** Between the bores, front to rear. */
const WEBS = dims.mains.slice(1, -1);
/** Distance of the head bolts from the middle. */
export const BOLT_X = 0.36;

/** Cast iron block: seven bulkheads, and six bores so close together that their walls join. */
export function block(p: Part, moving: BmwMoving): void {
  barrels(p);
  crankcase(p);
  outside(p);
  moving.liners = p.addGroup();
  const liner = () =>
    Kit.lathe([[dims.boreR, 0.78], [0.46, 0.78], [0.46, 2.05], [0.472, 2.05], [0.472, 2.14], [dims.boreR + 0.01, 2.14], [dims.boreR, 2.125], [dims.boreR, 0.78]], 44); // prettier-ignore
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
  p.add('iron', Kit.plan(barrel, 0.84, 2.02, { bevel: 0, curve: 14, crease: 0.5 }));
  p.add('iron', Kit.plan(deck, 1.99, 2.122, { bevel: 0.012, curve: 14 }));
  p.add('deck', Kit.plan(face, 2.122, dims.deckY, { bevel: 0, curve: 20 }));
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
    const shell = new Shape();
    shell.absarc(0, 0, 0.332, 0, Math.PI, false);
    shell.absarc(0, 0, 0.303, Math.PI, 0, true);
    p.mesh('bronze', [Kit.at(Kit.ext(shell, 0.2, { bevel: 0, curve: 14 }), 0, 0, z)], inside);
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
    // Engine mounts
    p.add('iron', Kit.at(Kit.box(0.16, 0.4, 0.5), x * 0.97, 0.3, 0.45));
    for (const dy of [-0.12, 0.12])
      for (const dz of [-0.16, 0.16]) p.add('dark', Kit.at(Kit.cyl(0.036, 0.01, 'x', 12, 0), x * 1.052, 0.3 + dy, 0.45 + dz)); // prettier-ignore
    // Core plugs
    for (const z of dims.bores) {
      const plug = Kit.lathe([[0, 0], [0.13, 0], [0.13, 0.03], [0.11, 0.03], [0.09, 0.01], [0, 0.01]], 20, 'x'); // prettier-ignore
      p.add('satin', Kit.at(plug, x * 0.572, 1.48, z, 0, x > 0 ? 0 : Math.PI));
    }
  }
  // Seal carriers at both ends
  for (const f of [1, -1]) {
    const s = Kit.poly([[-0.8, -0.46], [0.8, -0.46], [0.8, 0.48], [0.45, 0.82], [-0.45, 0.82], [-0.8, 0.48]]); // prettier-ignore
    const r = f > 0 ? 0.24 : 0.36;
    Kit.hole(s, 0, 0, r);
    p.add('alu', Kit.at(Kit.ext(s, 0.04, { curve: 16 }), 0, 0, f * (HALF + 0.012)));
    p.add('rubber', Kit.at(Kit.ring(r - 0.03, r, 0.04, 'z', 32), 0, 0, f * (HALF + 0.014)));
    if (f < 0)
      p.add('zinc', Kit.boltsOn([[-0.72, -0.38], [0.72, -0.38], [-0.72, 0.4], [0.72, 0.4], [0, 0.72], [-0.72, 0.02], [0.72, 0.02]], -HALF - 0.03, -1, 0.03)); // prettier-ignore
  }
  p.label('S54 B32', 0.9, 0.17, [-0.957, 0.02, -0.9, 0, -Math.PI / 2, 0], CAST);
  p.label('87.0 × 91.0', 0.62, 0.1, [0.957, 0.0, -1.1, 0, Math.PI / 2, 0], CAST);
  // Dipstick tube
  p.add('satin', Kit.tube([[0.9, 0.55, 0.98], [0.78, 1.0, 0.98], [0.72, 1.7, 0.95], [0.76, 2.2, 0.91], [1.0, 2.3, 0.91], [1.3, 2.36, 0.91]], 0.026, 26, 8)); // prettier-ignore
  p.add('yellow', Kit.at(Kit.torus(0.055, 0.015, 'z', 18, 6), 1.36, 2.38, 0.91));
}
