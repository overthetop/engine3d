import { type BufferGeometry, Group } from 'three';
import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims, GEARS } from '../dims';
import type { TankMoving } from '../moving';
import { timingGear } from '../shapes';

/** Where a throw points at phase 0, counterclockwise from +X. */
const throwAngle = (i: number) => (90 - dims.bankDeg + dims.tdcOffset[i]) * RAD;

/** Crankshaft: six throws 120° apart, seven main journals, and the gear that drives the camshafts. */
export function crank(p: Part, moving: TankMoving): void {
  const spin = (moving.crank = new Group());
  p.content.add(spin);
  const webs: BufferGeometry[] = [];
  const steel: BufferGeometry[] = [];
  const dark: BufferGeometry[] = [];
  dims.throws.forEach((z, i) => {
    const angle = throwAngle(i);
    const [x, y] = [Math.cos(angle) * dims.crankR, Math.sin(angle) * dims.crankR];
    for (const s of [-1, 1]) {
      const web = Kit.at(Kit.ext(webShape(), 0.13, { bevel: 0.016, curve: 14 }), 0, 0, z + s * 0.27, 0, 0, angle);
      webs.push(web);
      dark.push(Kit.at(Kit.cyl(0.075, 0.004, 'z', 14, 0), x, y, z + s * 0.336));
    }
    steel.push(
      Kit.at(Kit.cyl(0.24, 0.42, 'z', 36), x, y, z),
      // Rolled fillets beside the crankpin
      ...[-1, 1].map((s) => Kit.at(Kit.ring(0.2, 0.262, 0.012, 'z', 32, 0.003), x, y, z + s * 0.204)),
    );
    for (const side of [-1, 1]) {
      const hole = angle + 1.1 * side;
      dark.push(
        Kit.at(Kit.cyl(0.02, 0.01, 'x', 8, 0), x + Math.cos(hole) * 0.238, y + Math.sin(hole) * 0.238, z + side * 0.1, 0, 0, hole), // prettier-ignore
      );
    }
  });
  for (const z of dims.mains) steel.push(Kit.at(Kit.cyl(0.27, 0.33, 'z', 40), 0, 0, z));
  steel.push(
    Kit.at(Kit.cyl(0.2, 0.75, 'z', 32), 0, 0, 3.52),
    Kit.at(Kit.cyl(0.34, 0.14, 'z', 40), 0, 0, -3.24),
    Kit.at(Kit.cyl(0.2, 0.2, 'z', 32), 0, 0, -3.36),
  );
  for (const [x, y] of Kit.circle(8, 0.27)) dark.push(Kit.at(Kit.cyl(0.028, 0.004, 'z', 10, 0), x, y, -3.312));
  p.mesh('forged', webs, spin);
  p.mesh('steel', steel, spin);
  p.mesh('dark', dark, spin);
  p.mesh('satin', [Kit.at(timingGear(GEARS.crank.r, GEARS.crank.teeth, 0.13, 0.19), 0, 0, GEARS.z[0])], spin);
  p.anchors.push([0, 0, 3], [0, 0, -3]);
}

/** Crank web with its counterweight, throw along +X. */
function webShape() {
  const arc = (cx: number, r: number, from: number, to: number): Vec2[] =>
    Array.from({ length: 15 }, (_, i) => {
      const a = (from + ((to - from) * i) / 14) * RAD;
      return [cx + Math.cos(a) * r, Math.sin(a) * r];
    });
  return Kit.poly([...arc(dims.crankR, 0.31, -80, 80), [0.1, 0.4], ...arc(0, 0.72, 112, 248), [0.1, -0.4]]);
}
