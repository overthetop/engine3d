import { type BufferGeometry, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { ShipMoving } from '../moving';
import { nut } from '../shapes';

const L = dims.rodL;

/** Connecting rods (instanced, origin at the crankpin). */
export function rods(p: Part, moving: ShipMoving): void {
  const forged: BufferGeometry[] = [
    shaft(),
    bearing(0.227, 0.3, 0.17, 0.31), // lower half of the crankpin bearing
    Kit.at(bearing(0.227, 0.3, 0.17, 0.31), 0, 0, 0, 0, 0, Math.PI),
    Kit.at(bearing(0.202, 0.268, 0.42, 0.29), 0, L, 0, 0, 0, Math.PI), // seat of the crosshead pin, open on top
  ];
  // The crosshead bearing cap is split, to leave room for the foot of the piston rod
  for (const s of [-1, 1]) forged.push(Kit.at(bearing(0.202, 0.262, 0.1, 0.29), 0, L, s * 0.15));
  const metal = [Kit.ring(0.2255, 0.234, 0.178, 'z', 28, 0), Kit.at(shell(), 0, L, 0)];
  const bolts: BufferGeometry[] = [];
  const satin: BufferGeometry[] = [];
  for (const x of [-0.268, 0.268])
    for (const z of [-0.04, 0.04]) {
      bolts.push(...nut(0.026, 0.045).map((g) => Kit.at(g, x, -0.105, z, Math.PI)));
      satin.push(Kit.at(Kit.cyl(0.015, 0.28, 'y', 8), x, 0.05, z));
    }
  for (const x of [-0.248, 0.248])
    for (const z of [-0.15, 0.15]) bolts.push(...nut(0.026, 0.045).map((g) => Kit.at(g, x, L + 0.095, z)));
  moving.rods = p.instanced({ forged, ringB: metal, bolt: bolts, satin }, dims.bores.length);
  dims.bores.forEach((z) => p.anchors.push([0, 1.1, z]));
}

/** Shaft that flares into the seats of both bearings, but stays thin enough along Z to swing between the crank webs. */
function shaft(): BufferGeometry {
  const profile: Vec2[] = [[0.14, 0.27], [0.115, 0.42], [0.1, 0.56], [0.09, L - 0.56], [0.104, L - 0.42], [0.13, L - 0.3], [0.13, L - 0.24]]; // prettier-ignore
  const g = Kit.lathe(profile, 28);
  const { position } = g.attributes;
  for (let i = 0; i < position.count; i++) {
    const r = Math.hypot(position.getX(i), position.getZ(i));
    if (r > 0.09) position.setZ(i, (position.getZ(i) * 0.09) / r);
  }
  return Kit.crease(g, 0.6);
}

/** Upper half of a bearing housing, with a shoulder for the studs on each side. */
function bearing(bore: number, outer: number, width: number, reach: number): BufferGeometry {
  const s = new Shape();
  s.moveTo(bore, 0.003);
  s.lineTo(reach, 0.003);
  s.lineTo(reach, 0.095);
  const a = Math.asin(0.14 / outer);
  s.lineTo(Math.cos(a) * outer, 0.14);
  s.absarc(0, 0, outer, a, Math.PI - a, false);
  s.lineTo(-reach, 0.095);
  s.lineTo(-reach, 0.003);
  s.lineTo(-bore, 0.003);
  s.absarc(0, 0, bore, Math.PI, 0, true);
  return Kit.ext(s, width, { bevel: 0.01, curve: 10 });
}

/** White metal in the lower half of the crosshead bearing. */
function shell(): BufferGeometry {
  const s = new Shape();
  s.absarc(0, 0, 0.208, Math.PI, Math.PI * 2, false);
  s.absarc(0, 0, 0.2005, Math.PI * 2, Math.PI, true);
  return Kit.ext(s, 0.43, { bevel: 0, curve: 10 });
}
