import { Matrix4 } from 'three';
import { RAD } from '../../math';
import { crankAt } from '../../motion/four-stroke';
import type { Pose } from '../types';
import { chainDims, dims } from './dims';
import type { ShipMoving } from './moving';
import { chainJoint, rollerHeight, valveOpening } from './timing';

/** A whole number, so that nothing jumps when the phase starts again. */
const ROTOR_RATIO = 9;

/** Sets every moving piece. Nothing is allocated per frame. */
export function createPose(moving: ShipMoving): Pose {
  const m = new Matrix4();
  const { rods, crossheads, pistons, valves, rollers, chain } = moving;
  const instances = [rods, crossheads, pistons, valves, rollers.exhaustCam, rollers.fuelCam, chain.inner, chain.outer];
  const from = { x: 0, y: 0 };
  const to = { x: 0, y: 0 };

  const poseCylinder = (phase: number, i: number, z: number) => {
    const { x, y, pin, tilt } = crankAt(dims, phase, i);
    rods.setMatrixAt(i, m.makeRotationZ(tilt).setPosition(x, y, z));
    crossheads.setMatrixAt(i, m.makeTranslation(0, pin, z));
    pistons.setMatrixAt(i, m);
    valves.setMatrixAt(i, m.makeTranslation(0, -valveOpening(phase, i) * dims.valveLift, z));
    for (const cam of ['exhaustCam', 'fuelCam'] as const) {
      const height = dims.camY + rollerHeight(cam, phase, i);
      rollers[cam].setMatrixAt(i, m.makeTranslation(dims.camX, height, z + dims[cam].z));
    }
  };

  const poseChain = (phase: number) => {
    const travel = (phase / 360) * chainDims.teeth;
    chainJoint(travel, from);
    for (let i = 0; i < chainDims.links; i++) {
      chainJoint(travel + i + 1, to);
      m.makeRotationZ(Math.atan2(to.y - from.y, to.x - from.x)).setPosition(from.x, from.y, chainDims.z);
      (i % 2 ? chain.outer : chain.inner).setMatrixAt(i >> 1, m);
      from.x = to.x;
      from.y = to.y;
    }
  };

  return (phase) => {
    const turn = -phase * RAD;
    moving.crank.rotation.z = moving.wheel.rotation.z = moving.camshaft.rotation.z = turn;
    for (const wheel of moving.chainWheels) wheel.rotation.z = turn;
    moving.rotor.rotation.z = turn * ROTOR_RATIO;
    dims.bores.forEach((z, i) => poseCylinder(phase, i, z));
    poseChain(phase);
    for (const mesh of instances) mesh.instanceMatrix.needsUpdate = true;
  };
}
