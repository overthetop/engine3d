import { SplineCurve, Vector2 } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { ductPath, PORT_OUT, SCROLL, TURBO, boltAt, box } from '../shapes';
import { STUDS } from './head';

const [PORT_X, PORT_Y] = PORT_OUT;

/** Manifold of cast steel. Cylinders 1 and 4 share one way to the turbine, 2 and 3 the other. */
export function exhaustmanifold(p: Part): void {
  const x = PORT_X - 0.085;
  dims.bores.forEach((z, i) => {
    p.add('heat', Kit.tube(ductPath(i).slice(0, -1), 0.135, 26, 16));
    // Every port has its own piece of flange, so that heat cannot bend it
    const flange = Kit.rect(0.44, 0.46, 0.1);
    Kit.hole(flange, 0, 0, 0.11);
    p.add('heat', Kit.at(Kit.ext(flange, 0.07, { bevel: 0.01, curve: 6 }).rotateY(Math.PI / 2), x, PORT_Y, z));
  });
  for (const [dy, z] of STUDS) {
    p.add('heat', Kit.at(Kit.cyl(0.07, 0.07, 'x', 10), x, PORT_Y + dy, z));
    p.add('copper', Kit.at(Kit.hex(0.045, 0.055, 'x'), x - 0.06, PORT_Y + dy, z));
  }
  // Collector with its flange on the turbine
  p.add('heat', Kit.at(box(0.34, 0.22, 0.46, 0.06), SCROLL.x, SCROLL.y + 0.12, TURBO.turbine));
  p.add('heat', Kit.at(box(0.48, 0.06, 0.62, 0.012), SCROLL.x, SCROLL.y - 0.01, TURBO.turbine));
  for (const dx of [-0.19, 0.19]) for (const dz of [-0.26, 0.26]) p.add('copper', Kit.at(Kit.hex(0.036, 0.05), SCROLL.x + dx, SCROLL.y + 0.04, TURBO.turbine + dz)); // prettier-ignore
  p.anchors.push([-1.5, 2.6, 1.3], [-1.44, 2.77, -0.4]);
}

/** Gasket of several layers of steel between head and manifold. */
export function manifoldgasket(p: Part): void {
  const outline = Kit.rect(3.6, 0.5, 0.12);
  for (const z of dims.bores) Kit.hole(outline, -z, 0, 0.14);
  for (const [dy, z] of STUDS) Kit.hole(outline, -z, dy, 0.03);
  p.add(
    'satin',
    Kit.at(Kit.ext(outline, 0.02, { bevel: 0, curve: 7 }).rotateY(Math.PI / 2), PORT_X - 0.025, PORT_Y, 0),
  );
  for (const z of dims.bores) p.add('copper', Kit.at(Kit.ring(0.138, 0.17, 0.026, 'x', 18, 0), PORT_X - 0.025, PORT_Y, z)); // prettier-ignore
  p.anchors.push([PORT_X, PORT_Y, 1.6], [PORT_X, PORT_Y, -1.6]);
}

/** Axis of the catalyst: from behind the turbine down to the rear. */
const FROM: Vec3 = [TURBO.x, 1.66, 0.14];
const TO: Vec3 = [-2.2, 0.5, -1.06];
const LONG = Math.hypot(TO[0] - FROM[0], TO[1] - FROM[1], TO[2] - FROM[2]);
const AXIS = TO.map((v, i) => (v - FROM[i]) / LONG) as unknown as Vec3;
const onCan = (t: number): Vec3 => FROM.map((v, i) => v + AXIS[i] * t) as unknown as Vec3;
const CAN = { from: 0.3, to: 1.36, r: 0.42 };
/** Oxygen sensors: one before the catalyst, and one behind it. */
export const PROBES: readonly { at: Vec3; out: Vec3 }[] = [
  { at: [-2.5, 2.0, 0.1], out: [-0.55, 0.8, 0.1] },
  { at: [-2.47, 0.5, -1.0], out: [-1, 0.25, 0.1] },
];

/** Catalyst close behind the turbocharger, where it gets hot within seconds. */
export function catalyst(p: Part): void {
  const { x, y, turbine } = TURBO;
  const from = turbine - 0.81;
  const put = (g: ReturnType<typeof Kit.cyl>, t = 0) => Kit.aim(g, onCan(t), AXIS);
  p.add('satin', Kit.at(Kit.ring(0.37, 0.43, 0.08, 'z', 40), x, y, from), Kit.at(Kit.cyl(0.03, 0.2, 'x', 8), x, y + 0.45, from)); // prettier-ignore
  p.add('heat', Kit.tube([[x, y, from - 0.02], [x, y - 0.02, from - 0.12], onCan(0.14), onCan(0.3)], 0.29, 18, 20)); // prettier-ignore
  const { r } = CAN;
  p.add('heat', put(Kit.lathe([[0.25, CAN.from - 0.14], [0.3, CAN.from - 0.1], [r - 0.02, CAN.from], [r, CAN.from + 0.04], [r, CAN.to - 0.04], [r - 0.02, CAN.to], [0.3, CAN.to + 0.12], [0.22, CAN.to + 0.18]], 23))); // prettier-ignore
  for (const t of [CAN.from + 0.07, (CAN.from + CAN.to) / 2, CAN.to - 0.07]) p.add('satin', put(Kit.ring(r - 0.01, r + 0.014, 0.05, 'y', 30), t)); // prettier-ignore
  // Ceramic body with its channels, seen through the shell in X-ray
  const inside = p.addHidden();
  p.mesh('coating', [put(Kit.cyl(r - 0.03, CAN.to - CAN.from - 0.1, 'y', 32), (CAN.from + CAN.to) / 2)], inside);
  for (let i = -5; i <= 5; i++) {
    const reach = Math.sqrt((r - 0.04) ** 2 - (i * 0.068) ** 2) * 2;
    for (const g of [Kit.at(box(reach, 0.006, 0.008, 0), 0, 0, i * 0.068), Kit.at(box(0.008, 0.006, reach, 0), i * 0.068, 0, 0)]) p.mesh('bowl', [put(g, CAN.from + 0.048)], inside); // prettier-ignore
  }
  // Pipe to the rear, with a piece that can bend and the clamp
  const [ex, ey, ez] = onCan(CAN.to + 0.14);
  p.add('heat', Kit.tube([[ex, ey, ez], onCan(CAN.to + 0.34), [ex, 0.14, -1.7], [ex, 0.08, -1.94]], 0.215, 16, 20));
  for (let i = 0; i < 8; i++) p.add('satin', Kit.at(Kit.torus(0.205, 0.026, 'z', 18, 5), ex, 0.075, -1.96 - i * 0.045)); // prettier-ignore
  p.add('heat', Kit.at(Kit.ring(0.185, 0.21, 0.3, 'z', 22), ex, 0.075, -2.42));
  p.add('zinc', Kit.at(Kit.ring(0.21, 0.235, 0.16, 'z', 22), ex, 0.075, -2.46));
  p.add('dark', Kit.at(Kit.cyl(0.184, 0.01, 'z', 22, 0), ex, 0.075, -2.54));
  for (const { at, out } of PROBES) p.add('heat', Kit.aim(Kit.cyl(0.085, 0.1, 'y', 10), at, out));
  // Bracket to the block
  p.add('forged', Kit.at(box(1.1, 0.07, 0.06, 0.012), -1.4, 1.34, -0.66, 0, 0, 0.1), Kit.at(box(0.05, 0.24, 0.2, 0.012), -0.84, 1.4, -0.66)); // prettier-ignore
  p.anchors.push(onCan(0.85), [ex, 0.1, -1.9]);
}

/** Smooth outline of a sheet, from points on its inner face. */
function bent(points: readonly Vec2[], away: number): Vec2[] {
  const curve = new SplineCurve(points.map(([x, y]) => new Vector2(x, y))).getPoints(points.length * 5);
  return curve.map(({ x, y }, i): Vec2 => {
    const [a, b] = [curve[Math.max(0, i - 1)], curve[Math.min(curve.length - 1, i + 1)]];
    const long = Math.hypot(b.x - a.x, b.y - a.y);
    return [x + ((b.y - a.y) / long) * away, y - ((b.x - a.x) / long) * away];
  });
}

/** Sheet with a few beads across, between two places along the engine. */
function sheet(p: Part, points: readonly Vec2[], [z0, z1]: Vec2, beads: readonly number[]): void {
  const strip = (a: number, b: number) => Kit.poly([...bent(points, b), ...bent(points, a).toReversed()]);
  p.add('skin', Kit.at(Kit.ext(strip(0, 0.022), z1 - z0, { bevel: 0, curve: 1, crease: 1 }), 0, 0, (z0 + z1) / 2));
  for (const z of beads) p.add('skin', Kit.at(Kit.ext(strip(0.01, 0.05), 0.09, { bevel: 0.016, curve: 1, crease: 1 }), 0, 0, z)); // prettier-ignore
  for (const z of [z0, z1]) p.add('skin', Kit.at(Kit.ext(strip(-0.014, 0.03), 0.03, { bevel: 0.006, curve: 1, crease: 1 }), 0, 0, z)); // prettier-ignore
}

/** Pressed sheet of aluminum over the manifold, close below the coils. */
export function heatshield(p: Part): void {
  const over: Vec2[] = [
    [-1.02, 3.02],
    [-1.2, 3.08],
    [-1.42, 3.06],
    [-1.62, 2.94],
    [-1.72, 2.76],
    [-1.74, 2.62],
  ];
  sheet(p, over, [-1.78, 0.62], [-1.45, -1.0, -0.5, 0, 0.36]);
  for (const z of [-1.3, -0.2]) p.add('zinc', boltAt(0.036, 0.04, -1.1, 3.09, z), Kit.at(Kit.cyl(0.075, 0.014, 'y', 10), -1.1, 3.085, z)); // prettier-ignore
  p.anchors.push([-1.42, 3.1, -0.6]);
}

/** Second sheet, over the turbine and far down on its outer side. */
export function turboshield(p: Part): void {
  const over: Vec2[] = [[-1.02, 3.06], [-1.3, 3.16], [-1.8, 3.12], [-2.3, 2.92], [-2.72, 2.56], [-2.96, 2.1], [-3.02, 1.6], [-2.98, 1.12]]; // prettier-ignore
  sheet(p, over, [0.66, 1.4], [0.84, 1.03, 1.22]);
  p.add('zinc', boltAt(0.036, 0.04, -1.16, 3.15, 1.1), Kit.at(Kit.cyl(0.075, 0.014, 'y', 10), -1.16, 3.145, 1.1));
  // Tab at its foot
  p.add('zinc', Kit.at(box(0.03, 0.3, 0.3, 0.008), -2.98, 1.0, 1.03), Kit.at(box(0.02, 0.1, 0.1, 0), -3.0, 1.0, 1.03)); // prettier-ignore
  p.anchors.push([-2.9, 2.2, 1.0]);
}
