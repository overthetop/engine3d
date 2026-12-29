import { CatmullRomCurve3, TubeGeometry, Vector3 } from 'three';
import * as Kit from '../../../modeling/kit';
import type { DieselMoving } from '../moving';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';
import { VALVE_SEAT_Y } from '../pose';

/** Valves, springs, followers (instanced). */
export function valves(p: Part, moving: DieselMoving): void {
  const y0 = VALVE_SEAT_Y;
  const valve = Kit.lathe(
    [
      [0, 0],
      [0.128, 0],
      [0.138, 0.012],
      [0.138, 0.024],
      [0.116, 0.044],
      [0.07, 0.07],
      [0.042, 0.11],
      [0.031, 0.18],
      [0.031, 0.8],
      [0.026, 0.815],
      [0, 0.815],
    ],
    24,
  );
  const keep = Kit.at(
    Kit.lathe(
      [
        [0.03, 0],
        [0.06, 0],
        [0.105, 0.03],
        [0.105, 0.05],
        [0.05, 0.055],
        [0.03, 0.055],
      ],
      18,
    ),
    0,
    0.72,
    0,
  );
  const coil = [];
  for (let i = 0; i <= 54; i++) {
    const a = (i / 54) * Math.PI * 2 * 4.5;
    coil.push(new Vector3(Math.cos(a) * 0.082, 0.012 + (i / 54) * 0.236, Math.sin(a) * 0.082));
  }
  const spring = new TubeGeometry(new CatmullRomCurve3(coil), 72, 0.0125, 6).toNonIndexed();
  // Finger follower: pivot at x = 0, valve pad at x = -0.28, roller half way
  const arm = [
    Kit.at(Kit.box(0.33, 0.045, 0.028, 0.006), -0.14, 0.005, 0.036),
    Kit.at(Kit.box(0.33, 0.045, 0.028, 0.006), -0.14, 0.005, -0.036),
    Kit.at(Kit.box(0.08, 0.03, 0.095, 0.006), -0.275, -0.008, 0),
    Kit.at(Kit.cyl(0.042, 0.095, 'z', 16), 0, 0, 0),
  ];
  const roller = [Kit.at(Kit.cyl(0.05, 0.044, 'z', 24), -0.14, 0.012, 0)];
  const lash = [Kit.at(Kit.cyl(0.036, 0.36, 'y', 16), 0, -0.2, 0)];
  moving.valves = {
    intake: p.instanced('steel', [valve.clone(), keep.clone()], 8),
    exhaust: p.instanced('exvalve', [valve, keep], 8),
    spring: p.instanced('satin', [spring], 16),
    arm: p.instanced('forged', arm, 16),
    roller: p.instanced('steel', roller, 16),
    lash: p.instanced('bolt', lash, 16),
  };
  dims.bores.forEach((z) => p.anchors.push([0.18, y0, z + 0.17], [-0.18, y0, z + 0.17]));
}
