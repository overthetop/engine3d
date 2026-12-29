/* Sampled at every degree of the 720° cycle. Lengths in units of 100 mm, stated here on purpose. */
import { Vector3 } from 'three';
import { expect, it } from 'vitest';
import diesel from '../../src/engines/diesel';
import { copies, build, madeOf, matrixAt, movingGroups, peaks, radiusAt } from './measure';

const ROD = 1.5;
const DECK = 2.47;
const PIN_TO_CROWN = 0.455;
const CAM_BASE = 0.095;

const assembly = build(diesel);
const [pistons] = copies(assembly, 'pistons');
const [rods] = copies(assembly, 'rods');
const [intake, exhaust] = copies(assembly, 'valves');
const pinHeight = (cylinder: number) => matrixAt(pistons, cylinder).elements[13];
const everyDegree = (check: (phase: number) => void) => {
  for (let phase = 0; phase < 720; phase++) {
    assembly.pose(phase, 0);
    check(phase);
  }
};

it('the piston crowns clear the head, and the valves clear the pistons', () => {
  let crown = Infinity;
  let valve = Infinity;
  everyDegree(() => {
    for (let c = 0; c < 4; c++) {
      const top = pinHeight(c) + PIN_TO_CROWN;
      crown = Math.min(crown, DECK - top);
      for (const valves of [intake, exhaust]) valve = Math.min(valve, matrixAt(valves, c * 2).elements[13] - top);
    }
  });
  expect(crown).toBeGreaterThan(0);
  expect(valve).toBeGreaterThan(0);
});

it('the rods stay joined to crankpins and piston pins', () => {
  const end = new Vector3();
  everyDegree(() => {
    for (let c = 0; c < 4; c++) {
      end.set(0, ROD, 0).applyMatrix4(matrixAt(rods, c));
      expect(Math.abs(end.x)).toBeLessThan(1e-5);
      expect(Math.abs(end.y - pinHeight(c))).toBeLessThan(1e-5);
    }
  });
});

it('the pistons reach the top in pairs, half a turn apart', () => {
  const heights = [0, 1, 2, 3].map((): number[] => []);
  everyDegree(() => heights.forEach((list, c) => list.push(pinHeight(c))));
  expect(heights.map(peaks)).toEqual([
    [0, 360],
    [180, 540],
    [180, 540],
    [0, 360],
  ]);
});

it('the cam lobes match the valve lift', () => {
  const lobes = madeOf(assembly, 'cams', 'lobe');
  const spins = movingGroups(assembly, 'cams');
  const closed = Math.max(...Array.from({ length: 48 }, (_, i) => (assembly.pose(i * 15, 0), height(intake))));
  function height(valves: typeof intake) {
    return matrixAt(valves, 1).elements[13];
  }
  let error = 0;
  for (let phase = 0; phase < 720; phase += 5) {
    assembly.pose(phase, 0);
    [intake, exhaust].forEach((valves, k) => {
      const down = -Math.PI / 2 - spins[k].rotation.z;
      const radius = radiusAt(lobes[k], down, 1.5 - 0.17, 0.046);
      error = Math.max(error, Math.abs(radius - CAM_BASE - (closed - height(valves)) / 2));
    });
  }
  expect(error).toBeLessThan(0.001);
});
