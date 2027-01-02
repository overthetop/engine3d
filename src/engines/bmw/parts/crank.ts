import { type BufferGeometry, Shape } from 'three';
import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { BmwMoving } from '../moving';

/** Between the last web and the last bearing. */
const IMPULSE_Z = -2.602;

/** Forged crankshaft: three pairs of throws 120° apart, seven main journals and a counterweight on every web. */
export function crank(p: Part, moving: BmwMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  const r = dims.crankR;
  const forged: BufferGeometry[] = [];
  const steel: BufferGeometry[] = [];
  const dark: BufferGeometry[] = [];
  dims.bores.forEach((z, i) => {
    // The crank turns clockwise, so a cylinder that fires later has its throw further back
    const angle = dims.tdcOffset[i] * RAD;
    const [x, y] = [-Math.sin(angle) * r, Math.cos(angle) * r];
    for (const s of [-1, 1]) {
      forged.push(Kit.at(Kit.ext(webShape(), 0.165, { bevel: 0.018, curve: 10 }), 0, 0, z + s * 0.228, 0, 0, angle));
      steel.push(Kit.at(Kit.ring(0.2, 0.268, 0.012, 'z', 22, 0), x, y, z + s * 0.14));
      // Oil holes, and the balancing drillings in the counterweights
      const side = angle + s * 1.2;
      dark.push(Kit.at(Kit.cyl(0.018, 0.008, 'x', 8, 0), x - Math.sin(side) * 0.243, y + Math.cos(side) * 0.243, z + s * 0.05, 0, 0, side + Math.PI / 2)); // prettier-ignore
      const under = angle + Math.PI + s * 0.45;
      dark.push(Kit.at(Kit.cyl(0.05, 0.008, 'x', 10, 0), -Math.sin(under) * 0.698, Math.cos(under) * 0.698, z + s * 0.228, 0, 0, under + Math.PI / 2)); // prettier-ignore
    }
    steel.push(Kit.at(Kit.cyl(0.245, 0.28, 'z', 26, 0), x, y, z));
  });
  for (const z of dims.mains) steel.push(Kit.at(Kit.cyl(0.3, 0.29, 'z', 28, 0), 0, 0, z));
  // Snout for the sprockets and the damper, and the flange for the flywheel
  steel.push(Kit.at(Kit.cyl(0.235, 0.16, 'z', 32), 0, 0, 2.9), Kit.at(Kit.cyl(0.13, 0.52, 'z', 28), 0, 0, 3.2));
  for (const [x, y] of Kit.circle(4, 0.082, 0.4)) dark.push(Kit.at(Kit.cyl(0.026, 0.004, 'z', 10, 0), x, y, 3.461));
  steel.push(Kit.at(Kit.cyl(0.33, 0.17, 'z', 36), 0, 0, -2.93));
  for (const [x, y] of Kit.circle(8, 0.23)) dark.push(Kit.at(Kit.cyl(0.03, 0.004, 'z', 10, 0), x, y, -3.016));
  // Impulse wheel for the crankshaft sensor on the last counterweight: 60 teeth, and two of them left out
  const teeth = Array.from({ length: 60 }, (_, i) => {
    const tip = i < 2 ? 0.73 : 0.775;
    const edge = (share: number, radius: number): Vec2 => [Math.cos(((i + share) / 30) * Math.PI) * radius, Math.sin(((i + share) / 30) * Math.PI) * radius]; // prettier-ignore
    return [edge(0, 0.73), edge(0.1, tip), edge(0.5, tip), edge(0.6, 0.73)];
  }).flat();
  steel.push(Kit.at(Kit.ext(Kit.hole(Kit.poly(teeth), 0, 0, 0.6), 0.026, { bevel: 0, curve: 14 }), 0, 0, IMPULSE_Z));
  for (const [x, y] of Kit.circle(3, 0.655, 0.6)) dark.push(Kit.at(Kit.cyl(0.026, 0.012, 'z', 8), x, y, IMPULSE_Z - 0.016)); // prettier-ignore
  p.mesh('forged', forged, spin);
  p.mesh('steel', steel, spin);
  p.mesh('dark', dark, spin);
  p.anchors.push([0, 0, 2.73], [0, 0, 0], [0, 0, -2.73]);
}

/** Crank web with the throw up: an eye around the crankpin, a waist, and the fan of the counterweight. */
function webShape(): Shape {
  const s = new Shape();
  s.absarc(0, dims.crankR, 0.31, -0.2, Math.PI + 0.2, false);
  s.lineTo(-0.37, 0.05);
  s.lineTo(-0.58, -0.28);
  s.absarc(0, 0, 0.7, Math.PI + 0.52, -0.52, false);
  s.lineTo(0.58, -0.28);
  s.lineTo(0.37, 0.05);
  return s;
}
