import { type BufferGeometry, Group, Matrix4, Vector3 } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Finish } from '../../../modeling/finishes';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import type { SubmarineMoving } from '../moving';
import { boltRing, mesh } from '../shapes';

const AT = [0.42, 0.16] as const;
const BODY_Z = 4.74;

/** The scroll of a pump, with its shaft along Z and its outlet pointing up on the outer side. */
function scroll(side: 1 | -1): BufferGeometry {
  const upright = new Matrix4().makeBasis(new Vector3(0, 0, 1), new Vector3(1, 0, 0), new Vector3(0, 1, 0));
  const g = Kit.volute(0.1, 0.045, 0.085, 0.16, 40, 14).applyMatrix4(upright);
  return side === 1 ? g : g.rotateY(Math.PI);
}

/** Two centrifugal pumps on the gear case: fresh water for the engine on +X, sea water for the coolers on -X. */
export function waterpumps(p: Part, moving: SubmarineMoving): void {
  const pump = (side: 1 | -1, body: Finish): Group => {
    const [x, y] = [side * AT[0], AT[1]];
    const at = (g: BufferGeometry, z: number, dx = 0, dy = 0) => Kit.at(g, x + dx, y + dy, z);
    p.add(body, at(scroll(side), BODY_Z));
    p.add(body, at(Kit.lathe([[0, -0.07], [0.17, -0.07], [0.19, -0.05], [0.19, 0.05], [0.16, 0.075], [0.1, 0.085], [0.085, 0.12], [0.085, 0.2], [0, 0.2]], 36, 'z'), BODY_Z)); // prettier-ignore
    p.add('aluDark', at(Kit.lathe([[0.06, 0], [0.125, 0], [0.125, 0.025], [0.09, 0.04], [0.085, 0.1], [0.14, 0.13], [0.06, 0.13], [0.06, 0]], 32, 'z'), 4.54)); // prettier-ignore
    p.add(
      'bolt',
      ...boltRing(6, 0.108, [x, y, 4.565], 1, 0.012),
      ...boltRing(10, 0.172, [x, y, BODY_Z + 0.055], 1, 0.012),
    );
    // Suction bend from below, and the flange of the outlet
    const [bend, reach]: [Vec3[], number] = [
      [[x, y, BODY_Z + 0.19], [x, y, BODY_Z + 0.29], [x, y - 0.07, BODY_Z + 0.38], [x, y - 0.2, BODY_Z + 0.4], [x, y - 0.42, BODY_Z + 0.4]], // prettier-ignore
      0.085,
    ];
    p.add(body, Kit.tube(bend, 0.07, 26, 18));
    p.add('satin', at(Kit.ring(0.06, 0.125, 0.025, 'z', 28), BODY_Z + 0.205), at(Kit.ring(0.05, 0.12, 0.03, 'y', 28), BODY_Z + 0.4, 0, -0.42)); // prettier-ignore
    p.add('bolt', ...boltRing(6, 0.1, [x, y, BODY_Z + 0.217], 1, 0.011));
    const outlet = 0.1 + 0.085 * 0.85;
    p.add('satin', at(Kit.ring(0.055, 0.13, 0.03, 'y', 28), BODY_Z, side * outlet, 0.17));
    p.add(body, Kit.tube([[x + side * outlet, y + 0.16, BODY_Z], [x + side * outlet, y + 0.4, BODY_Z], [x + side * (outlet + 0.03), y + 0.52, BODY_Z], [x + side * (outlet + 0.14), y + 0.6, BODY_Z], [x + side * (outlet + 0.24), y + 0.61, BODY_Z]], reach - 0.012, 26, 18)); // prettier-ignore
    p.add('satin', at(Kit.ring(0.055, 0.125, 0.03, 'x', 28), BODY_Z, side * (outlet + 0.25), 0.61));
    // Drain cock and gland
    p.add(
      'brass',
      at(Kit.cyl(0.016, 0.06, 'y', 10), BODY_Z, 0, -0.2),
      at(Kit.box(0.07, 0.014, 0.014, 0.002), BODY_Z, 0, -0.235),
    );
    const spin = new Group();
    spin.position.set(x, y, 0);
    p.content.add(spin);
    const { teeth, drivenR, drivenTeeth } = dims.pumpGear;
    const toward = (Math.atan2(AT[1], side * AT[0]) * 180) / Math.PI;
    const turn = mesh(teeth, toward, drivenTeeth, toward + 180);
    p.mesh('satin', [Kit.at(Kit.gear(drivenR, drivenTeeth, 0.08, { bore: 0.03, depth: 0.03 }), 0, 0, dims.frontZ, 0, 0, turn)], spin); // prettier-ignore
    p.mesh('steel', [Kit.at(Kit.cyl(0.035, 0.46, 'z', 20), 0, 0, 4.48)], spin);
    p.anchors.push([x, y, BODY_Z]);
    return spin;
  };
  moving.waterPumps = [pump(1, 'pan'), pump(-1, 'bronze')];
}
