/* Pistons with their pins and rings. Everything here is built around the piston pin. */
import { Path, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { slipper, splitRing } from '../../../motion/piston';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { VTwinMoving } from '../moving';

const R = dims.boreR - 0.003;
/** Distance of the grooves below the crown, and their height. */
const GROOVES = [[0.065, 0.016], [0.11, 0.016], [0.165, 0.032]] as const; // prettier-ignore
export const RING_HEIGHTS = GROOVES.map(([below]) => dims.pinToCrown - below);
/** Below the pin. The lower end is narrow, because the two pistons come close to each other at the bottom. */
const SKIRT = { end: -0.1, tail: -0.215, tailX: 0.445 };

/** Forged pistons, slightly domed, with cutouts for the valves. */
export function pistons(p: Part, moving: VTwinMoving): void {
  const c = dims.pinToCrown;
  const groove = ([below, height]: (typeof GROOVES)[number]): Vec2[] => {
    const [from, to] = [c - below - height / 2, c - below + height / 2];
    return [[R, from], [R - 0.05, from], [R - 0.05, to], [R, to]]; // prettier-ignore
  };
  const crown = Kit.lathe([[0.38, c - 0.215], [R, c - 0.215], ...GROOVES.toReversed().flatMap(groove), [R, c - 0.012], [R - 0.012, c], [0.43, c], [0.42, c - 0.006], [0, c - 0.006]], 56); // prettier-ignore
  const skirt = slipper(new Shape(), R - 0.002, 0.78, [0.22, 0.3]);
  skirt.holes.push(slipper(new Path(), R - 0.05, 0.66, [0.17, 0.2]));
  const cut = (points: readonly { x: number; y: number }[]) => points.map(({ x, y }): Vec2 => [Math.max(-SKIRT.tailX, Math.min(SKIRT.tailX, x)), y]); // prettier-ignore
  const tail = Kit.poly(cut(slipper(new Shape(), R - 0.02, 0.6, [0.3, 0.27]).getPoints(12)));
  tail.holes.push(Kit.rectPath(0.8, 0.44, 0.06));
  const pockets = [-dims.intakeX, dims.exhaustX].map((x) => Kit.at(Kit.cyl(0.16, 0.004, 'y', 28, 0), x, c - 0.0045, 0));
  moving.piston = p.instanced(
    {
      piston: [
        crown,
        Kit.plan(skirt, SKIRT.end, c - 0.21, { bevel: 0.006, curve: 16 }),
        Kit.plan(tail, SKIRT.tail, SKIRT.end + 0.006, { bevel: 0.006 }),
        Kit.at(Kit.cyl(0.46, 0.02, 'y', 36), 0, c - 0.13, 0),
        ...[-1, 1].map((s) => Kit.at(Kit.ring(0.118, 0.185, 0.17, 'z', 28), 0, 0, s * 0.25)),
      ],
      bowl: pockets,
    },
    2,
  );
  p.anchors.push([0.75, 2.05, 0], [-0.75, 2.05, 0]);
}

/** Floating pins, held by a wire clip at each end. */
export function pins(p: Part, moving: VTwinMoving): void {
  moving.pins = p.instanced({
    steel: [Kit.ring(0.06, 0.1175, 0.7, 'z', 28)],
    ringA: [-1, 1].map((s) => Kit.at(Kit.torus(0.108, 0.009, 'z', 26, 6), 0, 0, s * 0.362)),
  }, 2); // prettier-ignore
  p.anchors.push([0.72, 1.75, 0.35], [-0.72, 1.75, 0.35]);
}

/** Two compression rings and a three-piece oil ring for each piston. */
export function rings(p: Part, moving: VTwinMoving): void {
  const r = dims.boreR - 0.0005;
  const ring = (height: number, inner: number) => splitRing(r, inner, 0.03, height, 32);
  moving.rings = {
    compression: p.instanced({ ringA: [ring(0.0145, r - 0.045)] }, 4),
    oil: p.instanced({ ringB: [Kit.at(ring(0.007, r - 0.045), 0, 0.0115, 0), Kit.at(ring(0.007, r - 0.045), 0, -0.0115, 0), Kit.ring(r - 0.046, r - 0.02, 0.014, 'y', 48, 0)] }, 2), // prettier-ignore
  };
  p.anchors.push([0.95, 2.35, 0], [-0.95, 2.35, 0]);
}
