/* The oil circuit: pump, chain, valve, filter, cooler, and the separator that cleans the crankcase gas. */
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { chainGuide, guideBolt } from '../../../modeling/chain-guides';
import { chainLinks, sprocket } from '../../../modeling/chain';
import { turning } from '../../../motion/wheels';
import type { Vec2, Vec3 } from '../../../types';
import { OIL_DRIVE, OIL_PUMP, OIL_TEETH } from '../drives';
import type { TsiMoving } from '../moving';
import { FILTER, PRESSURE_VALVE } from './block';

/** Where the pump draws its oil, close to the floor of the pan. */
const SUMP: Vec3 = [0.1, -1.3, 0.1];
/** Middle of the cooler, and of the separator's can. */
const OIL_COOLER: Vec3 = [0.98, 1.0, 0.62];
const SEPARATOR = { x: 1.12, y: 0.92, z: -0.28 } as const;

/** Vane pump for the oil, with the vacuum pump of the brake booster on the same shaft. */
export function oilpump(p: Part): void {
  const [x, y] = OIL_PUMP;
  const body = Kit.poly(Kit.hull([[0, 0, 0.24], [0.16, 0.05, 0.16], [-0.18, 0.02, 0.14]]).filter((_, i) => i % 3 === 0)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.ext(body, 0.3, { bevel: 0.016, curve: 2 }), x, y, 1.56));
  p.add('satin', Kit.at(Kit.ext(body, 0.03, { bevel: 0.004, curve: 2 }), x, y, 1.725));
  // The vacuum pump is the round housing behind it
  p.add('diecast', Kit.at(Kit.cyl(0.2, 0.42, 'z', 34), x + 0.02, y + 0.02, 1.2), Kit.at(Kit.cyl(0.15, 0.05, 'z', 28), x + 0.02, y + 0.02, 0.97)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(6, 0.2, 0.3)) p.add('zinc', Kit.at(Kit.hex(0.024, 0.03, 'z'), x + dx, y + dy, 1.75)); // prettier-ignore
  p.add('black', Kit.at(Kit.cyl(0.05, 0.1, 'x', 14), x - 0.22, y + 0.1, 1.12), Kit.tube([[x - 0.26, y + 0.1, 1.12], [x - 0.42, y + 0.12, 1.14], [x - 0.56, y + 0.2, 1.24]], 0.035, 14, 10)); // prettier-ignore
  // Feet up to the block
  for (const [lx, lz] of [
    [-0.24, 1.62],
    [0.52, 1.62],
    [0.52, 1.1],
  ]) {
    // prettier-ignore
    p.add('diecast', Kit.at(Kit.box(0.1, 0.34, 0.1, 0.02), lx, -0.66, lz), Kit.at(Kit.box(Math.abs(lx - x), 0.08, 0.09, 0.02), (lx + x) / 2, y + 0.02, lz)); // prettier-ignore
    p.add('zinc', Kit.boltAt(0.034, 0.05, lx, -0.83, lz, Math.PI));
  }
  // Pickup with its strainer
  p.add('plastic', Kit.tube([[x + 0.02, y - 0.18, 1.5], [x, y - 0.3, 1.36], [x - 0.02, -1.18, 1.0], [SUMP[0], -1.2, 0.5], [SUMP[0], -1.24, 0.2]], 0.075, 34, 16)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.box(0.42, 0.09, 0.52, 0.03), ...SUMP));
  for (let i = -4; i <= 4; i++) p.add('steel', Kit.at(Kit.box(0.34, 0.006, 0.01, 0), SUMP[0], SUMP[1] - 0.05, SUMP[2] + i * 0.05)); // prettier-ignore
  p.anchors.push([x, y, 1.5], [x, y, 1.1]);
}

/** Chain from the crankshaft to the pump, with both wheels. It has no tensioner. */
export function pumpchain(p: Part, moving: TsiMoving): void {
  const { loop, z } = OIL_DRIVE;
  moving.chain = chainLinks(p, loop, [0], 1);
  const ratio = OIL_TEETH.crank / OIL_TEETH.pump;
  const [x, y] = OIL_PUMP;
  const lower = turning(moving, p.addGroup(x, y), ratio);
  const wheel = (index: number, inner: number) => Kit.at(sprocket(loop, index, inner, false), 0, 0, z);
  p.mesh('forged', [wheel(0, 0.04), Kit.at(Kit.cyl(0.07, 0.05, 'z', 18), 0, 0, z - 0.02)], lower);
  p.mesh('steel', [Kit.at(Kit.cyl(0.04, 0.2, 'z', 16), 0, 0, z - 0.08), Kit.at(Kit.hex(0.06, 0.03, 'z'), 0, 0, z + 0.025)], lower); // prettier-ignore
  p.mesh('forged', [wheel(1, 0.172)], turning(moving, p.addGroup(), 1));
  const at = chainGuide(p, { loop, z }, [1, 0], 0.25, 0.75);
  guideBolt(p, at(0.5, 0.13));
  p.anchors.push([x, y, z], [0, 0, z]);
}

/** Valve that sets the oil pressure step by step, screwed on from outside. */
export function pressurevalve(p: Part): void {
  const { x, y, z } = PRESSURE_VALVE;
  p.add('satin', Kit.at(Kit.cyl(0.065, 0.3, 'x', 20), x + 0.2, y, z), ...[0.1, 0.2, 0.3].map((dx) => Kit.at(Kit.ring(0.06, 0.078, 0.04, 'x', 20), x + dx, y, z))); // prettier-ignore
  p.add('rubber', Kit.at(Kit.torus(0.078, 0.012, 'x', 24, 6), x + 0.055, y, z));
  p.add('zinc', Kit.at(Kit.box(0.025, 0.24, 0.16, 0.006), x + 0.03, y - 0.03, z), ...Kit.boltAt(0.028, 0.035, x + 0.015, y - 0.12, z, 0, 0, Math.PI / 2)); // prettier-ignore
  p.add('black', Kit.at(Kit.cyl(0.105, 0.22, 'x', 24), x - 0.09, y, z), Kit.at(Kit.box(0.16, 0.12, 0.16, 0.02), x - 0.08, y + 0.1, z), Kit.at(Kit.cyl(0.055, 0.16, 'y', 14), x - 0.12, y + 0.2, z, 0, 0, 0.35)); // prettier-ignore
  p.anchors.push([x - 0.1, y, z]);
}

/** Spin-on filter on the side of the upper pan. */
export function oilfilter(p: Part): void {
  const { x, y, z } = FILTER;
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, x, y, z);
  p.add('rubber', put(Kit.at(Kit.ring(0.29, 0.35, 0.03, 'x', 44), -0.012, 0, 0)));
  p.add('gloss', put(Kit.lathe([[0, 0], [0.37, 0], [0.38, 0.02], [0.38, 0.72], [0.36, 0.78], [0.29, 0.82], [0, 0.825]], 52, 'x'))); // prettier-ignore
  // Flutes for the tool
  for (const [dy, dz] of Kit.circle(15, 0.372)) p.add('gloss', Kit.at(Kit.box(0.1, 0.05, 0.03, 0.004), x + 0.72, y + dy, z + dz, Math.atan2(dz, dy))); // prettier-ignore
  p.label(['OIL', '0W-20'], 0.36, 0.2, [x + 0.4, y + 0.2705, z + 0.2705, -Math.PI / 4, 0, 0], { color: '#14171c', background: '#dfe3e8', metalness: 0, roughness: 0.5 }); // prettier-ignore
  p.anchors.push([x + 0.4, y, z]);
}

/** Stack of plates: oil runs through every other gap, coolant through the ones between. */
export function oilcooler(p: Part): void {
  const [x, y, z] = OIL_COOLER;
  p.add('diecast', Kit.at(Kit.box(0.06, 0.52, 0.72, 0.02), x - 0.2, y, z), Kit.at(Kit.box(0.14, 0.4, 0.44, 0.03), x - 0.28, y, z)); // prettier-ignore
  const plate = Kit.rect(0.58, 0.42, 0.1);
  for (let i = 0; i < 8; i++) p.add('satin', Kit.at(Kit.ext(plate, 0.032, { bevel: 0.007, curve: 5 }).rotateY(Math.PI / 2), x - 0.15 + i * 0.04, y, z)); // prettier-ignore
  for (const s of [-1, 1]) {
    p.add('satin', Kit.at(Kit.cyl(0.06, 0.1, 'x', 18), x + 0.18, y + s * 0.1, z + s * 0.17));
    p.add('rubber', Kit.at(Kit.ring(0.06, 0.085, 0.1, 'x', 20), x + 0.24, y + s * 0.1, z + s * 0.17));
  }
  for (const dy of [-0.2, 0.2]) for (const dz of [-0.31, 0.31]) p.add('zinc', Kit.boltAt(0.032, 0.045, x - 0.17, y + dy, z + dz, 0, 0, -Math.PI / 2)); // prettier-ignore
  p.anchors.push([x, y, z]);
}

/** Plastic housing on the block with a labyrinth, and the can in which an electric motor spins 30 plates. */
export function separator(p: Part): void {
  const { x, y, z } = SEPARATOR;
  const base: Vec2[] = [[-0.52, -0.12], [-0.4, -0.32], [0.24, -0.32], [0.5, -0.16], [0.5, 0.3], [-0.52, 0.3]]; // prettier-ignore
  p.add(
    'plastic',
    Kit.at(Kit.ext(Kit.poly(base), 0.24, { bevel: 0.02 }).rotateY(Math.PI / 2), 0.9, y - 0.04, z - 0.14),
  );
  p.add('plastic', Kit.at(Kit.ext(Kit.poly(Kit.inset(base, -0.04)), 0.04, { bevel: 0.008 }).rotateY(Math.PI / 2), 0.795, y - 0.04, z - 0.14)); // prettier-ignore
  for (const [dz, dy] of [
    [-0.5, 0.26],
    [0, 0.3],
    [0.52, 0.26],
    [0.52, -0.14],
    [0.24, -0.34],
    [-0.4, -0.34],
    [-0.52, -0.1],
  ]) {
    // prettier-ignore
    p.add('plastic', Kit.at(Kit.cyl(0.05, 0.06, 'x', 14), 0.805, y - 0.04 + dy, z - 0.14 - dz));
    p.add('zinc', Kit.boltAt(0.028, 0.04, 0.835, y - 0.04 + dy, z - 0.14 - dz, 0, 0, -Math.PI / 2));
  }
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, x, y, z);
  p.add('plastic', put(Kit.lathe([[0, -0.42], [0.1, -0.42], [0.12, -0.36], [0.24, -0.32], [0.27, -0.26], [0.28, 0.14], [0.31, 0.16], [0.31, 0.2], [0, 0.2]], 40))); // prettier-ignore
  for (const [dx, dz] of Kit.circle(10, 0.272)) p.add('plastic', Kit.at(Kit.box(0.022, 0.4, 0.022, 0.005), x + dx, y - 0.06, z + dz, 0, Math.atan2(dx, dz))); // prettier-ignore
  // Control unit of the motor as the lid, with cooling ribs and its plug of three pins
  p.add(
    'aluDark',
    put(
      Kit.lathe(
        [
          [0, 0.2],
          [0.32, 0.2],
          [0.32, 0.25],
          [0.28, 0.28],
          [0, 0.28],
        ],
        40,
      ),
    ),
  );
  for (const dx of [-0.16, -0.08, 0, 0.08, 0.16]) p.add('aluDark', Kit.at(Kit.box(0.02, 0.05, 0.36, 0.005), x + dx, y + 0.3, z)); // prettier-ignore
  for (const [dx, dz] of Kit.circle(5, 0.3, 0.4))
    p.add('zinc', Kit.at(Kit.hex(0.024, 0.03), x + dx, y + 0.265, z + dz));
  p.add('black', Kit.at(Kit.box(0.14, 0.1, 0.18, 0.012), x + 0.33, y + 0.22, z));
  p.anchors.push([x, y, z]);
}
