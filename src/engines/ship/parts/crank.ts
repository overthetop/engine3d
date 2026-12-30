import { type BufferGeometry, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { RAD } from '../../../math';
import { chainDims, dims } from '../dims';
import type { ShipMoving } from '../moving';

const JOURNAL = 0.235;
const PIN = 0.225;

/** Semi-built crankshaft: throws shrunk onto the main journals, a thrust collar and the chain wheel at the rear. */
export function crank(p: Part, moving: ShipMoving): void {
  const spin = (moving.crank = p.addGroup());
  const inside = p.addHidden(spin);
  const throws: BufferGeometry[] = [];
  const journals: BufferGeometry[] = [];
  const forged: BufferGeometry[] = [];
  const steel: BufferGeometry[] = [];
  const dark: BufferGeometry[] = [];
  for (const z of dims.mains) journals.push(Kit.at(Kit.cyl(JOURNAL, 0.24, 'z', 40), 0, 0, z));
  dims.bores.forEach((z, i) => {
    const turn = (g: BufferGeometry) => Kit.at(g.rotateZ(dims.tdcOffset[i] * RAD), 0, 0, z);
    for (const s of [-1, 1]) {
      throws.push(turn(Kit.at(Kit.ext(web(), 0.128, { bevel: 0.016, curve: 16 }), 0, 0, s * 0.161)));
      journals.push(turn(Kit.at(Kit.ring(JOURNAL, 0.262, 0.006, 'z', 32), 0, 0, s * 0.227))); // edge of the shrink fit
      dark.push(turn(Kit.at(Kit.cyl(0.05, 0.004, 'z', 14, 0), 0, 0.42, s * 0.226)));
    }
    journals.push(turn(Kit.at(Kit.cyl(PIN, 0.2, 'z', 40), 0, dims.crankR, 0)));
    dark.push(turn(Kit.at(Kit.cyl(0.02, 0.004, 'y', 10, 0), 0, dims.crankR + PIN, 0)));
  });
  steel.push(
    Kit.at(Kit.cyl(0.24, 0.6, 'z', 40), 0, 0, -2.44),
    Kit.at(Kit.cyl(0.44, 0.1, 'z', 56), 0, 0, -2.64), // thrust collar
    Kit.at(Kit.cyl(0.24, 0.3, 'z', 40), 0, 0, -2.8),
    Kit.at(Kit.cyl(0.4, 0.07, 'z', 48), 0, 0, -2.95), // flange for the turning wheel
    Kit.at(Kit.cyl(0.2, 0.36, 'z', 32), 0, 0, 2.3),
    Kit.at(Kit.cyl(0.3, 0.07, 'z', 40), 0, 0, 2.46),
  );
  forged.push(Kit.at(Kit.cyl(0.36, 0.13, 'z', 40), 0, 0, chainDims.z)); // hub of the chain wheel
  // The front end carries the damper against axial vibration and a flange for a shaft generator
  forged.push(Kit.at(Kit.ring(0.19, 0.37, 0.09, 'z', 40), 0, 0, 2.36));
  dark.push(...Kit.circle(10, 0.245).map(([x, y]) => Kit.at(Kit.cyl(0.024, 0.006, 'z', 10, 0), x, y, 2.496)));
  p.mesh('forged', throws, inside);
  p.mesh('steel', journals, inside);
  p.mesh('forged', forged, spin);
  p.mesh('steel', steel, spin);
  p.mesh('dark', dark, spin);
  dims.mains.forEach((z) => p.anchors.push([0, 0, z]));
}

/** One arm of a throw. The pin is on +Y. */
function web(): Shape {
  const s = new Shape();
  const [small, large] = [0.29, 0.4];
  const lean = Math.asin((large - small) / dims.crankR); // the sides touch both circles
  s.absarc(0, dims.crankR, small, lean, Math.PI - lean, false);
  s.absarc(0, 0, large, Math.PI - lean, Math.PI * 2 + lean, false);
  return s;
}
