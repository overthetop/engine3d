import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { HALF } from '../shapes';

const CAST = { color: '#7f8891', metalness: 0.6, roughness: 0.6 };
/** Between the bores, front to rear. */
const WEBS = dims.mains.slice(1, -1);
/** Distance of the head bolts from the middle, and their z. */
export const BOLT_X = 0.5;
export const BOLT_Z = dims.mains.map((z) => z * 0.99);
/** Holes for the coolant on its way from the block to the head. */
export const PASSAGES: readonly Vec2[] = dims.bores.flatMap((z) => [-0.57, 0.57].flatMap((x) => [-0.17, 0.17].map((dz): Vec2 => [x, z + dz]))); // prettier-ignore
/** Joint with the oil pan. */
export const SKIRT_Y = -0.55;
/** Outer half width of the crankcase, and of the wall around the cylinders. */
export const SKIRT_W = 0.94;
const WALL_W = 0.6;

/** Cast iron block: four bores, five bulkheads for the crankshaft and a skirt that reaches far below it. */
export function block(p: Part): void {
  barrels(p);
  crankcase(p);
  outside(p);
  rear(p);
  p.anchors.push(...dims.bores.map((z) => [0, dims.deckY, z] as const));
}

function barrels(p: Part): void {
  const { boreR, deckY } = dims;
  const side: Vec2[] = Array.from({ length: 57 }, (_, i) => {
    const z = -HALF + (2 * HALF * i) / 56;
    const nearest = Math.min(...dims.bores.map((c) => Math.abs(z - c)));
    return [nearest < 0.58 ? Math.max(0.53, Math.sqrt(0.58 ** 2 - nearest ** 2)) : 0.53, z];
  });
  const barrel = Kit.poly([...side, ...side.map(([x, z]): Vec2 => [-x, z]).reverse()]);
  const deck = Kit.rect(1.36, HALF * 2, 0.09);
  const face = Kit.rect(1.34, HALF * 2 - 0.02, 0.08);
  for (const z of dims.bores) {
    Kit.hole(barrel, 0, z, boreR + 0.02);
    Kit.hole(deck, 0, z, boreR + 0.02);
    Kit.hole(face, 0, z, boreR + 0.004);
    p.add('liner', Kit.at(Kit.lathe([[boreR + 0.03, 0.8], [boreR + 0.03, deckY - 0.01], [boreR + 0.006, deckY - 0.01], [boreR, deckY - 0.018], [boreR, 0.82], [boreR + 0.03, 0.8]], 48), 0, 0, z)); // prettier-ignore
  }
  for (const z of BOLT_Z) for (const x of [-BOLT_X, BOLT_X]) Kit.hole(face, x, z, 0.055);
  p.add('iron', Kit.plan(barrel, 0.84, deckY - 0.12, { bevel: 0, curve: 14, crease: 0.5 }));
  p.add('iron', Kit.plan(deck, deckY - 0.16, deckY - 0.012, { bevel: 0.012, curve: 14 }));
  p.add('deck', Kit.plan(face, deckY - 0.012, deckY, { bevel: 0, curve: 20 }));
  for (const [x, z] of PASSAGES) p.add('dark', Kit.at(Kit.cyl(0.032, 0.004, 'y', 8, 0), x, deckY + 0.001, z));
}

function crankcase(p: Part): void {
  const inside = p.addHidden();
  const wall: Vec2[] = [[0.53, 1.14], [WALL_W + 0.06, 1.08], [SKIRT_W, 0.66], [SKIRT_W, -0.44], [1.02, -0.48], [1.02, SKIRT_Y], [0.86, SKIRT_Y], [0.86, 0.6], [0.53, 0.98]]; // prettier-ignore
  p.add('iron', Kit.ext(Kit.poly(wall.toReversed()), HALF * 2, { bevel: 0.012 }));
  p.add('iron', Kit.ext(Kit.poly(wall.map(([x, y]) => [-x, y])), HALF * 2, { bevel: 0.012 }));
  for (const z of dims.mains) {
    const end = Math.abs(z) > 1.7;
    const s = Kit.poly([[-0.88, 0.6], [-0.88, 0], [-0.335, 0]]); // prettier-ignore
    s.absarc(0, 0, 0.335, Math.PI, 0, true);
    for (const [x, y] of [[0.88, 0], [0.88, 0.6], [0.53, 1.0], [-0.53, 1.0]]) s.lineTo(x, y); // prettier-ignore
    // The front and rear walls are thicker, and are seen from outside
    p.mesh('iron', [Kit.at(Kit.ext(s, end ? 0.26 : 0.2, { curve: 14 }), 0, 0, end ? Math.sign(z) * (HALF - 0.13) : z)], end ? undefined : inside); // prettier-ignore
    const shell = new Shape();
    shell.absarc(0, 0, 0.337, 0, Math.PI, false);
    shell.absarc(0, 0, 0.303, Math.PI, 0, true);
    p.mesh('bronze', [Kit.at(Kit.ext(shell, 0.18, { bevel: 0, curve: 14 }), 0, 0, z)], inside);
  }
  // One jet for each piston, which sprays oil at it from below
  for (const z of dims.bores) p.mesh('zinc', [Kit.at(Kit.cyl(0.04, 0.05, 'y', 10), 0.47, 0.78, z + 0.32), Kit.tube([[0.47, 0.76, z + 0.32], [0.42, 0.74, z + 0.24], [0.33, 0.8, z + 0.12]], 0.014, 8, 6)], inside); // prettier-ignore
}

function outside(p: Part): void {
  for (const x of [-1, 1]) {
    for (const z of WEBS) {
      p.add('iron', Kit.at(Kit.box(0.1, 1.0, 0.055), x * 0.54, 1.6, z));
      p.add('iron', Kit.at(Kit.cyl(0.06, 0.66, 'y', 12), x * 0.585, 1.82, z));
    }
    for (const z of [-1.76, -1.365, -0.91, -0.455, 0, 0.455, 0.91, 1.365, 1.76]) {
      p.add('iron', Kit.at(Kit.box(0.045, 0.9, 0.045, 0.012), x * (SKIRT_W + 0.005), 0.02, z));
    }
    // Ribs along the skirt and below the deck
    for (const y of [0.4, 0, -0.32]) p.add('iron', Kit.at(Kit.box(0.05, 0.05, HALF * 2 - 0.08), x * (SKIRT_W + 0.005), y, 0)); // prettier-ignore
    p.add('iron', Kit.at(Kit.box(0.06, 0.06, HALF * 2 - 0.08), x * 0.63, 2.03, 0));
    // Core plugs
    for (const z of dims.bores) {
      const plug = Kit.lathe([[0, 0], [0.13, 0], [0.13, 0.03], [0.11, 0.03], [0.09, 0.01], [0, 0.01]], 20, 'x'); // prettier-ignore
      p.add('satin', Kit.at(plug, x * 0.568, 1.66, z, 0, x > 0 ? 0 : Math.PI));
    }
    // Bosses for the engine supports
    for (const dz of [-0.2, 0.2]) {
      p.add('iron', Kit.at(Kit.cyl(0.08, 0.14, 'x', 16), x * 0.98, 0.18, 0.2 + dz));
      p.add('dark', Kit.at(Kit.cyl(0.04, 0.01, 'x', 12, 0), x * 1.051, 0.18, 0.2 + dz));
    }
  }
  // Main oil gallery on the intake side
  p.add('iron', Kit.at(Kit.cyl(0.075, HALF * 2 - 0.06, 'z', 14), 0.6, 1.24, 0));
  p.add('brass', Kit.at(Kit.hex(0.05, 0.03, 'z'), 0.6, 1.24, -HALF + 0.02));
  // Raised pad with the engine code, on the exhaust side
  p.add('iron', Kit.at(Kit.box(0.04, 0.2, 0.74, 0.01), -SKIRT_W, 0.2, -1.1));
  p.label('204D4', 0.62, 0.15, [-0.9615, 0.2, -1.1, 0, -Math.PI / 2, 0], CAST);
  p.label('2.0 · 84 × 90', 0.8, 0.11, [0.9415, 0.2, -0.68, 0, Math.PI / 2, 0], CAST);
}

/** Aluminum flange with the seal of the crankshaft. */
function rear(p: Part): void {
  const s = Kit.poly([[-0.72, -0.5], [0.72, -0.5], [0.72, 0.1], [0.42, 0.6], [-0.42, 0.6], [-0.72, 0.1]]); // prettier-ignore
  Kit.hole(s, 0, 0, 0.38);
  p.add('diecast', Kit.at(Kit.ext(s, 0.035, { curve: 18 }), 0, 0, -HALF - 0.012));
  p.add('rubber', Kit.at(Kit.ring(0.335, 0.382, 0.04, 'z', 36), 0, 0, -HALF - 0.012));
  p.add('zinc', Kit.boltsOn([[-0.64, -0.42], [0.64, -0.42], [-0.65, 0.08], [0.65, 0.08], [0.38, 0.52], [-0.38, 0.52]], -HALF - 0.028, -1, 0.026)); // prettier-ignore
}
