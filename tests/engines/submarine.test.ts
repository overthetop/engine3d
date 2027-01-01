/* Sampled at every degree of the turn. Lengths in units of 500 mm, angles in degrees, stated here on purpose. */
import { Vector3 } from 'three';
import { expect, it } from 'vitest';
import submarine from '../../src/engines/submarine';
import { rotorOutline } from '../../src/engines/submarine/shapes';
import { build, copies, madeOf, matrixAt, movingGroups, peaks, radiusAt } from './measure';

const TOP = 3.88;
/** Half the stroke of 10 in. */
const CRANK = 0.254;
/** The lower rods are 4 in longer. */
const RODS = { lower: 1.4232, upper: 1.22 };
const PIN_TO_CROWN = 0.335;
const SKIRT = 0.25;
const EXHAUST_PORT = [1.5042, 1.5877] as const;
const AIR_PORT = [2.5152, 2.579] as const;
const FIRING_ORDER = [1, 8, 7, 3, 5, 9, 4, 2, 10, 6];
const CAM = { x: 0.56, y: 3.3 };

const assembly = build(submarine);
const [lowerPistons] = copies(assembly, 'pistons');
const [upperPistons] = copies(assembly, 'upperpistons');
const [lowerRods] = copies(assembly, 'rods');
const [upperRods] = copies(assembly, 'upperrods');
const [lowerCrank] = movingGroups(assembly, 'crank');
const [upperCrank] = movingGroups(assembly, 'uppercrank');
const crowns = (c: number) =>
  [
    matrixAt(lowerPistons, c).elements[13] + PIN_TO_CROWN,
    matrixAt(upperPistons, c).elements[13] - PIN_TO_CROWN,
  ] as const;
const cylinders = Array.from({ length: 10 }, (_, c) => c);
const degrees = Array.from({ length: 360 }, (_, phase) => phase);
const everyDegree = (check: (phase: number, cylinder: number) => void) => {
  for (const phase of degrees) {
    assembly.pose(phase, 0);
    for (const c of cylinders) check(phase, c);
  }
};
const turn = (radians: number) => Math.round((((radians * 180) / Math.PI) % 360) + 360) % 360;

it('the two pistons of a cylinder come close, but never touch', () => {
  let gap = Infinity;
  everyDegree((_, c) => {
    const [below, above] = crowns(c);
    gap = Math.min(gap, above - below);
  });
  expect(gap).toBeGreaterThan(0.03);
  expect(gap).toBeLessThan(0.1);
});

it('the skirts clear both crankshafts', () => {
  const reach = (part: string, from: number, to: number) => {
    const point = new Vector3();
    let radius = 0;
    for (const mesh of assembly.part(part)?.meshes ?? []) {
      if (!mesh.parent || !movingGroups(assembly, part).includes(mesh.parent)) continue;
      const position = mesh.geometry.getAttribute('position');
      for (let i = 0; i < position.count; i++) {
        point.fromBufferAttribute(position, i);
        if (point.z > from && point.z < to) radius = Math.max(radius, Math.hypot(point.x, point.y));
      }
    }
    return radius;
  };
  let below = Infinity;
  let above = Infinity;
  everyDegree((_, c) => {
    below = Math.min(below, crowns(c)[0] - PIN_TO_CROWN - SKIRT);
    above = Math.min(above, TOP - crowns(c)[1] - PIN_TO_CROWN - SKIRT);
  });
  expect(below).toBeGreaterThan(reach('crank', -2, 4.1));
  expect(above).toBeGreaterThan(reach('uppercrank', -2, 4.1));
});

it('the rods stay joined to both crankshafts and all pistons', () => {
  const pin = new Vector3();
  const small = new Vector3();
  let error = 0;
  everyDegree((_, c) => {
    for (const [rods, pistons, crank, height, length] of [
      [lowerRods, lowerPistons, lowerCrank, 0, RODS.lower],
      [upperRods, upperPistons, upperCrank, TOP, RODS.upper],
    ] as const) {
      pin.setFromMatrixPosition(matrixAt(rods, c));
      small.set(0, length, 0).applyMatrix4(matrixAt(rods, c));
      const piston = new Vector3().setFromMatrixPosition(matrixAt(pistons, c));
      error = Math.max(error, small.distanceTo(piston), Math.abs(Math.hypot(pin.x, pin.y - height) - CRANK));
      // The throw of the crankshaft is where the rod is: its direction, seen from the turning shaft, never changes
      const throwAngle = Math.atan2(pin.y - height, pin.x) - crank.rotation.z;
      const built = ((height ? -90 - 36 * order(c) : 90 + 36 * order(c)) * Math.PI) / 180;
      error = Math.max(error, 1 - Math.cos(throwAngle - built));
    }
  });
  expect(error).toBeLessThan(1e-5);
});

const order = (cylinder: number) => FIRING_ORDER.indexOf(cylinder + 1);

it('the cylinders fire 36° apart in the order of the data sheet, and the lower crankshaft leads by 12°', () => {
  const heights = cylinders.map((): [number[], number[]] => [[], []]);
  everyDegree((_, c) => {
    const [below, above] = crowns(c);
    heights[c][0].push(below);
    heights[c][1].push(TOP - above);
  });
  expect(heights.map(([below]) => peaks(below))).toEqual(cylinders.map((c) => [36 * order(c)]));
  expect(heights.map(([, above]) => peaks(above))).toEqual(cylinders.map((c) => [36 * order(c) + 12]));
});

it('the exhaust ports open first and close first', () => {
  const open = { exhaust: [] as number[], air: [] as number[] };
  for (const phase of degrees) {
    assembly.pose(phase, 0);
    const [below, above] = crowns(0);
    if (below < EXHAUST_PORT[1]) open.exhaust.push(phase);
    if (above > AIR_PORT[0]) open.air.push(phase);
  }
  // The first and last whole degree with an open port, which are at most one degree inside the timing
  const inside = (list: number[], opens: number, closes: number) => {
    expect(opens + 1 - list[0]).toBeGreaterThanOrEqual(0);
    expect(opens + 1 - list[0]).toBeLessThanOrEqual(1);
    expect((list.at(-1) ?? 0) + 1 - closes).toBeGreaterThanOrEqual(0);
    expect((list.at(-1) ?? 0) + 1 - closes).toBeLessThanOrEqual(1);
  };
  inside(open.exhaust, 128, 232);
  inside(open.air, 146, 238);
});

it('the ports are fully open at the ends of the strokes', () => {
  assembly.pose(180, 0);
  expect(crowns(0)[0]).toBeCloseTo(EXHAUST_PORT[0], 3);
  assembly.pose(192, 0);
  expect(crowns(0)[1]).toBeCloseTo(AIR_PORT[1], 3);
});

it('the vertical drive makes the crankshafts turn against each other at the same speed', () => {
  const [lowerShaft] = movingGroups(assembly, 'lowershaft');
  const [upperShaft] = movingGroups(assembly, 'uppershaft');
  for (const phase of [0, 50, 200]) {
    assembly.pose(phase, 0);
    expect(turn(lowerCrank.rotation.z)).toBe((360 - phase) % 360);
    expect(turn(upperCrank.rotation.z)).toBe((phase + 348) % 360);
    // 50 teeth on a crankshaft drive 20 on the shaft
    expect(turn(lowerShaft.rotation.y)).toBe((phase * 2.5) % 360);
    expect(turn(upperShaft.rotation.y)).toBe((phase * 2.5 + 330) % 360);
  }
});

it('the tappets follow the cams, which peak just before the crowns meet', () => {
  const lobes = madeOf(assembly, 'camshafts', 'lobe');
  const [tappets] = copies(assembly, 'tappets');
  let error = 0;
  const heights = cylinders.map((): number[] => []);
  everyDegree((phase, c) => {
    const drop = CAM.y - matrixAt(tappets, c * 2).elements[13];
    heights[c].push(drop);
    if (phase % 5) return;
    lobes.forEach((lobe, side) => {
      const [x, y, z] = new Vector3().setFromMatrixPosition(matrixAt(tappets, c * 2 + side)).toArray();
      const radius = radiusAt(lobe, -Math.PI / 2 - (lobe.parent?.rotation.z ?? 0), z, 0.036);
      error = Math.max(error, Math.abs(radius - (CAM.y - y)), Math.abs(Math.abs(x) - CAM.x));
    });
  });
  expect(error).toBeLessThan(0.001);
  // The crowns meet 6° after the lower dead center
  expect(heights.map(peaks)).toEqual(cylinders.map((c) => [(36 * order(c) + 6 - 8 + 360) % 360]));
});

/** Distance of a point from an outline, negative inside. */
function outside(x: number, y: number, outline: readonly (readonly [number, number])[]): number {
  let nearest = Infinity;
  let inside = false;
  outline.forEach(([ax, ay], i) => {
    const [bx, by] = outline[(i + 1) % outline.length];
    const t = Math.min(
      1,
      Math.max(0, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)),
    );
    nearest = Math.min(nearest, Math.hypot(ax + t * (bx - ax) - x, ay + t * (by - ay) - y));
    if (ay > y !== by > y && x < ax + ((y - ay) / (by - ay)) * (bx - ax)) inside = !inside;
  });
  return inside ? -nearest : nearest;
}

it('the blower rotors mesh without touching', () => {
  const [driven, idle] = movingGroups(assembly, 'rotors');
  const distance = driven.position.y - idle.position.y;
  // Both are built with a lobe pointing up
  const outline = rotorOutline().map(([x, y]) => [-y, x] as const);
  let least = Infinity;
  for (let phase = 0; phase < 60; phase++) {
    assembly.pose(phase, 0);
    const a = driven.rotation.z - idle.rotation.z;
    const back = new Vector3(0, distance).applyAxisAngle(new Vector3(0, 0, 1), -idle.rotation.z);
    // The points of one rotor, seen from the other
    for (const [x, y] of outline) {
      const px = x * Math.cos(a) - y * Math.sin(a) + back.x;
      const py = x * Math.sin(a) + y * Math.cos(a) + back.y;
      least = Math.min(least, outside(px, py, outline));
    }
  }
  expect(least).toBeGreaterThan(0);
  expect(least).toBeLessThan(0.02);
});

it('the timing chain is closed, with equal links', () => {
  const [inner, outer] = copies(assembly, 'chain');
  assembly.pose(77, 0);
  const at = (i: number) => new Vector3().setFromMatrixPosition(matrixAt(i % 2 ? outer : inner, i >> 1));
  const count = inner.count + outer.count;
  const steps = Array.from({ length: count }, (_, i) => at(i).distanceTo(at((i + 1) % count)));
  // On the small wheels a joint cuts the corner of the arc a little
  expect(Math.min(...steps) / Math.max(...steps)).toBeGreaterThan(0.97);
});

it('the engine has the size of the real one: 8 1/8 in bore, two strokes of 10 in', () => {
  const inch = 25.4;
  const radius = Math.max(...radii('lowerrings'));
  // The rings fill the bore
  expect(radius * 2 * 500).toBeGreaterThan(8.125 * inch * 0.985);
  expect(radius * 2 * 500).toBeLessThan(8.125 * inch);
  const liters = (Math.PI / 4) * (8.125 * inch) ** 2 * 2 * (CRANK * 2 * 500) * 10 * 1e-6;
  expect(Math.round(liters)).toBe(170);
});

/** How far the corners of a repeated piece lie from its own upright axis. */
function radii(part: string): number[] {
  return copies(assembly, part).flatMap((mesh) => {
    const position = mesh.geometry.getAttribute('position');
    return Array.from({ length: position.count }, (_, i) => Math.hypot(position.getX(i), position.getZ(i)));
  });
}

it('the gears at both ends turn at the ratio of their teeth, with their shafts at the right distance', () => {
  assembly.pose(0, 0);
  const before = (part: string, group = 0) => movingGroups(assembly, part)[group];
  const pairs = [
    // part, group, teeth of the crankshaft gear, own teeth, distance of the shafts, height of the crankshaft
    ['governordrive', 0, 60, 30, 0.555, 0],
    ['freshpump', 0, 60, 30, 0.555, 0],
    ['seapump', 0, 60, 30, 0.555, 0],
    ['blowerpinion', 0, 60, 36, 0.853, TOP],
  ] as const;
  for (const [part, group, teeth, own, distance, height] of pairs) {
    const wheel = before(part, group);
    expect(Math.hypot(wheel.position.x, wheel.position.y - height), part).toBeCloseTo(distance, 2);
    assembly.pose(0, 0);
    const from = wheel.rotation.z;
    assembly.pose(10, 0);
    expect(Math.abs(wheel.rotation.z - from) * (180 / Math.PI), part).toBeCloseTo((10 * teeth) / own, 4);
  }
});

it('has an exhaust probe at every cylinder, and drives the tachometer generator from the lower crankshaft', () => {
  const spots = (id: string) => submarine.wiring?.devices.find((device) => device.id === id)?.spots ?? [];
  const pistons = cylinders.map((c) => matrixAt(lowerPistons, c).elements[14]);
  const probes = spots('exhaust').map(({ at }) => at[2]);
  expect(probes).toHaveLength(pistons.length);
  // The cylinders are 12 in, or 0.61, apart
  probes.forEach((z, c) => expect(Math.abs(z - pistons[c])).toBeLessThan(0.3));
  const [x, y] = spots('tacho')[0]?.at ?? [1, 1];
  expect(Math.hypot(x - lowerCrank.position.x, y - lowerCrank.position.y)).toBeLessThan(0.001);
});
