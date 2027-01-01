import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { HALF, HEAD_W, SIDES, TOP_Y } from '../shapes';
import { SENSOR_Z } from './cams';

/** Flat top of the cover, on which the injectors are clamped. */
export const COVER_TOP = 4.1;
/** Middle of the breather, and its parts along the engine. */
const BREATHER = { x: -0.46, w: 0.46, y: COVER_TOP - 0.02 } as const;
const FILLER = { z: -1.42, top: 4.78 } as const;
const DOME = { z: -0.3, r: 0.21 } as const;
/** Heater in the pipe that leads the gas of the crankcase to the turbocharger. */
const HEATER_Z = -0.82;
export const HEATER: Vec3 = [BREATHER.x + 0.085, BREATHER.y + 0.29, HEATER_Z];

/** Light metal cover over the camshafts, with a seat for every injector. */
export function camcover(p: Part): void {
  const w = HEAD_W;
  const right: Vec2[] = [[w, TOP_Y + 0.01], [w, TOP_Y + 0.05], [w - 0.06, COVER_TOP - 0.03], [w - 0.12, COVER_TOP]]; // prettier-ignore
  const outline = [...right, ...right.map(([x, y]): Vec2 => [-x, y]).reverse()];
  const inside = Kit.inset(outline, 0.035).map(([x, y]): Vec2 => [x, y < TOP_Y + 0.05 ? TOP_Y + 0.01 : y]);
  p.add('diecast', Kit.ext(Kit.poly([...outline, ...inside.toReversed()]), HALF * 2 - 0.02, { bevel: 0.01, crease: 0.75 })); // prettier-ignore
  for (const s of [-1, 1]) p.add('diecast', Kit.at(Kit.ext(Kit.poly(outline), 0.05, { bevel: 0.012 }), 0, 0, s * (HALF - 0.035))); // prettier-ignore
  const rim = Kit.rect(w * 2 + 0.07, HALF * 2, 0.08);
  rim.holes.push(Kit.rectPath(w * 2 - 0.09, HALF * 2 - 0.12, 0.05));
  p.add('diecast', Kit.plan(rim, TOP_Y + 0.006, TOP_Y + 0.05, { bevel: 0.01 }));
  p.add('rubber', Kit.plan(rim, TOP_Y, TOP_Y + 0.006, { bevel: 0 }));
  for (const side of SIDES) {
    for (const z of [-1.3, -0.44, 0.44, 1.3]) {
      p.add('diecast', Kit.at(Kit.cyl(0.05, 0.08, 'y', 14), side * (w + 0.012), TOP_Y + 0.046, z));
      p.add('zinc', Kit.boltAt(0.028, 0.045, side * (w + 0.012), TOP_Y + 0.088, z));
    }
  }
  for (const z of dims.bores) {
    p.add('diecast', Kit.at(Kit.ring(0.1, 0.16, 0.05, 'y', 30), 0, COVER_TOP + 0.02, z));
    p.add('rubber', Kit.at(Kit.ring(0.086, 0.12, 0.03, 'y', 24), 0, COVER_TOP + 0.045, z));
    // Ribs toward both sides
    for (const side of SIDES) p.add('diecast', Kit.at(Kit.box(0.44, 0.025, 0.035, 0.008), side * 0.38, COVER_TOP + 0.008, z)); // prettier-ignore
  }
  p.add('diecast', Kit.at(Kit.cyl(0.13, 0.05, 'y', 24), 0.33, COVER_TOP + 0.01, SENSOR_Z));
  p.anchors.push([0.5, COVER_TOP, 1.5], [0.5, COVER_TOP, -1.6], [0.5, COVER_TOP, 0.2]);
}

/**
 * Plastic module on the cover: it takes the oil out of the gas of the crankcase, stores vacuum, and carries the neck
 * and the cap for filling in oil.
 */
export function breather(p: Part): void {
  const { x, w, y } = BREATHER;
  const box = (from: number, to: number, h: number, wide = w) =>
    Kit.at(Kit.box(wide, h, to - from, 0.03), x, y + h / 2, (from + to) / 2);
  // Separator in front with its cyclones, flat middle with the valve, and the vacuum tank behind
  p.add('plastic', box(0.05, 1.72, 0.26), box(-0.62, 0.12, 0.14), box(-1.74, -0.56, 0.2));
  for (const z of [0.3, 0.6, 0.9, 1.2, 1.5]) p.add('plastic', Kit.at(Kit.box(w - 0.04, 0.02, 0.03, 0.006), x, y + 0.265, z)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.box(w + 0.05, 0.03, 3.5, 0.01), x, y + 0.045, -0.01));
  for (const z of [1.66, 0.84, -0.68, -1.68]) for (const s of [-1, 1]) p.add('zinc', Kit.boltAt(0.024, 0.035, x + s * (w / 2 + 0.005), y + 0.06, z)); // prettier-ignore
  // Round lid of the pressure control valve, with its diaphragm and spring below
  p.add('black', Kit.at(Kit.lathe([[0, 0], [DOME.r, 0], [DOME.r, 0.1], [DOME.r + 0.015, 0.11], [DOME.r + 0.015, 0.15], [DOME.r - 0.03, 0.175], [0, 0.175]], 40), x, y + 0.13, DOME.z)); // prettier-ignore
  for (const [dx, dz] of Kit.circle(8, DOME.r * 0.62)) p.add('black', Kit.at(Kit.box(0.14, 0.012, 0.016, 0), x + dx, y + 0.308, DOME.z + dz, 0, -Math.atan2(dz, dx))); // prettier-ignore
  const inside = p.addHidden();
  p.mesh('satin', [Kit.at(Kit.coil(0.07, 0.008, 0.1, 4, 40, 5), x, y + 0.16, DOME.z)], inside);
  p.mesh('red', [0.5, 0.72, 0.94].map((z) => Kit.at(Kit.lathe([[0.012, 0], [0.06, 0.1], [0.06, 0.17], [0, 0.17]], 18), x, y + 0.06, z)), inside); // prettier-ignore
  // Outlet with the heater that keeps water in the gas from freezing
  p.add('black', Kit.at(Kit.cyl(0.085, 0.16, 'y', 26), x - 0.1, y + 0.26, HEATER_Z), Kit.at(Kit.box(0.13, 0.13, 0.15, 0.015), x + 0.02, y + 0.29, HEATER_Z)); // prettier-ignore
  p.add('plastic', Kit.tube([[x - 0.1, y + 0.34, HEATER_Z], [x - 0.1, y + 0.46, HEATER_Z], [x - 0.3, y + 0.52, HEATER_Z - 0.02], [x - 0.72, y + 0.34, HEATER_Z - 0.12], [-1.38, 3.92, -1.5], [-1.42, 3.6, -1.72]], 0.068, 34, 14)); // prettier-ignore
  // Neck for the oil, leaning outward, with its cap
  const neck = Kit.lathe([[0.13, 0], [0.14, 0], [0.14, FILLER.top - y - 0.3], [0.15, FILLER.top - y - 0.26], [0.11, FILLER.top - y - 0.26]], 36); // prettier-ignore
  p.add('plastic', Kit.at(neck, x, y + 0.14, FILLER.z));
  const top = FILLER.top - 0.12;
  p.add('black', Kit.at(Kit.lathe([[0, 0], [0.17, 0], [0.185, 0.015], [0.185, 0.07], [0.16, 0.09], [0, 0.09]], 40), x, top, FILLER.z)); // prettier-ignore
  p.add('black', Kit.at(Kit.box(0.3, 0.05, 0.07, 0.014), x, top + 0.11, FILLER.z));
  for (const [dx, dz] of Kit.circle(14, 0.182)) p.add('black', Kit.at(Kit.box(0.02, 0.05, 0.03, 0.004), x + dx, top + 0.042, FILLER.z + dz, 0, -Math.atan2(dz, dx))); // prettier-ignore
  p.add('yellow', Kit.at(Kit.box(0.1, 0.006, 0.04, 0.001), x, top + 0.137, FILLER.z));
  p.anchors.push([x, y + 0.28, 1.0], [x, y + 0.3, DOME.z], [x, FILLER.top, FILLER.z]);
}
