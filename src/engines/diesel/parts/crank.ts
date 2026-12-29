import { Group, Shape, type BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { DieselMoving } from '../moving';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';

/** Crankshaft. */
export function crank(p: Part, moving: DieselMoving): void {
  const r = dims.crankR;
  const spin = (moving.crank = new Group());
  p.content.add(spin);
  const web = () => {
    // pin eye, waist, then a counterweight fan
    const s = new Shape();
    const a = 1.02;
    const R = 0.7;
    s.absarc(0, r, 0.265, -0.15, Math.PI + 0.15, false);
    s.lineTo(-0.31, 0.02);
    s.lineTo(-Math.sin(a) * R * 0.94, -Math.cos(a) * R * 0.8);
    s.absarc(0, 0, R, -Math.PI / 2 - a, -Math.PI / 2 + a, false);
    s.lineTo(Math.sin(a) * R * 0.94, -Math.cos(a) * R * 0.8);
    s.lineTo(0.31, 0.02);
    return s;
  };
  const forged: BufferGeometry[] = [];
  const steel: BufferGeometry[] = [];
  const dark: BufferGeometry[] = [];
  for (const z of dims.mains) steel.push(Kit.at(Kit.cyl(0.212, 0.3, 'z', 40), 0, 0, z));
  dims.bores.forEach((z, i) => {
    const flip = i === 1 || i === 2;
    const y = flip ? -r : r;
    for (const s of [-1, 1]) {
      const g = Kit.ext(web(), 0.155, { bevel: 0.02, curve: 20 });
      if (flip) g.rotateZ(Math.PI);
      forged.push(Kit.at(g, 0, 0, z + s * 0.29));
      steel.push(Kit.at(Kit.cyl(0.21, 0.02, 'z', 36, 0.004), 0, y, z + s * 0.207));
    }
    steel.push(Kit.at(Kit.cyl(0.182, 0.46, 'z', 36), 0, y, z));
    dark.push(Kit.at(Kit.cyl(0.022, 0.006, 'y', 12, 0), 0, y + Math.sign(y) * 0.182, z));
  });
  steel.push(Kit.at(Kit.cyl(0.13, 0.55, 'z', 28), 0, 0, 2.4), Kit.at(Kit.cyl(0.26, 0.12, 'z', 40), 0, 0, -2.24));
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    dark.push(Kit.at(Kit.cyl(0.026, 0.006, 'z', 12, 0), Math.cos(a) * 0.19, Math.sin(a) * 0.19, -2.302));
  }
  p.mesh('forged', forged, spin);
  p.mesh('steel', steel, spin);
  p.mesh('dark', dark, spin);
  p.anchors.push([0, 0, 2], [0, 0, 0], [0, 0, -2]);
}
