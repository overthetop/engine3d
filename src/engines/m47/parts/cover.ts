import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { CASE_Z, caseBetween } from '../case';
import { dims } from '../dims';
import { camCenter, COVER_Y, HALF, HEAD_W, PORT_Z, SIDES, SWIRL_PORT } from '../shapes';
import { SENSOR_Z } from './cams';

/** Floor of the channel for the injectors, and top of the humps over the camshafts. */
export const CHANNEL_Y = 3.78;
export const TOP_Y = 3.93;
/** Middle of the trough for the air filter on the exhaust side, its radius, and its ends. */
export const FILTER = { x: -0.57, y: 4.3, r: 0.345, from: -1.86, to: 1.76 } as const;
/** Oil filler, dome of the pressure valve, and lid of the oil separator, all above the intake camshaft. */
export const FILLER = { x: 0.42, z: 1.72, top: 4.2 } as const;
export const DOME = { x: 0.4, z: 0.1, r: 0.2 } as const;
export const LID = { x: 0.4, z: -0.72 } as const;

/** Plastic cover over the camshafts. The trough for the air filter is part of it, and so are the upper intake ports. */
export function cover(p: Part): void {
  const w = HEAD_W;
  const right: Vec2[] = [[w, COVER_Y], [w, 3.66], [w - 0.03, 3.75], [w - 0.1, 3.86], [w - 0.2, TOP_Y], [0.25, TOP_Y], [0.2, 3.9], [0.165, CHANNEL_Y]]; // prettier-ignore
  const outline = [...right, ...right.map(([x, y]): Vec2 => [-x, y]).reverse()];
  const inside = Kit.inset(outline, 0.04).map(([x, y]): Vec2 => [x, y < COVER_Y + 0.05 ? COVER_Y : y]);
  p.add('plastic', Kit.ext(Kit.poly([...outline, ...inside.toReversed()]), HALF * 2 - 0.02, { bevel: 0.01, crease: 0.75 })); // prettier-ignore
  p.add('plastic', Kit.at(Kit.ext(Kit.poly(outline), 0.05, { bevel: 0.012 }), 0, 0, -HALF + 0.035));
  // Front, over the chain wheel
  const { front, walls, bolts } = caseBetween(COVER_Y + 0.006, 9);
  p.add('plastic', walls, Kit.at(Kit.ext(Kit.poly(front), 0.045, { bevel: 0.014, curve: 24 }), 0, 0, CASE_Z - 0.022));
  p.add('zinc', bolts);
  const rim = Kit.rect(w * 2 + 0.07, HALF * 2, 0.08);
  rim.holes.push(Kit.rectPath(w * 2 - 0.09, HALF * 2 - 0.12, 0.05));
  p.add('plastic', Kit.plan(rim, COVER_Y + 0.006, COVER_Y + 0.055, { bevel: 0.01 }));
  p.add('rubber', Kit.plan(rim, COVER_Y, COVER_Y + 0.006, { bevel: 0 }));
  for (const side of SIDES) {
    // Bolts in rubber sleeves
    for (const z of [-1.8, -0.91, 0, 0.91, 1.84]) {
      p.add('plastic', Kit.at(Kit.cyl(0.052, 0.1, 'y', 14), side * (w + 0.012), COVER_Y + 0.05, z));
      p.add('rubber', Kit.at(Kit.cyl(0.044, 0.02, 'y', 14), side * (w + 0.012), COVER_Y + 0.105, z));
      p.add('zinc', Kit.boltAt(0.03, 0.045, side * (w + 0.012), COVER_Y + 0.115, z));
    }
  }
  for (const z of dims.bores) {
    p.add('plastic', Kit.at(Kit.ring(0.1, 0.155, 0.07, 'y', 28), 0, CHANNEL_Y + 0.014, z));
    p.add('rubber', Kit.at(Kit.ring(0.086, 0.12, 0.03, 'y', 24), 0, CHANNEL_Y + 0.06, z));
    // Round mouth of the upper intake port, with its profile gasket
    const mouth = { x: SWIRL_PORT.x, y: SWIRL_PORT.y, z: z + PORT_Z };
    p.add('plastic', Kit.at(Kit.ring(0.1, 0.15, 0.12, 'x', 28), mouth.x - 0.03, mouth.y, mouth.z));
    p.add('rubber', Kit.at(Kit.torus(0.112, 0.014, 'x', 26, 6), mouth.x + 0.032, mouth.y, mouth.z));
    p.add('dark', Kit.at(Kit.cyl(0.1, 0.006, 'x', 24, 0), mouth.x, mouth.y, mouth.z));
  }
  trough(p);
  seats(p);
  p.anchors.push([w, COVER_Y, 1.8], [w, COVER_Y, -1.8], [-w, COVER_Y, -1.8], [-w, COVER_Y, 1.4]);
}

/** Lower half of the housing for the air filter, open at the front for the air mass meter. */
function trough(p: Part): void {
  const { x, y, r, from, to } = FILTER;
  const half = (radius: number) => Kit.circle(48, radius).filter(([, dy]) => dy < 1e-9);
  const long = to - from;
  const section = Kit.poly([[-r, 0], ...half(r).toSorted((a, b) => a[0] - b[0]).slice(1, -1), [r, 0], [r - 0.03, 0], ...half(r - 0.03).toSorted((a, b) => b[0] - a[0]).slice(1, -1), [-r + 0.03, 0]]); // prettier-ignore
  p.add('plastic', Kit.at(Kit.ext(section, long, { bevel: 0 }), x, y, (from + to) / 2));
  p.add('plastic', Kit.at(Kit.ext(Kit.poly([[-r, 0], ...half(r).toSorted((a, b) => a[0] - b[0]).slice(1, -1), [r, 0]]), 0.03, { bevel: 0 }), x, y, from + 0.015)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.ring(0.235, r + 0.01, 0.05, 'z', 44), x, y, to + 0.02));
  for (const s of [-1, 1]) p.add('plastic', Kit.at(Kit.box(0.04, 0.035, long, 0.008), x + s * r, y - 0.018, (from + to) / 2)); // prettier-ignore
  // Ribs down to the hump of the exhaust camshaft
  for (const z of [-1.7, -0.91, 0, 0.91, 1.6]) p.add('plastic', Kit.at(Kit.box(0.6, 0.18, 0.035, 0.008), x + 0.06, 3.94, z)); // prettier-ignore
}

/** Neck of the oil filler, the seat of the camshaft sensor, and the chambers of the oil separator. */
function seats(p: Part): void {
  const { x, z, top } = FILLER;
  p.add('plastic', Kit.loft([{ y: TOP_Y - 0.03, w: 0.44, d: 0.5, r: 0.08, x, z }, { y: top - 0.04, w: 0.42, d: 0.42, r: 0.09, x, z }, { y: top, w: 0.4, d: 0.4, r: 0.09, x, z }], { capBottom: false })); // prettier-ignore
  p.add('plastic', Kit.at(Kit.cyl(0.13, 0.06, 'y', 22), camCenter(1)[0], TOP_Y - 0.01, SENSOR_Z));
  p.add('plastic', Kit.at(Kit.cyl(DOME.r + 0.03, 0.08, 'y', 34), DOME.x, TOP_Y + 0.02, DOME.z));
  p.add('plastic', Kit.at(Kit.box(0.42, 0.08, 0.68, 0.02), LID.x, TOP_Y + 0.02, LID.z));
}

/** Separator that takes the oil out of the crankcase gas, and the valve that keeps a slight vacuum in the crankcase. */
export function separator(p: Part): void {
  const y = TOP_Y + 0.06;
  // Round housing of the valve, with a diaphragm and a spring inside
  p.add('black', Kit.at(Kit.lathe([[0, 0], [DOME.r + 0.02, 0], [DOME.r + 0.02, 0.03], [DOME.r, 0.04], [DOME.r, 0.13], [DOME.r - 0.03, 0.155], [0, 0.155]], 36), DOME.x, y, DOME.z)); // prettier-ignore
  p.add('black', Kit.at(Kit.cyl(0.02, 0.05, 'y', 10), DOME.x, y + 0.17, DOME.z));
  // Lid with the raised middle, and the bridge between both
  p.add('black', Kit.at(Kit.box(0.4, 0.045, 0.66, 0.015), LID.x, y + 0.022, LID.z), Kit.at(Kit.box(0.26, 0.1, 0.42, 0.03), LID.x, y + 0.085, LID.z)); // prettier-ignore
  p.add('black', Kit.at(Kit.box(0.16, 0.07, 0.34, 0.015), 0.42, y + 0.035, -0.24));
  for (const [x, z] of [[-0.16, -0.28], [0.16, -0.28], [-0.16, 0.28], [0.16, 0.28]]) p.add('zinc', Kit.boltAt(0.024, 0.03, LID.x + x, y + 0.045, LID.z + z)); // prettier-ignore
  for (const a of [0.8, 2.4]) p.add('zinc', Kit.boltAt(0.024, 0.03, DOME.x + Math.cos(a) * 0.205, y + 0.03, DOME.z + Math.sin(a) * 0.205)); // prettier-ignore
  // Core of the separator, in the chamber below the lid
  const inside = p.addHidden();
  p.mesh('nylon', [Kit.at(Kit.cyl(0.13, 0.2, 'y', 26), LID.x, y - 0.12, LID.z)], inside);
  p.mesh('satin', [Kit.at(Kit.coil(0.07, 0.008, 0.1, 4, 40, 5), DOME.x, y + 0.03, DOME.z)], inside);
  p.anchors.push([DOME.x, y + 0.15, DOME.z], [LID.x, y + 0.12, LID.z]);
}

/** Square cap of the oil filler with its sealing ring. */
export function oilcap(p: Part): void {
  const { x, z, top } = FILLER;
  p.add('rubber', Kit.at(Kit.plan(Kit.rect(0.34, 0.34, 0.08), top - 0.002, top + 0.016, { bevel: 0 }), x, 0, z));
  p.add('black', Kit.loft([{ y: top + 0.014, w: 0.4, d: 0.4, r: 0.08, x, z }, { y: top + 0.09, w: 0.4, d: 0.4, r: 0.08, x, z }, { y: top + 0.115, w: 0.35, d: 0.35, r: 0.07, x, z }])); // prettier-ignore
  // Oil can as a raised mark
  p.add('yellow', Kit.at(Kit.box(0.13, 0.008, 0.07, 0.002), x, top + 0.118, z), Kit.at(Kit.box(0.09, 0.008, 0.016, 0), x + 0.1, top + 0.118, z - 0.02, 0, 0.5)); // prettier-ignore
  p.add('yellow', Kit.at(Kit.box(0.016, 0.008, 0.06, 0), x - 0.09, top + 0.118, z));
  p.add('black', Kit.at(Kit.cyl(0.13, 0.12, 'y', 24), x, top - 0.05, z));
  p.anchors.push([x, top + 0.1, z]);
}
