import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import type { M264Moving } from '../moving';
import { HALF, boltAt, box } from '../shapes';
import { STARTER } from './starter';

const CAST = { color: '#767d85', metalness: 0.6, roughness: 0.6 };
/** Between the bores, front to rear. */
const WEBS = dims.mains.slice(1, -1);
/** Distance of the head bolts from the middle, and their z. */
export const BOLT_X = 0.56;
export const BOLT_Z = dims.mains.map((z) => z * 0.995);
/** Joint with the oil pan. */
export const SKIRT_Y = -0.8;
/** Half the width of the crankcase. */
export const SIDE_X = 0.95;
/** Seat of the speed sensor at the rear of the exhaust side, and x of the knock sensors beside the bores. */
export const CRANK_SENSOR: Vec3 = [-1.05, 0, -1.72];
export const KNOCK_X = 0.79;
/** Middle of the consoles that carry the engine. */
export const MOUNT = { y: 0.18, z: 0.5 };

/** Outline around all four bores at one distance, never closer to the middle than "waist". */
const around = (r: number, waist: number): Vec2[] => {
  const end = dims.bores[0] + r - 0.004;
  const side = Array.from({ length: 65 }, (_, i): Vec2 => {
    const z = -end + (2 * end * i) / 64;
    const nearest = Math.min(...dims.bores.map((c) => Math.abs(z - c)));
    return [Math.max(Math.sqrt(Math.max(r ** 2 - nearest ** 2, 0)), Math.abs(z) > 1.35 ? 0.02 : waist), z];
  });
  return [...side, ...side.map(([x, z]): Vec2 => [-x, z]).reverse()];
};

/** Aluminum crankcase, cast under pressure. Its deck is open: coolant reaches the bores all the way up. */
export function block(p: Part): void {
  barrels(p);
  crankcase(p);
  outside(p);
  bell(p);
  p.anchors.push(...dims.bores.map((z) => [0, dims.deckY, z] as const));
}

function barrels(p: Part): void {
  const { boreR, deckY } = dims;
  const tower = Kit.poly(around(0.482, 0.25));
  for (const z of dims.bores) Kit.hole(tower, 0, z, boreR + 0.032);
  p.add('diecast', Kit.plan(tower, 0.94, deckY - 0.001, { bevel: 0, curve: 10, crease: 0.5 }));
  const walls = (w: number) => {
    const s = Kit.rect(w, HALF * 2, 0.09);
    s.holes.push(Kit.holeOf(around(0.548, 0.38)));
    return s;
  };
  p.add('diecast', Kit.plan(walls(1.5), 1.05, deckY - 0.02, { bevel: 0, curve: 5, crease: 0.5 }));
  const face = walls(1.48);
  for (const z of BOLT_Z) for (const x of [-BOLT_X, BOLT_X]) Kit.hole(face, x, z, 0.045);
  p.add('deck', Kit.plan(face, deckY - 0.02, deckY, { bevel: 0, curve: 5 }));
  // Floor of the water jacket
  const floor = Kit.rect(1.46, HALF * 2 - 0.02, 0.09);
  for (const z of dims.bores) Kit.hole(floor, 0, z, boreR + 0.04);
  p.add('aluDark', Kit.plan(floor, 1.04, 1.09, { bevel: 0, curve: 8 }));
}

function crankcase(p: Part): void {
  const inside = p.addHidden();
  const wall: Vec2[] = [[0.56, 1.14], [0.75, 1.08], [SIDE_X, 0.62], [SIDE_X, SKIRT_Y + 0.11], [1.05, SKIRT_Y + 0.07], [1.05, SKIRT_Y], [0.87, SKIRT_Y], [0.87, 0.56], [0.52, 0.96]]; // prettier-ignore
  p.add('diecast', Kit.ext(Kit.poly(wall.toReversed()), HALF * 2, { bevel: 0.012 }));
  p.add('diecast', Kit.ext(Kit.poly(wall.map(([x, y]) => [-x, y])), HALF * 2, { bevel: 0.012 }));
  for (const z of dims.mains) {
    const end = Math.abs(z) > 1.7;
    const s = Kit.poly([[-0.88, 0.58], [-0.88, 0], [-0.292, 0]]); // prettier-ignore
    s.absarc(0, 0, 0.292, Math.PI, 0, true);
    for (const [x, y] of [[0.88, 0], [0.88, 0.58], [0.52, 0.98], [-0.52, 0.98]]) s.lineTo(x, y); // prettier-ignore
    // The front and rear walls are thicker, and are seen from outside
    p.mesh('diecast', [Kit.at(Kit.ext(s, end ? 0.25 : 0.18, { curve: 6 }), 0, 0, end ? Math.sign(z) * (HALF - 0.125) : z)], end ? undefined : inside); // prettier-ignore
  }
}

function outside(p: Part): void {
  for (const x of [-1, 1]) {
    for (const z of [...WEBS, -1.78, 1.78]) {
      p.add('diecast', Kit.at(box(0.07, 0.96, 0.05, 0.012), x * 0.77, 1.6, z));
      p.add('diecast', Kit.at(Kit.cyl(0.06, 0.34, 'y', 10), x * 0.75, 1.95, z));
    }
    for (const z of [-1.7, -1.1, -0.66, 1.2, 1.7]) p.add('diecast', Kit.at(box(0.045, 1.2, 0.04, 0.012), x * 0.965, -0.06, z)); // prettier-ignore
    // Ribs along the skirt and below the deck, and one that leans from the gearbox toward the front
    for (const [y, long] of [[0.56, HALF * 2 - 0.08], [-0.62, HALF * 2 - 0.08]]) p.add('diecast', Kit.at(box(0.08, 0.05, long), x * 0.97, y, 0)); // prettier-ignore
    for (const y of [1.28, 1.72]) p.add('diecast', Kit.at(box(0.045, 0.04, HALF * 2 - 0.08), x * 0.765, y, 0));
    p.add('diecast', Kit.at(box(0.09, 0.05, 1.5, 0.014), x * 0.975, -0.02, -1.2, -0.85));
    // Pattern of small diamonds on the thin walls of the coolant jacket, which keeps them from humming
    for (const z of [-1.5, -0.68, 0.24]) for (let i = 0; i < 6; i++) for (const s of [-1, 1]) p.add('diecast', Kit.at(box(0.012, 0.46, 0.014, 0), x * 0.752, 1.5, z - 0.14 + i * 0.056, s * 0.7)); // prettier-ignore
    // Thick pipe in the wall, closed by a large plug, with a threaded boss beside it
    p.add('diecast', Kit.at(Kit.cyl(0.15, 1.5, 'y', 18), x * 0.86, 0.1, -0.24));
    p.add('diecast', Kit.at(Kit.cyl(0.24, 0.32, 'x', 28), x * 0.86, 1.02, -0.24), Kit.at(Kit.ring(0.045, 0.12, 0.3, 'x', 18), x * 0.84, 0.9, -0.62)); // prettier-ignore
    const plug = (r: number) => Kit.lathe([[0, 0], [r, 0], [r, 0.03], [r - 0.02, 0.03], [r - 0.04, 0.008], [0, 0.008]], 28, 'x'); // prettier-ignore
    p.add('satin', Kit.at(plug(0.19), x * 1.018, 1.02, -0.24, 0, x > 0 ? 0 : Math.PI));
    // Core plugs of the coolant jacket
    for (const z of [-1.1, 0.9]) p.add('satin', Kit.at(plug(0.17), x * 0.756, 1.62, z, 0, x > 0 ? 0 : Math.PI)); // prettier-ignore
    // Raised seats of the console
    for (const [dy, dz] of SEATS)
      p.add('diecast', Kit.at(Kit.cyl(0.1, 0.1, 'x', 14), x * 0.95, MOUNT.y + dy, MOUNT.z + dz));
    // Lugs for the screws of the oil pan
    for (const z of [-1.55, -0.95, -0.35, 0.95, 1.55]) p.add('diecast', Kit.at(Kit.cyl(0.05, 0.13, 'y', 8), x * 1.0, SKIRT_Y + 0.07, z)); // prettier-ignore
  }
  // Main oil gallery on the intake side, closed by a plug at the rear
  p.add('diecast', Kit.at(Kit.cyl(0.075, HALF * 2 - 0.06, 'z', 10), 0.72, 1.18, 0));
  p.add('brass', Kit.at(Kit.hex(0.05, 0.03, 'z'), 0.72, 1.18, -HALF + 0.02));
  p.label('264 920', 0.5, 0.11, [-SIDE_X - 0.007, -0.45, -0.88, 0, -Math.PI / 2, 0], CAST);
  p.label('83.0 × 92.0', 0.5, 0.09, [SIDE_X + 0.007, -0.45, -0.88, 0, Math.PI / 2, 0], CAST);
}

/** Bolts of a console, from its middle. */
export const SEATS: readonly Vec2[] = [[0.6, 0.44], [0.6, -0.44], [-0.5, 0.4], [-0.5, -0.4]]; // prettier-ignore

/** Housing for the torque converter, cast in one with the block. It swells where the starter reaches in. */
function bell(p: Part): void {
  const swell: Vec3 = [STARTER.x, STARTER.y, 0.2];
  const outline = (grow: number) => Kit.hull([[0, 0, 1.4], swell], grow).filter((_, i) => i % 2 === 0);
  p.add('diecast', Kit.wall(outline(0.06), outline(0), -2.3, -HALF + 0.02, 0));
  const face = Kit.poly(outline(0.19));
  face.holes.push(Kit.holeOf(outline(0.002)));
  const bolts = Kit.circle(14, 1.525, 0.2).filter(([x, y]) => !(x > 1.2 && y > 0 && y < 0.9));
  for (const [x, y] of bolts) Kit.hole(face, x, y, 0.045);
  p.add('diecast', Kit.at(Kit.ext(face, 0.07, { bevel: 0.01, curve: 6 }), 0, 0, -2.335));
  // Pockets between the bolts that save weight
  for (const [x, y] of Kit.circle(14, 1.5, 0.2 + Math.PI / 14)) if (!(x > 1.1 && y > -0.1 && y < 0.95)) p.add('dark', Kit.at(box(0.09, 0.3, 0.004, 0), x, y, -2.371, 0, 0, Math.atan2(y, x))); // prettier-ignore
  // Front wall, which joins the flange to the crankcase
  const web = Kit.poly(outline(0.03));
  web.holes.push(Kit.holeOf(Kit.hull([[0.6, 0.8, 0.12], [-0.6, 0.8, 0.12], [0.74, -0.5, 0.12], [-0.74, -0.5, 0.12]]))); // prettier-ignore
  p.add('diecast', Kit.at(Kit.ext(web, 0.05, { bevel: 0, curve: 1 }), 0, 0, -HALF - 0.005));
  // Shoulders that run from the flange into the sides of the block
  for (const s of [-1, 1]) for (const [y, long] of [[1.1, 0.5], [0.56, 0.62], [-0.62, 0.62]]) p.add('diecast', Kit.at(box(0.5, 0.06, long, 0.014), s * 1.08, y, -HALF + 0.1, 0, s * 0.55)); // prettier-ignore
  p.add('diecast', Kit.loft([{ y: 1.28, w: 1.9, d: 0.34, r: 0.05, z: -2.1 }, { y: 1.6, w: 1.5, d: 0.3, r: 0.05, z: -2.05 }, { y: 2.13, w: 1.42, d: 0.14, r: 0.04, z: -1.97 }])); // prettier-ignore
  // Bore for the speed sensor, which reaches from the side to the ring on the seal
  p.add('diecast', Kit.at(Kit.cyl(0.11, 0.2, 'z', 14), CRANK_SENSOR[0], CRANK_SENSOR[1], -1.84));
  for (const [x, y] of bolts) p.add('diecast', Kit.at(Kit.ring(0.045, 0.085, 0.32, 'z', 12), x, y, -2.18));
  for (const [x, y] of Kit.circle(20, 1.05, 0.1)) if (Math.abs(x) > 0.75 || y > 0.9) p.add('diecast', Kit.at(box(0.66, 0.035, 0.07, 0.01), x, y, -HALF - 0.05, 0, 0, Math.atan2(y, x))); // prettier-ignore
}

/** Thin sleeves of gray cast iron that the aluminum is cast around. They widen by a hair toward the crankshaft. */
export function liners(p: Part): void {
  const { boreR, deckY } = dims;
  const outer = boreR + 0.028;
  // Ridges hold the sleeve in the aluminum
  const ridges = Array.from({ length: 9 }, (_, i): Vec2[] => {
    const y = 0.98 + i * 0.12;
    return [
      [outer - 0.006, y],
      [outer + 0.002, y + 0.06],
    ];
  }).flat();
  for (const z of dims.bores) {
    p.add('liner', Kit.at(Kit.lathe([[boreR + 0.0025, 0.9], [outer - 0.008, 0.9], ...ridges, [outer, 2.09], [outer, deckY], [boreR + 0.004, deckY], [boreR, deckY - 0.008], [boreR, 1.5], [boreR + 0.0025, 0.9]], 24), 0, 0, z)); // prettier-ignore
    p.anchors.push([outer, 1.6, z]);
  }
}

/** Nozzles that spray oil into the cooling ducts of the pistons from below. Each one points at its own piston. */
export function jets(p: Part): void {
  for (const z of dims.bores) {
    const from = z + (z > 0 ? -0.31 : 0.31);
    const s = Math.sign(z - from);
    p.add('zinc', Kit.at(Kit.cyl(0.055, 0.06, 'y', 10), 0.44, 0.82, from), Kit.at(box(0.24, 0.025, 0.11, 0.008), 0.45, 0.79, from), boltAt(0.026, 0.035, 0.53, 0.777, from, Math.PI)); // prettier-ignore
    p.add('steel', Kit.tube([[0.44, 0.8, from], [0.43, 0.745, from + s * 0.03], [0.39, 0.715, from + s * 0.07], [0.362, 0.699, from + s * 0.11]], 0.016, 14, 8)); // prettier-ignore
    p.anchors.push([0.42, 0.79, from]);
  }
}

/** Cover of black plastic with the seal of the crankshaft. A ring with magnets turns in it, for the speed sensor. */
export function rearcover(p: Part, moving: M264Moving): void {
  const s = Kit.poly([
    [-0.6, -0.5],
    [0.6, -0.5],
    [0.6, 0.06],
  ]);
  s.absarc(0, 0.06, 0.6, 0, Math.PI, false);
  Kit.hole(s, 0, 0, 0.44);
  const z = -HALF - 0.05;
  p.add('black', Kit.at(Kit.ext(s, 0.05, { curve: 18 }), 0, 0, z), Kit.at(Kit.ring(0.44, 0.5, 0.11, 'z', 44), 0, 0, z - 0.03)); // prettier-ignore
  p.add('black', Kit.at(box(1.24, 0.08, 0.11, 0.012), 0, -0.47, z - 0.02));
  p.add('rubber', Kit.at(Kit.ring(0.335, 0.44, 0.04, 'z', 40), 0, 0, z));
  p.add('zinc', Kit.boltsOn([[-0.52, -0.38], [0.52, -0.38], [-0.53, 0.2], [0.53, 0.2], [0.34, 0.5], [-0.34, 0.5]], z - 0.025, -1, 0.03)); // prettier-ignore
  const spin = turning(moving, p.addGroup(), 1);
  p.mesh('rubber', [Kit.at(Kit.ring(0.335, 0.43, 0.024, 'z', 44, 0), 0, 0, z - 0.045)], spin);
  p.mesh('zinc', Kit.circle(30, 0.385).slice(1).map(([x, y]) => Kit.at(box(0.06, 0.035, 0.004, 0), x, y, z - 0.058, 0, 0, Math.atan2(y, x))), spin); // prettier-ignore
  p.anchors.push([0.5, 0.3, z - 0.06], [-0.5, -0.4, z - 0.06]);
}
