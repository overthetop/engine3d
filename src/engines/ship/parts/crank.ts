import { type BufferGeometry, Shape } from 'three';
import { RAD } from '../../../math';
import { chainLinks, sprocket } from '../../../modeling/chain';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { CHAIN_Z, dims, ENDS, loop, PICKUPS, WHEEL } from '../dims';
import { collect, type ShipMoving } from '../moving';
import { bar, nuts } from '../shapes';
import { THRUST_Z } from './bedplate';

const JOURNAL = 0.244;

/** Semi-built crankshaft: throws shrunk onto the main journals, and the thrust collar at the rear. */
export function crank(p: Part, moving: ShipMoving): void {
  const spin = p.addGroup();
  collect(moving, 'turning', spin);
  const inside = p.addHidden(spin);
  const throws: BufferGeometry[] = [];
  const journals: BufferGeometry[] = [];
  const dark: BufferGeometry[] = [];
  for (const z of dims.mains) journals.push(Kit.at(Kit.cyl(JOURNAL, 0.24, 'z', 28, 0), 0, 0, z));
  dims.bores.forEach((z, i) => {
    const turn = (g: BufferGeometry) => Kit.at(g.rotateZ(dims.tdcOffset[i] * RAD), 0, 0, z);
    for (const s of [-1, 1]) {
      throws.push(turn(Kit.at(Kit.ext(web(), 0.128, { bevel: 0.014, curve: 11 }), 0, 0, s * 0.161)));
      journals.push(turn(Kit.at(Kit.ring(JOURNAL - 0.002, 0.27, 0.006, 'z', 20, 0), 0, 0, s * 0.227))); // edge of the shrink fit
    }
    journals.push(turn(Kit.at(Kit.cyl(JOURNAL, 0.2, 'z', 24, 0), 0, dims.crankR, 0)));
    dark.push(turn(Kit.at(Kit.cyl(0.02, 0.004, 'y', 8, 0), 0, dims.crankR + JOURNAL, 0))); // oil to the bearing
  });
  p.mesh('forged', throws, inside);
  p.mesh('steel', journals, inside);
  p.mesh('dark', dark, inside);
  const shaft = (r: number, from: number, to: number) => Kit.at(Kit.cyl(r, from - to, 'z', 36), 0, 0, (from + to) / 2);
  p.mesh('steel', [shaft(0.244, -2.12, -2.82), Kit.at(Kit.ring(0.24, 0.42, 0.075, 'z', 48), 0, 0, THRUST_Z), shaft(0.2, ENDS.front + 0.22, 2.1)], spin); // prettier-ignore
  p.mesh('forged', [shaft(0.36, CHAIN_Z + 0.07, CHAIN_Z - 0.07), shaft(0.36, -2.8, -2.865)], spin);
  dims.mains.forEach((z) => p.anchors.push([0, 0, z]));
}

/** One arm of a throw, with parallel sides. The pin is on +Y. */
function web(): Shape {
  const s = new Shape();
  const [small, large] = [0.3, 0.391];
  const lean = Math.asin((large - small) / dims.crankR); // the sides touch both circles
  s.absarc(0, dims.crankR, small, lean, Math.PI - lean, false);
  s.absarc(0, 0, large, Math.PI - lean, Math.PI * 2 + lean, false);
  return s;
}

/** Axial vibration damper: a collar on the front end of the shaft, which moves oil through a throttle in its housing. */
export function damper(p: Part, moving: ShipMoving): void {
  const z = ENDS.front + 0.1;
  const spin = p.addGroup();
  collect(moving, 'turning', spin);
  p.mesh('steel', [Kit.at(Kit.ring(0.2, 0.3, 0.05, 'z', 36), 0, 0, z)], spin);
  const half = (r: number) => Array.from({ length: 21 }, (_, i) => [Math.cos((i / 20) * Math.PI) * r, Math.sin((i / 20) * Math.PI) * r] as const); // prettier-ignore
  for (const turn of [0, Math.PI]) {
    // The housing is split at the height of the shaft
    const shell = Kit.poly([...half(0.37), ...half(0.303).toReversed()]);
    p.add('forged', Kit.at(Kit.ext(shell, 0.12, { bevel: 0.006, crease: 0.4 }), 0, turn ? -0.003 : 0.003, z, 0, 0, turn)); // prettier-ignore
    for (const s of [-1, 1]) p.add('satin', Kit.at(Kit.ext(Kit.poly([...half(0.34), ...half(0.206).toReversed()]), 0.02, { bevel: 0, crease: 0.4 }), 0, turn ? -0.003 : 0.003, z + s * 0.051, 0, 0, turn)); // prettier-ignore
  }
  for (const x of [-0.4, 0.4]) {
    p.add('forged', Kit.at(Kit.box(0.09, 0.14, 0.1, 0.01), x, 0, z));
    p.add('bolt', nuts(0.022, [[x, 0.07, z]]));
  }
  p.add(
    'copper',
    Kit.tube(
      [
        [0.1, 0.36, z],
        [0.12, 0.5, z],
        [0.3, 0.62, z],
        [0.5, 0.64, z],
      ],
      0.012,
      12,
      7,
    ),
  );
  p.anchors.push([0, 0.37, z]);
}

/** Turning wheel on the rear flange of the shaft, bolted together with the propeller shaft. */
export function wheel(p: Part, moving: ShipMoving): void {
  const spin = p.addGroup();
  collect(moving, 'turning', spin);
  const { r, teeth, z } = WHEEL;
  const holes = { bore: 0.2, holes: 8, holeR: 0.2, holeAt: 0.75, depth: 0.045, bevel: 0.006 };
  p.mesh('forged', [Kit.at(Kit.gear(r, teeth, 0.08, holes), 0, 0, z)], spin);
  p.mesh('satin', [Kit.at(Kit.cyl(0.4, 0.07, 'z', 44), 0, 0, z - 0.075), Kit.at(Kit.cyl(0.19, 0.5, 'z', 36), 0, 0, z - 0.33)], spin); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.ring(0.12, 0.191, 0.012, 'z', 36, 0), 0, 0, z - 0.576)], spin);
  p.mesh('bolt', nuts(0.034, Kit.circle(12, 0.31).map(([x, y]) => [x, y, z - 0.108] as const), [0, 0, -1], 0.05), spin); // prettier-ignore
  // Marks for reading the crank angle
  p.mesh('yellow', Kit.circle(36, r - 0.09).map(([x, y], i) => Kit.at(bar(i % 3 ? 0.04 : 0.08, 0.01, 0.004, 0, 0, 0), x, y, z - 0.041, 0, 0, (i * Math.PI) / 18)), spin); // prettier-ignore
  pickupBracket(p);
  p.anchors.push([0, 0, z], [0, r, z]);
}

/** Holds the speed pickups in front of the teeth. It stands on the flange of the bedplate. */
function pickupBracket(p: Part): void {
  const plate = Kit.at(bar(0.02, 0.36, 0.26), PICKUPS.r + 0.05, 0, WHEEL.z + 0.05).rotateZ(PICKUPS.angle * RAD); // prettier-ignore
  p.add('enamel', plate, Kit.at(bar(0.09, 0.03, 0.2), 1.13, 0.475, -2.72), Kit.at(bar(0.03, 0.14, 0.14), 1.15, 0.52, -2.79)); // prettier-ignore
  p.add('bolt', nuts(0.018, [[1.12, 0.49, -2.67]]));
}

const PINION = { teeth: 14, r: (WHEEL.r * 14) / WHEEL.teeth, x: 1.12, y: -0.68, z: WHEEL.z + 0.1 };

/** Electric motor and gearbox that turn the engine slowly for maintenance. The pinion is drawn out of mesh. */
export function turninggear(p: Part): void {
  const { x, y, z } = PINION;
  p.add('forged', Kit.at(Kit.gear(PINION.r, PINION.teeth, 0.08, { depth: 0.045 }), x, y, z));
  p.add('steel', Kit.at(Kit.cyl(0.035, 0.36, 'z', 16, 0), x, y, z - 0.09));
  p.add('enamel', Kit.at(Kit.box(0.34, 0.36, 0.24, 0.03), x + 0.14, y, z - 0.31));
  p.add('enamel', Kit.at(Kit.box(0.4, 0.04, 0.5, 0.008), x + 0.16, y - 0.2, z - 0.27), Kit.at(Kit.box(0.32, 0.5, 0.36, 0.02), x + 0.16, y - 0.47, z - 0.27)); // prettier-ignore
  p.add('bolt', nuts(0.02, [-1, 1].flatMap((a) => [-1, 1].map((b) => [x + 0.16 + a * 0.175, y - 0.18, z - 0.27 + b * 0.2] as const)))); // prettier-ignore
  const motor = [x + 0.16, y + 0.38, z - 0.31] as const;
  p.add('anod', Kit.at(Kit.cyl(0.12, 0.34, 'y', 28), ...motor));
  p.add('anod', Kit.circle(16, 0.125).map(([a, b], i) => Kit.at(bar(0.02, 0.28, 0.006, 0, 0, 0), motor[0] + a, motor[1], motor[2] + b, 0, (-i * Math.PI) / 8))); // prettier-ignore
  p.add('black', Kit.at(Kit.cyl(0.11, 0.05, 'y', 28), motor[0], motor[1] + 0.19, motor[2]), Kit.at(Kit.box(0.08, 0.1, 0.1, 0.01), motor[0] + 0.15, motor[1], motor[2])); // prettier-ignore
  // Lever that shifts the pinion, with the switch that blocks the starting air
  p.add('red', Kit.at(bar(0.02, 0.2, 0.03), x - 0.06, y + 0.12, z - 0.19, 0, 0, 0.5), Kit.at(Kit.cyl(0.018, 0.05, 'z', 10, 0), x - 0.105, y + 0.21, z - 0.19)); // prettier-ignore
  p.add('black', Kit.at(Kit.box(0.05, 0.05, 0.07, 0.006), x + 0.02, y + 0.2, z - 0.3));
  p.anchors.push([x, y, z], [motor[0], motor[1], motor[2]]);
}

/** Roller chain in two rows. */
export function chain(p: Part, moving: ShipMoving): void {
  moving.chain = chainLinks(p, loop, ROWS, 1);
  p.anchors.push([-0.75, 2, CHAIN_Z], [dims.camX, dims.camY + 0.41, CHAIN_Z]);
}

/** Wheels of the chain on crankshaft and camshaft. */
export function chainwheels(p: Part, moving: ShipMoving): void {
  for (const [index, bore] of [
    [0, 0.355],
    [1, 0.11],
  ] as const) {
    const { x, y } = loop.wheels[index];
    const spin = p.addGroup(x, y, CHAIN_Z);
    collect(moving, 'turning', spin);
    p.mesh('forged', ROWS.map((dz) => Kit.at(sprocket(loop, index, bore, index > 0), 0, 0, dz)), spin); // prettier-ignore
    p.mesh('satin', [Kit.ring(bore - 0.002, bore + (index ? 0.08 : 0.012), 0.16, 'z', 32)], spin);
    if (index) p.mesh('bolt', nuts(0.018, Kit.circle(8, 0.15).map(([a, b]) => [a, b, 0.08] as const), [0, 0, 1]), spin); // prettier-ignore
  }
  p.anchors.push([0, 0.38, CHAIN_Z], [dims.camX, dims.camY, CHAIN_Z]);
}

const ROWS = [-0.042, 0.042] as const;
