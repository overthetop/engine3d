import { Color, CylinderGeometry, InstancedMesh, Matrix4, MeshBasicMaterial } from 'three';
import type { Assembly } from '../modeling/assembly';
import type { MotionEffect, MotionState } from './types';

/** Frame of a cylinder: y runs up its bore, from the center of the crankshaft. */
export type BoreFrame = (cylinder: number) => Matrix4;

/** The gas in one cylinder: where it begins and ends along the bore, its color and how bright it is. */
export interface GasColumn {
  bottom: number;
  top: number;
  color: number;
  glow: number;
}

/** Colored gas columns in the cylinders, seen through the glass housing in X-ray. */
export function createGas(
  assembly: Assembly,
  radius: number,
  frames: readonly Matrix4[],
  column: (phase: number, cylinder: number) => GasColumn,
): MotionEffect {
  const housing = assembly.parts.find((part) => part.definition.boreShell);
  const gas = new InstancedMesh(
    new CylinderGeometry(radius, radius, 1, 32),
    new MeshBasicMaterial({ transparent: true, opacity: 0.5, depthWrite: false }),
    frames.length,
  );
  const matrix = new Matrix4();
  const tint = new Color(1, 1, 1);
  frames.forEach((_, i) => gas.setColorAt(i, tint));
  gas.frustumCulled = false;
  gas.visible = false;
  gas.renderOrder = 2;

  const update = ({ phase, explode, running }: MotionState) => {
    gas.visible = running && explode < 0.02 && housing !== undefined && housing.ghost > 0.4;
    if (!gas.visible) return;
    frames.forEach((frame, i) => {
      const { bottom, top, color, glow } = column(phase, i);
      const height = Math.max(0.01, top - bottom);
      gas.setMatrixAt(
        i,
        matrix
          .makeScale(1, height, 1)
          .setPosition(0, bottom + height / 2, 0)
          .premultiply(frame),
      );
      gas.setColorAt(i, tint.set(color).multiplyScalar(glow));
    });
    gas.instanceMatrix.needsUpdate = true;
    if (gas.instanceColor) gas.instanceColor.needsUpdate = true;
  };
  const dispose = () => {
    gas.geometry.dispose();
    gas.material.dispose();
    gas.dispose();
  };
  return { object: gas, update, dispose };
}
