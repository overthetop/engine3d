import { type BufferGeometry, Shape } from 'three';
import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import { GEARS } from '../chain';
import { dims } from '../dims';
import type { M264Moving } from '../moving';

/** Cast crankshaft: outer throws up while the inner ones are down. Four webs carry a large counterweight. */
export function crank(p: Part, moving: M264Moving): void {
  const spin = turning(moving, p.addGroup(), 1);
  const r = dims.crankR;
  const forged: BufferGeometry[] = [];
  const steel: BufferGeometry[] = [];
  const dark: BufferGeometry[] = [];
  dims.bores.forEach((z, i) => {
    const angle = dims.tdcOffset[i] * RAD;
    const [x, y] = [-Math.sin(angle) * r, Math.cos(angle) * r];
    for (const s of [-1, 1]) {
      // One web of each throw has the weight, and one of cylinder 2 carries the gear for the balance shafts instead
      const heavy = s === (i % 2 ? -1 : 1);
      forged.push(Kit.at(Kit.ext(webShape(heavy ? 0.69 : 0.58), 0.17, { bevel: 0.02, curve: 9, round: 2 }), 0, 0, z + s * 0.225, 0, 0, angle)); // prettier-ignore
      steel.push(Kit.at(Kit.ring(0.2, 0.262, 0.012, 'z', 24, 0.003), x, y, z + s * 0.135));
      const side = angle + s * 1.2;
      dark.push(Kit.at(Kit.cyl(0.018, 0.008, 'x', 8, 0), x - Math.sin(side) * 0.237, y + Math.cos(side) * 0.237, z + s * 0.05, 0, 0, side + Math.PI / 2)); // prettier-ignore
      if (!heavy) continue;
      const under = angle + Math.PI + s * 0.45;
      dark.push(Kit.at(Kit.cyl(0.05, 0.008, 'x', 8, 0), -Math.sin(under) * 0.688, Math.cos(under) * 0.688, z + s * 0.225, 0, 0, under + Math.PI / 2)); // prettier-ignore
    }
    steel.push(Kit.at(Kit.cyl(0.239, 0.28, 'z', 24), x, y, z));
  });
  for (const z of dims.mains) {
    steel.push(Kit.at(Kit.cyl(0.26, 0.28, 'z', 24), 0, 0, z));
    dark.push(Kit.at(Kit.cyl(0.02, 0.008, 'y', 8, 0), 0, 0.259, z));
  }
  steel.push(Kit.at(Kit.helicalGear(GEARS.crank, GEARS.width, GEARS.helix, 0.56), 0, 0, GEARS.crankZ));
  // Toothed snout for the sprockets and the pulley, and the flange for the flywheel
  steel.push(Kit.at(Kit.cyl(0.15, 0.8, 'z', 24), 0, 0, 2.28), Kit.at(Kit.cyl(0.22, 0.09, 'z', 24), 0, 0, 1.98));
  steel.push(Kit.at(Kit.cyl(0.33, 0.2, 'z', 32), 0, 0, -2.035));
  for (const [x, y] of Kit.circle(8, 0.23)) dark.push(Kit.at(Kit.cyl(0.03, 0.004, 'z', 8, 0), x, y, -2.136));
  p.mesh('forged', forged, spin);
  p.mesh('steel', steel, spin);
  p.mesh('dark', dark, spin);
  p.anchors.push([0, 0, 1.8], [0, 0, 0], [0, 0, -1.8]);
}

/** Crank web with the throw up: an eye around the crankpin, a waist, and the fan of the counterweight. */
function webShape(r: number): Shape {
  const s = new Shape();
  s.absarc(0, dims.crankR, 0.3, -0.2, Math.PI + 0.2, false);
  s.lineTo(-0.34, 0.05);
  s.lineTo(-r * 0.81, -0.26);
  s.absarc(0, 0, r, Math.PI + 0.5, -0.5, false);
  s.lineTo(r * 0.81, -0.26);
  s.lineTo(0.34, 0.05);
  return s;
}
