import { type BufferGeometry, Shape } from 'three';
import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import type { BmwMoving } from '../moving';

/** Forged crankshaft: three pairs of throws 120° apart, seven main journals and a counterweight on every web. */
export function crank(p: Part, moving: BmwMoving): void {
  const spin = (moving.crank = p.addGroup());
  const r = dims.crankR;
  const forged: BufferGeometry[] = [];
  const steel: BufferGeometry[] = [];
  const dark: BufferGeometry[] = [];
  dims.bores.forEach((z, i) => {
    // The crank turns clockwise, so a cylinder that fires later has its throw further back
    const angle = dims.tdcOffset[i] * RAD;
    const [x, y] = [-Math.sin(angle) * r, Math.cos(angle) * r];
    for (const s of [-1, 1]) {
      forged.push(Kit.at(Kit.ext(webShape(), 0.165, { bevel: 0.018, curve: 14 }), 0, 0, z + s * 0.228, 0, 0, angle));
      steel.push(Kit.at(Kit.ring(0.2, 0.268, 0.012, 'z', 28, 0.003), x, y, z + s * 0.14));
      // Oil holes, and the balancing drillings in the counterweights
      const side = angle + s * 1.2;
      dark.push(Kit.at(Kit.cyl(0.018, 0.008, 'x', 8, 0), x - Math.sin(side) * 0.243, y + Math.cos(side) * 0.243, z + s * 0.05, 0, 0, side + Math.PI / 2)); // prettier-ignore
      const under = angle + Math.PI + s * 0.45;
      dark.push(Kit.at(Kit.cyl(0.05, 0.008, 'x', 10, 0), -Math.sin(under) * 0.698, Math.cos(under) * 0.698, z + s * 0.228, 0, 0, under + Math.PI / 2)); // prettier-ignore
    }
    steel.push(Kit.at(Kit.cyl(0.245, 0.28, 'z', 32), x, y, z));
  });
  for (const z of dims.mains) steel.push(Kit.at(Kit.cyl(0.3, 0.29, 'z', 36), 0, 0, z));
  // Snout for the sprockets and the damper, and the flange for the flywheel
  steel.push(Kit.at(Kit.cyl(0.235, 0.16, 'z', 32), 0, 0, 2.9), Kit.at(Kit.cyl(0.13, 0.5, 'z', 28), 0, 0, 3.15));
  steel.push(Kit.at(Kit.cyl(0.33, 0.17, 'z', 36), 0, 0, -2.93));
  for (const [x, y] of Kit.circle(8, 0.23)) dark.push(Kit.at(Kit.cyl(0.03, 0.004, 'z', 10, 0), x, y, -3.016));
  // Impulse wheel for the speed sensor, on the last counterweight
  steel.push(Kit.at(Kit.gear(0.77, 60, 0.03, { bore: 0.6, depth: 0.035, bevel: 0 }), 0, 0, -2.6));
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
