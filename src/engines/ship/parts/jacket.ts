import type { Vec2 } from '../../../types';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims, FRAME } from '../dims';
import { nuts } from '../shapes';

const [BOTTOM, TOP] = [FRAME.top, 4.15];
const HALF = 0.62;
const LENGTH = 4.36;
const ENAMEL = 'enamel';

/** Cylinder frame: the box that holds the liners, with the scavenge air around their ports, and the camshaft's case. */
export function jacket(p: Part): void {
  const plate = (r: number) => {
    const s = Kit.rect(2 * HALF, LENGTH, 0.03);
    for (const z of dims.bores) Kit.hole(s, 0, -z, r);
    return s;
  };
  p.add(ENAMEL, Kit.plan(plate(0.252), TOP - 0.09, TOP, { bevel: 0.01, curve: 12 }));
  p.add(ENAMEL, Kit.plan(plate(0.225), BOTTOM + 0.002, BOTTOM + 0.04, { bevel: 0.006, curve: 8 }));
  for (const side of [1, -1]) wall(p, side);
  for (const end of [1, -1]) p.add(ENAMEL, Kit.at(Kit.box(2 * HALF - 0.04, TOP - BOTTOM - 0.05, 0.04, 0.006), 0, (TOP + BOTTOM) / 2, end * (LENGTH / 2 - 0.02))); // prettier-ignore
  for (const z of dims.mains.slice(1, -1)) {
    const web = Kit.rect(2 * HALF - 0.05, TOP - BOTTOM - 0.13, 0.02);
    web.holes.push(Kit.rectPath(0.6, 0.62, 0.12, 0, -0.1));
    p.add(ENAMEL, Kit.at(Kit.ext(web, 0.03, { bevel: 0.004, curve: 3 }), 0, (TOP + BOTTOM) / 2 - 0.02, z));
  }
  camCase(p);
  dims.bores.forEach((z) => p.anchors.push([0.2, TOP, z]));
}

/** Long wall. On the exhaust side it opens to the scavenge air receiver. */
function wall(p: Part, side: number): void {
  const height = TOP - BOTTOM - 0.02;
  const middle = (TOP + BOTTOM) / 2;
  const s = Kit.rect(LENGTH, height, 0.01);
  if (side > 0) for (const z of dims.bores) s.holes.push(Kit.rectPath(0.36, 0.44, 0.08, -z, -0.07));
  p.add(
    ENAMEL,
    Kit.at(Kit.ext(s, 0.04, { bevel: 0.006, curve: 3 }), side * (HALF - 0.02), middle, 0, 0, (side * Math.PI) / 2),
    Kit.at(Kit.box(0.09, 0.05, LENGTH, 0.01), side * (HALF + 0.04), TOP - 0.03, 0),
    Kit.at(Kit.box(0.2, 0.04, LENGTH, 0.01), side * (HALF + 0.1), BOTTOM + 0.022, 0),
  );
  for (const z of dims.mains) {
    p.add(ENAMEL, Kit.at(Kit.box(0.05, height - 0.1, 0.04, 0.008), side * (HALF + 0.022), middle, z * 0.985));
  }
  const row = Array.from({ length: 14 }, (_, i) => [side * (HALF + 0.17), BOTTOM + 0.042, -2.0 + i * 0.3077] as const);
  p.add('bolt', nuts(0.018, row));
  if (side > 0) return;
  // A cleaning door for each cylinder
  for (const z of dims.bores) {
    const lid = Kit.ext(Kit.rect(0.34, 0.24, 0.06), 0.025, { bevel: 0.008, curve: 3 });
    const corners = [-1, 1].flatMap((a) =>
      [-1, 1].map((b) => [-HALF - 0.022, 3.92 + a * 0.095, z + b * 0.14] as const),
    );
    p.add(ENAMEL, Kit.at(lid, -HALF - 0.01, 3.92, z, 0, -Math.PI / 2));
    p.add('bolt', nuts(0.014, corners, [-1, 0, 0]));
  }
}

/** Case of the camshaft, with its bearings and an inspection door for each cylinder. The rear is open to the chain. */
function camCase(p: Part): void {
  const { camX: x, camY: y } = dims;
  const outline: Vec2[] = [
    [-HALF, y + 0.32],
    [x - 0.24, y + 0.32],
    [x - 0.3, y + 0.24],
    [x - 0.3, y - 0.2],
    [x + 0.06, y - 0.34],
    [-HALF, y - 0.34],
  ];
  const skin = Kit.poly(outline);
  skin.holes.push(Kit.poly(Kit.inset(outline, 0.03).reverse()));
  p.add(ENAMEL, Kit.ext(skin, LENGTH, { bevel: 0.004 }));
  p.add(ENAMEL, Kit.at(Kit.ext(Kit.poly(outline), 0.04, { bevel: 0.006 }), 0, 0, LENGTH / 2 + 0.018));
  const inside = p.addHidden();
  for (const z of dims.mains) {
    const seat = z + (Math.abs(z) > 2 ? Math.sign(z) * 0.05 : 0);
    p.mesh(ENAMEL, [Kit.at(Kit.box(0.3, 0.2, 0.09, 0.012), x + 0.02, y - 0.22, seat)], inside);
    p.mesh('bronze', [Kit.at(Kit.ring(0.091, 0.125, 0.1, 'z', 20), x, y, seat)], inside);
    p.mesh('forged', [Kit.at(Kit.ring(0.125, 0.16, 0.08, 'z', 20), x, y, seat)], inside);
  }
  for (const z of dims.bores) {
    const lid = Kit.ext(Kit.rect(0.5, 0.32, 0.06), 0.03, { bevel: 0.008, curve: 3 });
    const edge = [-1, 1].flatMap((a) => [-1, 0, 1].map((b) => [x - 0.325, y + 0.02 + a * 0.13, z + b * 0.2] as const));
    p.add(ENAMEL, Kit.at(lid, x - 0.31, y + 0.02, z, 0, -Math.PI / 2));
    p.add('satin', Kit.at(Kit.cyl(0.05, 0.02, 'x', 16), x - 0.33, y + 0.02, z));
    p.add('bolt', nuts(0.015, edge, [-1, 0, 0]));
  }
}
