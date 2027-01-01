import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims, LEVEL } from '../dims';
import { collect, type ShipMoving } from '../moving';
import { bar, nut, nuts, pinAnchor } from '../shapes';

/* Everything that moves with the crosshead pin has its origin there. */
const C = dims.pinToCrown;
const R = 0.1965;
const COUNT = dims.bores.length;
/** Heights of the four rings below the crown. */
const RINGS = [0.14, 0.163, 0.186, 0.209];
/** Where the crown sits on the piston rod, and where the skirt begins. */
const [SEAT, SKIRT] = [C - 0.11, C - 0.225];

/** Piston crowns of heat-resistant steel, cooled from below by jets of oil. */
export function pistons(p: Part, moving: ShipMoving): void {
  const groove = (depth: number): Vec2[] => [
    [R, C - depth - 0.0068],
    [0.182, C - depth - 0.0068],
    [0.182, C - depth + 0.0068],
    [R, C - depth + 0.0068],
  ];
  const wall = Kit.lathe([[0.15, SKIRT], [R, SKIRT], ...RINGS.toReversed().flatMap(groove), [R, C - 0.03]], 30);
  // The crown dips in the middle, where the two sprays of fuel meet
  const top = Kit.lathe([[R, C - 0.03], [0.192, C - 0.006], [0.184, C], [0.16, C - 0.002], [0.1, C - 0.022], [0.05, C - 0.032], [0, C - 0.034]], 30); // prettier-ignore
  const under = Kit.lathe([[0, C - 0.075], [0.14, C - 0.06], [0.16, C - 0.1], [0.15, SKIRT]].map(([r, y]): Vec2 => [r, y]).toReversed(), 16); // prettier-ignore
  collect(moving, 'onPin', p.instanced({ bowl: [top, under], piston: [wall] }, COUNT));
  dims.bores.forEach((_, i) => p.anchors.push(pinAnchor(i, C - 0.01)));
}

/** Cast iron skirts with a bronze band, screwed to the crown from below. */
export function skirts(p: Part, moving: ShipMoving): void {
  const low = C - 0.28;
  const skirt = Kit.lathe([[0.11, low + 0.012], [0.18, low], [0.192, low], [R, low + 0.006], [R, SKIRT - 0.002], [0.11, SKIRT - 0.002], [0.11, low + 0.012]], 30); // prettier-ignore
  const band = Kit.at(Kit.ring(R - 0.004, 0.1978, 0.018, 'y', 30, 0), 0, low + 0.028, 0);
  const screws = Kit.circle(8, 0.145).map(([x, z]) => Kit.at(Kit.hex(0.013, 0.014), x, low + 0.004, z));
  collect(moving, 'onPin', p.instanced({ iron: [skirt], ringB: [band], bolt: screws }, COUNT));
  dims.bores.forEach((_, i) => p.anchors.push(pinAnchor(i, C - 0.25, R)));
}

/** The four piston rings. The top one seals against gas with two joints, the others are cut obliquely. */
export function rings(p: Part, moving: ShipMoving): void {
  const pieces: BufferGeometry[] = RINGS.map((depth, i) => {
    const gap = 0.05;
    const outline = (r: number, reverse: boolean): Vec2[] => {
      const points = Array.from({ length: 25 }, (_, k): Vec2 => {
        const a = gap / 2 + i * 2.1 + (k / 24) * (Math.PI * 2 - gap);
        return [Math.cos(a) * r, Math.sin(a) * r];
      });
      return reverse ? points.toReversed() : points;
    };
    const shape = Kit.poly([...outline(0.1993, false), ...outline(0.184, true)]);
    return Kit.plan(shape, C - depth - 0.0055, C - depth + 0.0055, { bevel: 0, crease: 0.4 });
  });
  collect(moving, 'onPin', p.instanced({ ringA: pieces }, COUNT));
  dims.bores.forEach((_, i) => p.anchors.push(pinAnchor(i, C - RINGS[1], R)));
}

/** Hollow piston rods with the foot that is screwed to the crosshead pin. */
export function pistonrods(p: Part, moving: ShipMoving): void {
  const rod = Kit.lathe([[0.1, 0.195], [0.085, 0.225], [0.078, 0.27], [0.078, C - 0.32], [0.1, C - 0.28], [0.1, SEAT]], 22); // prettier-ignore
  const top = Kit.at(Kit.ring(0.03, 0.1, 0.006, 'y', 18, 0), 0, SEAT - 0.003, 0);
  const foot = Kit.at(Kit.box(0.256, 0.078, 0.19, 0.01), 0, 0.157, 0);
  const screws = [-1, 1].flatMap((x) => [-1, 1].flatMap((z) => nut(0.018, 0.028).map((g) => Kit.at(g, x * 0.098, 0.194, z * 0.068)))); // prettier-ignore
  collect(moving, 'onPin', p.instanced({ steel: [rod, top], forged: [foot], bolt: screws }, COUNT));
  dims.bores.forEach((_, i) => p.anchors.push(pinAnchor(i, 0.9, 0.078)));
}

/** Pipes inside the piston rods: oil rises through them and returns around them. */
export function coolpipes(p: Part, moving: ShipMoving): void {
  const pipe = Kit.at(Kit.ring(0.014, 0.019, C - 0.27, 'y', 10, 0), 0, 0.13 + (C - 0.27) / 2, 0);
  const plate = Kit.at(Kit.ring(0.019, 0.05, 0.01, 'y', 12, 0), 0, C - 0.145, 0);
  const spacers = [0.6, 1.2, 1.8].map((y) => Kit.at(Kit.ring(0.019, 0.03, 0.02, 'y', 6, 0), 0, y, 0));
  collect(moving, 'onPin', p.instanced({ satin: [pipe, plate, ...spacers] }, COUNT));
  dims.bores.forEach((_, i) => p.anchors.push(pinAnchor(i, 1.3)));
}

/** Housing of the stuffing box, in two halves, where the rod passes into the crankcase. */
export function stuffing(p: Part): void {
  const y = LEVEL.frame;
  const body = [[0.086, y - 0.02], [0.16, y - 0.02], [0.165, y - 0.015], [0.165, y + 0.012], [0.172, y + 0.012], [0.172, y + 0.035], [0.13, y + 0.037], [0.12, y + 0.05], [0.12, y + 0.15], [0.112, y + 0.158], [0.086, y + 0.158]] as const; // prettier-ignore
  for (const z of dims.bores) {
    p.add('iron', Kit.at(Kit.lathe(body, 22), 0, 0, z));
    p.add(
      'bolt',
      nuts(
        0.013,
        Kit.circle(8, 0.147).map(([x, dz]) => [x, y + 0.035, z + dz] as const),
      ),
    );
    for (const s of [-1, 1]) p.add('satin', Kit.at(bar(0.05, 0.09, 0.03), s * 0.128, y + 0.1, z), Kit.at(Kit.cyl(0.01, 0.05, 'z', 6, 0), s * 0.138, y + 0.1, z)); // prettier-ignore
    p.add('copper', Kit.tube([[0.16, y - 0.005, z], [0.24, y - 0.03, z - 0.05], [0.4, y - 0.05, z - 0.16], [0.6, y - 0.1, z - 0.2]], 0.012, 12, 6)); // prettier-ignore
    p.anchors.push([0.12, y + 0.1, z]);
  }
}

/** Rings in the stuffing box: scrapers above, sealing rings in the middle, oil scrapers with lamellas below. */
export function stuffrings(p: Part): void {
  const y = LEVEL.frame;
  const levels = [[0.145, 'bronze', 0.016], [0.115, 'ringA', 0.014], [0.092, 'ringA', 0.014], [0.062, 'bronze', 0.016], [0.034, 'bronze', 0.016], [0.006, 'bronze', 0.016]] as const; // prettier-ignore
  for (const z of dims.bores) {
    for (const [dy, finish, h] of levels) {
      // Each ring has segments with gaps, held together by a garter spring
      const count = finish === 'bronze' ? 4 : 3;
      for (let i = 0; i < count; i++) {
        const from = (i / count) * Math.PI * 2 + 0.06 + dy * 9;
        const to = from + (Math.PI * 2) / count - 0.1;
        const side = (r: number) => Array.from({ length: 5 }, (_, k): Vec2 => [Math.cos(from + ((to - from) * k) / 4) * r, Math.sin(from + ((to - from) * k) / 4) * r]); // prettier-ignore
        p.add(finish, Kit.at(Kit.plan(Kit.poly([...side(0.1), ...side(0.0785).toReversed()]), y + dy - h / 2, y + dy + h / 2, { bevel: 0, crease: 0.5 }), 0, 0, z)); // prettier-ignore
      }
      p.add('steel', Kit.at(Kit.torus(0.1005, 0.0035, 'y', 10, 3), 0, y + dy, z));
    }
    p.anchors.push([0.1, y + 0.07, z]);
  }
}
