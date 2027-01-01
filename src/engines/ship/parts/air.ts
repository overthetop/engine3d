import type { Vec2, Vec3 } from '../../../types';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims, EXHAUST, RECEIVER } from '../dims';
import { bar, flange, nuts, pipe } from '../shapes';

const { x: X, y: Y, r: R } = RECEIVER;
const [FRONT, REAR] = [2.24, -2.3];
/** Box of the scavenge air cooler, with its insert drawn out to the front. */
const COOLER = { x0: 1.663, x1: 2.568, y0: 1.975, y1: 2.69, z0: -0.09, z1: 1.456 };
const CX = (COOLER.x0 + COOLER.x1) / 2;
const CZ = (COOLER.z0 + COOLER.z1) / 2;
/** Auxiliary blowers stand on either side of the cooler. */
export const BLOWERS = [1.86, -0.5] as const;

/** Scavenge air receiver: a large vessel that feeds all cylinders. */
export function scavenge(p: Part): void {
  const half = (FRONT - REAR) / 2;
  const middle = (FRONT + REAR) / 2;
  p.add('enamel', Kit.at(Kit.lathe([[0, -half], [0.2, -half + 0.02], [0.36, -half + 0.1], [R, -half + 0.25], [R, half - 0.25], [0.36, half - 0.1], [0.2, half - 0.02], [0, half]], 40, 'z'), X, Y, middle)); // prettier-ignore
  for (const z of [1.98, 0.68, -0.68, -2.0])
    p.add('enamel', Kit.at(Kit.ring(R - 0.01, R + 0.018, 0.04, 'z', 32, 0), X, Y, z));
  for (const z of dims.bores) {
    p.add('enamel', Kit.at(Kit.box(0.24, 0.48, 0.48, 0.02), 0.6, 3.09, z), Kit.at(Kit.box(0.03, 0.56, 0.56, 0.006), 0.508, 3.09, z)); // prettier-ignore
  }
  // Manhole at the front, safety valve, and the connection of the fire extinguishing system
  p.add('enamel', Kit.at(Kit.cyl(0.2, 0.05, 'z', 32), X, Y, FRONT));
  p.add('bolt', nuts(0.015, Kit.circle(10, 0.17).map(([a, b]) => [X + a, Y + b, FRONT + 0.025] as const), [0, 0, 1])); // prettier-ignore
  p.add('satin', Kit.at(Kit.cyl(0.07, 0.08, 'x', 20), X + R + 0.02, Y + 0.1, -1.75));
  p.add('red', Kit.at(Kit.cyl(0.085, 0.03, 'x', 20), X + R + 0.07, Y + 0.1, -1.75));
  flange(p, [X + 0.3, Y - 0.34, 2.02], [0.66, -0.75, 0], 0.03, 4);
  p.label('SCAVENGE AIR', 0.6, 0.1, [X + R * 1.008, Y, -1.2, 0, Math.PI / 2, 0], { color: '#e9f1ee', metalness: 0, roughness: 0.5 }); // prettier-ignore
  p.anchors.push([X + R, Y, 1.9], [X + R, Y, -1.9]);
}

/** Flaps in the floor of the receiver. They let the air of the turbocharger in and close when the blowers run. */
export function flaps(p: Part): void {
  const y = Y - 0.3;
  p.add('enamel', Kit.at(bar(0.52, 0.02, 1.5), X + 0.02, y, CZ));
  for (let i = 0; i < 6; i++)
    for (const s of [-1, 1]) {
      const z = CZ - 0.6 + i * 0.24;
      p.add('satin', Kit.at(bar(0.2, 0.008, 0.2), X + 0.02 + s * 0.125, y + 0.05, z, 0, 0, s * 0.32));
      p.add('steel', Kit.at(Kit.cyl(0.008, 0.22, 'z', 8, 0), X + 0.02 + s * 0.022, y + 0.022, z));
    }
  p.anchors.push([X, y + 0.05, CZ]);
}

/** Housing of the cooler: hot air enters at the top, and turns upward again in the round chamber below. */
export function coolerbox(p: Part): void {
  const { x0, x1, y0, y1, z0, z1 } = COOLER;
  const [w, h, d] = [x1 - x0, y1 - y0, z1 - z0];
  const frame = Kit.rect(w, h, 0.02);
  frame.holes.push(Kit.rectPath(w - 0.05, h - 0.05, 0.01));
  p.add('enamel', Kit.at(Kit.ext(frame, d, { bevel: 0.004 }), CX, (y0 + y1) / 2, CZ));
  for (const dz of [-0.5, 0, 0.5]) p.add('enamel', Kit.at(bar(0.03, h - 0.04, 0.04), x1 + 0.012, (y0 + y1) / 2, CZ + dz)); // prettier-ignore
  // Hood with the inlet, wide at the cooler and narrow at the compensator
  p.add('enamel', Kit.at(Kit.loft([
    { y: y1, w: w - 0.02, d: d - 0.02, r: 0.03 },
    { y: y1 + 0.12, w: w - 0.06, d: d - 0.1, r: 0.08 },
    { y: y1 + 0.34, w: 0.46, d: 0.5, r: 0.22, x: 0.1, z: -0.06 },
    { y: y1 + 0.38, w: 0.46, d: 0.5, r: 0.22, x: 0.1, z: -0.06 },
  ], { seg: 5 }), CX, 0, CZ)); // prettier-ignore
  // Lower chamber: it turns the air toward the engine and up into the receiver
  const chamber: Vec2[] = [[x1 - 0.01, y0], [x1 - 0.06, y0 - 0.28], [x1 - 0.22, y0 - 0.5], [x1 - 0.5, y0 - 0.64], [1.62, y0 - 0.66], [1.36, y0 - 0.56], [1.2, y0 - 0.34], [1.14, y0], [1.12, 2.72], [1.6, 2.72], [1.645, 2.6], [1.645, y0]]; // prettier-ignore
  p.add('enamel', Kit.at(Kit.ext(Kit.poly(chamber.toReversed()), d - 0.24, { bevel: 0.02, crease: 0.5 }), 0, 0, CZ));
  for (const dz of [-0.42, 0.42]) p.add('enamel', Kit.at(Kit.ext(Kit.poly(Kit.inset(chamber.toReversed(), -0.016)), 0.035, { bevel: 0.004, crease: 0.5 }), 0, 0, CZ + dz)); // prettier-ignore
  // Round inspection covers and the drain of the water mist catcher
  p.add('satin', Kit.at(Kit.cyl(0.13, 0.03, 'z', 24), 1.95, 1.62, CZ + d / 2 - 0.1));
  p.add('bolt', nuts(0.012, Kit.circle(8, 0.11).map(([a, b]) => [1.95 + a, 1.62 + b, CZ + d / 2 - 0.085] as const), [0, 0, 1])); // prettier-ignore
  p.add('copper', Kit.tube([[1.75, y0 - 0.64, CZ - 0.3], [1.75, y0 - 0.8, CZ - 0.3]], 0.024, 2, 8)); // prettier-ignore
  flange(p, [1.75, y0 - 0.8, CZ - 0.3], [0, -1, 0], 0.024, 4, 0.048);
  p.anchors.push([x1, 2.3, CZ], [1.9, 1.5, CZ + 0.6]);
}

/** Cooler insert: water flows through finned tubes between two covers, and the charge air passes around them. */
export function cooler(p: Part): void {
  const { x0, x1, y0, y1, z0, z1 } = COOLER;
  const [w, h] = [x1 - x0 - 0.06, y1 - y0 - 0.06];
  const y = (y0 + y1) / 2;
  for (let i = 0; i < 46; i++) p.add('copper', bar(w - 0.03, h - 0.06, 0.006, CX, y, z0 + 0.05 + (i * (z1 - z0 - 0.1)) / 45)); // prettier-ignore
  for (const [z, s] of [
    [z1, 1],
    [z0, -1],
  ] as const) {
    p.add('enamel', Kit.at(Kit.box(w + 0.06, h + 0.06, 0.035, 0.005), CX, y, z + s * 0.018));
    p.add('bronze', Kit.at(Kit.box(w - 0.06, h - 0.06, 0.13, 0.03), CX, y, z + s * 0.1));
    p.add('bolt', nuts(0.013, Kit.along([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], 0.16).map(([a, b]) => [CX + a, y + b, z + s * 0.035] as const), [0, 0, s])); // prettier-ignore
  }
  // Water in below and out above, at the front
  for (const dy of [-0.17, 0.17]) {
    p.add('satin', pipe(0.075, [CX, y + dy, z1 + 0.16], [CX, y + dy, z1 + 0.27], 20));
    flange(p, [CX, y + dy, z1 + 0.26], [0, 0, 1], 0.075, 8, 0.125);
    p.add('dark', Kit.at(Kit.cyl(0.07, 0.004, 'z', 18, 0), CX, y + dy, z1 + 0.279));
  }
  p.label('COOLING WATER', 0.44, 0.066, [CX + 0.1, y, z1 + 0.167, 0, 0, 0], {
    color: '#20323a',
    metalness: 0,
    roughness: 0.6,
  });
  p.anchors.push([CX, y, z1]);
}

/** Water mist catcher below the cooler: bent vanes that the drops cannot follow. */
export function mistcatcher(p: Part): void {
  const y = COOLER.y0 - 0.09;
  const [w, d] = [COOLER.x1 - COOLER.x0 - 0.12, COOLER.z1 - COOLER.z0 - 0.32];
  const frame = Kit.rect(w, d, 0.01);
  frame.holes.push(Kit.rectPath(w - 0.05, d - 0.05, 0.005));
  p.add('satin', Kit.at(Kit.plan(frame, y - 0.05, y + 0.05, { bevel: 0.003 }), CX - 0.02, 0, CZ));
  for (let i = 0; i < 24; i++) {
    const z = CZ - d / 2 + 0.05 + (i * (d - 0.1)) / 23;
    for (const s of [-1, 1]) p.add('steel', Kit.at(bar(w - 0.05, 0.05, 0.004, 0, 0, 0), CX - 0.02, y + s * 0.022, z, s * 0.6)); // prettier-ignore
  }
  p.anchors.push([CX, y, CZ]);
}

/** Auxiliary blowers with electric motors. They supply air at low load, when the turbocharger gives too little. */
export function blowers(p: Part): void {
  const [x, y] = [1.28, 2.23];
  BLOWERS.forEach((z, i) => {
    const s = i ? -1 : 1;
    const outline: Vec2[] = [...Array.from({ length: 25 }, (_, k): Vec2 => {
      const a = Math.PI * (0.48 + (k / 24) * 1.5);
      const r = 0.3 + (k / 24) * 0.12;
      return [Math.cos(a) * r, Math.sin(a) * r];
    }), [0.1, 0.44], [-0.02, 0.44]]; // prettier-ignore
    const shape = Kit.poly(outline.map(([a, b]): Vec2 => [-a * 0.94 + 0.05, b]).toReversed());
    p.add('enamel', Kit.at(Kit.ext(shape, 0.2, { bevel: 0.015, crease: 0.4 }), x - 0.05, y, z));
    p.add('enamel', Kit.at(Kit.box(0.34, 0.09, 0.24, 0.008), X + 0.08, y + 0.46, z), Kit.at(bar(0.42, 0.025, 0.3), X + 0.08, y + 0.425, z)); // prettier-ignore
    const out = (distance: number) => z + s * distance;
    p.add('satin', Kit.at(Kit.ring(0.14, 0.25, 0.03, 'z', 30), x, y, out(0.115)));
    p.add('anod', Kit.at(Kit.cyl(0.135, 0.36, 'z', 28), x, y, out(0.31)));
    p.add('anod', Kit.circle(18, 0.142).map(([a, b], k) => Kit.at(bar(0.02, 0.006, 0.28, 0, 0, 0), x + a, y + b, out(0.31), 0, 0, (k / 18) * Math.PI * 2))); // prettier-ignore
    p.add('black', Kit.at(Kit.cyl(0.125, 0.05, 'z', 28), x, y, out(0.515)), Kit.at(Kit.box(0.1, 0.08, 0.12, 0.008), x, y + 0.17, out(0.3))); // prettier-ignore
    p.add(
      'bolt',
      nuts(
        0.012,
        Kit.circle(8, 0.215).map(([a, b]) => [x + a, y + b, out(0.13)] as const),
        [0, 0, s],
      ),
    );
    p.anchors.push([x, y, out(0.45)]);
  });
}

/** Exhaust gas receiver in its insulation, which evens out the pulses of the cylinders. */
export function exhaust(p: Part): void {
  const { x, y, r } = EXHAUST;
  p.add('polish', Kit.at(Kit.lathe([[0, -2.1], [0.26, -2.07], [0.44, -1.97], [r, -1.82], [r, 1.82], [0.44, 1.97], [0.26, 2.07], [0, 2.1]], 44, 'z'), x, y, 0)); // prettier-ignore
  // Sheets of the insulation, held by bands
  for (let i = 0; i < 10; i++)
    p.add('case', Kit.at(Kit.ring(r - 0.01, r + 0.006, 0.03, 'z', 24, 0), x, y, -1.8 + i * 0.4));
  // Inlets on the cylinder side and the outlet to the turbocharger, and eyes for lifting
  for (const z of dims.bores) {
    p.add('polish', Kit.at(Kit.ring(0.1, 0.15, 0.1, 'x', 20), 0.545, 5.329, z));
    flange(p, [0.478, 5.329, z], [1, 0, 0], 0.1, 8, 0.15);
    p.anchors.push([x, y + r, z]);
  }
  for (const z of [1.36, -1.36]) p.add('satin', Kit.at(Kit.torus(0.05, 0.014, 'x', 18, 7), x, y + r + 0.04, z));
  p.add('satin', Kit.at(Kit.cyl(0.19, 0.04, 'z', 28), x, y, 2.11));
  p.add(
    'bolt',
    nuts(
      0.014,
      Kit.circle(8, 0.16).map(([a, b]) => [x + a, y + b, 2.13] as const),
      [0, 0, 1],
    ),
  );
}

/** Compensators: bellows between every exhaust valve and the receiver, which moves as it gets hot. */
export function bellows(p: Part): void {
  const profile: Vec2[] = [[0.1, 0], [0.148, 0], [0.148, 0.02], [0.106, 0.024], ...[0, 1, 2, 3, 4].flatMap((i): Vec2[] => [[0.106, 0.034 + i * 0.03], [0.13, 0.041 + i * 0.03], [0.13, 0.049 + i * 0.03], [0.106, 0.056 + i * 0.03]]), [0.106, 0.192], [0.148, 0.196], [0.148, 0.216], [0.1, 0.216]]; // prettier-ignore
  for (const z of dims.bores) {
    p.add('heat', Kit.at(Kit.lathe(profile, 16, 'x'), 0.243, 5.329, z));
    p.anchors.push([0.35, 5.45, z]);
  }
}

/** Supports on the scavenge air receiver: one foot of the exhaust receiver is fixed, the others let it slide. */
export function supports(p: Part): void {
  const { x } = EXHAUST;
  for (const z of [1.36, 0.1, -1.36]) {
    const saddle = Kit.poly([[x - 0.3, 3.93], [x + 0.3, 3.93], [x + 0.34, 4.84], [x + 0.2, 4.72], [x, 4.68], [x - 0.2, 4.72], [x - 0.32, 4.8]]); // prettier-ignore
    p.add('enamel', Kit.at(Kit.ext(saddle, 0.05, { bevel: 0.006 }), 0, 0, z), Kit.at(Kit.box(0.06, 0.8, 0.2, 0.006), x, 4.3, z)); // prettier-ignore
    p.add('enamel', Kit.at(Kit.box(0.74, 0.04, 0.3, 0.006), x, 3.92, z));
    p.add(
      'bolt',
      nuts(
        0.02,
        [-1, 1].flatMap((a) => [-1, 1].map((b) => [x + a * 0.32, 3.94, z + b * 0.11] as const)),
      ),
    );
    // Cradle on the scavenge air receiver
    const cradle = Kit.poly([[0.62, 3.4], [0.8, 3.53], [x, 3.562], [1.2, 3.52], [1.36, 3.38], [1.42, 3.62], [1.34, 3.9], [0.6, 3.9]]); // prettier-ignore
    p.add('enamel', Kit.at(Kit.ext(cradle, 0.06, { bevel: 0.006 }), 0, 0, z));
  }
  // Console that carries the turbocharger beside the receiver
  for (const z of [-0.3, 0.28]) {
    const web = Kit.poly([[1.32, 3.35], [1.56, 3.22], [2.6, 3.56], [2.68, 3.62], [2.68, 3.72], [1.56, 3.72], [1.38, 3.66]]); // prettier-ignore
    p.add('enamel', Kit.at(Kit.ext(web, 0.05, { bevel: 0.006 }), 0, 0, z));
  }
  p.add('enamel', Kit.at(Kit.box(1.12, 0.04, 0.22, 0.006), 2.12, 3.74, -0.3), Kit.at(Kit.box(1.12, 0.04, 0.22, 0.006), 2.12, 3.74, 0.28), Kit.at(Kit.box(0.05, 0.3, 0.6, 0.006), 1.62, 3.54, -0.01)); // prettier-ignore
  p.anchors.push([x, 4.3, 1.36], [2.2, 3.6, 0.28]);
}

/** Gas pipe from the receiver to the turbine, with a compensator and a grating against broken pieces. */
export function gasinlet(p: Part): void {
  const z = -0.66;
  const [dx, dy] = [0.857, -0.515];
  const at = (t: number): Vec3 => [EXHAUST.x + dx * t, EXHAUST.y + dy * t, z];
  const direction: Vec3 = [dx, dy, 0];
  p.add('polish', pipe(0.27, at(0.46), at(0.68), 32));
  p.add('bolt', Kit.aim(Kit.ring(0.25, 0.34, 0.04, 'y', 32), at(0.69), direction), Kit.aim(Kit.ring(0.25, 0.34, 0.04, 'y', 32), at(0.98), direction)); // prettier-ignore
  for (let i = 0; i < 5; i++) p.add('heat', Kit.aim(Kit.torus(0.272, 0.024, 'y', 24, 5), at(0.74 + i * 0.047), direction)); // prettier-ignore
  p.add('bolt', Kit.circle(12, 0.308).map(([a, b]) => Kit.aim(Kit.at(Kit.hex(0.018, 0.07), a, 0, b), at(0.69), direction))); // prettier-ignore
  p.add('satin', [-2, -1, 0, 1, 2].flatMap((i) => [Kit.aim(bar(0.5 - Math.abs(i) * 0.06, 0.02, 0.012, 0, 0, i * 0.085), at(0.7), direction), Kit.aim(bar(0.012, 0.02, 0.5 - Math.abs(i) * 0.06, i * 0.085, 0, 0), at(0.7), direction)])); // prettier-ignore
  p.anchors.push(at(0.8));
}
