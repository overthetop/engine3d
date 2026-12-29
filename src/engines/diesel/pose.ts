import { Matrix4 } from 'three';
import { RAD } from '../../math';
import type { PartInstances } from '../../modeling/part';
import { crankAt, valveLift } from '../../motion/four-stroke';
import type { Pose } from '../types';
import { dims } from './dims';
import type { DieselMoving } from './moving';

/** Underside of the open valves' heads, when closed. */
export const VALVE_SEAT_Y = dims.headY + 0.004;

const RING_HEIGHTS = [0.363, 0.291, 0.208]; // above the piston pin
const SPRING_LENGTH = 0.26;
const ROCKER_LENGTH = 0.28;
const PIVOT_Y = 3.309;

/** Sets every moving piece. Nothing is allocated per frame. */
export function createPose(moving: DieselMoving): Pose {
  const m = new Matrix4();
  const mirror = new Matrix4().makeRotationY(Math.PI);
  const { piston, rods, rings, valves } = moving;
  const instances: PartInstances[] = [piston, rods, rings.compression, rings.oil, ...Object.values(valves)];

  const poseValves = (phase: number, cylinder: number, z: number, side: 1 | -1) => {
    const intake = side > 0;
    const drop = valveLift(dims, phase, cylinder, intake) * dims.valveLift;
    const x = side * dims.valveX;
    const pivotX = side * dims.pivotX;
    for (const s of [0, 1]) {
      const zz = z + (s ? 1 : -1) * dims.valveZ;
      const i = cylinder * 2 + s;
      const j = i + (intake ? 0 : 8);
      (intake ? valves.intake : valves.exhaust).setMatrixAt(i, m.makeTranslation(x, VALVE_SEAT_Y - drop, zz));
      valves.spring.setMatrixAt(j, m.makeScale(1, (SPRING_LENGTH - drop) / SPRING_LENGTH, 1).setPosition(x, 2.934, zz));
      m.makeRotationZ(Math.asin(drop / ROCKER_LENGTH));
      if (!intake) m.premultiply(mirror);
      m.setPosition(pivotX, PIVOT_Y, zz);
      valves.arm.setMatrixAt(j, m);
      valves.roller.setMatrixAt(j, m);
      valves.lash.setMatrixAt(j, m.makeTranslation(pivotX, PIVOT_Y, zz));
    }
  };

  const poseCylinder = (phase: number, explode: number, cylinder: number, z: number) => {
    const { x, y, pin, tilt } = crankAt(dims, phase, cylinder);
    piston.setMatrixAt(cylinder, m.makeTranslation(0, pin, z));
    rods.setMatrixAt(cylinder, m.makeRotationZ(tilt).setPosition(x, y, z));
    const spread = 1 + 0.3 * explode;
    for (let i = 0; i < 3; i++) {
      m.makeScale(spread, 1, spread).setPosition(0, pin + RING_HEIGHTS[i] + (1 - i) * 0.05 * explode, z);
      if (i < 2) rings.compression.setMatrixAt(cylinder * 2 + i, m);
      else rings.oil.setMatrixAt(cylinder, m);
    }
    poseValves(phase, cylinder, z, 1);
    poseValves(phase, cylinder, z, -1);
  };

  return (phase, explode) => {
    const turn = phase * RAD;
    moving.crank.rotation.z = moving.flywheel.rotation.z = -turn;
    for (const { spin, ratio } of moving.cams) spin.rotation.z = turn * ratio;
    for (const { spin, ratio } of moving.accessory) spin.rotation.z = turn * ratio;
    for (const { spin, ratio } of moving.timing) spin.rotation.z = turn * ratio;
    for (const wheel of moving.turbo) wheel.rotation.x = turn * 9;
    moving.belt.texture.offset.x = (turn * 0.2 * moving.belt.scale) % 1;
    moving.liners.position.y = 0.22 * explode;
    for (let i = 0; i < dims.bores.length; i++) poseCylinder(phase, explode, i, dims.bores[i]);
    for (const mesh of instances) mesh.instanceMatrix.needsUpdate = true;
  };
}
