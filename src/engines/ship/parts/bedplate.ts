import type { Group } from 'three';
import type { Vec2 } from '../../../types';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { nuts } from '../shapes';

const SIDES = [1, -1] as const;
const [FRONT, REAR] = [2.22, -2.86];
const LENGTH = FRONT - REAR;
const MIDDLE = (FRONT + REAR) / 2;

/** Points on a half circle below the crankshaft, from +X to -X. */
const below = (r: number, n = 28): Vec2[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = (-i / n) * Math.PI;
    return [Math.cos(a) * r, Math.sin(a) * r];
  });

/** Welded bedplate: two long girders, a cross girder with a bearing seat at each main bearing, and the oil pan. */
export function bedplate(p: Part): void {
  const pan = Kit.poly([...below(1.235), ...below(1.215).reverse()]);
  p.add('enamel', Kit.at(Kit.ext(pan, LENGTH - 0.02, { bevel: 0, crease: 0.4 }), 0, 0, MIDDLE));
  for (const side of SIDES) girder(p, side);
  const inside = p.addHidden();
  for (const z of dims.mains) seat(p, inside, z, 0.2);
  seat(p, inside, -2.64, 0.3);
  for (const [z, r] of [
    [FRONT, 0.33],
    [REAR, 0.3],
  ] as const) {
    const end = Kit.poly([...below(1.235).reverse(), ...below(r, 16)]);
    p.add('enamel', Kit.at(Kit.ext(end, 0.05, { bevel: 0.008, crease: 0.4 }), 0, 0, z));
  }
  // Main lubricating oil pipe with a branch to every bearing
  p.add('satin', Kit.at(Kit.cyl(0.06, 4.5, 'z', 16), 1.44, -0.42, 0));
  p.add(
    'bolt',
    Kit.at(Kit.ring(0.05, 0.1, 0.035, 'z', 16), 1.44, -0.42, 2.25),
    Kit.at(Kit.ring(0.05, 0.1, 0.035, 'z', 16), 1.44, -0.42, 0.2),
  );
  for (const z of dims.mains) p.add('satin', Kit.at(Kit.cyl(0.028, 0.2, 'x', 10), 1.34, -0.42, z + 0.09));
  // Oil drains to the tank below, and a thermometer
  for (const z of [1.36, -1.36]) {
    p.add('enamel', Kit.at(Kit.cyl(0.17, 0.06, 'y', 24), 0, -1.25, z));
    p.add(
      'bolt',
      nuts(
        0.018,
        Kit.circle(8, 0.14).map(([x, y]) => [x, -1.28, z + y] as const),
        [0, -1, 0],
      ),
    );
  }
  p.anchors.push([1.3, -0.3, 1.36], [1.3, -0.3, 0], [1.3, -0.3, -1.36]);
}

function girder(p: Part, side: 1 | -1): void {
  p.add(
    'enamel',
    Kit.at(Kit.box(0.04, 1.0, LENGTH, 0.008), side * 1.3, -0.53, MIDDLE),
    Kit.at(Kit.box(0.27, 0.05, LENGTH, 0.012), side * 1.31, -0.026, MIDDLE),
    Kit.at(Kit.box(0.4, 0.06, LENGTH, 0.012), side * 1.44, -1.03, MIDDLE), // foot
    Kit.at(Kit.box(0.05, 0.24, LENGTH - 0.1, 0.008), side * 1.02, -0.92, MIDDLE),
  );
  const ribs = [...dims.mains, -2.7].flatMap((z) => (z === -2.7 ? [z] : [z, z - 0.34])).filter((z) => z > REAR);
  for (const z of ribs) {
    const rib = Kit.poly(
      [
        [0, 0],
        [0.13, 0],
        [0.13, -0.5],
        [0.3, -0.95],
        [0, -0.95],
      ].map(([x, y]): Vec2 => [side * x, y]),
    );
    p.add('enamel', Kit.at(Kit.ext(rib, 0.03, { bevel: 0.004 }), side * 1.31, -0.05, z));
  }
  // Holding-down bolts, on chocks that carry the engine on the ship's foundation
  const places = Array.from({ length: 14 }, (_, i) => [side * 1.56, -1, 2.04 - i * 0.355] as const);
  p.add('bolt', nuts(0.034, places));
  p.add(
    'forged',
    places.map(([x, , z]) => Kit.at(Kit.box(0.2, 0.07, 0.16, 0), x - side * 0.04, -1.095, z)),
  );
}

/** Cross girder with the lower half of a main bearing. */
function seat(p: Part, inside: Group, z: number, width: number): void {
  const outline = Kit.poly([
    [-1.2, -0.06],
    [-1.13, -0.42],
    [-0.62, -0.62],
    [0.62, -0.62],
    [1.13, -0.42],
    [1.2, -0.06],
    [0.42, -0.06],
    [0.42, 0],
    ...below(0.262, 16),
    [-0.42, 0],
    [-0.42, -0.06],
  ]);
  for (const x of SIDES) if (width < 0.25) Kit.hole(outline, x * 0.78, -0.3, 0.12);
  p.mesh('enamel', [Kit.at(Kit.ext(outline, width, { bevel: 0.012, curve: 10, crease: 0.4 }), 0, 0, z)], inside);
  const shell = Kit.poly([...below(0.264, 16), ...below(0.238, 16).reverse()]);
  p.mesh('ringB', [Kit.at(Kit.ext(shell, width + 0.01, { bevel: 0, crease: 0.4 }), 0, 0, z)], inside);
}
