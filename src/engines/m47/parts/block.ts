import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { M47Moving } from '../moving';
import { HALF, SKIRT_Y } from '../shapes';

const CAST = { color: '#7f8891', metalness: 0.6, roughness: 0.6 };
/** Between the bores, front to rear. */
const WEBS = dims.mains.slice(1, -1);
/** Distance of the head bolts from the middle, and their z. */
export const BOLT_X = 0.5;
export const BOLT_Z = dims.mains.map((z) => z * 0.99);
/** Holes for the coolant on its way from the block to the head. */
export const PASSAGES: readonly Vec2[] = dims.bores.flatMap((z) => [-0.57, 0.57].flatMap((x) => [-0.17, 0.17].map((dz): Vec2 => [x, z + dz]))); // prettier-ignore
/** Outer half width of the crankcase, and of the wall around the cylinders. */
const SKIRT_W = 0.94;
const WALL_W = 0.6;
/** Ring of the speed sensor, and the plate in front of the gearbox. */
const RELUCTOR = { r: 0.435, z: -HALF - 0.09 };
const PLATE_Z = -HALF - 0.035;

/** Cast iron block: four bores, five bulkheads for the crankshaft and a skirt that reaches far below it. */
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
  }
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

/** Seal cap at the rear end of the crankshaft. The ring behind it has magnetic poles for the speed sensor. */
export function rearseal(p: Part, moving: M47Moving): void {
  const s = Kit.poly([[-0.72, -0.5], [0.72, -0.5], [0.72, 0.1], [0.42, 0.6], [-0.42, 0.6], [-0.72, 0.1]]); // prettier-ignore
  Kit.hole(s, 0, 0, 0.38);
  p.add('diecast', Kit.at(Kit.ext(s, 0.035, { curve: 18 }), 0, 0, -HALF - 0.018));
  p.add('diecast', Kit.at(Kit.ring(0.45, 0.48, 0.09, 'z', 40), 0, 0, -HALF - 0.07));
  p.add('rubber', Kit.at(Kit.ring(0.335, 0.382, 0.04, 'z', 36), 0, 0, -HALF - 0.012));
  p.add('zinc', Kit.boltsOn([[-0.64, -0.42], [0.64, -0.42], [-0.65, 0.08], [0.65, 0.08], [0.38, 0.52], [-0.38, 0.52]], -HALF - 0.034, -1, 0.026)); // prettier-ignore
  const spin = turning(moving, p.addGroup(), 1);
  const ring = (r0: number, r1: number, depth: number) => Kit.at(Kit.ring(r0, r1, depth, 'z', 48, 0), 0, 0, RELUCTOR.z);
  p.mesh('satin', [ring(0.33, 0.4, 0.02)], spin);
  p.mesh('plastic', [ring(0.4, RELUCTOR.r, 0.04)], spin);
  p.anchors.push([0.6, 0, -HALF], [-0.6, 0, -HALF]);
}

/** Thin plate that closes the gap between block and gearbox, with an opening for the starter. */
export function rearplate(p: Part): void {
  const arc = (r: number, from: number, to: number) =>
    Array.from({ length: 33 }, (_, i): Vec2 => {
      const a = from + ((to - from) * i) / 32;
      return [Math.cos(a) * r, Math.sin(a) * r];
    });
  const [low, high] = [-0.62, Math.PI + 0.62];
  const plate = Kit.poly([...arc(1.36, low, 0.02), [1.56, 0.12], [1.56, 0.56], [1.3, 0.7], ...arc(1.36, 0.56, high), ...arc(1.1, high, low)]); // prettier-ignore
  Kit.hole(plate, 1.27, 0.36, 0.19);
  const holes = [0.95, 1.5, 2.1, 2.7, 3.3, 3.62].map((a): Vec2 => [Math.cos(a) * 1.28, Math.sin(a) * 1.28]);
  for (const [x, y] of holes) Kit.hole(plate, x, y, 0.045);
  p.add('satin', Kit.at(Kit.ext(plate, 0.012, { bevel: 0, curve: 14 }), 0, 0, PLATE_Z));
  p.add(
    'zinc',
    holes.map(([x, y]) => Kit.at(Kit.ring(0.05, 0.07, 0.02, 'z', 14, 0), x, y, PLATE_Z)),
  );
  p.anchors.push([-1.2, 0.3, PLATE_Z], [1.2, 0.8, PLATE_Z]);
}

/** One nozzle below each piston sprays oil against it, and a small one in front oils the chain. */
export function jets(p: Part): void {
  for (const z of dims.bores) {
    const at = z + 0.32;
    p.add('zinc', Kit.at(Kit.box(0.13, 0.03, 0.22, 0.006), 0.48, 0.79, at), Kit.at(Kit.cyl(0.05, 0.1, 'y', 12), 0.48, 0.745, at - 0.04)); // prettier-ignore
    p.add('satin', Kit.tube([[0.48, 0.73, at - 0.04], [0.45, 0.715, at - 0.1], [0.39, 0.73, at - 0.17], [0.33, 0.82, at - 0.2]], 0.024, 10, 7)); // prettier-ignore
    p.add('bolt', Kit.at(Kit.hex(0.035, 0.03), 0.48, 0.762, at + 0.06));
    p.anchors.push([0.47, 0.78, at]);
  }
  p.add('zinc', Kit.at(Kit.cyl(0.03, 0.1, 'z', 10), 0.42, 0.5, HALF + 0.02));
  p.add('satin', Kit.tube([[0.42, 0.5, HALF + 0.06], [0.42, 0.52, HALF + 0.11], [0.45, 0.58, HALF + 0.15]], 0.014, 8, 7)); // prettier-ignore
}
