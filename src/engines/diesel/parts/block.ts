import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { BALANCE, COOLANT_PUMP } from '../drives';
import type { DieselMoving } from '../moving';
import { HALF, SKIRT_Y } from '../shapes';

const CAST = { color: '#7f8891', metalness: 0.6, roughness: 0.6 };
/** Distance of the head bolts from the middle, and their z. */
export const BOLT_X = 0.5;
export const BOLT_Z = [1.75, 0.88, 0, -0.88, -1.75];
/** Holes for the coolant on its way from the block to the head. */
export const PASSAGES: readonly Vec2[] = dims.bores.flatMap((z) => [-0.57, 0.57].flatMap((x) => [-0.17, 0.17].map((dz): Vec2 => [x, z + dz]))); // prettier-ignore
/** Outer half width of the crankcase, and of the wall around the cylinders. */
export const SKIRT_W = 0.94;
const WALL_W = 0.6;
/** Behind this plane the tunnels of the balancer shafts widen for their gears. */
const GEAR_Z = -1.58;
const TUNNEL_R = 0.27;
const GEAR_R = 0.41;
/** Ring of the speed sensor. */
export const RELUCTOR = { r: 0.435, z: -HALF - 0.09 };
/** The valve that sets the stage of the oil pump, on the intake side above the pan. */
export const OIL_VALVE = { x: SKIRT_W, y: -0.16, z: 0.84 } as const;

/** Cast iron block: four bores, five bulkheads for the crankshaft, and a tunnel for a balancer shaft on each side. */
export function block(p: Part): void {
  barrels(p);
  crankcase(p);
  outside(p);
  p.anchors.push(...dims.bores.map((z) => [0, dims.deckY, z] as const));
}

function barrels(p: Part): void {
  const { boreR, deckY } = dims;
  const side: Vec2[] = Array.from({ length: 57 }, (_, i) => {
    const z = -HALF + (2 * HALF * i) / 56;
    const nearest = Math.min(...dims.bores.map((c) => Math.abs(z - c)));
    return [nearest < 0.57 ? Math.max(0.53, Math.sqrt(0.57 ** 2 - nearest ** 2)) : 0.53, z];
  });
  const barrel = Kit.poly([...side, ...side.map(([x, z]): Vec2 => [-x, z]).reverse()]);
  const deck = Kit.rect(1.36, HALF * 2, 0.09);
  const face = Kit.rect(1.34, HALF * 2 - 0.02, 0.08);
  for (const z of dims.bores) {
    Kit.hole(barrel, 0, z, boreR + 0.02);
    Kit.hole(deck, 0, z, boreR + 0.02);
    Kit.hole(face, 0, z, boreR + 0.004);
    p.add('liner', Kit.at(Kit.lathe([[boreR + 0.03, 0.95], [boreR + 0.03, deckY - 0.01], [boreR + 0.006, deckY - 0.01], [boreR, deckY - 0.018], [boreR, 0.97], [boreR + 0.03, 0.95]], 38), 0, 0, z)); // prettier-ignore
  }
  for (const z of BOLT_Z) for (const x of [-BOLT_X, BOLT_X]) Kit.hole(face, x, z, 0.055);
  p.add('iron', Kit.plan(barrel, 0.96, deckY - 0.12, { bevel: 0, curve: 14, crease: 0.5 }));
  p.add('iron', Kit.plan(deck, deckY - 0.16, deckY - 0.012, { bevel: 0.012, curve: 14 }));
  p.add('deck', Kit.plan(face, deckY - 0.012, deckY, { bevel: 0, curve: 12 }));
  for (const [x, z] of PASSAGES) p.add('dark', Kit.at(Kit.cyl(0.032, 0.004, 'y', 8, 0), x, deckY + 0.001, z));
}

const arc = ([x, y]: Vec2, r: number, from: number, to: number): Vec2[] =>
  Array.from({ length: 15 }, (_, i) => {
    const a = from + ((to - from) * i) / 14;
    return [x + Math.cos(a) * r, y + Math.sin(a) * r];
  });

/** Section of the wall of the crankcase, which bends around the tunnel of a balancer shaft. */
function wall([cx, cy]: Vec2, r: number, idler?: Vec2): Vec2[] {
  const at: Vec2 = [Math.abs(cx), cy];
  const foot = idler ? idler[1] - 0.28 : cy - r;
  const below = idler ? arc([-idler[0], idler[1]], 0.28, 0.5, -1.2) : [];
  const within = idler ? arc([-idler[0], idler[1]], 0.23, -1.2, 0.5) : [];
  return [[0.53, 1.24], [WALL_W, 1.2], ...arc(at, r, 1.5, -0.95), ...below, [SKIRT_W, foot], [SKIRT_W, -0.42], [1.02, -0.46], [1.02, SKIRT_Y], [0.89, SKIRT_Y], [0.89, foot], ...within, ...arc(at, r - 0.05, -1.2, 1.65), [0.53, 1.1]]; // prettier-ignore
}

function crankcase(p: Part): void {
  const inside = p.addHidden();
  for (const [center, side] of [
    [BALANCE.second, 1],
    [BALANCE.first, -1],
  ] as const) {
    // prettier-ignore
    for (const [from, to, r] of [[GEAR_Z, HALF, TUNNEL_R], [-HALF, GEAR_Z, GEAR_R]]) {
      // prettier-ignore
      const half = wall(center, r, side < 0 && r === GEAR_R ? BALANCE.idlerAt : undefined);
      const shape = Kit.poly(side > 0 ? half.toReversed() : half.map(([x, y]): Vec2 => [-x, y]));
      p.add('iron', Kit.at(Kit.ext(shape, to - from, { bevel: 0.01, crease: 0.7 }), 0, 0, (from + to) / 2));
    }
    // Plugs that close both ends of the tunnel
    p.add('iron', Kit.at(Kit.cyl(GEAR_R - 0.045, 0.05, 'z', 40), ...center, -HALF + 0.03));
    p.add('satin', Kit.at(Kit.lathe([[0, 0], [0.22, 0], [0.22, 0.05], [0.2, 0.05], [0.18, 0.015], [0, 0.015]], 30, 'z'), ...center, HALF - 0.04)); // prettier-ignore
  }
  for (const z of dims.mains) {
    const end = Math.abs(z) > 1.7;
    const s = Kit.poly([[-0.88, 0.3], [-0.88, 0], [-0.335, 0]]); // prettier-ignore
    s.absarc(0, 0, 0.335, Math.PI, 0, true);
    for (const [x, y] of [[0.88, 0], [0.88, 0.22], [0.62, 0.3], [0.6, 1.0], [-0.6, 1.0], [-0.62, 0.4]]) s.lineTo(x, y); // prettier-ignore
    const thick = z > 1.7 ? 0.26 : 0.16;
    // The front and rear walls are seen from outside
    p.mesh('iron', [Kit.at(Kit.ext(s, thick, { curve: 14 }), 0, 0, end ? Math.sign(z) * (HALF - thick / 2) : z)], end ? undefined : inside); // prettier-ignore
  }
}

function outside(p: Part): void {
  for (const x of [-1, 1]) {
    for (const z of BOLT_Z.slice(1, -1)) {
      p.add('iron', Kit.at(Kit.box(0.1, 1.0, 0.055), x * 0.54, 1.7, z));
      p.add('iron', Kit.at(Kit.cyl(0.06, 0.66, 'y', 12), x * 0.585, 1.92, z));
    }
    for (const z of [-1.7, -1.32, -0.88, -0.44, 0, 0.44, 0.88, 1.32, 1.7]) p.add('iron', Kit.at(Kit.box(0.045, 0.52, 0.045, 0.012), x * (SKIRT_W + 0.005), -0.16, z)); // prettier-ignore
    // Ribs along the skirt, and below the deck
    for (const y of [0.02, -0.28]) p.add('iron', Kit.at(Kit.box(0.05, 0.05, HALF * 2 - 0.08), x * (SKIRT_W + 0.005), y, 0)); // prettier-ignore
    p.add('iron', Kit.at(Kit.box(0.06, 0.06, HALF * 2 - 0.08), x * 0.63, 2.13, 0));
    // Core plugs
    for (const z of dims.bores) {
      const plug = Kit.lathe([[0, 0], [0.13, 0], [0.13, 0.03], [0.11, 0.03], [0.09, 0.01], [0, 0.01]], 20, 'x'); // prettier-ignore
      p.add('satin', Kit.at(plug, x * 0.558, 1.74, z, 0, x > 0 ? 0 : Math.PI));
    }
  }
  // Main oil gallery on the intake side
  p.add('iron', Kit.at(Kit.cyl(0.075, HALF * 2 - 0.06, 'z', 14), 0.58, 1.3, 0));
  p.add('brass', Kit.at(Kit.hex(0.05, 0.03, 'z'), 0.58, 1.3, -HALF + 0.02));
  // Seat of the coolant pump, with the channel into the water jacket
  const { x, y } = COOLANT_PUMP;
  p.add('iron', Kit.at(Kit.ring(0.24, 0.34, 0.4, 'z', 40), x, y, HALF - 0.2), Kit.at(Kit.cyl(0.3, 0.06, 'z', 36), x, y, HALF - 0.37)); // prettier-ignore
  p.add('iron', Kit.at(Kit.box(0.3, 0.5, 0.36, 0.04), 0.58, y, HALF - 0.2));
  // Raised pad with the engine code, on the exhaust side
  p.add('iron', Kit.at(Kit.box(0.04, 0.18, 0.62, 0.01), -SKIRT_W - 0.02, 0.14, -0.66));
  p.label('CRUA', 0.5, 0.13, [-0.9815, 0.14, -0.66, 0, -Math.PI / 2, 0], CAST);
  p.label('2.0 · 81 × 95.5', 0.8, 0.1, [0.9665, -0.13, -0.66, 0, Math.PI / 2, 0], CAST);
}

/** Seal cap at the rear end of the crankshaft. The ring behind it has magnetic poles for the speed sensor. */
export function rearseal(p: Part, moving: DieselMoving): void {
  const s = Kit.poly([[-0.72, -0.48], [0.72, -0.48], [0.72, 0.1], [0.42, 0.56], [-0.42, 0.56], [-0.72, 0.1]]); // prettier-ignore
  Kit.hole(s, 0, 0, 0.38);
  p.add('diecast', Kit.at(Kit.ext(s, 0.035, { curve: 18 }), 0, 0, -HALF - 0.018));
  p.add('diecast', Kit.at(Kit.ring(0.45, 0.48, 0.09, 'z', 40), 0, 0, -HALF - 0.07));
  p.add('rubber', Kit.at(Kit.ring(0.335, 0.382, 0.04, 'z', 36), 0, 0, -HALF - 0.012));
  p.add('zinc', Kit.boltsOn([[-0.64, -0.4], [0.64, -0.4], [-0.65, 0.08], [0.65, 0.08], [0.38, 0.48], [-0.38, 0.48]], -HALF - 0.034, -1, 0.026)); // prettier-ignore
  const spin = turning(moving, p.addGroup(), 1);
  const ring = (r0: number, r1: number, depth: number) => Kit.at(Kit.ring(r0, r1, depth, 'z', 48, 0), 0, 0, RELUCTOR.z);
  p.mesh('satin', [ring(0.33, 0.4, 0.02)], spin);
  p.mesh('plastic', [ring(0.4, RELUCTOR.r, 0.04)], spin);
  p.anchors.push([0.6, 0, -HALF], [-0.6, 0, -HALF]);
}

/** One nozzle below each piston sprays oil against it. */
export function jets(p: Part): void {
  for (const z of dims.bores) {
    const at = z + 0.32;
    p.add('zinc', Kit.at(Kit.box(0.13, 0.03, 0.22, 0.006), 0.48, 0.85, at), Kit.at(Kit.cyl(0.05, 0.1, 'y', 12), 0.48, 0.805, at - 0.04)); // prettier-ignore
    p.add('satin', Kit.tube([[0.48, 0.77, at - 0.04], [0.475, 0.72, at - 0.08], [0.45, 0.7, at - 0.14], [0.42, 0.75, at - 0.2]], 0.024, 10, 7)); // prettier-ignore
    p.add('bolt', Kit.at(Kit.hex(0.035, 0.03), 0.48, 0.822, at + 0.06));
    p.anchors.push([0.47, 0.84, at]);
  }
}

/** Valve that switches the oil pump between its two stages, and beside it the connection for the vacuum line. */
export function oilvalve(p: Part): void {
  const { x, y, z } = OIL_VALVE;
  p.add('diecast', Kit.at(Kit.cyl(0.09, 0.1, 'x', 22), x + 0.07, y, z));
  p.add('zinc', Kit.at(Kit.cyl(0.075, 0.2, 'x', 24), x + 0.2, y, z), Kit.at(Kit.hex(0.085, 0.04, 'x'), x + 0.13, y, z));
  p.add('black', Kit.at(Kit.cyl(0.07, 0.07, 'x', 20), x + 0.33, y, z));
  // Elbow of the vacuum line
  p.add('diecast', Kit.at(Kit.cyl(0.07, 0.1, 'x', 18), x + 0.07, y + 0.14, z - 0.24));
  p.add('plastic', Kit.tube([[x + 0.1, y + 0.14, z - 0.24], [x + 0.2, y + 0.14, z - 0.24], [x + 0.24, y + 0.2, z - 0.24], [x + 0.25, y + 0.34, z - 0.24]], 0.04, 14, 12)); // prettier-ignore
  p.add('anod', Kit.tube([[x + 0.25, y + 0.3, z - 0.24], [x + 0.27, y + 0.62, z - 0.2], [1.25, 0.8, 0.7], [1.27, 1.1, 0.72]], 0.05, 26, 12)); // prettier-ignore
  p.add('dark', Kit.aim(Kit.cyl(0.036, 0.006, 'y', 12, 0), [1.2702, 1.103, 0.7203], [0.02, 0.3, 0.02]));
  p.anchors.push([x + 0.2, y, z]);
}
