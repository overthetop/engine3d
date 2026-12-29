import type { Vec2 } from '../../../types';
import { Group, Shape, type BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { DieselMoving } from '../moving';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';

/** Camshafts: lobe phasing derived from the valve timing. */
export function cams(p: Part, moving: DieselMoving): void {
  moving.cams = [];
  for (const side of [1, -1]) {
    const intake = side > 0;
    const spin = new Group();
    spin.position.set(side * dims.camX, dims.camY, 0);
    p.content.add(spin);
    const [open, close] = intake ? [dims.ivoDeg, dims.ivcDeg] : [dims.evoDeg, dims.evcDeg];
    const half = (close - open) / 4;
    const lobes: BufferGeometry[] = [];
    dims.bores.forEach((z, c) => {
      // Shape radius = base circle + lift, with the nose on +X before phasing
      const pts: Vec2[] = [];
      for (let i = 0; i < 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        const d = (Math.min(a, Math.PI * 2 - a) * 180) / Math.PI;
        const r = dims.camBase + (d < half ? dims.camLift * Math.cos(((d / half) * Math.PI) / 2) ** 2 : 0);
        pts.push([Math.cos(a) * r, Math.sin(a) * r]);
      }
      const peak = (open + close) / 2 + dims.tdcOffset[c];
      const ang = -Math.PI / 2 + (side * (peak / 2) * Math.PI) / 180;
      for (const s of [-1, 1])
        lobes.push(Kit.at(Kit.ext(Kit.poly(pts), 0.1, { bevel: 0.006 }).rotateZ(ang), 0, 0, z + s * dims.valveZ));
    });
    p.mesh('lobe', lobes, spin);
    const shaft = [
      Kit.at(Kit.cyl(0.068, 4.62, 'z', 28), 0, 0, 0.1),
      ...dims.mains.map((z) => Kit.at(Kit.cyl(0.09, 0.17, 'z', 28), 0, 0, z * 0.99)),
    ];
    p.mesh('satin', shaft, spin);
    p.mesh(
      'forged',
      [
        Kit.at(
          Kit.gear(0.335, 36, 0.09, { bore: 0.05, holes: 5, holeR: 0.055, holeAt: 0.19, depth: 0.032 }).rotateZ(
            side > 0 ? 0 : Math.PI / 36,
          ),
          0,
          0,
          2.32,
        ),
      ],
      spin,
    );
    moving.cams.push({ spin, ratio: -side / 2 });
    for (const z of dims.mains) {
      const q = new Shape();
      q.moveTo(-0.15, 0);
      q.lineTo(-0.15, 0.05);
      q.lineTo(-0.1, 0.06);
      q.absarc(0, 0, 0.13, Math.PI - 0.6, 0.6, true);
      q.lineTo(0.1, 0.06);
      q.lineTo(0.15, 0.05);
      q.lineTo(0.15, 0);
      q.lineTo(0.092, 0);
      q.absarc(0, 0, 0.092, 0, Math.PI, false);
      p.add('alu', Kit.at(Kit.ext(q, 0.135, { bevel: 0.007 }), side * dims.camX, dims.camY + 0.003, z * 0.99));
      for (const s of [-1, 1])
        p.add(
          'bolt',
          Kit.bolt(0.027, 0.045).map((g) => Kit.at(g, side * dims.camX + s * 0.124, dims.camY + 0.053, z * 0.99)),
        );
    }
    p.anchors.push([side * dims.camX, dims.camY, 1.5], [side * dims.camX, dims.camY, -1.5]);
  }
}
