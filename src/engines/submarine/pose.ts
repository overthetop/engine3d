import { Matrix4 } from 'three';
import { RAD } from '../../math';
import { poseChain } from '../../modeling/chain';
import type { Part } from '../../modeling/part';
import { crankAt } from '../../motion/crank';
import type { Pose } from '../types';
import { dims, lower, upper } from './dims';
import type { SubmarineMoving } from './moving';
import { camAngle, lobe } from './parts/camshafts';
import { loop, SPROCKET_TEETH } from './parts/chain';
import { bore, boreFromAbove } from './shapes';

/** Sets every moving piece. Nothing is allocated per frame, except by the math of the crank. */
export function createPose(
  { wheels, followers, links, tappets }: SubmarineMoving,
  parts: ReadonlyMap<string, Part>,
): Pose {
  const m = new Matrix4();
  const rows = {
    lower: { crank: lower, frames: dims.cylinders.map((_, i) => bore(i)) },
    upper: { crank: upper, frames: dims.cylinders.map((_, i) => boreFromAbove(i)) },
  };
  /** Rods and pistons of one cylinder on one crankshaft, in the frame of that crankshaft. */
  const poseCylinder = (of: 'lower' | 'upper', phase: number, i: number) => {
    const { crank, frames } = rows[of];
    const { x, y, pin, tilt } = crankAt(crank, phase, i);
    for (const follower of followers) {
      if (follower.of !== of) continue;
      if (follower.on === 'rod') m.makeRotationZ(tilt).setPosition(x, y, 0);
      else m.makeTranslation(0, pin, 0);
      follower.mesh.setMatrixAt(i, m.premultiply(frames[i]));
    }
  };

  return (phase, explode) => {
    const turn = { lower: phase * RAD, upper: (phase - dims.lead) * RAD };
    for (const { group, axis, of, rate } of wheels) group.rotation[axis] = turn[of] * rate;
    // The chain moves clockwise for a positive travel, and the upper crankshaft turns the other way
    poseChain(links, loop, dims.chainZ, (-turn.upper * SPROCKET_TEETH) / (Math.PI * 2));
    const shift = parts.get('tappets')?.lateral(explode, 1) ?? 0;
    dims.cylinders.forEach((z, i) => {
      poseCylinder('lower', phase, i);
      poseCylinder('upper', phase, i);
      const height = dims.camY - dims.camBase - dims.camLift * lobe(camAngle(phase, i));
      tappets.setMatrixAt(i * 2, m.makeTranslation(dims.camX + shift, height, z));
      tappets.setMatrixAt(i * 2 + 1, m.makeTranslation(-dims.camX - shift, height, z));
    });
    tappets.instanceMatrix.needsUpdate = true;
    for (const { mesh } of followers) mesh.instanceMatrix.needsUpdate = true;
  };
}
