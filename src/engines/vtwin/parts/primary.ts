/* Drive side: alternator, engine sprocket, primary chain and clutch, with their covers. Only the alternator sits on the engine itself. */
import { Shape } from 'three';
import { chainLinks, sprocket } from '../../../modeling/chain';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { CLUTCH, PLANES } from '../dims';
import { CLUTCH_RATIO, PRIMARY } from '../drives';
import type { VTwinMoving } from '../moving';
import { capsule, type Circle, dish, screwsOn } from '../shapes';

const [cx, cy] = CLUTCH;
const { driveFace, chain: Z, primaryJoint, primaryCover } = PLANES;
const ROWS = [-0.05, 0.05];
const A: Circle = [0, 0, 0.84];
const B: Circle = [cx, cy, 0.98];

/** Coils around an iron ring, fixed to the crankcase. */
export function stator(p: Part): void {
  const z = -0.93;
  for (let i = 0; i < 14; i++) {
    const a = (i * Math.PI) / 7;
    p.add('satin', Kit.at(Kit.box(0.22, 0.06, 0.1, 0.008), Math.cos(a) * 0.5, Math.sin(a) * 0.5, z, 0, 0, a));
    p.add('copperwire', Kit.at(Kit.box(0.14, 0.13, 0.14, 0.03), Math.cos(a) * 0.49, Math.sin(a) * 0.49, z, 0, 0, a));
  }
  p.add('satin', Kit.at(Kit.ring(0.31, 0.41, 0.1, 'z', 40), 0, 0, z));
  p.add('zinc', screwsOn(Kit.circle(4, 0.36, 0.785), z - 0.05, -1, 0.022));
  p.add('black', Kit.tube([[0.3, -0.5, z + 0.05], [0.32, -0.56, -0.8], [0.4, -0.74, -0.79]], 0.035, 12, 8)); // prettier-ignore
  p.anchors.push([0, 0.5, z]);
}

/** Steel cup with magnets that turns around the coils. */
export function rotor(p: Part, moving: VTwinMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  p.mesh('forged', [
    Kit.at(Kit.ring(0.66, 0.73, 0.2, 'z', 52), 0, 0, -0.95),
    Kit.at(Kit.ring(0.126, 0.73, 0.03, 'z', 52), 0, 0, -1.06),
  ], spin); // prettier-ignore
  const magnets = Array.from({ length: 10 }, (_, i) => {
    const s = new Shape();
    s.absarc(0, 0, 0.66, -0.27, 0.27, false);
    s.absarc(0, 0, 0.625, 0.27, -0.27, true);
    return Kit.at(Kit.ext(s, 0.14, { bevel: 0, curve: 6 }), 0, 0, -0.95, 0, 0, (i * Math.PI) / 5);
  });
  p.mesh('dark', magnets, spin);
  p.anchors.push([0, 0.7, -0.95]);
}

/** Engine sprocket with the spring that softens the jerks of the engine, and its nut. */
export function compensator(p: Part, moving: VTwinMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  p.mesh('satin', ROWS.map((dz) => Kit.at(sprocket(PRIMARY, 0, 0.14, true), 0, 0, Z + dz)), spin); // prettier-ignore
  p.mesh('forged', [
    Kit.at(Kit.ring(0.128, 0.2, 0.3, 'z', 30), 0, 0, Z),
    Kit.at(Kit.lathe([[0.13, 0], [0.34, 0], [0.34, 0.03], [0.24, 0.06], [0.13, 0.06]], 36, 'z'), 0, 0, Z - 0.17, 0, Math.PI), // prettier-ignore
  ], spin); // prettier-ignore
  // Stacked spring washers
  p.mesh('blued', [0, 1, 2, 3].map((i) => Kit.at(Kit.lathe([[0.15, 0], [0.3, i % 2 ? 0.02 : -0.02], [0.3, i % 2 ? 0.034 : -0.006], [0.15, 0.014], [0.15, 0]], 32, 'z'), 0, 0, -1.5 + i * 0.022)), spin); // prettier-ignore
  p.mesh('zinc', [Kit.at(Kit.hex(0.15, 0.11, 'z'), 0, 0, -1.6), Kit.at(Kit.cyl(0.19, 0.03, 'z', 30), 0, 0, -1.535)], spin); // prettier-ignore
  p.anchors.push([0, 0.3, Z]);
}

/** Double roller chain from the engine to the clutch. */
export function primarychain(p: Part, moving: VTwinMoving): void {
  moving.links = chainLinks(p, PRIMARY, ROWS, 2);
  p.anchors.push([-1.4, 0.65, Z]);
}

/** Plastic shoe below the upper run. It is moved up as the chain wears. */
export function chainshoe(p: Part): void {
  const x = cx / 2;
  p.add('nylon', Kit.at(Kit.box(0.76, 0.06, 0.2, 0.02), x, 0.47, Z, 0, 0, -0.13));
  p.add('zinc', Kit.at(Kit.box(0.6, 0.03, 0.14, 0.008), x, 0.425, Z, 0, 0, -0.13));
  p.add('zinc', Kit.at(Kit.box(0.14, 0.4, 0.03, 0.01), x, 0.22, Z + 0.17), Kit.at(Kit.box(0.14, 0.03, 0.18, 0.008), x, 0.4, Z + 0.1)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.hex(0.06, 0.05, 'z'), x, 0.16, Z + 0.135));
  p.anchors.push([x, 0.45, Z]);
}

/** Basket that the chain turns, with the large gear of the starter. */
export function clutch(p: Part, moving: VTwinMoving): void {
  const spin = turning(moving, p.addGroup(cx, cy), CLUTCH_RATIO);
  p.mesh('forged', [Kit.at(Kit.gear(0.79, 90, 0.07, { bore: 0.66, depth: 0.045, bevel: 0.004 }), 0, 0, Z + 0.16)], spin); // prettier-ignore
  p.mesh('satin', [
    ...ROWS.map((dz) => Kit.at(sprocket(PRIMARY, 1, 0.6, false), 0, 0, Z + dz)),
    Kit.at(Kit.ring(0.16, 0.67, 0.05, 'z', 52), 0, 0, Z + 0.1),
    Kit.at(Kit.ring(0.58, 0.66, 0.18, 'z', 52), 0, 0, Z),
  ], spin); // prettier-ignore
  const fingers = Array.from({ length: 12 }, (_, i) => {
    const s = new Shape();
    s.absarc(0, 0, 0.65, -0.17, 0.17, false);
    s.absarc(0, 0, 0.585, 0.17, -0.17, true);
    return Kit.at(Kit.ext(s, 0.4, { bevel: 0.006, curve: 5 }), 0, 0, Z - 0.28, 0, 0, (i * Math.PI) / 6);
  });
  p.mesh('satin', fingers, spin);
  p.anchors.push([cx, cy + 0.6, Z - 0.3]);
}

/** Lined and plain plates take turns. The spring disc presses them together. */
export function clutchplates(p: Part, moving: VTwinMoving): void {
  const spin = turning(moving, p.addGroup(cx, cy), CLUTCH_RATIO);
  const first = Z - 0.02;
  const stack = (make: () => ReturnType<typeof Kit.ring>, offset: number) => Array.from({ length: 7 }, (_, i) => Kit.at(make(), 0, 0, first - i * 0.05 - offset)); // prettier-ignore
  p.mesh(
    'friction',
    stack(() => Kit.gear(0.6, 12, 0.026, { bore: 0.34, depth: 0.04, bevel: 0.003 }), 0),
    spin,
  );
  p.mesh(
    'steel',
    stack(() => Kit.ring(0.32, 0.545, 0.014, 'z', 44, 0.002), 0.025),
    spin,
  );
  p.mesh('satin', [
    Kit.at(Kit.ring(0.1, 0.33, 0.36, 'z', 36), 0, 0, Z - 0.16),
    Kit.at(Kit.lathe([[0.14, 0.05], [0.2, 0.055], [0.46, 0], [0.48, 0], [0.48, 0.02], [0.2, 0.075], [0.14, 0.07], [0.14, 0.05]], 44, 'z'), 0, 0, Z - 0.37, 0, Math.PI), // prettier-ignore
  ], spin); // prettier-ignore
  p.mesh('dark', Kit.circle(12, 0.31).map(([x, y], i) => Kit.at(Kit.box(0.22, 0.016, 0.012, 0.002), x, y, Z - 0.425, 0, 0, (i * Math.PI) / 6)), spin); // prettier-ignore
  p.mesh('zinc', [Kit.at(Kit.hex(0.1, 0.06, 'z'), 0, 0, Z - 0.46), ...screwsOn(Kit.circle(6, 0.42, 0.26), Z - 0.395, -1, 0.024)], spin); // prettier-ignore
  p.anchors.push([cx, cy, Z - 0.4]);
}

const coverBolts = (): Vec2[] => capsule(A, B, -0.055, 11).filter((_, i) => i % 2 === 0);

/** Housing between engine and gearbox. It is bolted to both, and holds them at the right distance. */
export function innerprimary(p: Part): void {
  const back = Kit.poly(capsule(A, B));
  Kit.hole(back, 0, 0, 0.775);
  Kit.hole(back, cx, cy, 0.24);
  p.add('case', Kit.at(Kit.ext(back, 0.07, { bevel: 0.01, curve: 30 }), 0, 0, driveFace - 0.037));
  p.add('case', Kit.wall(capsule(A, B), capsule(A, B, -0.05), driveFace - 0.06, primaryJoint + 0.006, 0.006));
  for (const [x, y] of coverBolts()) p.add('case', Kit.at(Kit.cyl(0.046, 0.36, 'z', 12), x, y, (driveFace + primaryJoint) / 2 + 0.004)); // prettier-ignore
  p.add('friction', Kit.wall(capsule(A, B), capsule(A, B, -0.05), primaryJoint - 0.004, primaryJoint + 0.005, 0));
  p.add('satin', Kit.at(Kit.ring(0.2, 0.28, 0.1, 'z', 32), cx, cy, driveFace - 0.06));
  p.anchors.push([-1.4, 0.9, -1.1]);
}

/** Polished outer cover of the primary drive. */
export function primarycover(p: Part): void {
  p.add('polish', dish(A, B, primaryJoint - 0.005, primaryCover, 0.05, 0.1));
  p.add('chrome', screwsOn(coverBolts(), primaryCover + 0.05, -1, 0.03));
  const lid = (r: number, x: number, y: number) => Kit.at(Kit.lathe([[0, 0], [r - 0.01, 0], [r, 0.012], [r - 0.01, 0.03], [r - 0.07, 0.045], [0, 0.05]], 48, 'z'), x, y, primaryCover + 0.004, 0, Math.PI); // prettier-ignore
  p.add('chrome', lid(0.46, cx, cy), lid(0.26, 0, 0));
  p.add('chrome', screwsOn(Kit.circle(5, 0.38, 0.3).map(([x, y]): Vec2 => [cx + x, cy + y]), primaryCover - 0.036, -1, 0.024)); // prettier-ignore
  for (let i = 0; i < 4; i++) p.add('gloss', Kit.at(Kit.box(1.0, 0.03, 0.012, 0.004), cx / 2, 0.24 - i * 0.11, primaryCover - 0.002)); // prettier-ignore
  p.anchors.push([0, 0, primaryCover], [cx, cy, primaryCover]);
}
