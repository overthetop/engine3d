import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { HALF } from '../shapes';
import { STARTER } from './starter';

const CAST = { color: '#767d85', metalness: 0.6, roughness: 0.6 };
/** Between the bores, front to rear. */
const WEBS = dims.mains.slice(1, -1);
/** Distance of the head bolts from the middle, and their z. */
export const BOLT_X = 0.56;
export const BOLT_Z = dims.mains.map((z) => z * 0.995);
/** Joint with the oil pan. */
export const SKIRT_Y = -0.55;
/** Half the width of the crankcase. */
export const SIDE_X = 0.95;
/** Foot of the speed sensor on the rear flange, and x of the knock sensors beside the bores. */
export const CRANK_SENSOR: Vec3 = [1.07, -0.24, -1.92];
export const KNOCK_X = 0.79;
/** z of the supports that carry the engine, and height of the middle of their four bolts. */
export const MOUNT = { y: 0.2, z: 0.42 };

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
  const wall: Vec2[] = [[0.56, 1.14], [0.75, 1.08], [SIDE_X, 0.62], [SIDE_X, -0.44], [1.05, -0.48], [1.05, SKIRT_Y], [0.87, SKIRT_Y], [0.87, 0.56], [0.52, 0.96]]; // prettier-ignore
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
      p.add('diecast', Kit.at(Kit.box(0.07, 0.96, 0.05, 0.012), x * 0.77, 1.6, z));
      p.add('diecast', Kit.at(Kit.cyl(0.06, 0.34, 'y', 12), x * 0.75, 1.95, z));
    }
    for (const z of [-1.7, -1.3, -0.88, -0.44, 0.9, 1.32, 1.7]) p.add('diecast', Kit.at(Kit.box(0.045, 0.94, 0.04, 0.012), x * 0.965, 0.06, z)); // prettier-ignore
    // Ribs along the skirt and below the deck
    for (const y of [0.52, -0.3]) p.add('diecast', Kit.at(Kit.box(0.05, 0.045, HALF * 2 - 0.08), x * 0.965, y, 0));
    for (const y of [1.42, 1.78]) p.add('diecast', Kit.at(Kit.box(0.045, 0.04, HALF * 2 - 0.08), x * 0.765, y, 0));
    // Raised seat of the engine support
    p.add('diecast', Kit.at(Kit.box(0.08, 0.66, 0.62, 0.03), x * 0.97, MOUNT.y, MOUNT.z));
    // Core plugs
    for (const z of [-0.9, 0.9]) {
      const plug = Kit.lathe([[0, 0], [0.13, 0], [0.13, 0.03], [0.11, 0.03], [0.09, 0.01], [0, 0.01]], 16, 'x'); // prettier-ignore
      p.add('satin', Kit.at(plug, x * 0.752, 1.6, z + (z > 0 ? 0.42 : -0.42), 0, x > 0 ? 0 : Math.PI));
    }
    // Lugs for the screws of the oil pan
    for (const z of [-1.55, -0.95, -0.35, 0.95, 1.55]) p.add('diecast', Kit.at(Kit.cyl(0.05, 0.13, 'y', 12), x * 1.0, -0.48, z)); // prettier-ignore
  }
  // Main oil gallery on the intake side, closed by a plug at the rear
  p.add('diecast', Kit.at(Kit.cyl(0.075, HALF * 2 - 0.06, 'z', 12), 0.72, 1.18, 0));
  p.add('brass', Kit.at(Kit.hex(0.05, 0.03, 'z'), 0.72, 1.18, -HALF + 0.02));
  p.label('264 920', 0.62, 0.13, [-SIDE_X - 0.007, 0.2, -1.08, 0, -Math.PI / 2, 0], CAST);
  p.label('83.0 × 92.0', 0.62, 0.11, [SIDE_X + 0.007, 0.2, -0.22, 0, Math.PI / 2, 0], CAST);
}

/** Flange that the gearbox is bolted to. It swells where the starter reaches in. */
function bell(p: Part): void {
  const swell: Vec3 = [STARTER.x, STARTER.y, 0.2];
  const outline = (grow: number) => Kit.hull([[0, 0, 1.4], swell], grow).filter((_, i) => i % 2 === 0);
  p.add('diecast', Kit.wall(outline(0.05), outline(0), -2.3, -HALF + 0.02, 0));
  const face = Kit.poly(outline(0.16));
  face.holes.push(Kit.holeOf(outline(0.002)));
  p.add('diecast', Kit.at(Kit.ext(face, 0.06, { bevel: 0.01, curve: 1 }), 0, 0, -2.33));
  // Front wall, which joins the flange to the crankcase
  const web = Kit.poly(outline(0.03));
  web.holes.push(Kit.holeOf(Kit.hull([[0.6, 0.8, 0.12], [-0.6, 0.8, 0.12], [0.74, -0.4, 0.12], [-0.74, -0.4, 0.12]]))); // prettier-ignore
  p.add('diecast', Kit.at(Kit.ext(web, 0.05, { bevel: 0, curve: 1 }), 0, 0, -HALF - 0.005));
  // Bore for the speed sensor, beside the ring with the magnets
  p.add('diecast', Kit.at(Kit.cyl(0.085, 0.18, 'z', 14), CRANK_SENSOR[0], CRANK_SENSOR[1], -HALF - 0.05));
  for (const [x, y] of Kit.circle(12, 1.56, 0.26)) {
    if (x > 1.2 && y > 0 && y < 0.9) continue;
    p.add('diecast', Kit.at(Kit.cyl(0.085, 0.34, 'z', 12), x, y, -2.19));
    p.add('dark', Kit.at(Kit.cyl(0.045, 0.01, 'z', 10, 0), x, y, -2.362));
  }
  for (const [x, y] of Kit.circle(10, 1.24, 0.1)) {
    const a = Math.atan2(y, x);
    if (Math.abs(y) > 0.7) p.add('diecast', Kit.at(Kit.box(0.34, 0.045, 0.1, 0.01), x, y, -HALF + 0.05, 0, 0, a));
  }
}

/** Thin sleeves of gray cast iron that the aluminum is cast around. They widen by a hair toward the crankshaft. */
export function liners(p: Part): void {
  const { boreR, deckY } = dims;
  const outer = boreR + 0.028;
  // Ridges hold the sleeve in the aluminum
  const ridges = Array.from({ length: 9 }, (_, i): Vec2[] => {
    const y = 0.98 + i * 0.12;
    return [[outer - 0.006, y], [outer + 0.002, y + 0.04], [outer - 0.006, y + 0.08]]; // prettier-ignore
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
    p.add('zinc', Kit.at(Kit.cyl(0.055, 0.06, 'y', 12), 0.44, 0.82, from), Kit.at(Kit.box(0.24, 0.025, 0.11, 0.008), 0.45, 0.79, from), Kit.boltAt(0.026, 0.035, 0.53, 0.777, from, Math.PI)); // prettier-ignore
    p.add('steel', Kit.tube([[0.44, 0.8, from], [0.43, 0.745, from + s * 0.03], [0.39, 0.715, from + s * 0.07], [0.362, 0.699, from + s * 0.11]], 0.016, 14, 8)); // prettier-ignore
    p.anchors.push([0.42, 0.79, from]);
  }
}

/** Aluminum cover with the seal of the crankshaft, and the seat of the speed sensor. */
export function rearcover(p: Part): void {
  const s = Kit.poly([[-0.72, -0.5], [0.72, -0.5], [0.72, 0.1], [0.42, 0.62], [-0.42, 0.62], [-0.72, 0.1]]); // prettier-ignore
  Kit.hole(s, 0, 0, 0.38);
  p.add('diecast', Kit.at(Kit.ext(s, 0.035, { curve: 14 }), 0, 0, -HALF - 0.045));
  p.add('rubber', Kit.at(Kit.ring(0.335, 0.382, 0.05, 'z', 28), 0, 0, -HALF - 0.045));
  p.add('zinc', Kit.boltsOn([[-0.64, -0.42], [0.64, -0.42], [-0.65, 0.08], [0.65, 0.08], [0.38, 0.54], [-0.38, 0.54]], -HALF - 0.062, -1, 0.026)); // prettier-ignore
  p.anchors.push([0.6, 0.3, -HALF - 0.06], [-0.6, -0.4, -HALF - 0.06]);
}
