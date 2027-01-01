import type { Vec2, Vec3 } from '../../../types';
import { sprocket } from '../../../modeling/chain';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { CHAIN_Z, dims, loop, TIGHTENER } from '../dims';
import type { ShipMoving } from '../moving';
import { bar, nuts, pipe } from '../shapes';

const R = loop.wheels[0].r;
const ROLLER = loop.pitch * 0.3;

/** Chain tightener: a wheel on an arm, pressed against the slack run by a bolt with a stack of springs. */
export function tightener(p: Part, moving: ShipMoving): void {
  const { x, y } = TIGHTENER;
  const spin = (moving.tightener = p.addGroup(x, y, CHAIN_Z));
  p.mesh(
    'forged',
    [-0.042, 0.042].map((dz) => Kit.at(sprocket(loop, 2, 0.07, false), 0, 0, dz)),
    spin,
  );
  p.mesh('satin', [Kit.ring(0.045, 0.1, 0.16, 'z', 24)], spin);
  const pivot: Vec2 = [0.0, 1.02];
  for (const s of [-1, 1]) {
    const arm = Kit.poly(
      Kit.hull(
        [
          [x, y, 0.09],
          [...pivot, 0.07],
          [0.02, 1.62, 0.06],
        ],
        0,
        30,
      ),
    );
    Kit.hole(arm, x, y, 0.045);
    p.add('forged', Kit.at(Kit.ext(arm, 0.025, { bevel: 0.005, curve: 8 }), 0, 0, CHAIN_Z + s * 0.108));
  }
  p.add('steel', Kit.at(Kit.cyl(0.045, 0.27, 'z', 20), x, y, CHAIN_Z), Kit.at(Kit.cyl(0.04, 0.3, 'z', 20, 0), ...pivot, CHAIN_Z)); // prettier-ignore
  p.add('bolt', Kit.at(Kit.hex(0.055, 0.03, 'z'), x, y, CHAIN_Z + 0.14), Kit.at(Kit.hex(0.05, 0.03, 'z'), ...pivot, CHAIN_Z + 0.155)); // prettier-ignore
  // Tightening bolt with nuts, and the springs that it compresses
  const [a, b]: [Vec3, Vec3] = [
    [0.02, 1.62, CHAIN_Z],
    [0.56, 1.62, CHAIN_Z],
  ];
  p.add('satin', pipe(0.018, a, b, 10), Kit.at(Kit.cyl(0.035, 0.2, 'z', 14, 0), ...a));
  p.add('enamel', Kit.at(bar(0.03, 0.2, 0.2), 0.34, 1.62, CHAIN_Z));
  for (let i = 0; i < 6; i++) p.add('steel', Kit.at(Kit.ring(0.02, 0.055, 0.012, 'x', 16, 0), 0.372 + i * 0.018, 1.62, CHAIN_Z)); // prettier-ignore
  p.add('bolt', nuts(0.034, [[0.48, 1.62, CHAIN_Z]], [1, 0, 0], 0.03), nuts(0.034, [[0.52, 1.62, CHAIN_Z]], [1, 0, 0], 0.03)); // prettier-ignore
  p.anchors.push([x, y, CHAIN_Z]);
}

/** Rubber-clad bars along the long runs, and the pipes that spray oil into the chain. */
export function guidebars(p: Part): void {
  const angle = Math.atan2(dims.camY, dims.camX);
  const [c, s] = [Math.cos(angle), Math.sin(angle)];
  const guide = (from: number, length: number, side: 1 | -1) => {
    // Distance along the line between the wheels, and out from it. The left run leans outward to the tightener
    const out = R + ROLLER + 0.03;
    const at = (away: number) =>
      [c * from + s * side * away, s * from - c * side * away, CHAIN_Z, 0, 0, angle] as const;
    p.add('rubber', Kit.at(Kit.box(length, 0.026, 0.14, 0.005), ...at(out)));
    p.add('forged', Kit.at(Kit.box(length, 0.03, 0.12, 0.005), ...at(out + 0.027)));
    for (const t of [-0.42, 0, 0.42]) {
      const [x, y] = [c * (from + length * t) + s * side * (out + 0.05), s * (from + length * t) - c * side * (out + 0.05)]; // prettier-ignore
      p.add('bolt', nuts(0.02, [[x, y, CHAIN_Z]], [s * side, -c * side, 0], 0.03));
    }
  };
  guide(1.85, 2.2, 1);
  guide(2.75, 0.95, -1);
  for (const [x, y] of [
    [0.12, 2.95],
    [-0.42, 0.62],
  ] as const) {
    p.add('copper', pipe(0.016, [x, y, CHAIN_Z + 0.14], [x, y, CHAIN_Z - 0.14], 8), pipe(0.016, [x, y, CHAIN_Z + 0.14], [x + 0.03, y + 0.1, CHAIN_Z + 0.14], 8)); // prettier-ignore
  }
  p.anchors.push([c * 1.85 + s * (R + 0.08), s * 1.85 - c * (R + 0.08), CHAIN_Z]);
}
