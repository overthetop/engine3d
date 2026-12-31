import { chainLinks, type ChainLoop, sprocket } from '../../../modeling/chain';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { BALANCE, PUMP_DRIVE, TIMING } from '../chain';
import type { AudiMoving } from '../moving';

/** Three chains, their wheels and guides, and an adjuster that can turn each camshaft against its wheel. */
export function chain(p: Part, moving: AudiMoving): void {
  moving.timingWheels = [];
  const wheel = (loop: ChainLoop, i: number, z: number, inner: number, ratio: number) => {
    const { x, y } = loop.wheels[i];
    const spin = p.addGroup(x, y);
    p.mesh('forged', [Kit.at(sprocket(loop, i, inner, false), 0, 0, z)], spin);
    moving.timingWheels.push({ spin, ratio });
    return spin;
  };
  const crank = wheel(TIMING.loop, 0, TIMING.z, 0.15, 1);
  p.mesh('forged', [Kit.at(sprocket(BALANCE.loop, 0, 0.15, false), 0, 0, BALANCE.z), Kit.at(sprocket(PUMP_DRIVE.loop, 1, 0.15, false), 0, 0, PUMP_DRIVE.z)], crank); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.ring(0.148, 0.18, 0.26, 'z', 30), 0, 0, 2.16)], crank);
  for (const i of [1, 2]) adjuster(p, wheel(TIMING.loop, i, TIMING.z, 0.1, 0.5));
  // The gear of the balancer idler sits behind its chain wheel
  wheel(BALANCE.loop, 1, BALANCE.z, 0.1, 2);
  const balancer = wheel(BALANCE.loop, 2, BALANCE.z, 0.07, 2);
  p.mesh('bolt', [Kit.at(Kit.hex(0.065, 0.05, 'z'), 0, 0, BALANCE.z + 0.03)], balancer);
  p.mesh('satin', [Kit.at(Kit.cyl(0.12, 0.03, 'z', 24), 0, 0, BALANCE.z)], balancer);
  moving.chains = {
    timing: chainLinks(p, TIMING.loop, [0]),
    balance: chainLinks(p, BALANCE.loop, [0], 1),
    pump: chainLinks(p, PUMP_DRIVE.loop, [0], 1),
  };
  guides(p);
  p.anchors.push([0, 0.2, TIMING.z], [0.5, 3.587, 2.36], [-0.5, 3.587, 2.36], [-0.84, 1.06, 2.1]);
}

/** Adjuster: oil pressure turns the vanes, and so the camshaft, inside the chain wheel. */
function adjuster(p: Part, spin: ReturnType<Part['addGroup']>): void {
  const z = TIMING.z;
  p.mesh('satin', [
    Kit.at(Kit.lathe([[0.1, 0], [0.4, 0], [0.4, 0.14], [0.385, 0.155], [0.17, 0.155], [0.155, 0.14], [0.1, 0.14]], 36, 'z'), 0, 0, z + 0.03), // prettier-ignore
    Kit.at(Kit.ring(0.1, 0.4, 0.05, 'z', 36), 0, 0, z - 0.04),
  ], spin); // prettier-ignore
  p.mesh(
    'bolt',
    Kit.circle(5, 0.32).map(([x, y]) => Kit.at(Kit.hex(0.034, 0.03, 'z'), x, y, z + 0.195)),
    spin,
  );
  // Pockets of the housing, seen as ribs around the rim
  p.mesh('forged', Kit.circle(5, 0.402, 0.63).map(([x, y]) => Kit.at(Kit.box(0.02, 0.16, 0.12, 0.004), x, y, z + 0.1, 0, 0, Math.atan2(y, x))), spin); // prettier-ignore
  // Hollow bolt in the middle with the valve that steers the oil
  p.mesh('steel', [Kit.at(Kit.ring(0.045, 0.095, 0.2, 'z', 24), 0, 0, z + 0.1)], spin);
  p.mesh('brass', [Kit.at(Kit.cyl(0.044, 0.18, 'z', 16), 0, 0, z + 0.1)], spin);
}

/** A straight or bowed rail along the outside of a chain, from wheel a to wheel b. */
function rail(
  p: Part,
  z: number,
  a: Vec2,
  b: Vec2,
  from: number,
  to: number,
  bow = 0,
): (t: number, away: number) => Vec3 {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const long = Math.hypot(dx, dy);
  const out: Vec2 = [dy / long, -dx / long];
  const at = (t: number, away: number): Vec3 => {
    const off = away - bow * 4 * (t - from) * (to - t);
    return [a[0] + dx * t + out[0] * off, a[1] + dy * t + out[1] * off, z];
  };
  const line = (away: number) => Array.from({ length: 9 }, (_, i) => at(from + ((to - from) * i) / 8, away));
  p.add('nylon', Kit.bar(line(0.05), 0.085, 0.034, () => [out[0], out[1], 0])); // prettier-ignore
  p.add(
    'alu',
    Kit.bar(line(0.092), 0.07, 0.05, () => [out[0], out[1], 0]),
  );
  return at;
}

function guides(p: Part): void {
  /** Ends of the straight run that lies outside of two wheels, going counterclockwise. */
  const run = ({ wheels }: ChainLoop, i: number, j: number): [Vec2, Vec2] => {
    const [a, b] = [wheels[i], wheels[j]];
    const angle = Math.atan2(b.y - a.y, b.x - a.x) - Math.PI / 2 - Math.asin((b.r - a.r) / Math.hypot(b.x - a.x, b.y - a.y)); // prettier-ignore
    const [c, s] = [Math.cos(angle), Math.sin(angle)];
    return [[a.x + c * a.r, a.y + s * a.r], [b.x + c * b.r, b.y + s * b.r]]; // prettier-ignore
  };
  const bolt = ([x, y, z]: Vec3) => p.add('bolt', Kit.at(Kit.cyl(0.03, 0.2, 'z', 12), x, y, z - 0.06), Kit.at(Kit.hex(0.05, 0.04, 'z'), x, y, z + 0.06)); // prettier-ignore
  const tight = rail(p, TIMING.z, ...run(TIMING.loop, 0, 1), 0.08, 0.93);
  bolt(tight(0.14, 0.1));
  bolt(tight(0.86, 0.1));
  const slack = rail(p, TIMING.z, ...run(TIMING.loop, 2, 0), 0.08, 0.92);
  bolt(slack(0.12, 0.1));
  rail(p, TIMING.z, ...run(TIMING.loop, 1, 2), 0.2, 0.8);
  tensioner(p, slack(0.62, 0.12), [-1, 0.05]);
  // The chain of the balance shafts has guides of its own
  bolt(rail(p, BALANCE.z, ...run(BALANCE.loop, 1, 2), 0.12, 0.5)(0.3, 0.1));
  bolt(rail(p, BALANCE.z, ...run(BALANCE.loop, 0, 1), 0.2, 0.8)(0.5, 0.1));
  const side = rail(p, BALANCE.z, ...run(BALANCE.loop, 2, 0), 0.16, 0.84);
  tensioner(p, side(0.5, 0.12), [-0.95, -0.3], 0.62);
  // A leaf spring holds the chain of the oil pump
  const pump = rail(p, PUMP_DRIVE.z, ...run(PUMP_DRIVE.loop, 0, 1), 0.2, 0.8);
  p.add('steel', Kit.at(Kit.torus(0.04, 0.01, 'z', 18, 6), ...pump(0.5, 0.15)));
  p.add('bolt', Kit.at(Kit.cyl(0.028, 0.18, 'z', 10), ...pump(0.5, 0.15)));
}

/** A piston with oil pressure and a spring behind it presses on the rail. */
function tensioner(p: Part, [x, y, z]: Vec3, [dx, dy]: Vec2, scale = 1): void {
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.aim(g.scale(scale, scale, scale), [x, y, z], [dx, dy, 0]);
  p.add('steel', put(Kit.at(Kit.cyl(0.05, 0.12, 'y', 16), 0, 0.04, 0)));
  p.add('diecast', put(Kit.at(Kit.cyl(0.085, 0.2, 'y', 20), 0, 0.17, 0)), put(Kit.at(Kit.box(0.3, 0.08, 0.12, 0.012), 0, 0.2, -0.04))); // prettier-ignore
  p.add('bolt', put(Kit.at(Kit.hex(0.07, 0.05), 0, 0.29, 0)));
  for (const s of [-1, 1]) p.add('bolt', put(Kit.at(Kit.hex(0.035, 0.04, 'z'), s * 0.12, 0.2, 0.04)));
}
