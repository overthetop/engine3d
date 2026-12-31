/* The aluminum block, and what closes it at the bottom and at the belt end. */
import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { OIL_DRIVE, OIL_PUMP } from '../drives';
import { BOLT_X, HALF, PAN_Y, SKIRT_Y } from '../shapes';

const CAST = { color: '#8d959d', metalness: 0.6, roughness: 0.6 };
/** Between the bores, front to rear. */
const WEBS = dims.mains.slice(1, -1);
export const BOLT_Z = dims.mains.map((z) => z * 0.985);
/** Wall beside the crankshaft. */
const WALL_X = 0.8;
/** Middle of the oil filter, on the upper pan. */
export const FILTER = { x: 0.98, y: -0.7, z: -1.12 } as const;
/** Valve that sets the oil pressure, on the exhaust side of the upper pan. */
export const PRESSURE_VALVE = { x: -0.94, y: -0.72, z: 1.42 } as const;

/** Aluminum block: four bores with thin liners, five bulkheads and a deep skirt. */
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
    return [nearest < 0.53 ? Math.max(0.49, Math.sqrt(0.53 ** 2 - nearest ** 2)) : 0.49, z];
  });
  const barrel = Kit.poly([...side, ...side.map(([x, z]): Vec2 => [-x, z]).reverse()]);
  const deck = Kit.rect(1.32, HALF * 2, 0.09);
  const face = Kit.rect(1.3, HALF * 2 - 0.02, 0.08);
  for (const z of dims.bores) {
    Kit.hole(barrel, 0, z, boreR + 0.012);
    Kit.hole(deck, 0, z, boreR + 0.012);
    Kit.hole(face, 0, z, boreR + 0.012);
    const top = deckY - 0.002;
    p.add('liner', Kit.at(Kit.lathe([[boreR + 0.018, 0.8], [boreR + 0.018, top], [boreR + 0.004, top], [boreR, top - 0.006], [boreR, 0.82], [boreR + 0.018, 0.8]], 48), 0, 0, z)); // prettier-ignore
  }
  for (const z of BOLT_Z) for (const x of [-BOLT_X, BOLT_X]) Kit.hole(face, x, z, 0.045);
  p.add('alu', Kit.plan(barrel, 0.84, 1.98, { bevel: 0, curve: 14, crease: 0.5 }));
  p.add('alu', Kit.plan(deck, 1.95, deckY - 0.012, { bevel: 0.012, curve: 14 }));
  p.add('deck', Kit.plan(face, deckY - 0.012, deckY, { bevel: 0, curve: 20 }));
  // Coolant passages in the deck
  for (const z of dims.bores) for (const x of [-0.5, 0.5]) for (const dz of [-0.13, 0.13]) p.add('dark', Kit.at(Kit.cyl(0.032, 0.004, 'y', 8, 0), x, deckY + 0.001, z + dz)); // prettier-ignore
  // Oil back to the pan, and the channel for the cleaned crankcase gas
  for (const z of WEBS) for (const x of [-0.59, 0.59]) p.add('dark', Kit.at(Kit.cyl(0.03, 0.004, 'y', 8, 0), x, deckY + 0.001, z)); // prettier-ignore
}

function crankcase(p: Part): void {
  const inside = p.addHidden();
  const w = WALL_X;
  const wall: Vec2[] = [[0.49, 1.06], [0.6, 1.0], [w, 0.52], [w, SKIRT_Y + 0.07], [w + 0.08, SKIRT_Y + 0.05], [w + 0.08, SKIRT_Y], [w - 0.07, SKIRT_Y], [w - 0.07, 0.46], [0.49, 0.88]]; // prettier-ignore
  p.add('alu', Kit.ext(Kit.poly(wall.toReversed()), HALF * 2, { bevel: 0.012 }));
  p.add('alu', Kit.ext(Kit.poly(wall.map(([x, y]) => [-x, y])), HALF * 2, { bevel: 0.012 }));
  for (const z of dims.mains) {
    const end = Math.abs(z) > 1.5;
    const s = Kit.poly([[-w + 0.06, 0.5], [-w + 0.06, 0], [-0.271, 0]]); // prettier-ignore
    s.absarc(0, 0, 0.271, Math.PI, 0, true);
    for (const [x, y] of [[w - 0.06, 0], [w - 0.06, 0.5], [0.48, 0.9], [-0.48, 0.9]]) s.lineTo(x, y); // prettier-ignore
    // The front and rear walls are thicker, and are seen from outside
    p.mesh('alu', [Kit.at(Kit.ext(s, end ? 0.22 : 0.17, { curve: 14 }), 0, 0, end ? Math.sign(z) * (HALF - 0.11) : z)], end ? undefined : inside); // prettier-ignore
  }
}

function outside(p: Part): void {
  const w = WALL_X;
  for (const x of [-1, 1]) {
    for (const z of WEBS) p.add('alu', Kit.at(Kit.box(0.1, 0.98, 0.05), x * 0.5, 1.48, z), Kit.at(Kit.cyl(0.055, 0.6, 'y', 12), x * 0.54, 1.7, z)); // prettier-ignore
    for (let i = 0; i < 9; i++) p.add('alu', Kit.at(Kit.box(0.045, 0.8, 0.04, 0.012), x * (w + 0.005), 0.02, -1.6 + i * 0.4)); // prettier-ignore
    // Ribs along the skirt and below the deck, and slanted ones between them
    for (const y of [0.3, -0.15]) p.add('alu', Kit.at(Kit.box(0.045, 0.045, HALF * 2 - 0.08), x * (w + 0.005), y, 0));
    for (const y of [1.3, 1.9]) p.add('alu', Kit.at(Kit.box(0.06, 0.05, HALF * 2 - 0.08), x * 0.56, y, 0));
    for (const z of [-1.4, -0.6, 0.2, 1.0]) p.add('alu', Kit.at(Kit.box(0.04, 0.6, 0.035, 0.01), x * (w + 0.005), 0.02, z, x * 0.6)); // prettier-ignore
    // Core plugs
    for (const z of dims.bores) p.add('satin', Kit.at(Kit.lathe([[0, 0], [0.11, 0], [0.11, 0.03], [0.09, 0.03], [0.075, 0.01], [0, 0.01]], 20, 'x'), x * 0.522, 1.6, z, 0, x > 0 ? 0 : Math.PI)); // prettier-ignore
    // Threaded bosses for brackets
    for (const [y, z] of [[1.16, 1.5], [1.72, 1.52], [0.62, 1.5], [0.62, -1.5]]) p.add('alu', Kit.at(Kit.cyl(0.07, 0.16, 'x', 14), x * 0.66, y, z), Kit.at(Kit.cyl(0.036, 0.004, 'x', 10, 0), x * 0.741, y, z)); // prettier-ignore
  }
  // Arms for the engine mount, at the belt end
  p.add('alu', Kit.at(Kit.box(0.5, 0.26, 0.34, 0.03), 0.78, 1.1, 1.58), Kit.at(Kit.box(0.34, 0.2, 0.34, 0.03), 0.78, 1.98, 1.58)); // prettier-ignore
  // Oil gallery, and the second one for the piston jets
  for (const [y, r] of [
    [1.12, 0.07],
    [1.24, 0.05],
  ]) {
    p.add('alu', Kit.at(Kit.cyl(r, HALF * 2 - 0.06, 'z', 14), 0.56, y, 0));
    p.add('brass', Kit.at(Kit.hex(r * 0.7, 0.03, 'z'), 0.56, y, -HALF + 0.02));
  }
  // Pad and channel for the active oil separator
  p.add('alu', Kit.at(Kit.box(0.14, 0.62, 0.98, 0.02), 0.7, 0.84, -0.42), Kit.at(Kit.box(0.12, 0.92, 0.12, 0.02), 0.6, 1.5, -0.98)); // prettier-ignore
  // Flange for the hybrid module
  const bell = new Shape();
  bell.absarc(0, 0, 1.18, -0.42, Math.PI + 0.42, false);
  bell.lineTo(-0.86, -0.46);
  bell.lineTo(0.86, -0.46);
  const inner = Kit.circle(40, 1.03).filter(([, y]) => y > -0.34);
  bell.holes.push(Kit.holeOf(inner));
  p.add('alu', Kit.at(Kit.ext(bell, 0.09, { bevel: 0.012, curve: 30 }), 0, 0, -HALF + 0.05));
  p.label('1.5 · 74.5 × 85.9', 0.78, 0.1, [0.828, 0.08, 0.6, 0, Math.PI / 2, 0], CAST);
}

/** Five bearing caps, each held by two bolts. */
export function caps(p: Part): void {
  for (const z of dims.mains) {
    const s = new Shape();
    s.moveTo(-0.52, 0);
    for (const [x, y] of [[-0.52, -0.3], [-0.46, -0.36], [-0.24, -0.4], [0.24, -0.4], [0.46, -0.36], [0.52, -0.3], [0.52, 0], [0.271, 0]]) s.lineTo(x, y); // prettier-ignore
    s.absarc(0, 0, 0.271, 0, -Math.PI, true);
    p.add('iron', Kit.at(Kit.ext(s, 0.17, { bevel: 0.014, curve: 14 }), 0, -0.004, z));
    for (const x of [-0.38, 0.38]) {
      p.add('bolt', Kit.boltAt(0.06, 0.08, x, -0.37, z, Math.PI));
      p.add('satin', Kit.at(Kit.cyl(0.042, 0.45, 'y', 12), x, 0.22, z));
    }
    // An arrow shows which side faces the belt
    p.add('iron', Kit.at(Kit.box(0.05, 0.012, 0.09, 0.003), 0, -0.41, z));
    p.anchors.push([0, -0.3, z]);
  }
}

/** Four nozzles that spray oil at the pistons from below. */
export function jets(p: Part): void {
  for (const z of dims.bores) {
    const at = z + 0.2;
    p.add('zinc', Kit.at(Kit.box(0.16, 0.022, 0.1, 0.004), 0.46, 0.86, at), Kit.at(Kit.cyl(0.045, 0.09, 'y', 14), 0.44, 0.9, at)); // prettier-ignore
    p.add('bolt', Kit.boltAt(0.032, 0.035, 0.5, 0.846, at, Math.PI));
    p.add('satin', Kit.tube([[0.43, 0.86, at], [0.41, 0.8, at], [0.36, 0.76, at - 0.03], [0.29, 0.78, at - 0.07], [0.25, 0.86, at - 0.1]], 0.02, 16, 8)); // prettier-ignore
    p.anchors.push([0.4, 0.82, at]);
  }
}

/** Dished flange over the chain of the oil pump, with the seal of the crankshaft. */
export function frontflange(p: Part): void {
  const from = HALF;
  const to = HALF + 0.175;
  const outer: Vec2[] = Kit.hull([[0, 0, 0.42], [OIL_PUMP[0], -0.42, 0.42], [-0.79, -0.42, 0.08], [0.79, -0.42, 0.08], [-0.44, 0.34, 0.12], [0.44, 0.34, 0.12]]).map(([x, y]): Vec2 => [x, Math.max(y, SKIRT_Y)]).filter((_, i) => i % 3 === 0); // prettier-ignore
  const inner = Kit.inset(outer, 0.05).map(([x, y]): Vec2 => [x, y < SKIRT_Y + 0.08 ? SKIRT_Y - 0.0001 : y]);
  p.add('diecast', Kit.at(Kit.ext(Kit.poly([...outer, ...inner.toReversed()]), to - from - 0.03, { bevel: 0 }), 0, 0, (from + to - 0.03) / 2)); // prettier-ignore
  const face = Kit.poly(outer);
  Kit.hole(face, 0, 0, 0.26);
  p.add('diecast', Kit.at(Kit.ext(face, 0.035, { bevel: 0.01, curve: 22 }), 0, 0, to - 0.018));
  p.add('rubber', Kit.at(Kit.ring(0.172, 0.262, 0.04, 'z', 36), 0, 0, to - 0.018));
  p.add('diecast', Kit.at(Kit.ring(0.26, 0.31, 0.05, 'z', 36), 0, 0, to - 0.012));
  for (const [x, y] of [
    [-0.55, 0.32],
    [0.55, 0.32],
    [-0.66, -0.06],
    [0.68, -0.06],
    [-0.79, -0.4],
    [0.79, -0.4],
  ]) {
    // prettier-ignore
    p.add('diecast', Kit.at(Kit.cyl(0.06, to - from - 0.02, 'z', 16), x, y, (from + to) / 2 - 0.01));
    p.add('zinc', Kit.boltsOn([[x, y]], to - 0.012, 1, 0.03));
  }
  p.anchors.push([0.45, 0.3, to]);
}

/** Upper oil pan: a frame of cast aluminum that stiffens the block and carries the oil filter. */
export function upperpan(p: Part): void {
  const rear = -HALF - 0.05;
  const front = OIL_DRIVE.z + 0.09;
  const middle = (front + rear) / 2;
  const long = front - rear;
  const frame = (y: number, w: number) => ({ y, w, d: long - (1.76 - w) * 0.1, r: 0.12, z: middle });
  const flange = (w: number, y0: number, y1: number) => {
    const s = Kit.rect(w, long, 0.1);
    s.holes.push(Kit.rectPath(w - 0.26, long - 0.14, 0.1));
    p.add('diecast', Kit.at(Kit.plan(s, y0, y1, { bevel: 0.01 }), 0, 0, middle));
  };
  flange(1.78, SKIRT_Y - 0.055, SKIRT_Y - 0.004);
  flange(1.74, PAN_Y, PAN_Y + 0.05);
  p.add('diecast', Kit.loft([frame(PAN_Y + 0.03, 1.6), frame(SKIRT_Y - 0.04, 1.64)], { capTop: false, capBottom: false })); // prettier-ignore
  const lining = Kit.rect(1.6, long - 0.02, 0.12);
  lining.holes.push(Kit.rectPath(1.54, long - 0.08, 0.1));
  p.add('diecast', Kit.at(Kit.plan(lining, PAN_Y + 0.02, SKIRT_Y - 0.03, { bevel: 0, curve: 5 }), 0, 0, middle));
  // Baffle that keeps the oil away from the crankshaft
  const baffle = Kit.rect(1.5, 2.6, 0.1);
  for (const z of [-0.9, -0.3, 0.3, 0.9]) baffle.holes.push(Kit.rectPath(0.7, 0.24, 0.08, 0.1, z));
  p.add('diecast', Kit.at(Kit.plan(baffle, -0.64, -0.61, { bevel: 0.006 }), 0, 0, -0.3));
  for (const x of [-1, 1]) for (let i = 0; i < 9; i++) p.add('diecast', Kit.at(Kit.box(0.045, 0.4, 0.035, 0.01), x * 0.825, -0.75, rear + 0.26 + i * 0.42)); // prettier-ignore
  for (const x of [-1, 1]) for (let i = 0; i < 8; i++) p.add('zinc', Kit.boltAt(0.03, 0.042, x * 0.85, SKIRT_Y - 0.056, rear + 0.14 + i * 0.5, Math.PI)); // prettier-ignore
  // Seats of the filter and of the valve for the oil pressure
  p.add('diecast', Kit.at(Kit.cyl(0.4, 0.2, 'x', 40), FILTER.x - 0.13, FILTER.y, FILTER.z));
  p.add('diecast', Kit.at(Kit.box(0.14, 0.3, 0.3, 0.02), PRESSURE_VALVE.x + 0.12, PRESSURE_VALVE.y, PRESSURE_VALVE.z));
  p.anchors.push([-0.87, SKIRT_Y, 1.6], [0.87, SKIRT_Y, 1.6], [-0.87, SKIRT_Y, -1.5], [0.87, SKIRT_Y, -1.5]);
}

/** Lower oil pan, with the drain plug at its deepest place. */
export function lowerpan(p: Part): void {
  const rear = -HALF - 0.05;
  const front = OIL_DRIVE.z + 0.09;
  const middle = (front + rear) / 2;
  const long = front - rear;
  const rim = Kit.rect(1.74, long, 0.12);
  rim.holes.push(Kit.rectPath(1.46, long - 0.2, 0.12));
  p.add('rubber', Kit.at(Kit.plan(rim, PAN_Y - 0.012, PAN_Y, { bevel: 0 }), 0, 0, middle));
  p.add('pan', Kit.at(Kit.plan(rim, PAN_Y - 0.05, PAN_Y - 0.012, { bevel: 0.01 }), 0, 0, middle));
  const open = { capTop: false, seg: 6 };
  p.add('pan', Kit.loft([{ y: -1.42, w: 1.16, d: long - 0.6, r: 0.18, z: middle }, { y: -1.38, w: 1.28, d: long - 0.48, r: 0.22, z: middle }, { y: -1.12, w: 1.44, d: long - 0.24, r: 0.22, z: middle }, { y: PAN_Y - 0.03, w: 1.5, d: long - 0.16, r: 0.2, z: middle }], open)); // prettier-ignore
  const inside = Kit.rect(1.24, long - 0.5, 0.2);
  p.add('pan', Kit.at(Kit.plan(inside, -1.4, -1.38, { bevel: 0 }), 0, 0, middle));
  const lining = Kit.rect(1.42, long - 0.24, 0.2);
  lining.holes.push(Kit.rectPath(1.36, long - 0.3, 0.2));
  p.add('pan', Kit.at(Kit.plan(lining, -1.13, PAN_Y - 0.03, { bevel: 0, curve: 5 }), 0, 0, middle));
  for (const x of [-0.4, -0.2, 0, 0.2, 0.4]) p.add('pan', Kit.at(Kit.box(0.05, 0.02, long - 0.9, 0.008), x, -1.425, middle)); // prettier-ignore
  for (const x of [-1, 1]) for (let i = 0; i < 9; i++) p.add('zinc', Kit.boltAt(0.026, 0.036, x * 0.8, PAN_Y - 0.05, rear + 0.14 + i * 0.43, Math.PI)); // prettier-ignore
  for (const x of [-0.45, 0, 0.45]) for (const z of [rear + 0.06, front - 0.06]) p.add('zinc', Kit.boltAt(0.026, 0.036, x, PAN_Y - 0.05, z, Math.PI)); // prettier-ignore
  // Drain plug with its sealing ring
  p.add('copper', Kit.at(Kit.ring(0.07, 0.12, 0.018, 'z', 24), 0.3, -1.26, rear + 0.13));
  p.add('zinc', Kit.at(Kit.hex(0.095, 0.08, 'z'), 0.3, -1.26, rear + 0.085));
  p.anchors.push([0.8, PAN_Y, 1.7], [-0.8, PAN_Y, 1.7], [0.8, PAN_Y, -1.6]);
}
