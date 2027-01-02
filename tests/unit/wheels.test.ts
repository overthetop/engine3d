import { Group } from 'three';
import { expect, it } from 'vitest';
import { turning, turnWheels, type Wheel } from '../../src/motion/wheels';

it('wheels turn with their own ratio around their own axis', () => {
  const moving = {} as { wheels: Wheel[] }; // as the builders of an engine find it
  const crank = turning(moving, new Group(), 1);
  const fan = turning(moving, new Group(), -2.5, 'y');
  turnWheels(moving.wheels, 0.4);
  expect(crank.rotation.toArray().slice(0, 3)).toEqual([0, 0, 0.4]);
  expect(fan.rotation.toArray().slice(0, 3)).toEqual([0, -1, 0]);
});
