/* The two toothed chains at the front, with their wheels, rails and tensioner. */
import { sprocket } from '../../../modeling/chain';
import { chainGuide, chainTensioner, guideBolt } from '../../../modeling/chain-guides';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import { PUMP_DRIVE, TIMING } from '../chain';
import type { M264Moving } from '../moving';
import { camCenter, type Side, SIDES, box } from '../shapes';
import { toothedLinks } from './toothed-chain';

/** Face of the adjusters' hollow bolts, behind the solenoids. */
const HUB_Z = 2.46;

export function timingchain(p: Part, moving: M264Moving): void {
  moving.timing = toothedLinks(p, TIMING.loop);
  p.anchors.push([0.45, 1.8, TIMING.z], [-0.45, 1.8, TIMING.z]);
}

/** Short chain to the oil pump. */
export function pumpchain(p: Part, moving: M264Moving): void {
  moving.pump = toothedLinks(p, PUMP_DRIVE.loop);
  p.anchors.push([0.12, -0.5, PUMP_DRIVE.z]);
}

/** Shoe of plastic with a leaf spring, which keeps the short chain tight. */
export function pumpguide(p: Part): void {
  const shoe = chainGuide(p, PUMP_DRIVE, [0, 1], 0.2, 0.8);
  p.add('steel', Kit.at(Kit.torus(0.04, 0.01, 'z', 12, 6), ...shoe(0.5, 0.15)));
  p.add('bolt', Kit.at(Kit.cyl(0.028, 0.18, 'z', 8), ...shoe(0.5, 0.15)));
  p.anchors.push(shoe(0.5, 0.1));
}

/** One sleeve with the wheels of both chains. The bolt of the vibration damper clamps it to the crankshaft. */
export function crankwheel(p: Part, moving: M264Moving): void {
  const spin = turning(moving, p.addGroup(), 1);
  const wheels = [[TIMING, 0], [PUMP_DRIVE, 1]] as const; // prettier-ignore
  p.mesh('forged', wheels.map(([{ loop, z }, i]) => Kit.at(sprocket(loop, i, 0.15, false), 0, 0, z)), spin); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.ring(0.148, 0.18, 0.32, 'z', 18), 0, 0, 2.19)], spin);
  p.anchors.push([0, 0.2, TIMING.z]);
}

export const intakeadjuster = (p: Part, moving: M264Moving): void => adjuster(p, moving, 1);
export const exhaustadjuster = (p: Part, moving: M264Moving): void => adjuster(p, moving, -1);

/** Oil pressure turns the vanes, and so the camshaft, inside the chain wheel. */
function adjuster(p: Part, moving: M264Moving, side: Side): void {
  const { z, loop } = TIMING;
  const [x, y] = camCenter(side);
  const spin = turning(moving, p.addGroup(x, y), 0.5);
  p.mesh('forged', [Kit.at(sprocket(loop, side > 0 ? 1 : 2, 0.1, false), 0, 0, z)], spin);
  p.mesh('satin', [
    Kit.at(Kit.lathe([[0.1, 0], [0.4, 0], [0.4, 0.13], [0.385, 0.145], [0.17, 0.145], [0.155, 0.13], [0.1, 0.13]], 28, 'z'), 0, 0, z + 0.035), // prettier-ignore
    Kit.at(Kit.ring(0.1, 0.4, 0.04, 'z', 28), 0, 0, z - 0.045),
  ], spin); // prettier-ignore
  p.mesh('bolt', Kit.circle(5, 0.32).map(([dx, dy]) => Kit.at(Kit.hex(0.034, 0.03, 'z'), dx, dy, z + 0.19)), spin); // prettier-ignore
  // Pockets of the housing, seen as ribs around the rim
  p.mesh('forged', Kit.circle(5, 0.402, 0.63).map(([dx, dy]) => Kit.at(box(0.02, 0.16, 0.11, 0.004), dx, dy, z + 0.1, 0, 0, Math.atan2(dy, dx))), spin); // prettier-ignore
  // Spring that turns it back to its rest position when the engine stops
  p.mesh('steel', [Kit.at(Kit.torus(0.235, 0.012, 'z', 24, 6), 0, 0, z + 0.192), Kit.at(Kit.torus(0.205, 0.012, 'z', 24, 6), 0, 0, z + 0.192)], spin); // prettier-ignore
  p.anchors.push([x, y, z + 0.2]);
}

/** Hollow bolt that clamps each adjuster to its camshaft. The piston inside steers the oil into its chambers. */
export function centralvalves(p: Part, moving: M264Moving): void {
  const { z } = TIMING;
  for (const side of SIDES) {
    const [x, y] = camCenter(side);
    const spin = turning(moving, p.addGroup(x, y), 0.5);
    p.mesh('steel', [
      Kit.at(Kit.ring(0.045, 0.095, HUB_Z - z, 'z', 12), 0, 0, (z + HUB_Z) / 2),
      Kit.at(Kit.lathe([[0.05, 0], [0.15, 0], [0.155, 0.015], [0.15, 0.04], [0.05, 0.04]], 26, 'z'), 0, 0, HUB_Z - 0.075),
      Kit.at(Kit.cyl(0.05, 0.3, 'z', 8), 0, 0, z - 0.16),
      ...Kit.circle(12, 0.1).map(([dx, dy]) => Kit.at(Kit.cyl(0.014, 0.05, 'z', 6, 0), dx, dy, HUB_Z - 0.015)),
    ], spin); // prettier-ignore
    p.mesh('brass', [Kit.at(Kit.cyl(0.044, HUB_Z - z - 0.02, 'z', 8), 0, 0, (z + HUB_Z) / 2)], spin);
    p.anchors.push([x, y, HUB_Z]);
  }
}

/** Fixed rail beside the tight run of the chain. */
export function guiderail(p: Part): void {
  const tight = chainGuide(p, TIMING, [0, 1], 0.08, 0.8);
  guideBolt(p, tight(0.14, 0.1));
  guideBolt(p, tight(0.74, 0.1));
  p.anchors.push(tight(0.5, 0.1));
}

/** Rail above the run between the camshafts, with guards that keep the chain from jumping a tooth. */
export function toprail(p: Part): void {
  const top = chainGuide(p, TIMING, [1, 2], 0.2, 0.8);
  for (const share of [0.17, 0.83]) p.add('nylon', Kit.at(box(0.07, 0.09, 0.1, 0.012), ...top(share, 0.075)));
  for (const share of [0.35, 0.65]) guideBolt(p, top(share, 0.1));
  p.anchors.push(top(0.5, 0.1));
}

/** Share of the slack run where the tensioner presses. */
const PRESS = 0.42;

/** Rail on the slack side. It hangs on one bolt and is pushed inward by the tensioner. */
export function tensionrail(p: Part): void {
  const slack = chainGuide(p, TIMING, [2, 0], 0.22, 0.92);
  guideBolt(p, slack(0.88, 0.1));
  p.add('steel', Kit.aim(Kit.cyl(0.05, 0.02, 'y', 8), slack(PRESS, 0.122), [-1, 0.12, 0]));
  p.anchors.push(slack(0.6, 0.1));
}

/** Piston with oil pressure and a spring behind it. */
export function chaintensioner(p: Part): void {
  const [a, b] = [TIMING.loop.wheels[2], TIMING.loop.wheels[0]];
  const long = Math.hypot(b.x - a.x, b.y - a.y);
  const [dx, dy] = [(b.x - a.x) / long, (b.y - a.y) / long];
  const reach = a.r + (b.r - a.r) * PRESS + 0.15;
  chainTensioner(p, [a.x + (b.x - a.x) * PRESS + dy * reach, a.y + (b.y - a.y) * PRESS - dx * reach, TIMING.z], [-1, 0.12]); // prettier-ignore
  p.anchors.push([a.x + (b.x - a.x) * PRESS + dy * (reach + 0.15), a.y + (b.y - a.y) * PRESS, TIMING.z]);
}
