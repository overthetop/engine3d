import { type BufferGeometry, Shape } from 'three';
import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import { dims } from '../dims';
import { BALANCE } from '../drives';
import type { DieselMoving } from '../moving';

/** Radius of the main journals, and of the crankpins. Both are estimated. */
const MAIN = 0.3;
const PIN = 0.225;

/** Cheeks that carry a counterweight, counted from the front. The other four go without, which saves weight. */
const WEIGHTED = new Set([0, 3, 4, 7]);

/** Forged crankshaft with five bearings, four counterweights and the gear of the balancer shafts. */
export function crank(p: Part, moving: DieselMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  const r = dims.crankR;
  const forged: BufferGeometry[] = [];
  const steel: BufferGeometry[] = [];
  const dark: BufferGeometry[] = [];
  dims.bores.forEach((z, i) => {
    const angle = dims.tdcOffset[i] * RAD;
    const [x, y] = [-Math.sin(angle) * r, Math.cos(angle) * r];
    for (const s of [-1, 1]) {
      const at = z + s * 0.222;
      const heavy = WEIGHTED.has(i * 2 + (s < 0 ? 1 : 0));
      forged.push(Kit.at(Kit.ext(webShape(heavy), 0.17, { bevel: 0.02, curve: 7, round: 1 }), 0, 0, at, 0, 0, angle)); // prettier-ignore
      steel.push(Kit.at(Kit.ring(0.2, 0.252, 0.012, 'z', 24, 0), x, y, z + s * 0.135));
      const side = angle + s * 1.2;
      dark.push(Kit.at(Kit.cyl(0.018, 0.008, 'x', 8, 0), x - Math.sin(side) * (PIN - 0.002), y + Math.cos(side) * (PIN - 0.002), z + s * 0.05, 0, 0, side + Math.PI / 2)); // prettier-ignore
      if (!heavy) continue;
      const under = angle + Math.PI + s * 0.45;
      dark.push(Kit.at(Kit.cyl(0.05, 0.008, 'x', 12, 0), -Math.sin(under) * 0.663, Math.cos(under) * 0.663, at, 0, 0, under + Math.PI / 2)); // prettier-ignore
    }
    steel.push(Kit.at(Kit.cyl(PIN, 0.28, 'z', 24), x, y, z));
  });
  for (const z of dims.mains) {
    steel.push(Kit.at(Kit.cyl(MAIN - 0.002, 0.24, 'z', 22), 0, 0, z));
    dark.push(Kit.at(Kit.cyl(0.02, 0.008, 'y', 8, 0), 0, MAIN - 0.003, z));
  }
  // Snout for the toothed wheels and the pulley, and the flange for the flywheel
  steel.push(Kit.at(Kit.cyl(0.17, 0.72, 'z', 30), 0, 0, 2.24));
  steel.push(Kit.at(Kit.cyl(0.33, 0.2, 'z', 40), 0, 0, -1.99));
  for (const [x, y] of Kit.circle(8, 0.23)) dark.push(Kit.at(Kit.cyl(0.03, 0.004, 'z', 10, 0), x, y, -2.091));
  forged.push(Kit.at(Kit.helicalGear(BALANCE.crank, BALANCE.width, 12, 0.3), 0, 0, BALANCE.z));
  p.mesh('forged', forged, spin);
  p.mesh('steel', steel, spin);
  p.mesh('dark', dark, spin);
  p.anchors.push([0, 0, 1.82], [0, 0, 0], [0, 0, -1.82]);
}

/** Crank web with the throw up: an eye around the crankpin, a waist, and on some the fan of a counterweight. */
function webShape(heavy: boolean): Shape {
  const s = new Shape();
  s.absarc(0, dims.crankR, 0.3, -0.2, Math.PI + 0.2, false);
  s.lineTo(-0.36, 0.05);
  if (!heavy) {
    s.absarc(0, 0, 0.36, Math.PI, 0, false);
    return s;
  }
  s.lineTo(-0.56, -0.26);
  s.absarc(0, 0, 0.665, Math.PI + 0.5, -0.5, false);
  s.lineTo(0.56, -0.26);
  s.lineTo(0.36, 0.05);
  return s;
}
