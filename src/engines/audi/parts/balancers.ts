import { Shape } from 'three';
import { sprocket } from '../../../modeling/chain';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import { BALANCE, BALANCER, GEAR, GEAR_TURN } from '../chain';
import type { AudiMoving } from '../moving';
import { HALF } from '../shapes';

/** Middles of the two long weights, front and rear. */
const WEIGHTS = [1.0, -1.0];
const SHAFTS = [BALANCER.exhaust, BALANCER.intake] as const;

/** Two shafts with off-center weights, at twice the speed of the crankshaft and against each other. */
export function balancers(p: Part, moving: AudiMoving): void {
  const [driven, geared] = SHAFTS.map(([x, y], i) => {
    const spin = turning(moving, p.addGroup(x, y), i ? -2 : 2);
    // At top dead center the pistons pull upward the most, so the weights hang down
    p.mesh('forged', WEIGHTS.map((z) => Kit.at(Kit.ext(weight(), 1.1, { bevel: 0.03, curve: 12, round: 2 }), 0, 0, z)), spin); // prettier-ignore
    p.mesh('forged', [Kit.at(Kit.cyl(0.085, 3.5, 'z', 20), 0, 0, 0)], spin);
    const front = i ? GEAR.z : BALANCE.z;
    p.mesh(
      'steel',
      [0, 1.72, -1.74].map((z) => Kit.at(Kit.cyl(0.15, z ? 0.2 : 0.3, 'z', 30), 0, 0, z)),
      spin,
    );
    p.mesh('steel', [Kit.at(Kit.cyl(0.075, front - 1.7, 'z', 20), 0, 0, (front + 1.8) / 2)], spin);
    p.anchors.push([x, y, 1]);
    return spin;
  });
  // The chain drives the shaft on the exhaust side directly
  p.mesh('forged', [Kit.at(sprocket(BALANCE.loop, 2, 0.07, false), 0, 0, BALANCE.z)], driven);
  p.mesh('bolt', [Kit.at(Kit.hex(0.065, 0.05, 'z'), 0, 0, BALANCE.z + 0.03)], driven);
  p.mesh('satin', [Kit.at(Kit.cyl(0.12, 0.03, 'z', 24), 0, 0, BALANCE.z)], driven);
  // The idler takes the drive for the other one, and its gear turns that shaft the other way
  const { x, y } = BALANCE.loop.wheels[1];
  const gear = (helix: number) => Kit.helicalGear(GEAR, 0.075, helix, 0.07);
  p.mesh('satin', [Kit.at(gear(20), 0, 0, GEAR.z, 0, 0, GEAR_TURN)], geared);
  p.mesh('bolt', [Kit.at(Kit.hex(0.06, 0.04, 'z'), 0, 0, GEAR.z + 0.055)], geared);
  const idler = turning(moving, p.addGroup(x, y), 2);
  p.mesh('forged', [Kit.at(sprocket(BALANCE.loop, 1, 0.1, false), 0, 0, BALANCE.z)], idler);
  p.mesh('satin', [Kit.at(gear(-20), 0, 0, GEAR.z)], idler);
  p.mesh('steel', [Kit.at(Kit.ring(0.065, 0.1, 0.16, 'z', 24), 0, 0, 2.0)], idler);
  p.add('bolt', Kit.at(Kit.cyl(0.06, 0.24, 'z', 18), x, y, 2.0), Kit.at(Kit.hex(0.085, 0.05, 'z'), x, y, 2.125));
  p.add('iron', Kit.at(Kit.cyl(0.11, 0.03, 'z', 20), x, y, HALF + 0.01));
}

/** Two needle bearings and one plain bearing for each balance shaft. */
export function balancebearings(p: Part): void {
  for (const [x, y] of SHAFTS) {
    for (const z of [0, -1.74]) {
      p.add('steel', Kit.circle(14, 0.168).map(([dx, dy]) => Kit.at(Kit.cyl(0.016, 0.17, 'z', 5, 0), x + dx, y + dy, z))); // prettier-ignore
      p.add(
        'nylon',
        [-1, 1].map((s) => Kit.at(Kit.ring(0.155, 0.182, 0.025, 'z', 24, 0), x, y, z + s * 0.095)),
      );
      p.add('satin', Kit.at(Kit.ring(0.186, 0.212, 0.2, 'z', 36), x, y, z));
    }
    p.add('bronze', Kit.at(Kit.ring(0.152, 0.212, 0.18, 'z', 36), x, y, 1.72));
    p.anchors.push([x, y, 1.72], [x, y, -1.74]);
  }
}

/** Half a cylinder below the axis, with a slim back. */
function weight(): Shape {
  const s = new Shape();
  s.absarc(0, 0, BALANCER.r + 0.035, Math.PI + 0.12, -0.12, false);
  s.lineTo(0.1, 0.03);
  s.absarc(0, 0, 0.1, 0.3, Math.PI - 0.3, false);
  s.lineTo(-0.1, 0.03);
  return s;
}
