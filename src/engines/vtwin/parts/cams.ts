import type { Vec2 } from '../../../types';
import { Group, type BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { VTwinMoving } from '../moving';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';
import { pushrod } from '../shapes';

/** Camshaft, lifters, pushrods. */
export function cams(p: Part, moving: VTwinMoving): void {
  const spin = (moving.cam = new Group());
  spin.position.set(0, dims.camY, 0);
  p.content.add(spin);
  const lobes: BufferGeometry[] = [];
  for (const c of [0, 1])
    for (const ex of [false, true]) {
      const { direction: d, z } = pushrod(c, ex);
      const [o, k] = ex ? [dims.evoDeg, dims.evcDeg] : [dims.ivoDeg, dims.ivcDeg];
      const half = (k - o) / 4;
      const pts: Vec2[] = [];
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const q = (Math.min(a, Math.PI * 2 - a) * 180) / Math.PI;
        const r = dims.camBase + (q < half ? dims.camLift * Math.cos(((q / half) * Math.PI) / 2) ** 2 : 0);
        pts.push([Math.cos(a) * r, Math.sin(a) * r]);
      }
      lobes.push(
        Kit.at(
          Kit.ext(Kit.poly(pts), 0.085, { bevel: 0.006 }).rotateZ(
            Math.atan2(d[1], d[0]) - ((((o + k) / 2 + dims.tdcOffset[c]) / 2) * Math.PI) / 180,
          ),
          0,
          0,
          z,
        ),
      );
    }
  p.mesh('lobe', lobes, spin);
  p.mesh('satin', [Kit.at(Kit.cyl(0.075, 0.82, 'z', 28), 0, 0, 1.05)], spin);
  p.mesh(
    'forged',
    [Kit.at(Kit.gear(0.43, 40, 0.11, { bore: 0.07, holes: 6, holeR: 0.06, holeAt: 0.24, depth: 0.035 }), 0, 0, 0.79)],
    spin,
  );
  const lift = [
    Kit.at(Kit.cyl(0.055, 0.34, 'y', 24), 0, 0.27, 0),
    Kit.at(Kit.box(0.022, 0.12, 0.1, 0.004), 0.042, 0.07, 0),
    Kit.at(Kit.box(0.022, 0.12, 0.1, 0.004), -0.042, 0.07, 0),
  ];
  moving.push = {
    lifter: p.instanced('satin', lift, 4),
    roller: p.instanced('steel', [Kit.at(Kit.cyl(0.05, 0.05, 'z', 24), 0, 0.05, 0)], 4),
    rod: p.instanced('alu', [Kit.at(Kit.cyl(0.028, 1, 'y', 16, 0.004), 0, 0.5, 0)], 4),
    ends: p.instanced('steel', [Kit.at(Kit.cyl(0.034, 0.05, 'y', 16), 0, 0, 0)], 8),
  };
  p.anchors.push([0, dims.camY, 0.75], [1.3, 2.8, 0.7], [-1.3, 2.8, 0.7]);
}
