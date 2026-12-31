import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { CAM_BEARINGS, camCenter, COVER_Y, HALF, HEAD_W, SIDES } from '../shapes';
import { GROOVES, PUMP_CAM_Z, SENSOR_Z } from './cams';

/** Floor of the channel for the coils, and top of the humps over the camshafts. */
export const CHANNEL_Y = 3.76;
export const TOP_Y = 3.9;
/** The actuators lean outward by 45 degrees over the exhaust camshaft. */
const OUT: Vec3 = [-Math.SQRT1_2, Math.SQRT1_2, 0];
const [CAM_X, CAM_Y] = camCenter(-1);
/** A point on the axis of an actuator, away from the middle of the camshaft. */
export const onActuator = (up: number, z: number): Vec3 => [CAM_X + OUT[0] * up, CAM_Y + OUT[1] * up, z];
export const ACTUATORS = dims.bores.flatMap((z) => GROOVES.map((dz) => z + dz));

/** Die-cast cover that also carries the camshafts, with eight actuators for the exhaust valve lift. */
export function cover(p: Part): void {
  const w = HEAD_W;
  const right: Vec2[] = [[w, COVER_Y], [w, 3.7], [w - 0.03, 3.78], [w - 0.12, 3.88], [w - 0.2, TOP_Y], [0.26, TOP_Y], [0.21, 3.88], [0.18, CHANNEL_Y]]; // prettier-ignore
  const left: Vec2[] = [[-0.18, CHANNEL_Y], [-0.21, 3.86], [-0.27, 3.88], [-0.5, 3.88], [-0.6, 3.84], [-0.79, 3.65], [-w, 3.62], [-w, COVER_Y]]; // prettier-ignore
  const outline = [...right, ...left];
  const inside = Kit.inset(outline, 0.045).map(([x, y]): Vec2 => [x, y < COVER_Y + 0.05 ? COVER_Y : y]);
  p.add('diecast', Kit.ext(Kit.poly([...outline, ...inside.toReversed()]), HALF * 2 - 0.02, { bevel: 0.01, crease: 0.75 })); // prettier-ignore
  for (const f of [-1, 1]) p.add('diecast', Kit.at(Kit.ext(Kit.poly(outline), 0.05, { bevel: 0.012 }), 0, 0, f * (HALF - 0.035))); // prettier-ignore
  const rim = Kit.rect(w * 2 + 0.08, HALF * 2, 0.08);
  rim.holes.push(Kit.rectPath(w * 2 - 0.09, HALF * 2 - 0.12, 0.05));
  p.add('diecast', Kit.plan(rim, COVER_Y + 0.006, COVER_Y + 0.055, { bevel: 0.01 }));
  p.add('rubber', Kit.plan(rim, COVER_Y, COVER_Y + 0.006, { bevel: 0 }));
  for (const side of SIDES) {
    for (const z of [-1.78, -1.1, -0.44, 0.22, 0.88, 1.54]) {
      p.add('diecast', Kit.at(Kit.cyl(0.052, 0.1, 'y', 14), side * (w + 0.015), COVER_Y + 0.05, z));
      p.add('zinc', Kit.boltAt(0.03, 0.045, side * (w + 0.015), COVER_Y + 0.1, z));
    }
  }
  for (const z of dims.bores) p.add('diecast', Kit.at(Kit.ring(0.1, 0.155, 0.06, 'y', 24), 0, CHANNEL_Y + 0.012, z));
  // Ribs between the coils
  for (const z of [0.88, 0, -0.88]) p.add('diecast', Kit.at(Kit.box(0.4, 0.1, 0.035, 0.01), 0, CHANNEL_Y + 0.05, z));
  bearings(p);
  for (const z of ACTUATORS) actuator(p, z);
  camSensors(p);
  vacuumPump(p);
  // Pad for the high-pressure pump
  p.add('diecast', Kit.at(Kit.cyl(0.24, 0.16, 'y', 30), CAM_X, 3.86, PUMP_CAM_Z + 0.02));
  p.anchors.push([-w, COVER_Y, 1.8], [w, COVER_Y, 1.8], [w, COVER_Y, -1.8], [-w, COVER_Y, -1.8]);
}

/** Upper halves of the camshaft bearings, cast into the cover. */
function bearings(p: Part): void {
  const inside = p.addHidden();
  for (const side of SIDES) {
    const [x, y] = camCenter(side);
    for (const z of CAM_BEARINGS) {
      const s = Kit.poly([[0.122, 0.004], [0.17, 0.004], [0.17, 0.13], [0.12, 0.2], [-0.12, 0.2], [-0.17, 0.13], [-0.17, 0.004], [-0.122, 0.004]]); // prettier-ignore
      s.absarc(0, 0, 0.122, Math.PI, 0, true);
      p.mesh('diecast', [Kit.at(Kit.ext(s, 0.085, { bevel: 0.006, curve: 10 }), x, y, z)], inside);
    }
  }
}

/** Solenoid that pushes a pin into the groove of a sliding cam piece. The groove then moves the piece by 7 mm. */
function actuator(p: Part, z: number): void {
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.aim(g, onActuator(0, z), OUT);
  p.add('diecast', put(Kit.at(Kit.cyl(0.115, 0.14, 'y', 22), 0, 0.33, 0)));
  p.add('zinc', put(Kit.lathe([[0, 0.39], [0.088, 0.39], [0.092, 0.4], [0.092, 0.52], [0.08, 0.535], [0, 0.535]], 22))); // prettier-ignore
  p.add(
    'black',
    put(
      Kit.lathe(
        [
          [0, 0.53],
          [0.078, 0.53],
          [0.078, 0.57],
          [0.06, 0.585],
          [0, 0.585],
        ],
        20,
      ),
    ),
  );
  p.add('steel', put(Kit.at(Kit.cyl(0.012, 0.16, 'y', 8), 0, 0.26, 0)));
}

/** One sensor above the toothed ring of each camshaft, and the oil filler. */
function camSensors(p: Part): void {
  for (const side of SIDES) {
    const [x] = camCenter(side);
    p.add('diecast', Kit.at(Kit.cyl(0.13, 0.06, 'y', 22), x, TOP_Y - 0.01, SENSOR_Z - 0.02));
  }
  const [x, z] = [0.5, 1.14];
  p.add('diecast', Kit.at(Kit.cyl(0.2, 0.06, 'y', 30), x, TOP_Y + 0.01, z));
  p.add('plastic', Kit.at(Kit.lathe([[0, 0], [0.15, 0], [0.15, 0.04], [0.175, 0.05], [0.175, 0.12], [0.15, 0.14], [0, 0.145]], 30), x, TOP_Y + 0.04, z), Kit.at(Kit.box(0.26, 0.05, 0.045), x, TOP_Y + 0.2, z)); // prettier-ignore
  for (const [dx, dz] of Kit.circle(12, 0.173)) p.add('plastic', Kit.at(Kit.cyl(0.014, 0.065, 'y', 6, 0), x + dx, TOP_Y + 0.125, z + dz)); // prettier-ignore
}

/** Pump for the brake booster on the end of the intake camshaft. */
function vacuumPump(p: Part): void {
  const [x, y] = camCenter(1);
  const back = -HALF;
  p.add('diecast', Kit.at(Kit.lathe([[0, -0.2], [0.16, -0.2], [0.21, -0.17], [0.215, -0.05], [0.25, -0.04], [0.25, 0], [0, 0]], 34, 'z'), x, y, back)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(3, 0.24, 0.5)) {
    p.add('diecast', Kit.at(Kit.cyl(0.05, 0.05, 'z', 14), x + dx, y + dy, back - 0.025));
    p.add('zinc', Kit.at(Kit.hex(0.03, 0.04, 'z'), x + dx, y + dy, back - 0.065));
  }
  for (const a of [0.2, 0.9, 1.6, 2.3, 3.0]) p.add('diecast', Kit.at(Kit.box(0.3, 0.02, 0.02, 0.005), x, y, back - 0.2, 0, 0, a)); // prettier-ignore
  p.add('plastic', Kit.tube([[x + 0.1, y + 0.18, back - 0.1], [x + 0.14, y + 0.32, back - 0.11], [x + 0.2, y + 0.42, back - 0.06], [x + 0.2, y + 0.46, back + 0.1]], 0.04, 16, 10)); // prettier-ignore
}
