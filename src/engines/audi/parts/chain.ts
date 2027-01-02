/* Three chains at the front, with their wheels, guides and tensioners. */
import { chainLinks, sprocket } from '../../../modeling/chain';
import { chainGuide, chainTensioner, guideBolt } from '../../../modeling/chain-guides';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import { BALANCE, PUMP_DRIVE, TIMING } from '../chain';
import type { AudiMoving } from '../moving';
import { camCenter, HALF, type Side, SIDES } from '../shapes';

/** Face of the camshaft adjusters' hollow bolts, which turn in the bearing bridge. */
const HUB_Z = 2.44;

export function timingchain(p: Part, moving: AudiMoving): void {
  moving.timing = chainLinks(p, TIMING.loop, [0], 1);
  p.anchors.push([0.45, 1.8, TIMING.z], [-0.45, 1.8, TIMING.z]);
}

export function balancechain(p: Part, moving: AudiMoving): void {
  moving.balance = chainLinks(p, BALANCE.loop, [0], 1);
  p.anchors.push([-0.5, 0.2, BALANCE.z]);
}

/** Short chain to the oil pump, and the leaf spring with its shoe that holds it. */
export function pumpchain(p: Part, moving: AudiMoving): void {
  moving.pump = chainLinks(p, PUMP_DRIVE.loop, [0], 1);
  const shoe = chainGuide(p, PUMP_DRIVE, [0, 1], 0.2, 0.8);
  p.add('steel', Kit.at(Kit.torus(0.04, 0.01, 'z', 18, 6), ...shoe(0.5, 0.15)));
  p.add('bolt', Kit.at(Kit.cyl(0.028, 0.18, 'z', 10), ...shoe(0.5, 0.15)));
  p.anchors.push([0.12, -0.5, PUMP_DRIVE.z]);
}

/** One sleeve with the wheels of all three chains. The bolt of the vibration damper clamps it to the crankshaft. */
export function crankwheel(p: Part, moving: AudiMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  const wheels = [[TIMING, 0], [BALANCE, 0], [PUMP_DRIVE, 1]] as const; // prettier-ignore
  p.mesh('forged', wheels.map(([{ loop, z }, i]) => Kit.at(sprocket(loop, i, 0.15, false), 0, 0, z)), spin); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.ring(0.148, 0.18, 0.26, 'z', 30), 0, 0, 2.16)], spin);
  p.anchors.push([0, 0.2, TIMING.z]);
}

export const intakeadjuster = (p: Part, moving: AudiMoving): void => adjuster(p, moving, 1);
export const exhaustadjuster = (p: Part, moving: AudiMoving): void => adjuster(p, moving, -1);

/** Oil pressure turns the vanes, and so the camshaft, inside the chain wheel. */
function adjuster(p: Part, moving: AudiMoving, side: Side): void {
  const { z, loop } = TIMING;
  const [x, y] = camCenter(side);
  const spin = turning(moving, p.addGroup(x, y), 0.5);
  p.mesh('forged', [Kit.at(sprocket(loop, side > 0 ? 1 : 2, 0.1, false), 0, 0, z)], spin);
  p.mesh('satin', [
    Kit.at(Kit.lathe([[0.1, 0], [0.4, 0], [0.4, 0.14], [0.385, 0.155], [0.17, 0.155], [0.155, 0.14], [0.1, 0.14]], 36, 'z'), 0, 0, z + 0.03), // prettier-ignore
    Kit.at(Kit.ring(0.1, 0.4, 0.05, 'z', 36), 0, 0, z - 0.04),
  ], spin); // prettier-ignore
  p.mesh(
    'bolt',
    Kit.circle(5, 0.32).map(([dx, dy]) => Kit.at(Kit.hex(0.034, 0.03, 'z'), dx, dy, z + 0.195)),
    spin,
  );
  // Pockets of the housing, seen as ribs around the rim
  p.mesh('forged', Kit.circle(5, 0.402, 0.63).map(([dx, dy]) => Kit.at(Kit.box(0.02, 0.16, 0.12, 0.004), dx, dy, z + 0.1, 0, 0, Math.atan2(dy, dx))), spin); // prettier-ignore
  // Hollow bolt in the middle with the valve that steers the oil
  const [from, to] = [z, HUB_Z];
  p.mesh('steel', [Kit.at(Kit.ring(0.045, 0.095, to - from, 'z', 28), 0, 0, (from + to) / 2)], spin);
  p.mesh('brass', [Kit.at(Kit.cyl(0.044, to - from - 0.02, 'z', 16), 0, 0, (from + to) / 2)], spin);
  p.anchors.push([x, y, z + 0.2]);
}

/** Long rail beside the timing chain, and a short one with guards at its ends between the camshafts. */
export function chainguides(p: Part): void {
  const tight = chainGuide(p, TIMING, [0, 1], 0.08, 0.93);
  guideBolt(p, tight(0.14, 0.1));
  guideBolt(p, tight(0.86, 0.1));
  const top = chainGuide(p, TIMING, [1, 2], 0.2, 0.8);
  // Guards that keep the chain from jumping a tooth
  for (const share of [0.17, 0.83]) p.add('nylon', Kit.at(Kit.box(0.07, 0.09, 0.1, 0.012), ...top(share, 0.075)));
  p.anchors.push(tight(0.5, 0.1), top(0.5, 0.1));
}

/** Rail on the slack side, and the piston with oil pressure and a spring that presses on it. */
export function chaintensioner(p: Part): void {
  const slack = chainGuide(p, TIMING, [2, 0], 0.08, 0.92);
  guideBolt(p, slack(0.12, 0.1));
  chainTensioner(p, slack(0.62, 0.12), [-1, 0.05]);
  p.anchors.push(slack(0.35, 0.1), slack(0.62, 0.3));
}

/** Guides for the chain of the balance shafts, with a small tensioner of its own. */
export function balanceguides(p: Part): void {
  guideBolt(p, chainGuide(p, BALANCE, [1, 2], 0.12, 0.5)(0.3, 0.1));
  guideBolt(p, chainGuide(p, BALANCE, [0, 1], 0.2, 0.8)(0.5, 0.1));
  const side = chainGuide(p, BALANCE, [2, 0], 0.16, 0.84);
  chainTensioner(p, side(0.5, 0.12), [-0.95, -0.3], 0.62);
  p.anchors.push(side(0.5, 0.1));
}

/** Bridge in front of the adjusters. Its two rings hold the front ends of the camshafts and hand them oil. */
export function bearingbridge(p: Part): void {
  const z = 2.405;
  const foot = 2.98;
  const thick = 0.05;
  const bar = Kit.poly(Kit.hull([[-0.4, foot, 0.075], [0.4, foot, 0.075]]).filter((_, i) => i % 3 === 0)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.ext(bar, thick, { bevel: 0.01, curve: 3 }), 0, 0, z));
  for (const side of SIDES) {
    const [x, y] = camCenter(side);
    p.add('diecast', Kit.at(Kit.ring(0.099, 0.155, thick, 'z', 36), x, y, z));
    const [dx, dy] = [side * 0.32 - x, foot - y];
    const long = Math.hypot(dx, dy);
    const [mx, my] = [x + dx * 0.62, y + dy * 0.62];
    p.add('diecast', Kit.at(Kit.box(long * 0.62, 0.13, thick, 0.012), mx, my, z, 0, 0, Math.atan2(dy, dx)));
    p.add('diecast', Kit.at(Kit.box(long * 0.62, 0.03, 0.02, 0.006), mx, my, z + 0.03, 0, 0, Math.atan2(dy, dx)));
  }
  // Feet that reach back to the head between the runs of the chain
  for (const x of [-0.36, 0, 0.36]) {
    p.add('diecast', Kit.at(Kit.cyl(0.055, z - HALF, 'z', 18), x, foot, (z + HALF) / 2));
    p.add('zinc', Kit.at(Kit.hex(0.034, 0.03, 'z'), x, foot, z + 0.04));
  }
  // Oil strainers behind small plugs
  for (const x of [-0.18, 0.18]) p.add('brass', Kit.at(Kit.hex(0.03, 0.02, 'z'), x, foot, z + 0.034));
  p.anchors.push([0, foot, z]);
}
