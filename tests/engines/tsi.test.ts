/* Sampled over the 720° cycle. Lengths in units of 100 mm, stated here on purpose. */
import { Mesh, Vector3 } from 'three';
import { expect, it } from 'vitest';
import tsi from '../../src/engines/tsi';
import { build, copies, cornersOf, fromAxis, matrixAt, movingGroups, peaks } from './measure';

const STROKE = 0.859;
const ROD = 1.4;
const HEAD = 2.115;
const BORES = [1.23, 0.41, -0.41, -1.23];
const LIFT = 0.065;
/** Lean of the valves, and z of the two of a cylinder from its middle. */
const ROWS = [
  { valves: 'intakevalves', cam: 'intakecam', lean: 13, apart: 0.16 },
  { valves: 'exhaustvalves', cam: 'exhaustcam', lean: 18.54, apart: 0.14 },
];
/** Middle of a finger's roller from the ball it rocks on, and its radius. */
const ROLLER = { x: -0.2, y: 0.02, r: 0.07 };

const assembly = build(tsi);
const [pistons] = copies(assembly, 'pistons');
const [rods] = copies(assembly, 'rods');
const [fingers] = copies(assembly, 'fingers');
const [intake, exhaust] = ROWS.map(({ valves }) => copies(assembly, valves)[0]);
const pinHeight = (cylinder: number) => matrixAt(pistons, cylinder).elements[13];
const every = (step: number, check: (phase: number) => void) => {
  for (let phase = 0; phase < 720; phase += step) {
    assembly.pose(phase, 0);
    check(phase);
  }
};
/** Every vertex of a repeated piece, around its own origin. */
const pointsOf = ({ geometry }: Mesh) => {
  const position = geometry.getAttribute('position');
  return Array.from({ length: position.count }, (_, i) => new Vector3().fromBufferAttribute(position, i));
};
const most = (points: readonly Vector3[], measure: (p: Vector3) => number) =>
  points.reduce((best, p) => Math.max(best, measure(p)), -Infinity);
const valveAt = (row: number, c: number) =>
  new Vector3().setFromMatrixPosition(matrixAt([intake, exhaust][row], c * 2));
/** Place of the first valve of each cylinder at its highest, which is on its seat. */
const seats = [0, 1].map((row) => BORES.map((_, c) => valveAt(row, c)));
every(10, () => {
  seats.forEach((list, row) => list.forEach((seat, c) => valveAt(row, c).y > seat.y && seat.copy(valveAt(row, c))));
});
/** How far a valve has left its seat, along its stem. */
const open = (row: number, c: number) => valveAt(row, c).distanceTo(seats[row][c]);

it('the displacement and the firing order are those Volkswagen has published', () => {
  expect((Math.PI / 4) * 7.45 ** 2 * 8.59 * 4).toBeCloseTo(1498, 0);
  // The exhaust valves are open widest at the same angle after each cylinder has fired
  const widest = BORES.map(() => ({ phase: 0, lift: 0 }));
  every(1, (phase) =>
    widest.forEach((best, c) => {
      const lift = open(1, c);
      if (lift > best.lift + 1e-6) Object.assign(best, { phase, lift });
    }),
  );
  const order = widest.map(({ phase }, c) => ({ c: c + 1, after: (phase - widest[0].phase + 720) % 720 }));
  order.sort((a, b) => a.after - b.after);
  expect(order.map(({ c }) => c)).toEqual([1, 3, 4, 2]);
  expect(order.map(({ after }) => after)).toEqual([0, 180, 360, 540]);
});

it('the intake valves close before the piston is down, as the Miller cycle needs', () => {
  let closes = 0;
  every(1, (phase) => {
    if (open(0, 0) > 0.0005) closes = phase;
  });
  // The piston of cylinder 1 is at the bottom of its intake stroke at 540°
  expect(540 - closes).toBeGreaterThan(40);
  expect(540 - closes).toBeLessThan(71);
});

it('the piston crowns clear the head, and the valves clear the pistons', () => {
  const crown = pointsOf(pistons);
  const top = most(crown, (p) => p.y);
  const faces = [intake, exhaust].map((mesh) => pointsOf(mesh).filter(({ y }) => y < 0.03));
  const corner = new Vector3();
  const least = { head: Infinity, valve: Infinity };
  every(5, () =>
    BORES.forEach((_, c) => {
      const height = pinHeight(c) + top;
      least.head = Math.min(least.head, HEAD - height);
      [intake, exhaust].forEach((valves, row) => {
        const place = matrixAt(valves, c * 2);
        for (const point of faces[row]) least.valve = Math.min(least.valve, corner.copy(point).applyMatrix4(place).y - height); // prettier-ignore
      });
    }),
  );
  expect(least.head).toBeGreaterThan(0.005);
  expect(least.valve).toBeGreaterThan(0.005);
});

it('the skirts clear the counterweights', () => {
  const skirt = -most(pointsOf(pistons), (p) => -p.y);
  let gap = Infinity;
  // Cylinder 1 stands for all: the crankshaft repeats itself
  every(10, () => {
    const under = cornersOf(assembly, 'crank').filter((p) => Math.abs(p.z - BORES[0]) < 0.38 && Math.abs(p.x) < 0.37);
    gap = Math.min(gap, pinHeight(0) + skirt - most(under, (p) => p.y));
  });
  expect(gap).toBeGreaterThan(0.01);
});

it('the rods stay joined to crankpins and piston pins', () => {
  const [small, big] = [new Vector3(), new Vector3()];
  every(3, () =>
    BORES.forEach((z, c) => {
      small.set(0, ROD, 0).applyMatrix4(matrixAt(rods, c));
      big.setFromMatrixPosition(matrixAt(rods, c));
      expect(small.distanceTo(new Vector3(0, pinHeight(c), z))).toBeLessThan(1e-5);
      expect(fromAxis(big)).toBeCloseTo(STROKE / 2, 5);
    }),
  );
});

it('the pistons reach the top in pairs, half a turn apart', () => {
  const heights = BORES.map((): number[] => []);
  every(1, () => heights.forEach((list, c) => list.push(pinHeight(c))));
  expect(heights.map(peaks)).toEqual([[0, 360], [180, 540], [180, 540], [0, 360]]); // prettier-ignore
});

it('every lobe touches the roller of its finger, and opens the valve by 6.5 mm', () => {
  const shafts = ROWS.map(({ cam }) => movingGroups(assembly, cam)[0]);
  /** Outline of each lobe in the frame of its shaft, going around once. */
  const outlines = shafts.map((shaft, row) =>
    BORES.map((z) =>
      shaft.children
        .flatMap((mesh) => (mesh instanceof Mesh ? pointsOf(mesh) : []))
        .filter((p) => Math.abs(p.z - z - ROWS[row].apart) < 0.039 && Math.hypot(p.x, p.y) > 0.13)
        .toSorted((a, b) => Math.atan2(a.y, a.x) - Math.atan2(b.y, b.x)),
    ),
  );
  const roller = new Vector3();
  const gap = (row: number, c: number) => {
    const at = shafts[row].worldToLocal(roller.set(ROLLER.x, ROLLER.y, 0).applyMatrix4(matrixAt(fingers, row * 8 + c * 2 + 1))); // prettier-ignore
    const ring = outlines[row][c];
    return ring.reduce((best, a, i) => {
      const b = ring[(i + 1) % ring.length];
      const [dx, dy] = [b.x - a.x, b.y - a.y];
      const t = Math.min(1, Math.max(0, ((at.x - a.x) * dx + (at.y - a.y) * dy) / (dx * dx + dy * dy || 1)));
      return Math.min(best, Math.hypot(a.x + dx * t - at.x, a.y + dy * t - at.y));
    }, Infinity);
  };
  let error = 0;
  const lifts = [0, 0];
  every(5, () => {
    assembly.root.updateMatrixWorld(true);
    lifts.forEach((lift, row) => {
      lifts[row] = Math.max(lift, open(row, 0));
      BORES.forEach((_, c) => (error = Math.max(error, Math.abs(gap(row, c) - ROLLER.r))));
    });
  });
  expect(error).toBeLessThan(0.004);
  for (const lift of lifts) expect(lift).toBeCloseTo(LIFT, 3);
});

it('the valves lean by 13° and 18.54°, as Volkswagen has published', () => {
  [intake, exhaust].forEach((mesh, row) => {
    const stem = new Vector3(0, 1, 0).transformDirection(matrixAt(mesh, 0));
    expect((Math.acos(stem.y) * 180) / Math.PI).toBeCloseTo(ROWS[row].lean, 3);
  });
});

it('the teeth of both belts sit in the gaps of their wheels, and the camshafts turn at half speed', () => {
  assembly.pose(360, 0);
  const spin = (part: string) => movingGroups(assembly, part)[0].rotation.z;
  for (const part of ['intakeadjuster', 'exhaustadjuster', 'intakecam', 'exhaustcam'])
    expect(spin(part) / spin('crankwheel')).toBeCloseTo(0.5, 6);
  const drives = [
    { belt: 'timingbelt', wheels: ['crankwheel', 'intakeadjuster', 'exhaustadjuster'], teeth: [22, 44, 44] },
    { belt: 'pumpbelt', wheels: ['pumpbelt', 'pumpwheel'], teeth: [34, 22] },
  ]; // prettier-ignore
  for (const { belt, wheels, teeth } of drives) {
    const [cogs] = copies(assembly, belt);
    for (const phase of [0, 7, 100, 333]) {
      assembly.pose(phase, 0);
      const middles = Array.from({ length: cogs.count }, (_, i) =>
        new Vector3().setFromMatrixPosition(matrixAt(cogs, i)),
      );
      const pitch = middles[0].distanceTo(middles[1]);
      wheels.forEach((part, k) => {
        const { position } = movingGroups(assembly, part)[0];
        const center = [position.x, position.y] as const;
        const r = (teeth[k] * pitch) / (2 * Math.PI);
        const engaged = middles.filter((p) => Math.abs(fromAxis(p, [...center]) - r) < 0.002);
        expect(engaged.length, `${part} at ${phase}°`).toBeGreaterThan(5);
        // The edges of the wheel's teeth lie at both sides of each tooth of the belt, and never under it
        const edges = cornersOf(assembly, part, 0).filter(
          (p) => Math.abs(p.z - middles[0].z) < 0.115 && Math.abs(fromAxis(p, [...center]) - r) < 0.006,
        );
        const near = engaged.map((p) => edges.reduce((best, e) => Math.min(best, Math.hypot(e.x - p.x, e.y - p.y)), 1));
        expect(Math.min(...near), `${part} at ${phase}°`).toBeGreaterThan(0.28 * pitch);
        expect(Math.max(...near), `${part} at ${phase}°`).toBeLessThan(0.4 * pitch);
      });
    }
  }
});
