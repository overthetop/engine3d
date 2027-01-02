import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { BmwMoving } from '../moving';

/** Teeth and radius of the ring that the starter turns. */
export const RING_GEAR = { teeth: 120, r: 1.2, z: -3.14 };

const at = (g: BufferGeometry, z: number) => Kit.at(g, 0, 0, z);

/** Dual-mass flywheel: two discs with long arc springs between them. */
export function flywheel(p: Part, moving: BmwMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  // First mass, bolted to the crankshaft, with a groove for the long arc springs
  p.mesh('forged', [at(Kit.lathe([[0.12, -0.06], [0.7, -0.06], [0.74, -0.12], [1.08, -0.12], [1.12, -0.08], [1.12, 0.07], [0.72, 0.07], [0.68, 0.03], [0.4, 0.03], [0.38, 0.09], [0.12, 0.09], [0.12, -0.06]], 60, 'z'), -3.12)], spin); // prettier-ignore
  p.mesh('steel', [at(Kit.gear(RING_GEAR.r, RING_GEAR.teeth, 0.09, { bore: 1.118, depth: 0.04, bevel: 0.004 }), RING_GEAR.z)], spin); // prettier-ignore
  // Second mass, which can twist against the first, and the small bearing for the shaft of the gearbox
  p.mesh('satin', [at(Kit.lathe([[0.3, -0.05], [1.04, -0.05], [1.06, -0.03], [1.06, 0.04], [0.3, 0.04], [0.3, -0.05]], 60, 'z'), -3.3)], spin); // prettier-ignore
  p.mesh('polish', [at(Kit.ring(0.6, 0.98, 0.006, 'z', 60, 0), -3.352)], spin);
  p.mesh('steel', [at(Kit.ring(0.075, 0.16, 0.1, 'z', 24), -3.16)], spin);
  p.mesh(
    'bolt',
    Kit.circle(8, 0.23).flatMap(([x, y]) => Kit.boltAt(0.045, 0.06, x, y, -3.18, -Math.PI / 2)),
    spin,
  );
  p.mesh(
    'steel',
    Kit.circle(3, 1.0, 0.2).map(([x, y]) => Kit.at(Kit.cyl(0.035, 0.08, 'z', 12), x, y, -3.37)),
    spin,
  );
  p.anchors.push([0, 0, -3.1]);
}

/** Clutch: disc with its hub and springs, pressure plate, diaphragm spring and cover. */
export function clutch(p: Part, moving: BmwMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  // Hub that slides on the shaft of the gearbox, and the springs that soften the grip
  p.mesh('forged', [at(Kit.ring(0.1, 0.17, 0.16, 'z', 28), -3.4), at(Kit.ring(0.17, 0.5, 0.02, 'z', 40), -3.4)], spin);
  p.mesh('satin', [at(Kit.ring(0.48, 0.64, 0.012, 'z', 40, 0), -3.4)], spin);
  p.mesh('steel', Kit.circle(4, 0.34, 0.4).map(([x, y]) => Kit.at(Kit.coil(0.045, 0.012, 0.17, 5, 40, 5), x, y, -3.4, 0, 0, Math.atan2(y, x))), spin); // prettier-ignore
  p.mesh('friction', [at(Kit.ring(0.62, 0.96, 0.08, 'z', 48), -3.39)], spin);
  p.mesh('steel', [at(Kit.ring(0.6, 0.98, 0.09, 'z', 48), -3.475)], spin);
  // Pressed cover with a window between each pair of rivets
  const cover = Kit.poly(Kit.circle(60, 1.02));
  Kit.hole(cover, 0, 0, 0.6);
  for (const [x, y] of Kit.circle(9, 0.81)) Kit.hole(cover, x, y, 0.075);
  p.mesh('zinc', [at(Kit.ext(cover, 0.035, { bevel: 0.01, curve: 12 }), -3.56)], spin);
  p.mesh('zinc', [at(Kit.ring(0.99, 1.04, 0.24, 'z', 60), -3.45)], spin);
  // Fingers of the diaphragm spring
  const spring = Array.from({ length: 18 }, (_, i) => {
    const leaf = Kit.ext(Kit.poly([[0.2, -0.026], [0.64, -0.095], [0.64, 0.095], [0.2, 0.026]]), 0.022, { bevel: 0 }); // prettier-ignore
    return at(Kit.at(leaf, 0, 0, 0, 0, -0.13).rotateZ((i / 18) * Math.PI * 2), -3.535);
  });
  p.mesh('satin', spring, spin);
  const bolts = Kit.circle(9, 0.93, 0.35).flatMap(([x, y]) => Kit.boltAt(0.03, 0.04, x, y, -3.577, -Math.PI / 2));
  p.mesh('bolt', bolts, spin);
  p.anchors.push([0, 0.9, -3.5]);
}
