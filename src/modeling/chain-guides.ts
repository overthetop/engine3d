/* Rails that keep a chain from swinging, and the tensioner that presses on one of them. */
import type { Vec2, Vec3 } from '../types';
import type { ChainLoop } from './chain';
import * as Kit from './kit';
import type { Part } from './part';

/** Ends of the straight run that lies outside of two wheels, going counterclockwise. */
function runBetween({ wheels }: ChainLoop, i: number, j: number): [Vec2, Vec2] {
  const [a, b] = [wheels[i], wheels[j]];
  const angle = Math.atan2(b.y - a.y, b.x - a.x) - Math.PI / 2 - Math.asin((b.r - a.r) / Math.hypot(b.x - a.x, b.y - a.y)); // prettier-ignore
  const [c, s] = [Math.cos(angle), Math.sin(angle)];
  return [[a.x + c * a.r, a.y + s * a.r], [b.x + c * b.r, b.y + s * b.r]]; // prettier-ignore
}

/**
 * A rail along the outside of the chain, for the shares "from" to "to" of its run from wheel i to wheel j. Returns the
 * place at a share of the run, some distance away from the chain.
 */
export function chainGuide(
  p: Part,
  { loop, z }: { loop: ChainLoop; z: number },
  [i, j]: readonly [number, number],
  from: number,
  to: number,
): (t: number, away: number) => Vec3 {
  const [a, b] = runBetween(loop, i, j);
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const long = Math.hypot(dx, dy);
  const out: Vec2 = [dy / long, -dx / long];
  const at = (t: number, away: number): Vec3 => [a[0] + dx * t + out[0] * away, a[1] + dy * t + out[1] * away, z];
  const line = (away: number) => Array.from({ length: 9 }, (_, k) => at(from + ((to - from) * k) / 8, away));
  const face = (): Vec3 => [out[0], out[1], 0];
  p.add('nylon', Kit.bar(line(0.05), 0.085, 0.034, face));
  p.add('alu', Kit.bar(line(0.092), 0.07, 0.05, face));
  return at;
}

/** Bolt that a rail hangs on. */
export function guideBolt(p: Part, [x, y, z]: Vec3): void {
  p.add('bolt', Kit.at(Kit.cyl(0.03, 0.2, 'z', 12), x, y, z - 0.06), Kit.at(Kit.hex(0.05, 0.04, 'z'), x, y, z + 0.06));
}

/** A piston with oil pressure and a spring behind it presses on the rail. */
export function chainTensioner(p: Part, [x, y, z]: Vec3, [dx, dy]: Vec2, scale = 1): void {
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.aim(g.scale(scale, scale, scale), [x, y, z], [dx, dy, 0]);
  p.add('steel', put(Kit.at(Kit.cyl(0.05, 0.12, 'y', 16), 0, 0.04, 0)));
  p.add('diecast', put(Kit.at(Kit.cyl(0.085, 0.2, 'y', 20), 0, 0.17, 0)), put(Kit.at(Kit.box(0.3, 0.08, 0.12, 0.012), 0, 0.2, -0.04))); // prettier-ignore
  p.add('bolt', put(Kit.at(Kit.hex(0.07, 0.05), 0, 0.29, 0)));
  for (const s of [-1, 1]) p.add('bolt', put(Kit.at(Kit.hex(0.035, 0.04, 'z'), s * 0.12, 0.2, 0.04)));
}
