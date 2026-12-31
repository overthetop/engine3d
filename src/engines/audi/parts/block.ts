import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { BALANCER } from '../chain';
import { dims } from '../dims';
import { HALF } from '../shapes';

const CAST = { color: '#7f8891', metalness: 0.6, roughness: 0.6 };
/** Between the bores, front to rear. */
const WEBS = dims.mains.slice(1, -1);
/** Distance of the head bolts from the middle, and their z. */
export const BOLT_X = 0.47;
export const BOLT_Z = dims.mains.map((z) => z * 0.995);
/** Joint with the upper oil pan. */
export const SKIRT_Y = -0.55;
/** Tunnels that the balance shafts turn in. */
const TUNNEL = { inner: 0.215, outer: 0.255 };

/** Thin-walled cast iron block: four bores, five bulkheads, a long skirt, and a tunnel for a balance shaft on each side. */
export function block(p: Part): void {
  barrels(p);
  crankcase(p);
  outside(p);
  p.anchors.push(...dims.bores.map((z) => [0, dims.deckY, z] as const));
}

function barrels(p: Part): void {
  const { boreR } = dims;
  const side: Vec2[] = Array.from({ length: 57 }, (_, i) => {
    const z = -HALF + (2 * HALF * i) / 56;
    const nearest = Math.min(...dims.bores.map((c) => Math.abs(z - c)));
    return [nearest < 0.56 ? Math.max(0.5, Math.sqrt(0.56 ** 2 - nearest ** 2)) : 0.5, z];
  });
  const barrel = Kit.poly([...side, ...side.map(([x, z]): Vec2 => [-x, z]).reverse()]);
  const deck = Kit.rect(1.32, HALF * 2, 0.09);
  const face = Kit.rect(1.3, HALF * 2 - 0.02, 0.08);
  for (const z of dims.bores) {
    Kit.hole(barrel, 0, z, boreR + 0.02);
    Kit.hole(deck, 0, z, boreR + 0.02);
    Kit.hole(face, 0, z, boreR + 0.004);
    p.add('liner', Kit.at(Kit.lathe([[boreR + 0.03, 0.88], [boreR + 0.03, 2.19], [boreR + 0.006, 2.19], [boreR, 2.182], [boreR, 0.9], [boreR + 0.03, 0.88]], 48), 0, 0, z)); // prettier-ignore
  }
  for (const z of BOLT_Z) for (const x of [-BOLT_X, BOLT_X]) Kit.hole(face, x, z, 0.045);
  p.add('iron', Kit.plan(barrel, 0.92, 2.08, { bevel: 0, curve: 14, crease: 0.5 }));
  p.add('iron', Kit.plan(deck, 2.05, 2.188, { bevel: 0.012, curve: 10 }));
  p.add('deck', Kit.plan(face, 2.188, dims.deckY, { bevel: 0, curve: 14 }));
  // Coolant passages in the deck, small ones between the bores
  for (const z of dims.bores) for (const x of [-0.55, 0.55]) for (const dz of [-0.16, 0.16]) p.add('dark', Kit.at(Kit.cyl(0.032, 0.004, 'y', 8, 0), x, 2.201, z + dz)); // prettier-ignore
  for (const z of WEBS) for (const x of [-0.2, 0.2]) p.add('dark', Kit.at(Kit.cyl(0.018, 0.004, 'y', 8, 0), x, 2.201, z)); // prettier-ignore
}

function crankcase(p: Part): void {
  const inside = p.addHidden();
  const wall: Vec2[] = [[0.5, 1.12], [0.62, 1.08], [0.92, 0.62], [0.92, -0.44], [1.0, -0.48], [1.0, SKIRT_Y], [0.85, SKIRT_Y], [0.85, 0.56], [0.5, 0.96]]; // prettier-ignore
  p.add('iron', Kit.ext(Kit.poly(wall.toReversed()), HALF * 2, { bevel: 0.012 }));
  p.add('iron', Kit.ext(Kit.poly(wall.map(([x, y]) => [-x, y])), HALF * 2, { bevel: 0.012 }));
  for (const z of dims.mains) {
    const end = Math.abs(z) > 1.7;
    const s = Kit.poly([[-0.86, 0.58], [-0.86, 0], [-0.292, 0]]); // prettier-ignore
    s.absarc(0, 0, 0.292, Math.PI, 0, true);
    for (const [x, y] of [[0.86, 0], [0.86, 0.58], [0.5, 0.98], [-0.5, 0.98]]) s.lineTo(x, y); // prettier-ignore
    // The front and rear walls are thicker, and are seen from outside
    p.mesh('iron', [Kit.at(Kit.ext(s, end ? 0.24 : 0.18, { curve: 8 }), 0, 0, end ? Math.sign(z) * (HALF - 0.12) : z)], end ? undefined : inside); // prettier-ignore
  }
  for (const [x, y] of [BALANCER.exhaust, BALANCER.intake]) {
    for (const [from, to] of [
      [1.42, HALF],
      [0.34, 1.0],
      [-1.0, -0.34],
      [-HALF, -1.42],
    ])
      p.add('iron', Kit.at(Kit.ring(TUNNEL.inner, TUNNEL.outer, to - from, 'z', 36), x, y, (from + to) / 2));
    p.add('iron', Kit.at(outerHalf(x > 0), x, y, 0));
  }
}

/** The outer wall of a tunnel, which runs through from front to rear. */
function outerHalf(right: boolean) {
  const s = new Shape();
  const from = right ? -1.35 : Math.PI - 1.9;
  const to = right ? 1.9 : Math.PI + 1.35;
  s.absarc(0, 0, TUNNEL.outer - 0.004, from, to, false);
  s.absarc(0, 0, TUNNEL.inner + 0.004, to, from, true);
  return Kit.ext(s, HALF * 2 - 0.02, { bevel: 0, curve: 18, crease: 0.4 });
}

function outside(p: Part): void {
  for (const x of [-1, 1]) {
    for (const z of WEBS) {
      p.add('iron', Kit.at(Kit.box(0.1, 1.0, 0.055), x * 0.51, 1.58, z));
      p.add('iron', Kit.at(Kit.cyl(0.055, 0.62, 'y', 12), x * 0.56, 1.78, z));
    }
    for (const z of [-1.7, -1.32, -0.88, -0.44, 0, 0.44, 0.88, 1.32, 1.7]) {
      p.add('iron', Kit.at(Kit.box(0.045, 0.86, 0.045, 0.012), x * 0.925, 0.02, z));
    }
    // Ribs along the skirt and below the deck
    p.add('iron', Kit.at(Kit.box(0.05, 0.05, HALF * 2 - 0.08), x * 0.925, 0.3, 0));
    p.add('iron', Kit.at(Kit.box(0.05, 0.05, HALF * 2 - 0.08), x * 0.925, -0.2, 0));
    p.add('iron', Kit.at(Kit.box(0.06, 0.06, HALF * 2 - 0.08), x * 0.6, 2.0, 0));
    // Screws that hold the main bearing caps from the side
    for (const z of dims.mains) p.add('bolt', Kit.boltAt(0.045, 0.06, x * 0.95, -0.33, z * 0.98, 0, 0, (-x * Math.PI) / 2)); // prettier-ignore
    // Core plugs
    for (const z of dims.bores) {
      const plug = Kit.lathe([[0, 0], [0.13, 0], [0.13, 0.03], [0.11, 0.03], [0.09, 0.01], [0, 0.01]], 20, 'x'); // prettier-ignore
      p.add('satin', Kit.at(plug, x * 0.547, 1.62, z, 0, x > 0 ? 0 : Math.PI));
    }
    // Bosses for the engine supports
    for (const dz of [-0.2, 0.2]) {
      p.add('iron', Kit.at(Kit.cyl(0.08, 0.14, 'x', 16), x * 0.96, 0.12, 0.25 + dz));
      p.add('dark', Kit.at(Kit.cyl(0.04, 0.01, 'x', 12, 0), x * 1.031, 0.12, 0.25 + dz));
    }
  }
  // Two oil galleries on the intake side, one of them for the piston jets
  for (const [y, r] of [
    [1.22, 0.07],
    [1.4, 0.05],
  ]) {
    // prettier-ignore
    p.add('iron', Kit.at(Kit.cyl(r, HALF * 2 - 0.06, 'z', 14), 0.58, y, 0));
    p.add('brass', Kit.at(Kit.hex(r * 0.7, 0.03, 'z'), 0.58, y, -HALF + 0.02));
  }
  // Coarse oil separator, cast on, with its bolted lid
  p.add('iron', Kit.at(Kit.box(0.2, 0.5, 0.78, 0.03), -0.62, 1.62, -0.88));
  p.add('iron', Kit.at(Kit.box(0.03, 0.42, 0.68, 0.01), -0.735, 1.62, -0.88));
  p.label('EA888', 0.62, 0.15, [-0.957, 0.07, -0.66, 0, -Math.PI / 2, 0], CAST);
  p.label('2.0 · 82.5 × 92.8', 0.8, 0.1, [0.957, 0.07, -0.66, 0, Math.PI / 2, 0], CAST);
}

/** Jets that spray oil at the pistons from below. Each one must point at its own piston. */
export function jets(p: Part): void {
  for (const z of dims.bores) {
    // Fed from the second oil gallery, beside the bulkhead
    const from = z + (z > 0 ? -0.31 : 0.31);
    const s = Math.sign(z - from);
    p.add('zinc', Kit.at(Kit.cyl(0.055, 0.06, 'y', 14), 0.42, 0.8, from), Kit.at(Kit.box(0.24, 0.025, 0.11, 0.008), 0.43, 0.77, from), Kit.boltAt(0.026, 0.035, 0.51, 0.757, from, Math.PI)); // prettier-ignore
    p.add('steel', Kit.tube([[0.42, 0.78, from], [0.4, 0.73, from + s * 0.05], [0.36, 0.715, from + s * 0.12], [0.3, 0.755, from + s * 0.18]], 0.016, 14, 8)); // prettier-ignore
    p.anchors.push([0.4, 0.77, from]);
  }
}

/** Aluminum flange with the seal of the crankshaft. */
export function rearflange(p: Part): void {
  const s = Kit.poly([[-0.72, -0.5], [0.72, -0.5], [0.72, 0.1], [0.42, 0.6], [-0.42, 0.6], [-0.72, 0.1]]); // prettier-ignore
  Kit.hole(s, 0, 0, 0.38);
  p.add('diecast', Kit.at(Kit.ext(s, 0.035, { curve: 18 }), 0, 0, -HALF - 0.012));
  p.add('rubber', Kit.at(Kit.ring(0.335, 0.382, 0.04, 'z', 36), 0, 0, -HALF - 0.012));
  p.add('zinc', Kit.boltsOn([[-0.64, -0.42], [0.64, -0.42], [-0.65, 0.08], [0.65, 0.08], [0.38, 0.52], [-0.38, 0.52]], -HALF - 0.028, -1, 0.026)); // prettier-ignore
  p.anchors.push([0.6, 0.3, -HALF - 0.03], [-0.6, -0.4, -HALF - 0.03]);
}
