import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { ductPath, PORT_OUT, SCROLL, TURBO } from '../shapes';
import { STUDS } from './head';

const [PORT_X, PORT_Y] = PORT_OUT;

/** Manifold of cast steel. Cylinders 1 and 4 share one way to the turbine, 2 and 3 the other. */
export function exhaustmanifold(p: Part): void {
  const x = PORT_X - 0.085;
  dims.bores.forEach((z, i) => {
    p.add('heat', Kit.tube(ductPath(i).slice(0, -1), 0.125, 22, 14));
    // Every port has its own piece of flange, so that heat cannot bend it
    const flange = Kit.rect(0.44, 0.46, 0.1);
    Kit.hole(flange, 0, 0, 0.11);
    p.add('heat', Kit.at(Kit.ext(flange, 0.07, { bevel: 0.01, curve: 6 }).rotateY(Math.PI / 2), x, PORT_Y, z));
  });
  for (const [dy, z] of STUDS) {
    p.add('heat', Kit.at(Kit.cyl(0.07, 0.07, 'x', 14), x, PORT_Y + dy, z));
    p.add('copper', Kit.at(Kit.hex(0.045, 0.055, 'x'), x - 0.06, PORT_Y + dy, z));
  }
  // Collector with its flange on the turbine
  p.add('heat', Kit.at(Kit.box(0.3, 0.2, 0.42, 0.06), SCROLL.x, SCROLL.y + 0.11, TURBO.turbine));
  p.add('heat', Kit.at(Kit.box(0.44, 0.06, 0.56, 0.012), SCROLL.x, SCROLL.y - 0.015, TURBO.turbine));
  for (const dx of [-0.17, 0.17]) for (const dz of [-0.23, 0.23]) p.add('copper', Kit.at(Kit.hex(0.036, 0.05), SCROLL.x + dx, SCROLL.y + 0.04, TURBO.turbine + dz)); // prettier-ignore
  p.anchors.push([-1.3, 2.6, 1.25], [-1.4, 2.77, -0.3]);
}

/** Gasket of several layers of steel between head and manifold. */
export function manifoldgasket(p: Part): void {
  const sheet = Kit.rect(3.6, 0.5, 0.12);
  for (const z of dims.bores) Kit.hole(sheet, -z, 0, 0.14);
  for (const [dy, z] of STUDS) Kit.hole(sheet, -z, dy, 0.03);
  p.add('satin', Kit.at(Kit.ext(sheet, 0.02, { bevel: 0, curve: 7 }).rotateY(Math.PI / 2), PORT_X - 0.025, PORT_Y, 0));
  for (const z of dims.bores) p.add('copper', Kit.at(Kit.ring(0.138, 0.17, 0.026, 'x', 24, 0), PORT_X - 0.025, PORT_Y, z)); // prettier-ignore
  p.anchors.push([PORT_X, PORT_Y, 1.6], [PORT_X, PORT_Y, -1.6]);
}

/** Axis of the catalyst: from behind the turbine down to the rear. */
const FROM: Vec3 = [-1.8, 1.72, 0.3];
const TO: Vec3 = [-1.8, 0.62, -1.02];
const LONG = Math.hypot(TO[0] - FROM[0], TO[1] - FROM[1], TO[2] - FROM[2]);
const AXIS = TO.map((v, i) => (v - FROM[i]) / LONG) as unknown as Vec3;
const onCan = (t: number): Vec3 => FROM.map((v, i) => v + AXIS[i] * t) as unknown as Vec3;
const CAN = { from: 0.3, to: 1.36, r: 0.42 };
/** Oxygen sensors: one before the catalyst, and one behind it. */
export const PROBES: readonly { at: Vec3; out: Vec3 }[] = [
  { at: [-1.94, 2.02, 0.22], out: [-0.55, 0.8, 0.1] },
  { at: [-2.06, 0.62, -0.95], out: [-1, 0.25, 0.1] },
];

/** Catalyst close behind the turbocharger, where it gets hot within seconds. */
export function catalyst(p: Part): void {
  const { x, y, turbine } = TURBO;
  const from = turbine - 0.3;
  const put = (g: ReturnType<typeof Kit.cyl>, t = 0) => Kit.aim(g, onCan(t), AXIS);
  p.add('satin', Kit.at(Kit.ring(0.262, 0.3, 0.06, 'z', 32), x, y, from + 0.02), Kit.at(Kit.cyl(0.02, 0.14, 'x', 8), x, y + 0.31, from + 0.02)); // prettier-ignore
  p.add('heat', Kit.tube([[x, y, from], [x, y, from - 0.16], [x, y - 0.06, from - 0.34], onCan(0.14), onCan(0.3)], 0.265, 18, 22)); // prettier-ignore
  const { r } = CAN;
  p.add('heat', put(Kit.lathe([[0.25, CAN.from - 0.14], [0.3, CAN.from - 0.1], [r - 0.02, CAN.from], [r, CAN.from + 0.04], [r, CAN.to - 0.04], [r - 0.02, CAN.to], [0.3, CAN.to + 0.12], [0.22, CAN.to + 0.18]], 30))); // prettier-ignore
  for (const t of [CAN.from + 0.07, (CAN.from + CAN.to) / 2, CAN.to - 0.07]) p.add('satin', put(Kit.ring(r - 0.01, r + 0.014, 0.05, 'y', 30), t)); // prettier-ignore
  // Ceramic body with its channels, seen through the shell in X-ray
  const inside = p.addHidden();
  p.mesh('coating', [put(Kit.cyl(r - 0.03, CAN.to - CAN.from - 0.1, 'y', 32), (CAN.from + CAN.to) / 2)], inside);
  for (let i = -5; i <= 5; i++) {
    const reach = Math.sqrt((r - 0.04) ** 2 - (i * 0.068) ** 2) * 2;
    for (const g of [Kit.at(Kit.box(reach, 0.006, 0.008, 0), 0, 0, i * 0.068), Kit.at(Kit.box(0.008, 0.006, reach, 0), i * 0.068, 0, 0)]) p.mesh('bowl', [put(g, CAN.from + 0.048)], inside); // prettier-ignore
  }
  // Pipe to the rear, with a piece that can bend and the clamp
  const [ex, ey, ez] = onCan(CAN.to + 0.14);
  p.add('heat', Kit.tube([[ex, ey, ez], onCan(CAN.to + 0.34), [ex, 0.26, -1.62], [ex, 0.2, -1.86]], 0.215, 16, 20));
  for (let i = 0; i < 8; i++) p.add('satin', Kit.at(Kit.torus(0.205, 0.026, 'z', 18, 5), ex, 0.195, -1.88 - i * 0.045)); // prettier-ignore
  p.add('heat', Kit.at(Kit.ring(0.185, 0.21, 0.3, 'z', 22), ex, 0.195, -2.34));
  p.add('zinc', Kit.at(Kit.ring(0.21, 0.235, 0.16, 'z', 22), ex, 0.195, -2.38));
  p.add('dark', Kit.at(Kit.cyl(0.184, 0.01, 'z', 22, 0), ex, 0.195, -2.46));
  for (const { at, out } of PROBES) p.add('heat', Kit.aim(Kit.cyl(0.085, 0.1, 'y', 16), at, out));
  // Bracket to the block
  p.add('forged', Kit.at(Kit.box(0.56, 0.07, 0.06, 0.012), -1.2, 1.3, -0.5), Kit.at(Kit.box(0.05, 0.24, 0.2, 0.012), -0.93, 1.3, -0.5)); // prettier-ignore
  p.anchors.push(onCan(0.85), [ex, 0.22, -1.8]);
}

/** Embossed sheet of aluminum and steel over the manifold. It protects the coils and the wiring from the heat. */
export function heatshield(p: Part): void {
  const arch = (away: number): readonly (readonly [number, number])[] =>
    Array.from({ length: 15 }, (_, i) => {
      const a = 0.35 + (i / 14) * 2.35;
      return [-1.36 + Math.cos(a) * (0.36 + away), 2.66 + Math.sin(a) * (0.34 + away)] as const;
    });
  const sheet = Kit.poly([...arch(0.018), ...arch(0).toReversed()]);
  p.add('skin', Kit.at(Kit.ext(sheet, 2.9, { bevel: 0, curve: 1 }), 0, 0, -0.1));
  // Beads that make the sheet stiff
  for (let i = 0; i < 8; i++) p.add('skin', Kit.at(Kit.ext(Kit.poly([...arch(0.034), ...arch(0.016).toReversed()]), 0.05, { bevel: 0.006, curve: 1 }), 0, 0, -1.4 + i * 0.37)); // prettier-ignore
  for (const z of [1.18, 0.02, -1.2]) p.add('zinc', Kit.boltAt(0.032, 0.03, -1.36, 3.02, z), Kit.at(Kit.cyl(0.06, 0.012, 'y', 16), -1.36, 3.022, z)); // prettier-ignore
  p.anchors.push([-1.36, 3.02, 0.6]);
}
