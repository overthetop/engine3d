import type { Group } from 'three';
import type { Vec2 } from '../../../types';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims, ENDS, LEVEL } from '../dims';
import { bar, flange, nuts, pipe } from '../shapes';

const SIDES = [1, -1] as const;
const { split, seating } = LEVEL;
const LENGTH = ENDS.front - ENDS.rear;
const MIDDLE = (ENDS.front + ENDS.rear) / 2;
export const THRUST_Z = -2.56;

const arc = (r: number, from: number, to: number, n: number): Vec2[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = (from + ((to - from) * i) / n) * Math.PI;
    return [Math.cos(a) * r, Math.sin(a) * r];
  });
/** Points on a half circle below the crankshaft from +X to -X, or above it from -X to +X. */
const below = (r: number, n = 16): Vec2[] => arc(r, 0, -1, n);
const above = (r: number, n = 16): Vec2[] => arc(r, 0, 1, n);

/** Welded bedplate: two leaning girders, and a cross girder with a cast steel bearing support at each main bearing. */
export function bedplate(p: Part): void {
  for (const side of SIDES) girder(p, side);
  const inside = p.addHidden();
  for (const z of dims.mains) support(p, inside, z, 0.14);
  support(p, inside, THRUST_Z, 0.26);
  const inner = (y: number) => 1.02 + ((y - seating) / (split - seating)) * 0.2;
  for (const [z, r] of [
    [ENDS.front, 0.33],
    [ENDS.rear, 0.27],
  ] as const) {
    const end = Kit.poly([[-inner(seating), seating], [inner(seating), seating], [inner(split), split - 0.005], [-inner(split), split - 0.005]]); // prettier-ignore
    Kit.hole(end, 0, 0, r);
    p.add(
      'enamel',
      Kit.at(Kit.ext(end, 0.04, { bevel: 0.006, crease: 0.4, curve: 20 }), 0, 0, z - Math.sign(z) * 0.02),
    );
  }
  p.anchors.push([1.15, 0, 1.36], [1.15, 0, 0], [1.15, 0, -1.36]);
}

function girder(p: Part, side: 1 | -1): void {
  const x = (points: Vec2[]): Vec2[] => points.map(([a, b]): Vec2 => [side * a, b]);
  const along = (points: Vec2[], length: number, z: number) => Kit.at(Kit.ext(Kit.poly(x(points)), length, { bevel: 0.004 }), 0, 0, z); // prettier-ignore
  p.add(
    'enamel',
    along(
      [
        [1.0, seating + 0.03],
        [1.03, seating + 0.03],
        [1.235, split - 0.03],
        [1.205, split - 0.03],
      ],
      LENGTH,
      MIDDLE,
    ),
    Kit.at(Kit.box(0.24, 0.035, LENGTH, 0.006), side * 1.14, split - 0.018, MIDDLE),
    Kit.at(Kit.box(0.48, 0.032, LENGTH, 0.006), side * 1.02, seating + 0.016, MIDDLE),
  );
  // Gussets over the foot, and the eyes that the bedplate is lifted by
  for (const z of [...dims.mains, -2.5])
    p.add(
      'enamel',
      along(
        [
          [1.03, seating + 0.03],
          [1.25, seating + 0.03],
          [1.19, -0.16],
          [1.14, -0.16],
        ],
        0.024,
        z,
      ),
    );
  for (const z of [1.7, -1.7]) {
    const lug = Kit.poly(
      x(
        Kit.hull(
          [
            [1.2, -0.72, 0.05],
            [1.31, -0.66, 0.085],
            [1.16, -0.4, 0.03],
          ],
          0,
          24,
        ),
      ),
    );
    Kit.hole(lug, side * 1.31, -0.66, 0.036);
    p.add('enamel', Kit.at(Kit.ext(lug, 0.04, { bevel: 0.005, curve: 6 }), 0, 0, z));
  }
}

/** Cross girder with the seat of the lower bearing shell. */
function support(p: Part, inside: Group, z: number, width: number): void {
  const half = (y: number) => 1.01 + ((y - seating) / (split - seating)) * 0.2;
  const outline = Kit.poly([[-half(0.43), 0.43], [-half(seating + 0.05), seating + 0.05], [half(seating + 0.05), seating + 0.05], [half(0.43), 0.43], [0.56, 0.43], [0.52, 0.02], [0.44, 0], ...below(0.264), [-0.44, 0], [-0.52, 0.02], [-0.56, 0.43]]); // prettier-ignore
  for (const x of SIDES) Kit.hole(outline, x * 0.78, -0.25, 0.13);
  p.mesh('enamel', [Kit.at(Kit.ext(outline, width, { bevel: 0.006, curve: 5, crease: 0.4 }), 0, 0, z)], inside);
  p.mesh('forged', [Kit.at(Kit.ext(Kit.poly([...below(0.264), ...below(0.4).reverse()]), width + 0.02, { bevel: 0.006, crease: 0.4 }), 0, 0, z)], inside); // prettier-ignore
}

/** Welded pan under the bedplate, with the outlets to the oil tank below. */
export function oilpan(p: Part): void {
  const outline: Vec2[] = [[-0.8, seating], [-0.72, -1.15], [-0.69, -1.215], [-0.62, -1.244], [0.62, -1.244], [0.69, -1.215], [0.72, -1.15], [0.8, seating]]; // prettier-ignore
  const sheet = Kit.poly([...outline, ...outline.map(([x, y]): Vec2 => [x * 0.975, Math.max(y, -1.222)]).toReversed()]);
  p.add('enamel', Kit.at(Kit.ext(sheet, LENGTH - 0.3, { bevel: 0, crease: 0.5 }), 0, 0, MIDDLE));
  for (const z of [ENDS.front - 0.15, ENDS.rear + 0.15]) p.add('enamel', Kit.at(Kit.ext(Kit.poly(outline), 0.025, { bevel: 0.004, crease: 0.5 }), 0, 0, z)); // prettier-ignore
  for (const z of [1.3, 0.1, -1.1, -2.1]) p.add('enamel', Kit.at(bar(1.36, 0.045, 0.03), 0, -1.262, z));
  // Outlets below cylinders 2 and 6, as in the project guide
  for (const z of [dims.bores[1], dims.bores[5]]) {
    p.add('enamel', Kit.at(Kit.cyl(0.2, 0.03, 'y', 32), 0.176, -1.25, z));
    p.add('satin', Kit.at(Kit.ring(0.1, 0.112, 0.09, 'y', 28, 0), 0.176, -1.29, z));
    p.add(
      'bolt',
      nuts(
        0.014,
        Kit.circle(10, 0.17).map(([x, y]) => [0.176 + x, -1.263, z + y] as const),
        [0, -1, 0],
      ),
    );
    p.anchors.push([0.176, -1.3, z]);
  }
  for (const s of SIDES) flange(p, [s * 0.775, -1.0, 2.0], [s, 0, 0], 0.04, 6);
}

/** Holding-down bolts through the foot of the bedplate, and the chocks that carry the engine. */
export function holdbolts(p: Part): void {
  const rows = Array.from({ length: 14 }, (_, i) => 2.04 - i * 0.357);
  for (const side of SIDES)
    for (const z of rows) {
      const x = side * 1.13;
      p.add('satin', Kit.at(Kit.cyl(0.02, 0.5, 'y', 7, 0), x, seating - 0.08, z));
      p.add('bolt', nuts(0.034, [[x, seating + 0.05, z]], [0, 1, 0], 0.05), nuts(0.034, [[x, seating - 0.24, z]], [0, -1, 0], 0.05)); // prettier-ignore
      p.add('zinc', Kit.at(Kit.cyl(0.044, 0.018, 'y', 10, 0), x, seating + 0.041, z));
      p.add('satin', Kit.at(Kit.cyl(0.036, 0.17, 'y', 10, 0), x, seating - 0.15, z)); // distance pipe
      p.add('rubber', bar(0.24, 0.045, 0.2, x - side * 0.02, seating - 0.0235, z));
    }
  // Side and end chocks keep the engine in line
  for (const side of SIDES) for (const z of [1.36, 0, -1.36]) p.add('enamel', Kit.at(Kit.box(0.09, 0.15, 0.16, 0.01), side * 1.32, seating - 0.02, z)); // prettier-ignore
  for (const z of [2.04, 0, -2.0]) p.anchors.push([1.13, seating, z]);
}

/** Main bearing caps, each held down by four hydraulically tightened studs. */
export function mains(p: Part): void {
  const cap: Vec2[] = [...above(0.262), [-0.335, 0.004], [-0.335, 0.17], [-0.24, 0.24], [-0.16, 0.31], [0.16, 0.31], [0.24, 0.24], [0.335, 0.17], [0.335, 0.004]]; // prettier-ignore
  for (const z of [...dims.mains, THRUST_Z]) {
    p.add('forged', Kit.at(Kit.ext(Kit.poly(cap.toReversed()), 0.12, { bevel: 0.01, crease: 0.4 }), 0, 0, z));
    const studs = [-1, 1].flatMap((x) => [-1, 1].map((s) => [x * 0.292, 0.17, z + s * 0.034] as const));
    p.add('bolt', nuts(0.026, studs, [0, 1, 0], 0.07));
    p.add(
      'satin',
      studs.map(([x, , each]) => Kit.at(Kit.cyl(0.015, 0.34, 'y', 8, 0), x, 0.13, each)),
    );
    p.add(
      'copper',
      Kit.tube(
        [
          [0, 0.3, z],
          [0, 0.36, z],
          [0.14, 0.4, z],
          [0.42, 0.4, z],
        ],
        0.014,
        12,
        7,
      ),
    );
    p.anchors.push([0, 0.31, z]);
  }
}

/** Thin bearing shells, one half in the bedplate and one in the cap, each ready to be turned out around the journal. */
export function mainshells(p: Part): void {
  for (const z of [...dims.mains, THRUST_Z])
    for (const [half, y] of [
      [above, 0.002],
      [below, -0.002],
    ] as const) {
      const r = [0.2625, 0.2455];
      const shell = Kit.poly(half === above ? [...above(r[0], 20), ...above(r[1], 20).toReversed()] : [...below(r[1], 20), ...below(r[0], 20).toReversed()]); // prettier-ignore
      p.add('ringB', Kit.at(Kit.ext(shell, 0.15, { bevel: 0, crease: 0.4 }), 0, y, z));
    }
  for (const z of dims.mains) p.anchors.push([0.25, 0.05, z]);
}

/** Thrust bearing: tilting segments on both sides of the collar take the push of the propeller. */
export function thrust(p: Part): void {
  for (const s of SIDES) {
    for (let i = 0; i < 8; i++) {
      const pad = Kit.poly([
        [0.275, -0.06],
        [0.41, -0.085],
        [0.41, 0.085],
        [0.275, 0.06],
      ]);
      const a = -0.52 + ((i + 0.5) / 8) * (Math.PI + 1.04); // over 240°
      const z = THRUST_Z + s * 0.062;
      p.add('forged', Kit.at(Kit.ext(pad, 0.03, { bevel: 0.004 }).rotateZ(a), 0, 0, z + s * 0.008));
      p.add('ringB', Kit.at(Kit.ext(pad, 0.008, { bevel: 0 }).rotateZ(a), 0, 0, z - s * 0.014));
    }
    // Stopper that keeps the segments from turning with the collar
    p.add('enamel', Kit.at(Kit.box(0.2, 0.09, 0.06, 0.008), -0.38, -0.28, THRUST_Z + s * 0.06, 0, 0, 0.5));
  }
  p.anchors.push([0, 0.4, THRUST_Z]);
}

/** Main pipe of the system oil along the bedplate, with a branch to every main bearing. */
export function lubepipe(p: Part): void {
  const [x, y] = [1.33, 0.32];
  p.add('satin', pipe(0.055, [x, y, 2.16], [x, y, -2.6], 18), Kit.at(Kit.cyl(0.055, 0.02, 'z', 18), x, y, -2.61));
  for (const z of [2.17, 0.17, -1.53]) flange(p, [x, y, z], [0, 0, 1], 0.055);
  for (const z of [...dims.mains, -2.5]) {
    p.add('satin', pipe(0.022, [x, y, z + 0.08], [1.205, y - 0.02, z + 0.08], 10));
    flange(p, [1.235, y - 0.015, z + 0.08], [1, 0, 0], 0.022, 4, 0.045);
  }
  for (const z of [1.7, -0.34, -2.1]) p.add('enamel', Kit.at(bar(0.14, 0.03, 0.05), x - 0.05, y + 0.1, z), Kit.at(Kit.ring(0.054, 0.068, 0.05, 'z', 16), x, y, z)); // prettier-ignore
  p.anchors.push([x, y, 1]);
}
