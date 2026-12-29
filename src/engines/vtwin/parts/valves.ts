import { CatmullRomCurve3, TubeGeometry, Vector3 } from 'three';
import * as Kit from '../../../modeling/kit';
import type { VTwinMoving } from '../moving';
import type { Part } from '../../../modeling/part';

/** Valves, springs, rocker arms. */
export function valves(p: Part, moving: VTwinMoving): void {
  const valve = (r: number) =>
      Kit.lathe(
        [
          [0, 0],
          [r - 0.01, 0],
          [r, 0.012],
          [r, 0.026],
          [r * 0.82, 0.05],
          [r * 0.45, 0.09],
          [0.045, 0.16],
          [0.034, 0.24],
          [0.034, 0.7],
          [0, 0.71],
        ],
        32,
      ),
    coil = (R: number, w: number, n: number) => {
      const q: Vector3[] = [];
      for (let i = 0; i <= 64; i++) {
        const a = (i / 64) * Math.PI * 2 * n;
        q.push(new Vector3(Math.cos(a) * R, (i / 64) * 0.26, Math.sin(a) * R));
      }
      return new TubeGeometry(new CatmullRomCurve3(q), 84, w, 6).toNonIndexed();
    };
  const keep = () =>
    Kit.at(
      Kit.lathe(
        [
          [0.034, 0],
          [0.09, 0],
          [0.145, 0.025],
          [0.145, 0.05],
          [0.06, 0.055],
          [0.034, 0.055],
        ],
        28,
      ),
      0,
      0.6,
      0,
    );
  // Rocker: turns about the t axis at z = pivotZ; valve pad at z = 0, pushrod cup at z = tipZ
  const arm = [
    Kit.at(Kit.cyl(0.085, 0.2, 'x', 28), 0, 0, 0),
    Kit.at(Kit.box(0.09, 0.09, 0.4, 0.02), 0, 0.02, -0.2, -0.06),
    Kit.at(Kit.cyl(0.055, 0.07, 'y', 20), 0, 0.005, -0.4),
    Kit.at(Kit.box(0.09, 0.1, 0.28, 0.02), 0, 0.005, 0.14),
    Kit.at(
      Kit.lathe(
        [
          [0, 0],
          [0.06, 0.01],
          [0.065, 0.08],
          [0.04, 0.1],
          [0, 0.1],
        ],
        20,
      ),
      0,
      -0.045,
      0.28,
    ),
  ];
  moving.valves = {
    intake: p.instanced('steel', [valve(0.225), keep()], 2),
    exhaust: p.instanced('exvalve', [valve(0.19), keep()], 2),
    spring: p.instanced('satin', [coil(0.118, 0.017, 4.5)], 4),
    inner: p.instanced('blued', [coil(0.076, 0.012, 6)], 4),
    arm: p.instanced('forged', arm, 4),
    guide: p.instanced('bronze', [Kit.ring(0.036, 0.06, 0.3, 'y', 24)], 4),
    shaft: p.instanced('steel', [Kit.at(Kit.cyl(0.05, 1.02, 'x', 24), 0, 0, 0)], 2),
  };
  p.anchors.push([1.35, 2.8, 0], [-1.35, 2.8, 0]);
}
