import type { Shape } from 'three';
import type { ChainLinks, ChainLoop } from '../../../modeling/chain';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';

/** Plate of a toothed chain. At either joint a tooth reaches inward, into a gap of the wheel. */
function plate(pitch: number, teeth: boolean): Shape {
  const h = pitch * 0.3;
  const tooth = (x: number): Vec2[] => [[x - pitch * 0.27, -pitch * 0.08], [x - pitch * 0.1, -h], [x + pitch * 0.1, -h], [x + pitch * 0.27, -pitch * 0.08]]; // prettier-ignore
  const foot: Vec2[] = teeth ? [...tooth(0), ...tooth(pitch)] : [[-pitch * 0.2, -pitch * 0.16], [pitch * 1.2, -pitch * 0.16]]; // prettier-ignore
  return Kit.poly([...foot, [pitch * 1.28, h * 0.5], [pitch * 1.15, h], [pitch * 0.5, h * 0.8], [-pitch * 0.15, h], [-pitch * 0.28, h * 0.5]]); // prettier-ignore
}

/** Links of a toothed chain: stacks of thin plates on pins, with plain plates outside that keep it on the wheels. */
export function toothedLinks(p: Part, { links, pitch }: ChainLoop): ChainLinks {
  const at = (teeth: boolean, places: readonly number[]) => places.map((z) => Kit.at(Kit.ext(plate(pitch, teeth), 0.012, { bevel: 0, curve: 1 }), 0, 0, z)); // prettier-ignore
  const pins = [0, pitch].map((x) => Kit.at(Kit.cyl(0.011, 0.072, 'z', 5, 0), x, 0, 0));
  return {
    inner: p.instanced({ forged: at(true, [-0.019, 0.019]) }, links / 2),
    outer: p.instanced({ satin: [...at(true, [0]), ...at(false, [-0.031, 0.031])], steel: pins }, links / 2),
  };
}
