import { Matrix4 } from 'three';
import { RAD } from '../../math';
import { poseChain } from '../../modeling/chain';
import { crankAt } from '../../motion/crank';
import type { Pose } from '../types';
import { CHAIN_Z, dims, loop, TIGHTENER } from './dims';
import type { ShipMoving } from './moving';
import { rollerHeight, valveOpening } from './timing';

/** A whole number, so that nothing jumps when the phase starts again. */
const ROTOR_RATIO = 9;
const CRANK_TEETH = loop.wheels[0].teeth;

/** Sets every moving piece. Nothing is allocated per frame. */
export function createPose(moving: ShipMoving): Pose {
  const m = new Matrix4();
  const { onRod, onPin, onValve, followers } = moving;
  const instances = [...onRod, ...onPin, ...onValve, ...followers.map(({ mesh }) => mesh)];

  const poseCylinder = (phase: number, i: number, z: number) => {
    const { x, y, pin, tilt } = crankAt(dims, phase, i);
    m.makeRotationZ(tilt).setPosition(x, y, z);
    for (const mesh of onRod) mesh.setMatrixAt(i, m);
    m.makeTranslation(0, pin, z);
    for (const mesh of onPin) mesh.setMatrixAt(i, m);
    m.makeTranslation(0, -valveOpening(phase, i) * dims.valveLift, z);
    for (const mesh of onValve) mesh.setMatrixAt(i, m);
    for (const { cam, mesh } of followers) {
      mesh.setMatrixAt(i, m.makeTranslation(dims.camX, dims.camY + rollerHeight(cam, phase, i), z + dims[cam].z));
    }
  };

  return (phase) => {
    const turn = -phase * RAD;
    for (const group of moving.turning) group.rotation.z = turn;
    moving.tightener.rotation.z = (turn * CRANK_TEETH) / TIGHTENER.teeth;
    moving.rotor.rotation.z = turn * ROTOR_RATIO;
    dims.bores.forEach((z, i) => poseCylinder(phase, i, z));
    poseChain(moving.chain, loop, CHAIN_Z, (phase / 360) * CRANK_TEETH);
    for (const mesh of instances) mesh.instanceMatrix.needsUpdate = true;
  };
}
