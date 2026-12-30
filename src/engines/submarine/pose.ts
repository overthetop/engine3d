import { type InstancedMesh, Matrix4 } from 'three';
import { RAD } from '../../math';
import type { Part, PartInstances } from '../../modeling/part';
import { crankAt } from '../../motion/four-stroke';
import type { Pose } from '../types';
import { dims, lower, upper } from './dims';
import type { SubmarineMoving } from './moving';
import { camAngle, CHAIN_RADIUS, lobe } from './parts/camshafts';
import { bore, boreFromAbove } from './shapes';

/** Turns of the driven gears for one of the crankshaft. */
const BLOWER_RATIO = dims.blowerGear.teeth / dims.blowerGear.drivenTeeth;
const PUMP_RATIO = dims.pumpGear.teeth / dims.pumpGear.drivenTeeth;

/** Sets every moving piece. Nothing is allocated per frame, except by the math of crank and chain. */
export function createPose(moving: SubmarineMoving, parts: ReadonlyMap<string, Part>): Pose {
  const m = new Matrix4();
  const frames = {
    lower: dims.cylinders.map((_, i) => bore(i)),
    upper: dims.cylinders.map((_, i) => boreFromAbove(i)),
  };
  const { chain, links, rods, upperRods, pistons, upperPistons, tappets, rotors, waterPumps, shafts, camshafts } =
    moving;
  const instances: PartInstances[] = [...links, rods, upperRods, pistons, upperPistons, tappets];

  const poseWheels = (turn: number, behind: number) => {
    moving.crank.rotation.z = moving.coupling.rotation.z = moving.armature.rotation.z = -turn;
    moving.upperCrank.rotation.z = behind;
    shafts[0].rotation.y = turn;
    shafts[1].rotation.y = behind;
    for (const shaft of camshafts) shaft.rotation.z = behind;
    rotors[0].rotation.z = -behind * BLOWER_RATIO;
    rotors[1].rotation.z = behind * BLOWER_RATIO;
    for (const pump of [...waterPumps, moving.oilPump]) pump.rotation.z = turn * PUMP_RATIO;
    for (let i = 0; i < chain.links; i++) {
      const [x, y, angle] = chain.at(behind * CHAIN_RADIUS + (i * chain.length) / chain.links);
      links[i % 2].setMatrixAt(i >> 1, m.makeRotationZ(angle).setPosition(x, y, dims.chainZ));
    }
  };

  /** Rod and piston of one cylinder on one crankshaft, in the frame of that crankshaft. */
  const poseRow = (
    crank: typeof lower,
    frame: Matrix4,
    phase: number,
    i: number,
    rod: InstancedMesh,
    piston: InstancedMesh,
  ) => {
    const { x, y, pin, tilt } = crankAt(crank, phase, i);
    rod.setMatrixAt(i, m.makeRotationZ(tilt).setPosition(x, y, 0).premultiply(frame));
    piston.setMatrixAt(i, m.makeTranslation(0, pin, 0).premultiply(frame));
  };

  return (phase, explode) => {
    poseWheels(phase * RAD, (phase - dims.lead) * RAD);
    const shift = parts.get('camshafts')?.lateral(explode, 1) ?? 0;
    dims.cylinders.forEach((z, i) => {
      poseRow(lower, frames.lower[i], phase, i, rods, pistons);
      poseRow(upper, frames.upper[i], phase, i, upperRods, upperPistons);
      const height = dims.camY - dims.camBase - dims.camLift * lobe(camAngle(phase, i));
      tappets.setMatrixAt(i * 2, m.makeTranslation(dims.camX + shift, height, z));
      tappets.setMatrixAt(i * 2 + 1, m.makeTranslation(-dims.camX - shift, height, z));
    });
    for (const mesh of instances) mesh.instanceMatrix.needsUpdate = true;
  };
}
