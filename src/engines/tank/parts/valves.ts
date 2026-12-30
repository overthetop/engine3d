import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import type { TankMoving } from '../moving';
import { SPRING, VALVE_SEAT_Y } from '../pose';
import { bankOf, CYLINDERS, inBank, sideOf, zOf } from '../shapes';

/** Four valves per cylinder with springs, and the buckets that the cams press on. */
export function valves(p: Part, moving: TankMoving): void {
  const r = dims.valveR;
  const stem = dims.bucketY - VALVE_SEAT_Y - 0.02;
  const valve = () => [
    Kit.lathe(
      [
        [0, 0],
        [r - 0.012, 0],
        [r, 0.012],
        [r, 0.024],
        [r * 0.8, 0.045],
        [r * 0.45, 0.085],
        [0.032, 0.15],
        [0.026, 0.2],
        [0.026, stem],
        [0, stem],
      ],
      13,
    ),
    Kit.at(
      Kit.lathe(
        [
          [0.026, 0],
          [0.1, 0.012],
          [0.1, 0.034],
          [0.026, 0.04],
        ],
        10,
      ),
      0,
      SPRING.y + SPRING.length - VALVE_SEAT_Y,
      0,
    ),
  ];
  const height = 0.13;
  const bucket = Kit.lathe(
    [
      [0.098, -height],
      [0.115, -height],
      [0.12, -height + 0.01],
      [0.12, -0.008],
      [0.112, 0],
      [0, 0],
      [0, -0.018],
      [0.098, -0.018],
      [0.098, -height],
    ],
    14,
  );
  const count = CYLINDERS.length * 2;
  moving.valves = {
    intake: p.instanced('steel', valve(), count),
    exhaust: p.instanced('exvalve', valve(), count),
    spring: p.instanced('satin', [Kit.coil(0.078, 0.012, SPRING.length, 4.5, 29, 4)], count * 2),
    bucket: p.instanced('polish', [bucket], count * 2),
  };
  for (const c of CYLINDERS) p.anchors.push([...inBank(2.6, dims.valveX, sideOf(bankOf(c))), zOf(c)]);
}
