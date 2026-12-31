import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { CAM_BEARINGS, camCenter, COVER_Y, HALF, HEAD_W, SIDES } from '../shapes';
import { GROOVES, PUMP_CAM_Z, SENSOR_Z } from './cams';
import { halfDisc } from './head';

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
  for (const z of ACTUATORS) p.add('diecast', Kit.aim(Kit.at(Kit.cyl(0.115, 0.14, 'y', 22), 0, 0.33, 0), onActuator(0, z), OUT)); // prettier-ignore
  // Seats of the camshaft sensors
  for (const side of SIDES) p.add('diecast', Kit.at(Kit.cyl(0.13, 0.06, 'y', 22), camCenter(side)[0], TOP_Y - 0.01, SENSOR_Z - 0.02)); // prettier-ignore
  p.add('dark', Kit.at(halfDisc(0), CAM_X, CAM_Y, 0.002 - HALF));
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

/** Eight solenoids. Each pushes a pin into the groove of a sliding cam piece, which then moves the piece by 7 mm. */
export function liftactuators(p: Part): void {
  const pieces: [Finish, Vec2[]][] = [
    ['zinc', [[0, 0.39], [0.088, 0.39], [0.092, 0.4], [0.092, 0.52], [0.08, 0.535], [0, 0.535]]],
    ['black', [[0, 0.53], [0.078, 0.53], [0.078, 0.57], [0.06, 0.585], [0, 0.585]]],
    ['rubber', [[0.05, 0.36], [0.07, 0.36], [0.07, 0.39], [0.05, 0.39]]],
    ['steel', [[0, 0.18], [0.012, 0.18], [0.012, 0.3], [0.045, 0.31], [0.045, 0.39], [0, 0.39]]],
  ]; // prettier-ignore
  for (const z of ACTUATORS) {
    for (const [finish, outline] of pieces) p.add(finish, Kit.aim(Kit.lathe(outline, 16), onActuator(0, z), OUT));
    p.anchors.push(onActuator(0.45, z));
  }
}

/** Pump for the brake booster on the end of the exhaust camshaft. Its housing also carries the high-pressure pump. */
export function vacuumpump(p: Part): void {
  const put = (g: ReturnType<typeof Kit.cyl>, z = -HALF) => Kit.at(g, CAM_X, CAM_Y, z);
  p.add('rubber', put(Kit.ring(0.2, 0.25, 0.012, 'z', 36), -HALF - 0.004));
  p.add('diecast', put(Kit.lathe([[0.2, -0.012], [0.28, -0.012], [0.28, -0.05], [0.245, -0.06], [0.235, -0.3], [0.2, -0.3], [0.2, -0.012]], 40, 'z'))); // prettier-ignore
  // Chamber of the rotor, which lies off center, and its flat lid
  const chamber = Kit.hull([[0, 0, 0.24], [-0.05, 0.03, 0.26], [0.08, 0.22, 0.09]]).filter((_, i) => i % 2 === 0); // prettier-ignore
  p.add('diecast', put(Kit.ext(Kit.poly(chamber), 0.14, { bevel: 0.012, curve: 1 }), -HALF - 0.36));
  p.add('satin', put(Kit.ext(Kit.poly(Kit.inset(chamber, 0.012)), 0.03, { bevel: 0.006, curve: 1 }), -HALF - 0.445));
  p.add('zinc', Kit.along(Kit.inset(chamber, 0.04), 0.24).map(([x, y]) => put(Kit.at(Kit.hex(0.022, 0.024, 'z'), x, y, 0), -HALF - 0.47))); // prettier-ignore
  for (const [dx, dy] of Kit.circle(3, 0.27, 0.5)) {
    p.add('diecast', Kit.at(Kit.cyl(0.05, 0.06, 'z', 14), CAM_X + dx, CAM_Y + dy, -HALF - 0.042));
    p.add('zinc', Kit.at(Kit.hex(0.03, 0.04, 'z'), CAM_X + dx, CAM_Y + dy, -HALF - 0.09));
  }
  // Seat of the high-pressure pump: its tappet runs in here, down to the cam
  p.add('diecast', Kit.at(Kit.ring(0.115, 0.17, 0.2, 'y', 32), CAM_X, 3.835, PUMP_CAM_Z), Kit.at(Kit.box(0.7, 0.05, 0.16, 0.02), CAM_X, 3.9, PUMP_CAM_Z), Kit.at(Kit.ring(0.112, 0.23, 0.05, 'y', 32), CAM_X, 3.9, PUMP_CAM_Z)); // prettier-ignore
  // Hose to the brake booster
  p.add('plastic', Kit.tube([[CAM_X - 0.22, CAM_Y + 0.06, -2.3], [CAM_X - 0.36, CAM_Y + 0.08, -2.32], [CAM_X - 0.46, CAM_Y + 0.02, -2.42], [CAM_X - 0.48, CAM_Y - 0.06, -2.58]], 0.045, 20, 12)); // prettier-ignore
  p.add('black', Kit.at(Kit.ring(0.04, 0.062, 0.07, 'x', 18), CAM_X - 0.31, CAM_Y + 0.072, -2.31));
  p.anchors.push([CAM_X, CAM_Y, -HALF - 0.45]);
}
