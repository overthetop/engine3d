import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims, PLUG } from '../dims';
import { camCenter, COVER_Y, HALF, HEAD_W, SIDES, boltAt, box } from '../shapes';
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
    p.add('diecast', Kit.at(Kit.cyl(0.052, 0.09, 'y', 10), x, COVER_Y + 0.057, z));
    p.add('zinc', boltAt(0.03, 0.045, x, COVER_Y + 0.1, z));
  }
  for (const z of dims.bores) {
    // Seats of the injectors and of the coils
    p.add('diecast', Kit.at(Kit.ring(0.1, 0.15, 0.07, 'y', 18), 0, CHANNEL_Y + 0.02, z));
    p.add('diecast', Kit.aim(Kit.ring(0.1, 0.14, 0.05, 'y', 18), onPlug(LEDGE + 0.01, z), [...PLUG.up, 0]));
  }
  // Ribs across the channel and over the humps
  for (const z of [0.9, 0, -0.9]) p.add('diecast', Kit.at(box(0.42, 0.14, 0.035, 0.01), 0, CHANNEL_Y + 0.06, z));
  for (const z of [1.2, 0.72, -0.5, -0.9, -1.3]) p.add('diecast', Kit.at(box(0.5, 0.03, 0.035, 0.008), IN_X, TOP_Y + 0.006, z)); // prettier-ignore
  for (const z of [1.3, 0.9, 0.45, 0, -0.45, -0.9, -1.3]) p.add('diecast', Kit.at(box(0.36, 0.03, 0.035, 0.008), -0.54, TOP_Y + 0.006, z)); // prettier-ignore
  // Seats of the camshaft sensors, of the actuator and of the oil filler
  for (const side of SIDES) p.add('diecast', Kit.at(Kit.cyl(0.12, 0.05, 'y', 14), camCenter(side)[0], TOP_Y + 0.015, SENSOR_Z)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.lathe([[0, -0.1], [0.34, -0.1], [0.31, 0.02], [0.3, 0.05], [0, 0.05]], 8), IN_X, TOP_Y, 0, 0, Math.PI / 8)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.lathe([[0.18, -0.1], [0.32, -0.1], [0.28, 0], [0.28, 0.07], [0.18, 0.07], [0.18, -0.1]], 27), FILLER[0], TOP_Y, FILLER[2])); // prettier-ignore
  // Tall bosses for the rail, the covers and the cables
  for (const [x, z] of [
    [0.36, 1.5],
    [0.32, 1.02],
    [0.34, 0.34],
    [0.34, -0.36],
    [0.34, -1.12],
    [-0.3, 1.2],
    [-0.3, 0.68],
    [-0.3, 0.2],
    [-0.3, -0.24],
    [-0.3, -0.7],
    [-0.3, -1.14],
    [-0.74, 1.12],
    [-0.74, 0.68],
    [-0.74, 0.22],
    [-0.74, -0.22],
    [-0.74, -0.68],
    [-0.74, -1.12],
  ]) {
    // prettier-ignore
    p.add('diecast', Kit.at(Kit.cyl(0.06, 0.24, 'y', 10), x, TOP_Y + 0.01, z));
    p.add('zinc', boltAt(0.034, 0.045, x, TOP_Y + 0.13, z));
  }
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
    p.add('rubber', Kit.at(Kit.ring(0.1, 0.122, 0.014, 'y', 18, 0), 0, COVER_Y + 0.007, z));
    p.add('rubber', Kit.aim(Kit.ring(0.1, 0.122, 0.014, 'y', 18, 0), onPlug(1.56, z), [...PLUG.up, 0]));
    // Thin bands that join the rings to the edge
    for (const s of [-1, 1]) p.add('rubber', Kit.at(box(0.82, 0.01, 0.018, 0), s * 0.51, COVER_Y + 0.006, z + s * 0.32)); // prettier-ignore
  }
  p.anchors.push([w, COVER_Y, 1.5], [-w, COVER_Y, -1.5]);
}

/** Neck for filling in oil. */
export const FILLER: Vec3 = [IN_X + 0.02, TOP_Y, 0.74];

/** Neck of plastic on the cover. Gas from the crankcase enters it at the side, through the corrugated hose. */
export function fillerneck(p: Part): void {
  const [x, y, z] = FILLER;
  p.add('black', Kit.at(Kit.lathe([[0.14, 0.05], [0.16, 0.05], [0.16, 0.08], [0.27, 0.08], [0.275, 0.1], [0.27, 0.13], [0.2, 0.15], [0.195, 0.33], [0.215, 0.34], [0.215, 0.38], [0.15, 0.38], [0.14, 0.05]], 28), x, y, z)); // prettier-ignore
  for (const [dx, dz] of Kit.circle(3, 0.3, 0.5)) {
    p.add('black', Kit.at(Kit.cyl(0.065, 0.06, 'y', 10), x + dx, y + 0.105, z + dz));
    p.add('zinc', boltAt(0.036, 0.045, x + dx, y + 0.135, z + dz));
  }
  p.add('black', Kit.tube([[x + 0.08, y + 0.2, z - 0.04], [x + 0.2, y + 0.19, z - 0.1], [x + 0.34, y + 0.18, z - 0.28]], 0.08, 12, 12)); // prettier-ignore
  p.add('dark', Kit.at(Kit.cyl(0.145, 0.01, 'y', 24, 0), x, y + 0.1, z));
  p.anchors.push([x + 0.2, y + 0.2, z]);
}

/** Cap of the oil filler. A quarter of a turn opens it. */
export function oilcap(p: Part): void {
  const [x, , z] = FILLER;
  const y = TOP_Y + 0.37;
  p.add('orange', Kit.at(Kit.torus(0.17, 0.014, 'y', 18, 6), x, y + 0.016, z));
  p.add('black', Kit.at(Kit.lathe([[0, 0.02], [0.225, 0.02], [0.235, 0.035], [0.235, 0.15], [0.215, 0.175], [0, 0.18]], 28), x, y, z)); // prettier-ignore
  p.add('black', Kit.at(box(0.4, 0.05, 0.11, 0.016), x, y + 0.2, z), Kit.at(Kit.cyl(0.13, 0.16, 'y', 14), x, y - 0.04, z)); // prettier-ignore
  for (const [dx, dz] of Kit.circle(18, 0.235)) p.add('black', Kit.at(Kit.cyl(0.014, 0.1, 'y', 6, 0), x + dx, y + 0.09, z + dz)); // prettier-ignore
  p.anchors.push([x, y + 0.2, z]);
}

/** Middle of the actuator for the valve lift. */
export const ACTUATOR: Vec3 = [IN_X, TOP_Y + 0.22, 0];

/** One round housing with two magnets. Each pushes its pin into the groove of a sleeve, which then slides along the shaft. */
export function liftactuator(p: Part): void {
  const [x, y] = ACTUATOR;
  p.add('black', Kit.at(Kit.lathe([[0, 0.05], [0.29, 0.05], [0.29, 0.1], [0.245, 0.12], [0.24, 0.34], [0.22, 0.36], [0, 0.365]], 28), x, TOP_Y, 0)); // prettier-ignore
  p.add('black', Kit.at(box(0.14, 0.12, 0.26, 0.014), x - 0.04, TOP_Y + 0.27, -0.32));
  for (const z of GROOVES) {
    // Pin above the groove
    p.add('steel', Kit.at(Kit.lathe([[0, CAM_Y + 0.19], [0.011, CAM_Y + 0.19], [0.011, CAM_Y + 0.3], [0.04, CAM_Y + 0.31], [0.04, TOP_Y + 0.06], [0, TOP_Y + 0.06]], 12), x, 0, z)); // prettier-ignore
  }
  p.add('rubber', Kit.at(Kit.torus(0.25, 0.014, 'y', 24, 6), x, TOP_Y + 0.05, 0));
  for (const [dx, dz] of Kit.circle(3, 0.31, 0.2)) {
    p.add('black', Kit.at(Kit.cyl(0.06, 0.05, 'y', 10), x + dx, TOP_Y + 0.08, dz));
    p.add('zinc', boltAt(0.034, 0.045, x + dx, TOP_Y + 0.105, dz));
  }
  p.anchors.push([x, y + 0.14, 0]);
}

/** Flat channel of plastic that carries the cables of coils and injectors along the middle of the cover. */
export function cableduct(p: Part): void {
  const [x, y] = [DUCT.x, DUCT.y + 0.085];
  p.add('black', Kit.at(box(0.26, 0.022, 2.36, 0.006), x, y, 0.08));
  for (const s of [-1, 1]) p.add('black', Kit.at(box(0.016, 0.03, 2.36, 0.004), x + s * 0.12, y - 0.02, 0.08), Kit.at(box(0.02, 0.03, 2.3, 0.004), x + s * 0.06, y + 0.018, 0.08)); // prettier-ignore
  for (let i = 0; i < 12; i++) p.add('black', Kit.at(box(0.22, 0.03, 0.02, 0.004), x, y + 0.018, -1.0 + i * 0.2));
  // Feet on the bosses of the cover
  for (const z of [1.2, 0.2, -0.7]) p.add('black', Kit.at(box(0.14, 0.03, 0.12, 0.008), x + 0.15, y - 0.01, z), Kit.at(Kit.cyl(0.05, 0.16, 'y', 8), -0.3, TOP_Y + 0.22, z)); // prettier-ignore
  p.anchors.push([x, y + 0.02, 0.5]);
}
/** Middle of the cables under the channel. */
export const DUCT = { x: -0.46, y: 4.08 };

/** Pump for the brake booster on the end of the exhaust camshaft, under a wide flat lid. */
export function vacuumpump(p: Part): void {
  const [cx, cy] = [camCenter(-1)[0], camCenter(-1)[1] - 0.06];
  const put = (g: ReturnType<typeof Kit.cyl>, z: number) => Kit.at(g, cx, cy, z);
  const corners = Kit.circle(7, 0.44, 0.3);
  const lid = Kit.hull([[0, 0, 0.44], ...corners.map(([x, y]): Vec3 => [x, y, 0.07])]).filter((_, i) => i % 2 === 0); // prettier-ignore
  p.add('rubber', put(Kit.ring(0.3, 0.36, 0.014, 'z', 32), -HALF - 0.006));
  p.add('diecast', put(Kit.ext(Kit.poly(Kit.inset(lid, 0.02)), 0.17, { bevel: 0.012, curve: 1 }), -HALF - 0.095));
  p.add('zinc', put(Kit.ext(Kit.poly(lid), 0.03, { bevel: 0.007, curve: 1 }), -HALF - 0.2));
  for (const [x, y] of corners) p.add('satin', Kit.at(Kit.hex(0.045, 0.045, 'z'), cx + x, cy + y, -HALF - 0.235), Kit.at(Kit.cyl(0.062, 0.012, 'z', 10), cx + x, cy + y, -HALF - 0.218)); // prettier-ignore
  p.label('264 180', 0.36, 0.1, [cx, cy + 0.1, -HALF - 0.217, 0, Math.PI, 0], { color: '#3a3f45', metalness: 0.5 });
  // Hose to the brake booster, from the top of the chamber
  p.add('diecast', Kit.at(Kit.cyl(0.085, 0.2, 'y', 10), cx + 0.3, cy + 0.44, -2.06));
  p.add('black', Kit.tube([[cx + 0.3, cy + 0.5, -2.06], [cx + 0.29, cy + 0.64, -2.07], [cx + 0.24, cy + 0.74, -2.14], [cx + 0.16, cy + 0.8, -2.28], [cx + 0.1, cy + 0.84, -2.46]], 0.055, 20, 12)); // prettier-ignore
  p.add('black', Kit.at(Kit.ring(0.05, 0.09, 0.07, 'y', 12), cx + 0.3, cy + 0.58, -2.06));
  p.add('dark', Kit.aim(Kit.cyl(0.045, 0.008, 'y', 8, 0), [cx + 0.1, cy + 0.84, -2.462], [-0.3, 0.2, -1]));
  p.anchors.push([cx, cy, -HALF - 0.22]);
}
