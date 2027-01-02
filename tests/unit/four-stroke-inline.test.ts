import { Matrix4, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import type { PartDefinition } from '../../src/modeling/definition';
import * as Kit from '../../src/modeling/kit';
import { Part, type PartInstances } from '../../src/modeling/part';
import { valveLift } from '../../src/motion/four-stroke';
import { type Finger, type InlineLayout, inlinePose, lobeOutline } from '../../src/motion/four-stroke-inline';

const dims = {
  crankR: 0.4, rodL: 1.4, tdcOffset: [0, 360], boreR: 0.4, headY: 2, pinToCrown: 0.3, bores: [0.5, -0.5], valveLift: 0.1,
  evoDeg: 130, evcDeg: 370, ivoDeg: 350, ivcDeg: 590,
}; // prettier-ignore
const INSIDE: Finger = { pivot: [-0.36, 1.05], roller: [0.2, 0.02], rollerR: 0.09 };
const OUTSIDE: Finger = { pivot: [0.36, 1.05], roller: [-0.2, 0.02], rollerR: 0.09 };
const centerAbove = ({ pivot, roller, rollerR }: Finger): [number, number] => [pivot[0] + roller[0], pivot[1] + roller[1] + rollerR + 0.15]; // prettier-ignore

describe.each([
  ['inside', INSIDE],
  ['outside', OUTSIDE],
])('a finger that turns %s of the stem', (_, finger) => {
  const [cx, cy] = centerAbove(finger);

  it('has a round cam if the valve never opens', () => {
    for (const [x, y] of lobeOutline(finger, [cx, cy], 1, 24, () => 0)) expect(Math.hypot(x, y)).toBeCloseTo(0.15, 5);
  });

  it.each([1, -1] as const)('is pressed down by the lobe as far as the valve opens, turning %i', (way) => {
    const liftAt = (phase: number) => valveLift(dims, phase, 0, true) * dims.valveLift;
    const outline = lobeOutline(finger, [cx, cy], way, 720, liftAt);
    for (const phase of [0, 400, 470, 540, 650]) {
      // The roller's middle after the finger's tip, at the stem, went down by the lift
      const lift = liftAt(phase);
      const down = finger.pivot[0] < 0 ? -Math.asin(lift / 0.36) : Math.asin(lift / 0.36);
      const roller = new Vector3(...finger.roller, 0).applyAxisAngle(new Vector3(0, 0, 1), down);
      const turn = (-way * phase * Math.PI) / 360;
      const gap = Math.min(
        ...outline.map(([x, y]) => {
          const p = new Vector3(x, y, 0).applyAxisAngle(new Vector3(0, 0, 1), turn);
          return Math.hypot(p.x + cx - finger.pivot[0] - roller.x, p.y + cy - finger.pivot[1] - roller.y);
        }),
      );
      expect(gap).toBeCloseTo(finger.rollerR, 3);
    }
  });
});

describe('inlinePose', () => {
  const definition: PartDefinition = { id: 'valves', subsystem: 'topend', explode: { direction: [0, 1, 0], distance: 1, stage: 0 }, pivot: [0, 0, 0], view: [0, 0], hiddenBy: [] }; // prettier-ignore
  const part = new Part(definition, { accent: 0 });
  const pieces = (count: number) => part.instanced('satin', [Kit.box(0.1, 0.1, 0.1)], count);
  const seat = (x: number, z: number) => new Matrix4().makeTranslation(x, 2, z);
  const layout: InlineLayout = {
    dims,
    finger: OUTSIDE,
    spring: { y: 0.5, length: 0.4 },
    ringHeights: [0.2, 0.15, 0.1],
    seats: [0.2, -0.2].map((x) => dims.bores.map((z) => [seat(x, z - 0.1), seat(x, z + 0.1)])),
  };
  const piston = pieces(2);
  const rod = pieces(2);
  const together = pieces(8);
  const apart = [pieces(4), pieces(4)] as const;
  const [springs, fingers] = [pieces(8), pieces(8)];
  const rings = { compression: pieces(4), oil: pieces(2) };
  const pose = inlinePose(layout, { onPin: [piston], onRod: [rod], rings, onValve: [together, apart], springs, fingers }); // prettier-ignore
  const at = (mesh: PartInstances, i: number, point = new Vector3()) => {
    const matrix = new Matrix4();
    mesh.getMatrixAt(i, matrix);
    return point.applyMatrix4(matrix);
  };

  it('puts every piston above its own crankpin at top dead center', () => {
    pose(0, 0);
    expect(at(piston, 0).toArray()).toEqual([0, expect.closeTo(1.8), 0.5]);
    expect(at(rod, 1).toArray()).toEqual([expect.closeTo(0), expect.closeTo(0.4), -0.5]);
    pose(180, 0);
    expect(at(piston, 1).y).toBeCloseTo(1);
  });

  it('moves valves alike, whether they are one set of pieces or two', () => {
    pose(470, 0);
    for (let i = 0; i < 8; i++) expect(at(together, i)).toEqual(at(apart[i < 4 ? 0 : 1], i % 4));
  });

  it('opens the intake valves, pressed by their fingers and against their springs', () => {
    pose(470, 0); // the intake of the first cylinder is fully open
    expect(at(together, 0).y).toBeCloseTo(1.9);
    expect(at(together, 4).y).toBeCloseTo(2);
    expect(at(springs, 0, new Vector3(0, 0.4, 0)).y).toBeCloseTo(2.8);
    expect(at(springs, 4, new Vector3(0, 0.4, 0)).y).toBeCloseTo(2.9);
    expect(at(fingers, 1, new Vector3(-0.36, 0, 0)).y).toBeCloseTo(2.95);
  });
});
