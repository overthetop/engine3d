import { Matrix4 } from 'three';
import { RAD } from '../../math';
import type { Part, PartInstances } from '../../modeling/part';
import { crankAt, valveLift } from '../../motion/four-stroke';
import type { Pose } from '../types';
import type { TankPart } from './catalog';
import { dims } from './dims';
import type { TankMoving } from './moving';
import { bankOf, bore, CYLINDERS, sideOf } from './shapes';

/** Underside of the closed valves. */
export const VALVE_SEAT_Y = dims.headY + 0.006;
/** The springs stand on the head, and are this long while the valve is closed. */
export const SPRING = { y: 2.86, length: 0.27 };

const RING_HEIGHTS = [0.075, 0.135, 0.205].map((below) => dims.pinToCrown - below);
const TURBO_RATIO = 9;

/** Sets every moving piece. Nothing is allocated per frame, except by the math of the crank. */
export function createPose(moving: TankMoving, parts: ReadonlyMap<string, Part>): Pose {
  const m = new Matrix4();
  const frame = new Matrix4();
  const { piston, rods, rings, valves } = moving;
  const instances: PartInstances[] = [piston, rods, rings.compression, rings.oil, ...Object.values(valves)];

  /** Frame of a cylinder for a part that travels with its bank. */
  const frameFor = (id: TankPart, cylinder: number, explode: number) =>
    bore(cylinder, parts.get(id)?.lateral(explode, 1), frame);

  const posePiston = (phase: number, explode: number, cylinder: number) => {
    const { x, y, pin, tilt } = crankAt(dims, phase, cylinder);
    frameFor('rods', cylinder, explode);
    rods.setMatrixAt(cylinder, m.makeRotationZ(tilt).setPosition(x, y, 0).premultiply(frame));
    frameFor('pistons', cylinder, explode);
    piston.setMatrixAt(cylinder, m.makeTranslation(0, pin, 0).premultiply(frame));
    frameFor('rings', cylinder, explode);
    const spread = 1 + 0.3 * explode;
    for (let i = 0; i < 3; i++) {
      const height = pin + RING_HEIGHTS[i] + (1 - i) * 0.05 * explode;
      m.makeScale(spread, 1, spread).setPosition(0, height, 0).premultiply(frame);
      if (i < 2) rings.compression.setMatrixAt(cylinder * 2 + i, m);
      else rings.oil.setMatrixAt(cylinder, m);
    }
  };

  const poseValves = (phase: number, explode: number, cylinder: number) => {
    const outward = sideOf(bankOf(cylinder));
    frameFor('valves', cylinder, explode);
    for (const exhaust of [0, 1]) {
      const drop = valveLift(dims, phase, cylinder, !exhaust) * dims.valveLift;
      const x = (exhaust ? outward : -outward) * dims.valveX;
      for (const s of [0, 1]) {
        const z = (s ? 1 : -1) * dims.valveZ;
        const i = cylinder * 2 + s;
        m.makeTranslation(x, VALVE_SEAT_Y - drop, z).premultiply(frame);
        (exhaust ? valves.exhaust : valves.intake).setMatrixAt(i, m);
        m.makeTranslation(x, dims.bucketY - drop, z).premultiply(frame);
        valves.bucket.setMatrixAt(i + exhaust * 24, m);
        m.makeScale(1, (SPRING.length - drop) / SPRING.length, 1).setPosition(x, SPRING.y, z);
        valves.spring.setMatrixAt(i + exhaust * 24, m.premultiply(frame));
      }
    }
  };

  const wheels = [...moving.gears, ...moving.cams, ...moving.pumps, moving.injection];

  return (phase, explode) => {
    const turn = phase * RAD;
    for (const spin of [moving.crank, moving.damper, moving.flywheel]) spin.rotation.z = -turn;
    for (const { spin, ratio } of wheels) spin.rotation.z = turn * ratio;
    for (const wheel of moving.turbos) wheel.rotation.x = turn * TURBO_RATIO;
    for (const cylinder of CYLINDERS) {
      posePiston(phase, explode, cylinder);
      poseValves(phase, explode, cylinder);
    }
    for (const mesh of instances) mesh.instanceMatrix.needsUpdate = true;
  };
}
