import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { LEAD_Z, LEADS, PHASES } from '../layout';
import { bar, boltsUp } from '../shapes';

const HEIGHT = 1.7;

/** Copper bars that carry the three phases to the motor, through the sensors that measure them. */
export function busbars(p: Part): void {
  PHASES.forEach((x, i) => {
    const lead = LEADS[i];
    const points: Vec3[] = [
      [x, HEIGHT, 0.5],
      [x, HEIGHT, 0.7],
      [x + (lead - x) * 0.15, HEIGHT, 0.74],
      [lead + (x - lead) * 0.15, HEIGHT, 0.84],
      [lead, HEIGHT, 0.88],
      [lead, HEIGHT - 0.01, LEAD_Z - 0.01],
      [lead, HEIGHT - 0.05, LEAD_Z + 0.015],
      [lead, 1.02, LEAD_Z + 0.015],
    ];
    const face = (k: number): Vec3 => (k < 5 ? [0, 1, 0] : k === 5 ? [0, 1, 1] : [0, 0, 1]);
    p.add('copper', bar(points, 0.17, 0.034, face));
    // Coated where the bars pass the metal of the housing
    p.add('orange', Kit.at(Kit.box(0.2, 0.26, 0.06, 0.012), lead, 1.4, LEAD_Z + 0.015));
    // Ring of the current sensor
    const frame = Kit.rect(0.36, 0.26, 0.03, x, HEIGHT);
    frame.holes.push(Kit.rectPath(0.19, 0.05, 0.01, x, HEIGHT));
    p.add('black', Kit.at(Kit.ext(frame, 0.1, { bevel: 0.01 }), 0, 0, 0.65));
    p.add('pcb', Kit.at(Kit.box(0.1, 0.02, 0.07, 0.002), x, HEIGHT + 0.14, 0.65));
  });
  p.add(
    'zinc',
    boltsUp(
      PHASES.map((x) => [x, 0.52]),
      HEIGHT + 0.017,
      0.036,
    ),
  );
  p.add('black', Kit.at(Kit.box(1.5, 0.05, 0.06, 0.01), 0, HEIGHT - 0.14, 0.65));
  p.anchors.push([0, HEIGHT, 0.8], [0, 1.4, LEAD_Z]);
}
