/* Checks that two built gears on parallel shafts mesh. */
import { describe, expect, it } from 'vitest';
import type { Assembly } from '../../src/modeling/assembly';
import type { Vec2 } from '../../src/types';
import { cornersOf, fromAxis } from './measure';

interface Gear {
  part: string;
  center: Vec2;
  teeth: number;
  /** Radius that lies below its teeth and above everything else at that height. */
  root: number;
  /** Number of its moving group, if other gears belong to the same part. */
  group?: number;
}

/** Outline of a gear's teeth at a height, taken from the built geometry. */
function toothOutline(assembly: Assembly, { part, center, root, group }: Gear, z: number): Vec2[] {
  const seen = new Map<string, Vec2>();
  for (const corner of cornersOf(assembly, part, group)) {
    if (Math.abs(corner.z - z) > 1e-4 || fromAxis(corner, center) < root) continue;
    seen.set(`${corner.x.toFixed(5)} ${corner.y.toFixed(5)}`, [corner.x, corner.y]);
  }
  const angle = ([x, y]: Vec2) => Math.atan2(y - center[1], x - center[0]);
  return [...seen.values()].toSorted((a, b) => angle(a) - angle(b));
}

function isInside([x, y]: Vec2, outline: readonly Vec2[]): boolean {
  let inside = false;
  outline.forEach(([ax, ay], i) => {
    const [bx, by] = outline[(i + 1) % outline.length];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
  });
  return inside;
}

export function testGearPair(
  assembly: Assembly,
  /** Corners of a tooth at one height. Without a chamfer it has four. */
  { small, large, z, width, corners = 8 }: { small: Gear; large: Gear; z: number; width: number; corners?: number },
): void {
  const outlines = (height: number) => [small, large].map((gear) => toothOutline(assembly, gear, height));

  describe(`the gears of ${small.part} and ${large.part}`, () => {
    it('have the stated number of teeth', () => {
      assembly.pose(0, 0);
      expect(outlines(z + width / 6).map((outline) => outline.length / corners)).toEqual([small.teeth, large.teeth]);
    });

    it('mesh: teeth reach into the gaps of the other gear, and never into its teeth', () => {
      const [a, b] = [small.center, large.center];
      const distance = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const module = (2 * distance) / (small.teeth + large.teeth);
      for (let phase = 0; phase < 32; phase += 1.7) {
        assembly.pose(phase, 0);
        for (const height of [z - width / 6, z + width / 6]) {
          const [one, two] = outlines(height);
          expect(
            one.filter((point) => isInside(point, two)),
            `${phase}°`,
          ).toEqual([]);
          expect(
            two.filter((point) => isInside(point, one)),
            `${phase}°`,
          ).toEqual([]);
          const reach = Math.max(...one.map((p) => Math.hypot(p[0] - a[0], p[1] - a[1])));
          const other = Math.max(...two.map((p) => Math.hypot(p[0] - b[0], p[1] - b[1])));
          expect(reach + other).toBeGreaterThan(distance + 1.4 * module);
        }
      }
    });
  });
}
