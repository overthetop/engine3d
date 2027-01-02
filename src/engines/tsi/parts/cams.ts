/* Both camshafts, the housing they come with, and what is bolted on it. */
import { type BufferGeometry, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { TIMING } from '../drives';
import type { TsiMoving } from '../moving';
import { BALL_Z, CAM_BEARINGS, camCenter, HALF, HEAD_MID, HEAD_W, HEAD_X, HP_PUMP, JOINT_Y, lobeOutline, PLUG_X, PUMP_BELT_Z, PUMP_CAM_Z, rowOf, SENSOR_Z, type Side, SIDES, TOP_Y, valveFrame } from '../shapes'; // prettier-ignore

/** z of the valves for the cam adjusters. */
const SOLENOID_Z = 1.42;
/** Bearing at the belt end: radius of the shaft in it, its outside and its width. */
const BALL = { inner: 0.13, outer: 0.225, width: 0.13 } as const;

export const intakecam = (p: Part, moving: TsiMoving): void => camshaft(p, moving, 1);
export const exhaustcam = (p: Part, moving: TsiMoving): void => camshaft(p, moving, -1);

/** Tube with the lobes and rings pressed on. */
function camshaft(p: Part, moving: TsiMoving, side: Side): void {
  const [x, y] = camCenter(side);
  const spin = turning(moving, p.addGroup(x, y), 0.5);
  const rear = side < 0 ? PUMP_BELT_Z - 0.07 : -HALF + 0.04;
  const front = TIMING.z + 0.06;
  const turned = valveFrame(side, 0).setPosition(0, 0, 0);
  const { z: apart } = rowOf(side);
  p.mesh('gloss', dims.bores.flatMap((z, i) => [-apart, apart].map((dz) => Kit.at(Kit.ext(Kit.poly(lobeOutline(side, i, 48)), 0.08, { bevel: 0.003 }).applyMatrix4(turned), 0, 0, z + dz))), spin); // prettier-ignore
  p.mesh('satin', [
    Kit.at(Kit.ring(0.06, 0.112, front - rear, 'z', 28), 0, 0, (front + rear) / 2),
    ...CAM_BEARINGS.map((z) => Kit.at(Kit.cyl(0.12, 0.08, 'z', 30), 0, 0, z)),
    Kit.at(Kit.ring(0.1, BALL.inner, 0.2, 'z', 30), 0, 0, BALL_Z),
  ], spin); // prettier-ignore
  p.mesh('forged', [Kit.at(sensorRing(side > 0 ? 0 : 0.35), 0, 0, SENSOR_Z)], spin);
  if (side < 0) p.mesh('steel', [Kit.at(Kit.ext(pumpCam(), 0.13, { bevel: 0.006, curve: 1 }), 0, 0, PUMP_CAM_Z)], spin);
  p.anchors.push([x, y, 0.82], [x, y, -0.92]);
}

/** Four lobes: four strokes of the high-pressure pump for each turn of the camshaft. */
function pumpCam(): Shape {
  return Kit.poly(Kit.circle(64, 1).map(([c, s]) => {
    const r = 0.165 + 0.02 * Math.cos(4 * Math.atan2(s, c));
    return [c * r, s * r] as const;
  })); // prettier-ignore
}

/** Two long and two short teeth, so that the control unit knows the position after a quarter of a turn. */
function sensorRing(turn: number): BufferGeometry {
  const s = new Shape();
  [1.1, 0.5, 1.1, 0.5].forEach((width, i) => {
    const a = turn + (i * Math.PI) / 2;
    s.absarc(0, 0, 0.18, a, a + width, false);
    s.absarc(0, 0, 0.14, a + width + 0.03, a + Math.PI / 2 - 0.03, false);
  });
  return Kit.ext(s, 0.024, { bevel: 0, curve: 4 });
}

/** The ball bearing at the belt end of each camshaft, and the ring that keeps it in the housing. */
export function cambearings(p: Part): void {
  for (const side of SIDES) {
    const [x, y] = camCenter(side);
    const { innerRace, outerRace, balls, cage } = Kit.ballBearing(BALL.inner, BALL.outer, BALL.width, BALL_Z);
    p.add('steel', Kit.at(outerRace, x, y));
    const clip = new Shape();
    clip.absarc(0, 0, BALL.outer + 0.016, 0.25, Math.PI * 2 - 0.25, false);
    clip.absarc(0, 0, BALL.outer - 0.012, Math.PI * 2 - 0.25, 0.25, true);
    p.add('zinc', Kit.at(Kit.ext(clip, 0.014, { bevel: 0, curve: 20 }), x, y, BALL_Z + BALL.width / 2 + 0.01));
    // They stand still, because nobody can see balls turn in there
    for (const [finish, pieces] of [
      ['steel', [innerRace, ...balls]],
      ['brass', cage],
    ] as const)
      p.add(finish, ...pieces.map((piece) => Kit.at(piece, x, y)));
    p.anchors.push([x, y, BALL_Z]);
  }
}

/** Closed housing. The camshafts are put together inside it, so all of it is replaced as one piece. */
export function camhousing(p: Part): void {
  const [l, r] = [HEAD_X.out, HEAD_X.in];
  const [[ix, iy], [ex, ey]] = [camCenter(1), camCenter(-1)];
  const outline: Vec2[] = [[r, JOINT_Y], [r, 3.4], [r - 0.06, 3.58], [r - 0.16, 3.69], [r - 0.26, TOP_Y], [0.3, TOP_Y], [0.2, 3.62], [-0.25, 3.62], [-0.38, TOP_Y - 0.03], [l + 0.24, TOP_Y - 0.03], [l + 0.12, 3.64], [l + 0.03, 3.52], [l, 3.36], [l, JOINT_Y]]; // prettier-ignore
  const inside = Kit.inset(outline, 0.045).map(([x, y]): Vec2 => [x, y < JOINT_Y + 0.05 ? JOINT_Y : y]);
  p.add('diecast', Kit.ext(Kit.poly([...outline, ...inside.toReversed()]), HALF * 2 - 0.02, { bevel: 0.01, crease: 0.75 })); // prettier-ignore
  // Both ends, with the openings for the shafts
  for (const f of [-1, 1]) {
    const end = Kit.poly(outline);
    const shafts: readonly (readonly [number, number, number])[] = f > 0 ? [[ix, iy, BALL.outer + 0.001], [ex, ey, BALL.outer + 0.001]] : [[ex, ey, 0.17]]; // prettier-ignore
    for (const [x, y, radius] of shafts) end.holes.push(Kit.holeOf(Kit.circle(40, radius).map(([dx, dy]) => [x + dx, y + dy]))); // prettier-ignore
    p.add('diecast', Kit.at(Kit.ext(end, 0.05, { bevel: 0.006, curve: 20 }), 0, 0, f * (HALF - 0.035)));
    if (f > 0) for (const [x, y] of shafts) for (let i = 0; i < 9; i++) p.add('diecast', Kit.at(Kit.box(0.09, 0.016, 0.03, 0.004), x + Math.cos(i * 0.4 - 0.05) * 0.29, y + Math.sin(i * 0.4 - 0.05) * 0.29, HALF, 0, 0, i * 0.4 - 0.05)); // prettier-ignore
  }
  const rim = Kit.rect(HEAD_W + 0.08, HALF * 2, 0.08, HEAD_MID);
  rim.holes.push(Kit.rectPath(HEAD_W - 0.09, HALF * 2 - 0.1, 0.05, HEAD_MID));
  p.add('diecast', Kit.plan(rim, JOINT_Y + 0.006, JOINT_Y + 0.055, { bevel: 0.01 }));
  p.add('rubber', Kit.plan(rim, JOINT_Y, JOINT_Y + 0.006, { bevel: 0 }));
  for (const x of [l - 0.02, r + 0.02])
    for (const z of [-1.62, -0.98, -0.33, 0.33, 0.98, 1.62]) {
      p.add('diecast', Kit.at(Kit.cyl(0.05, 0.1, 'y', 14), x, JOINT_Y + 0.05, z));
      p.add('zinc', Kit.boltAt(0.03, 0.045, x, JOINT_Y + 0.1, z));
    }
  // Tubes for the spark plugs, open at the top, with a screw hole for each coil
  for (const z of dims.bores) {
    p.add('diecast', Kit.at(Kit.ring(0.1, 0.15, 0.05, 'y', 26), PLUG_X, 3.635, z), Kit.at(Kit.cyl(0.05, 0.05, 'y', 14), PLUG_X, 3.635, z + 0.24)); // prettier-ignore
    p.add('dark', Kit.at(Kit.cyl(0.1, 0.004, 'y', 22, 0), PLUG_X, 3.623, z));
  }
  bearings(p);
  // Seats of the solenoid valves, the sensors and the high-pressure pump
  for (const side of SIDES) {
    const [x] = camCenter(side);
    p.add('diecast', Kit.at(Kit.cyl(0.13, 0.08, 'y', 24), x, TOP_Y, SOLENOID_Z), Kit.at(Kit.cyl(0.12, 0.07, 'y', 24), x, TOP_Y - 0.005, SENSOR_Z)); // prettier-ignore
  }
  p.add('diecast', Kit.at(Kit.cyl(0.22, 0.12, 'y', 30), HP_PUMP[0], TOP_Y, HP_PUMP[2]), Kit.at(Kit.box(0.62, 0.08, 0.16, 0.02), HP_PUMP[0], TOP_Y + 0.01, HP_PUMP[2])); // prettier-ignore
  for (const z of [1.0, 0.4, -0.3]) p.add('diecast', Kit.at(Kit.box(0.46, 0.03, 0.03, 0.008), -0.6, TOP_Y - 0.025, z));
  // Code with the tolerances, which the scan tool asks for after a repair
  p.label(['▚▞▙', '▞▚▟'], 0.13, 0.13, [-0.62, TOP_Y - 0.0265, 0.7, -Math.PI / 2, 0, 0], { color: '#1a1d21', background: '#d9dde2', metalness: 0, roughness: 0.5 }); // prettier-ignore
  p.anchors.push([l, JOINT_Y, 1.7], [r, JOINT_Y, 1.7], [r, JOINT_Y, -1.7], [l, JOINT_Y, -1.7]);
}

/** Closed rings around the shafts, held by webs from the top. */
function bearings(p: Part): void {
  const inside = p.addHidden();
  for (const side of SIDES) {
    const [x, y] = camCenter(side);
    for (const z of CAM_BEARINGS) {
      const s = Kit.poly([[-0.16, -0.1], [0.16, -0.1], [0.16, TOP_Y - 0.06 - y], [-0.16, TOP_Y - 0.06 - y]]); // prettier-ignore
      s.holes.push(Kit.holeOf(Kit.circle(28, 0.122)));
      p.mesh('diecast', [Kit.at(Kit.ext(s, 0.075, { bevel: 0.006, curve: 6 }), x, y, z)], inside);
    }
    p.mesh(
      'diecast',
      [Kit.at(Kit.ring(BALL.outer + 0.001, BALL.outer + 0.04, BALL.width, 'z', 36), x, y, BALL_Z)],
      inside,
    );
  }
}

/** Two solenoid valves that lead oil to the cam adjusters. */
export function camsolenoids(p: Part): void {
  for (const side of SIDES) {
    const [x] = camCenter(side);
    const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, x, TOP_Y + 0.04, SOLENOID_Z);
    p.add(
      'satin',
      put(
        Kit.lathe(
          [
            [0, -0.2],
            [0.05, -0.2],
            [0.055, -0.18],
            [0.055, 0],
            [0, 0],
          ],
          18,
        ),
      ),
    );
    p.add(
      'zinc',
      put(
        Kit.lathe(
          [
            [0, 0],
            [0.105, 0],
            [0.11, 0.01],
            [0.11, 0.16],
            [0.09, 0.18],
            [0, 0.18],
          ],
          28,
        ),
      ),
    );
    p.add('forged', put(Kit.at(Kit.box(0.34, 0.02, 0.09, 0.005), side * 0.06, 0.012, 0)));
    p.add('zinc', Kit.boltAt(0.026, 0.035, x + side * 0.17, TOP_Y + 0.06, SOLENOID_Z));
    p.add('black', put(Kit.at(Kit.box(0.15, 0.13, 0.15, 0.015), 0, 0.24, 0)));
    p.anchors.push([x, TOP_Y + 0.15, SOLENOID_Z]);
  }
}

/** Black valve module: it sets the pressure in the crankcase, and sends the cleaned gas where the air is drawn in. */
export const BREATHER = { x: 0.56, z: -0.62, y: TOP_Y + 0.01 } as const;
export function breather(p: Part): void {
  const { x, z, y } = BREATHER;
  const layer = (up: number, w: number, d: number, dz = 0) => ({ y: y + up, w, d, r: 0.09, x, z: z + dz });
  p.add('plastic', Kit.at(Kit.box(0.6, 0.035, 1.78, 0.01), x, y + 0.018, z));
  p.add('plastic', Kit.loft([layer(0.03, 0.52, 1.7), layer(0.13, 0.5, 1.68), layer(0.17, 0.44, 1.62)], { seg: 5 }));
  p.add('plastic', Kit.loft([layer(0.15, 0.48, 0.96, -0.32), layer(0.25, 0.46, 0.92, -0.32), layer(0.29, 0.38, 0.84, -0.32)], { seg: 5 })); // prettier-ignore
  // The pressure valve: a membrane under a round lid
  p.add('plastic', Kit.at(Kit.lathe([[0, 0], [0.23, 0], [0.23, 0.05], [0.205, 0.07], [0.2, 0.11], [0.17, 0.13], [0.05, 0.14], [0, 0.14]], 36), x, y + 0.15, z + 0.5)); // prettier-ignore
  for (const [dx, dz] of Kit.circle(10, 0.215)) p.add('plastic', Kit.at(Kit.box(0.028, 0.05, 0.028, 0.005), x + dx, y + 0.2, z + 0.5 + dz, 0, Math.atan2(dx, dz))); // prettier-ignore
  for (let i = 0; i < 6; i++)
    p.add('plastic', Kit.at(Kit.box(0.3, 0.02, 0.02, 0.004), x, y + 0.295, z - 0.6 + i * 0.11));
  for (const dx of [-0.27, 0.27])
    for (const dz of [-0.82, 0.02, 0.84]) {
      p.add('plastic', Kit.at(Kit.cyl(0.045, 0.08, 'y', 14), x + dx, y + 0.04, z + dz));
      p.add('zinc', Kit.boltAt(0.026, 0.035, x + dx, y + 0.08, z + dz));
    }
  // Hose to the suction side of the turbocharger, and fresh air to the oil filler
  p.add('rubber', Kit.tube([[x - 0.16, y + 0.23, z - 0.6], [x - 0.34, y + 0.24, z - 0.6], [-0.05, y + 0.33, z - 0.58], [-0.4, y + 0.5, z - 0.56], [-0.85, 4.06, -1.3], [-1.3, 3.78, -1.42]], 0.055, 44, 12)); // prettier-ignore
  p.add('black', Kit.at(Kit.ring(0.05, 0.072, 0.08, 'x', 18), x - 0.27, y + 0.235, z - 0.6));
  p.add('plastic', Kit.tube([[x + 0.18, y + 0.2, z + 0.62], [x + 0.2, y + 0.28, z + 0.84], [x + 0.16, y + 0.26, z + 1.02], [x + 0.07, y + 0.12, z + 1.12]], 0.032, 20, 10)); // prettier-ignore
  p.anchors.push([x, y + 0.3, z]);
}

/** Neck and cap for filling in oil. */
const FILLER = { x: 0.56, z: 0.72 } as const;
export function oilcap(p: Part): void {
  const { x, z } = FILLER;
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, x, TOP_Y, z);
  p.add(
    'plastic',
    put(
      Kit.lathe(
        [
          [0.11, 0],
          [0.2, 0],
          [0.2, 0.03],
          [0.15, 0.05],
          [0.15, 0.12],
          [0.11, 0.12],
          [0.11, 0],
        ],
        32,
      ),
    ),
  );
  p.add('rubber', put(Kit.at(Kit.torus(0.125, 0.014, 'y', 30, 6), 0, 0.126, 0)));
  p.add('black', put(Kit.lathe([[0, 0.13], [0.17, 0.13], [0.175, 0.15], [0.175, 0.2], [0.155, 0.22], [0, 0.225]], 36)), put(Kit.at(Kit.box(0.27, 0.06, 0.05), 0, 0.25, 0))); // prettier-ignore
  for (const [dx, dz] of Kit.circle(12, 0.174))
    p.add('black', put(Kit.at(Kit.cyl(0.013, 0.06, 'y', 6, 0), dx, 0.175, dz)));
  p.anchors.push([x, TOP_Y + 0.2, z]);
}
