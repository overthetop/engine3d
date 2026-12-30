import { Group, Vector3 } from 'three';
import { expect, it } from 'vitest';
import type { PartDefinition } from '../../src/modeling/definition';
import * as Kit from '../../src/modeling/kit';
import { Part } from '../../src/modeling/part';

const definition: PartDefinition = {
  id: 'doors',
  subsystem: 'block',
  sides: true,
  explode: { direction: [1, 0, 0], distance: 2, stage: 0.5 },
  pivot: [0, 0, 0],
  view: [0, 0],
  hiddenBy: [],
};

it('the two halves of a part with sides leave to +X and -X, without a tilt', () => {
  const part = new Part(definition, { accent: 0xffffff });
  part.addBank(0, 'steel', Kit.at(Kit.box(1, 1, 1), 3));
  part.addBank(1, 'steel', Kit.at(Kit.box(1, 1, 1), -3));
  part.finish();
  expect(part.banks.map(({ rotation, children }) => [Math.abs(rotation.z), children.length])).toEqual([[0, 1], [0, 1]]); // prettier-ignore
  const reach = (explode: number, x: number) => part.offset(explode, new Vector3(), part.side(x)).toArray();
  expect(reach(0, 3)).toEqual([0, 0, 0]);
  expect(reach(0.5, 3)).toEqual([0, 0, 0]);
  expect(reach(1, 3)).toEqual([2, 0, 0]);
  expect(reach(1, -3)).toEqual([-2, 0, 0]);
});

it('a part without banks or sides stays in one piece', () => {
  const part = new Part({ ...definition, sides: false }, { accent: 0xffffff });
  expect(part.splits).toBe(false);
  expect(part.side(3)).toBe(0);
  expect(part.banks).toEqual([]);
});

it('groups sit at their place, and only hidden ones are left out of a closed engine', () => {
  const part = new Part(definition, { accent: 0xffffff });
  const spin = part.addGroup(1, 2, 3);
  expect(spin.position.toArray()).toEqual([1, 2, 3]);
  expect(spin.parent).toBe(part.content);
  expect(part.hidden).toEqual([]);
  const holder = new Group();
  expect(part.addGroup(0, 0, 0, holder).parent).toBe(holder);
  const inside = part.addHidden(spin);
  expect(inside.parent).toBe(spin);
  expect(part.hidden).toEqual([inside]);
});
