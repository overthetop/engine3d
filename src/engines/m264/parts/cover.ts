import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims, PLUG } from '../dims';
import { camCenter, COVER_Y, HALF, HEAD_W, SIDES } from '../shapes';
import { GROOVES, REAR_OPENING, SENSOR_Z } from './cams';
import { halfDisc } from './head';

/** Floor of the channel for the injectors, and top of the humps over the camshafts. */
export const CHANNEL_Y = 3.62;
export const TOP_Y = 3.86;
/** A point on the axis of a spark plug, above its tip. */
export const onPlug = (up: number, z: number): Vec3 => [PLUG.tip[0] + PLUG.up[0] * up, PLUG.tip[1] + PLUG.up[1] * up, z]; // prettier-ignore
/** Distance from the tip of a plug to the ledge on which its coil sits. */
export const LEDGE = 1.72;
const [IN_X, CAM_Y] = camCenter(1);
/** Outline of the joint with the head, seen from above: a little wider on the exhaust side. */
const WIDE = { right: HEAD_W + 0.02, left: HEAD_W + 0.02 };

/** Bolts around the edge. */
const EDGE = SIDES.flatMap((side) => [-1.78, -0.9, 0, 0.9, 1.76].map((z): Vec2 => [side * (HEAD_W + 0.035), z]));

/** Cover with a slanted ledge for the coils on the exhaust side, and a channel for the injectors in the middle. */
export function cover(p: Part): void {
  const w = HEAD_W;
  const [lx, ly] = onPlug(LEDGE, 0);
  const across: Vec2 = [PLUG.up[1], -PLUG.up[0]];
  const ledge = (t: number): Vec2 => [lx + across[0] * t, ly + across[1] * t];
  const right: Vec2[] = [[w, COVER_Y], [w, 3.64], [w - 0.04, 3.75], [w - 0.12, 3.83], [w - 0.2, TOP_Y], [0.37, TOP_Y], [0.28, 3.83], [0.2, 3.68], [0.17, CHANNEL_Y]]; // prettier-ignore
  const left: Vec2[] = [[-0.17, CHANNEL_Y], [-0.2, 3.68], [-0.28, 3.83], [-0.37, TOP_Y], [-0.66, TOP_Y], [-0.76, 3.84], ledge(0.16), ledge(-0.14), [-1.12, 3.53], [-w, COVER_Y]]; // prettier-ignore
  const outline = [...right, ...left];
  const inside = Kit.inset(outline, 0.04).map(([x, y]): Vec2 => [x, y < COVER_Y + 0.045 ? COVER_Y : y]);
  const long = HALF * 2 - 0.02;
  p.add('diecast', Kit.ext(Kit.poly([...outline, ...inside.toReversed()]), long, { bevel: 0.01, crease: 0.75 }));
  for (const f of [-1, 1]) p.add('diecast', Kit.at(Kit.ext(Kit.poly(outline), 0.05, { bevel: 0.012 }), 0, 0, f * (HALF - 0.035))); // prettier-ignore
  const rim = Kit.rect(WIDE.left + WIDE.right, HALF * 2, 0.08);
  rim.holes.push(Kit.rectPath(w * 2 - 0.09, HALF * 2 - 0.12, 0.05));
  p.add('diecast', Kit.plan(rim, COVER_Y + 0.012, COVER_Y + 0.06, { bevel: 0.01 }));
  for (const [x, z] of EDGE) {
    p.add('diecast', Kit.at(Kit.cyl(0.052, 0.09, 'y', 12), x, COVER_Y + 0.057, z));
    p.add('zinc', Kit.boltAt(0.03, 0.045, x, COVER_Y + 0.1, z));
  }
  for (const z of dims.bores) {
    // Seats of the injectors and of the coils
    p.add('diecast', Kit.at(Kit.ring(0.1, 0.15, 0.07, 'y', 18), 0, CHANNEL_Y + 0.02, z));
    p.add('diecast', Kit.aim(Kit.ring(0.1, 0.14, 0.05, 'y', 18), onPlug(LEDGE + 0.01, z), [...PLUG.up, 0]));
  }
  // Ribs across the channel and over the humps
  for (const z of [0.9, 0, -0.9]) p.add('diecast', Kit.at(Kit.box(0.42, 0.14, 0.035, 0.01), 0, CHANNEL_Y + 0.06, z));
  for (const z of [1.2, 0.72, -0.5, -0.9, -1.3]) p.add('diecast', Kit.at(Kit.box(0.5, 0.03, 0.035, 0.008), IN_X, TOP_Y + 0.006, z)); // prettier-ignore
  for (const z of [1.3, 0.9, 0.45, 0, -0.45, -0.9, -1.3]) p.add('diecast', Kit.at(Kit.box(0.36, 0.03, 0.035, 0.008), -0.54, TOP_Y + 0.006, z)); // prettier-ignore
  // Seats of the camshaft sensors, of the actuator and of the oil filler
  for (const side of SIDES) p.add('diecast', Kit.at(Kit.cyl(0.12, 0.05, 'y', 18), camCenter(side)[0], TOP_Y + 0.015, SENSOR_Z)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.box(0.34, 0.05, 0.52, 0.02), IN_X, TOP_Y + 0.012, 0));
  p.add('diecast', Kit.at(Kit.ring(0.12, 0.18, 0.16, 'y', 24), FILLER[0], TOP_Y + 0.07, FILLER[2]));
  for (const side of SIDES) p.add('dark', Kit.at(halfDisc(0), ...camCenter(side), 0.002 + REAR_OPENING.z));
  p.anchors.push([-0.5, TOP_Y, 1.2], [0.6, TOP_Y, -1.2], [0, CHANNEL_Y, 0]);
}

/** Molded seal in the groove of the cover, with rings around the injectors. */
export function covergasket(p: Part): void {
  const w = HEAD_W;
  const rim = Kit.rect(w * 2 - 0.02, HALF * 2 - 0.05, 0.07);
  rim.holes.push(Kit.rectPath(w * 2 - 0.085, HALF * 2 - 0.115, 0.05));
  p.add('rubber', Kit.plan(rim, COVER_Y, COVER_Y + 0.012, { bevel: 0 }));
  for (const z of dims.bores) {
    p.add('rubber', Kit.at(Kit.ring(0.1, 0.122, 0.014, 'y', 22, 0), 0, COVER_Y + 0.007, z));
    p.add('rubber', Kit.aim(Kit.ring(0.1, 0.122, 0.014, 'y', 18, 0), onPlug(1.56, z), [...PLUG.up, 0]));
    // Thin bands that join the rings to the edge
    for (const s of [-1, 1]) p.add('rubber', Kit.at(Kit.box(0.82, 0.01, 0.018, 0), s * 0.51, COVER_Y + 0.006, z + s * 0.32)); // prettier-ignore
  }
  p.anchors.push([w, COVER_Y, 1.5], [-w, COVER_Y, -1.5]);
}

/** Neck for filling in oil. */
const FILLER: Vec3 = [IN_X, TOP_Y, 0.72];

/** Cap of the oil filler. A quarter of a turn opens it. */
export function oilcap(p: Part): void {
  const [x, , z] = FILLER;
  const y = TOP_Y + 0.06;
  p.add('rubber', Kit.at(Kit.torus(0.135, 0.014, 'y', 24, 6), x, y + 0.096, z));
  p.add('plastic', Kit.at(Kit.lathe([[0, 0.1], [0.18, 0.1], [0.19, 0.12], [0.19, 0.18], [0.17, 0.2], [0, 0.205]], 28), x, y, z), Kit.at(Kit.box(0.29, 0.06, 0.055), x, y + 0.23, z)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.cyl(0.105, 0.12, 'y', 18), x, y + 0.05, z));
  for (const [dx, dz] of Kit.circle(12, 0.19)) p.add('plastic', Kit.at(Kit.cyl(0.013, 0.06, 'y', 6, 0), x + dx, y + 0.15, z + dz)); // prettier-ignore
  p.anchors.push([x, y + 0.2, z]);
}

/** Middle of the actuator for the valve lift. */
export const ACTUATOR: Vec3 = [IN_X, TOP_Y + 0.15, 0];

/** One housing with two magnets. Each pushes its pin into the groove of a sleeve, which then slides along the shaft. */
export function liftactuator(p: Part): void {
  const [x, y] = ACTUATOR;
  p.add('zinc', Kit.at(Kit.box(0.26, 0.05, 0.42, 0.015), x, TOP_Y + 0.06, 0));
  for (const z of GROOVES) {
    p.add('zinc', Kit.at(Kit.lathe([[0, -0.07], [0.082, -0.07], [0.086, -0.06], [0.086, 0.06], [0.07, 0.075], [0, 0.075]], 18), x, y + 0.01, z)); // prettier-ignore
    // Pin above the groove
    p.add('steel', Kit.at(Kit.lathe([[0, CAM_Y + 0.19], [0.011, CAM_Y + 0.19], [0.011, CAM_Y + 0.3], [0.04, CAM_Y + 0.31], [0.04, TOP_Y + 0.06], [0, TOP_Y + 0.06]], 12), x, 0, z)); // prettier-ignore
  }
  p.add('black', Kit.at(Kit.box(0.17, 0.05, 0.36, 0.015), x, y + 0.1, 0));
  p.add('rubber', Kit.at(Kit.box(0.24, 0.012, 0.4, 0), x, TOP_Y + 0.036, 0));
  for (const dz of [-0.2, 0.2]) {
    p.add('zinc', Kit.at(Kit.cyl(0.04, 0.05, 'y', 12), x + 0.1, TOP_Y + 0.06, dz), Kit.boltAt(0.024, 0.03, x + 0.1, TOP_Y + 0.085, dz)); // prettier-ignore
  }
  p.anchors.push([x, y, 0]);
}

/** Pump for the brake booster on the end of the exhaust camshaft. */
export function vacuumpump(p: Part): void {
  const [cx, cy] = camCenter(-1);
  const put = (g: ReturnType<typeof Kit.cyl>, z: number) => Kit.at(g, cx, cy, z);
  p.add('rubber', put(Kit.ring(0.2, 0.25, 0.012, 'z', 28), -HALF - 0.006));
  // Chamber of the rotor, which lies off center, and its flat lid
  const chamber = Kit.hull([[0, 0, 0.28], [-0.05, 0.03, 0.3], [0.08, 0.24, 0.1]]).filter((_, i) => i % 2 === 0); // prettier-ignore
  p.add('diecast', put(Kit.ext(Kit.poly(chamber), 0.24, { bevel: 0.012, curve: 1 }), -HALF - 0.132));
  p.add('satin', put(Kit.ext(Kit.poly(Kit.inset(chamber, 0.012)), 0.03, { bevel: 0.006, curve: 1 }), -HALF - 0.268));
  p.add('zinc', Kit.along(Kit.inset(chamber, 0.045), 0.26).map(([x, y]) => put(Kit.at(Kit.hex(0.022, 0.024, 'z'), x, y, 0), -HALF - 0.294))); // prettier-ignore
  for (const [dx, dy] of Kit.circle(3, 0.33, 0.9)) {
    p.add('diecast', Kit.at(Kit.cyl(0.05, 0.06, 'z', 12), cx + dx, cy + dy, -HALF - 0.042));
    p.add('zinc', Kit.at(Kit.hex(0.03, 0.04, 'z'), cx + dx, cy + dy, -HALF - 0.09));
  }
  // Hose to the brake booster
  p.add('plastic', Kit.tube([[cx - 0.28, cy + 0.06, -2.1], [cx - 0.42, cy + 0.08, -2.12], [cx - 0.52, cy + 0.02, -2.24], [cx - 0.54, cy - 0.06, -2.42]], 0.045, 20, 12)); // prettier-ignore
  p.add('black', Kit.at(Kit.ring(0.04, 0.062, 0.07, 'x', 16), cx - 0.37, cy + 0.072, -2.11));
  p.add('dark', Kit.aim(Kit.cyl(0.036, 0.008, 'y', 12, 0), [cx - 0.54, cy - 0.061, -2.422], [0, -0.4, -1]));
  p.anchors.push([cx, cy, -HALF - 0.28]);
}
