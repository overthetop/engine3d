/* Sampled over the 360° cycle. Lengths in units of 1,250 mm, stated here on purpose. */
import { type InstancedMesh, type Mesh, Vector3 } from 'three';
import { expect, it } from 'vitest';
import ship from '../../src/engines/ship';
import { build, copies, madeOf, matrixAt, movingGroups, peaks } from './measure';

const CRANK = 0.8; // 1,000 mm, half the stroke
const ROD = 1.64;
const PORT_TOP = 3.353;
const PAN = -1.222;
const VALVE_LIFT = 0.064;
const CAM = { x: -0.654, y: 3.597, base: 0.124, lift: 0.055 };
const ROLLER = 0.057;
const FIRING = [0, 240, 120, 180, 60, 300]; // 1-5-3-4-2-6
const TEETH = 28;
const CYLINDERS = [0, 1, 2, 3, 4, 5];

const assembly = build(ship);
const [pistons] = copies(assembly, 'pistons');
const [crossheads] = copies(assembly, 'crossheads');
const [rods] = copies(assembly, 'rods');
const [valves] = copies(assembly, 'valves');
const [rollers] = copies(assembly, 'exrollers');
const [fuelRollers] = copies(assembly, 'fuelrollers');
const [inner, outer] = copies(assembly, 'chain');
const [camshaft] = movingGroups(assembly, 'camshaft');
const [crankWheel, camWheel] = movingGroups(assembly, 'chainwheels');

const place = (mesh: InstancedMesh, i: number) => new Vector3().setFromMatrixPosition(matrixAt(mesh, i));
const every = (step: number, check: (phase: number) => void) => {
  for (let phase = 0; phase < 360; phase += step) {
    assembly.pose(phase, 0);
    check(phase);
  }
};
/** Every vertex of some meshes as they were built, for repeated pieces around the piece's own origin. */
function* points(meshes: readonly Mesh[]): Generator<Vector3> {
  for (const { geometry } of meshes) {
    const position = geometry.getAttribute('position');
    for (let i = 0; i < position.count; i++) yield new Vector3().fromBufferAttribute(position, i);
  }
}
const extreme = (meshes: readonly Mesh[], measure: (p: Vector3) => number) => {
  let most = -Infinity;
  for (const p of points(meshes)) most = Math.max(most, measure(p));
  return most;
};
const meshes = (part: string) => assembly.part(part)?.meshes ?? [];
const top = (part: string) => extreme(meshes(part), (p) => p.y);
const bottom = (part: string) => -extreme(meshes(part), (p) => -p.y);

it('the pistons clear covers and valves, and the running gear clears stuffing boxes, pan and guides', () => {
  const crown = top('pistons');
  const valveFace = bottom('valves');
  // Under the cover, the combustion chamber above the bore
  const cover = -extreme(meshes('covers'), (p) => (Math.hypot(p.x, p.z - 1.7) < 0.19 ? -p.y : -Infinity));
  const foot = extreme(meshes('pistonrods'), (p) => (Math.hypot(p.x, p.z) > 0.09 && p.y < 1 ? p.y : -Infinity));
  const skirt = bottom('skirts');
  const lid = extreme(meshes('stuffing'), (p) => (Math.hypot(p.x, p.z - 1.7) < 0.16 ? p.y : -Infinity));
  const box = -extreme(meshes('stuffing'), (p) => (Math.hypot(p.x, p.z - 1.7) < 0.16 ? -p.y : -Infinity));
  const [caps] = copies(assembly, 'bigends');
  const lowest = [...points([caps])].filter((p) => p.y < -0.05);
  const least = { cover: Infinity, valve: Infinity, box: Infinity, skirt: Infinity, pan: Infinity };
  every(3, () => {
    for (const i of CYLINDERS) {
      const pin = place(pistons, i).y;
      least.cover = Math.min(least.cover, cover - pin - crown);
      least.valve = Math.min(least.valve, valveFace + place(valves, i).y - pin - crown);
      least.box = Math.min(least.box, box - pin - foot);
      const m = matrixAt(caps, i);
      for (const p of lowest) least.pan = Math.min(least.pan, p.clone().applyMatrix4(m).y - PAN);
      least.skirt = Math.min(least.skirt, pin + skirt - lid);
    }
  });
  for (const [what, gap] of Object.entries(least)) expect(gap, what).toBeGreaterThan(0);
});

it('every rod stays joined to its crankpin and crosshead, and fits between the crank webs', () => {
  let error = 0;
  every(1, (phase) => {
    for (const i of CYLINDERS) {
      const turn = ((phase - FIRING[i]) * Math.PI) / 180;
      const matrix = matrixAt(rods, i);
      const pin = new Vector3().setFromMatrixPosition(matrix);
      const end = new Vector3(0, ROD, 0).applyMatrix4(matrix);
      const crosshead = place(crossheads, i);
      const crankpin = new Vector3(Math.sin(turn) * CRANK, Math.cos(turn) * CRANK, crosshead.z);
      error = Math.max(error, pin.distanceTo(crankpin), end.distanceTo(crosshead), Math.abs(crosshead.x));
      error = Math.max(error, crosshead.distanceTo(place(pistons, i))); // bolted together
    }
  });
  expect(error).toBeLessThan(1e-5);
  const between = extreme([...meshes('rods'), ...meshes('bigends')], (p) => (p.y < 1.2 ? Math.abs(p.z) : -Infinity));
  const webs = -extreme(madeOf(assembly, 'crank', 'forged'), (p) => (Math.abs(p.z - 1.7) < 0.2 ? -Math.abs(p.z - 1.7) : -Infinity)); // prettier-ignore
  expect(between).toBeLessThan(webs);
});

it('the shoes never leave their guides', () => {
  const guide = { from: 0.54, to: 2.74 };
  const half = extreme(meshes('shoes'), (p) => p.y);
  every(1, () => {
    for (const i of CYLINDERS) {
      const { y } = place(crossheads, i);
      expect(y - half).toBeGreaterThan(guide.from);
      expect(y + half).toBeLessThan(guide.to);
    }
  });
});

it('the pistons uncover the ports only around the bottom, while the exhaust valve is open', () => {
  const crown = top('pistons');
  const open: number[] = [];
  every(1, (phase) => {
    if (place(pistons, 0).y + crown - 0.02 >= PORT_TOP) return;
    open.push(phase);
    expect(place(valves, 0).y).toBeLessThan(-0.5 * VALVE_LIFT);
  });
  expect(open[0]).toBeGreaterThanOrEqual(135);
  expect(open[0] + (open.at(-1) ?? 0)).toBe(360); // as long before the bottom as after it
  expect(place(valves, 0).y).toBeCloseTo(0);
});

it('the rollers touch the real cams, and the valves follow them', () => {
  const lobes = [...points(madeOf(assembly, 'camshaft', 'lobe'))];
  const sets = [rollers, fuelRollers].flatMap((mesh) =>
    CYLINDERS.map((i) => {
      const { z } = place(mesh, i);
      return { mesh, i, cam: lobes.filter((p) => Math.abs(p.z - z) < 0.05) };
    }),
  );
  let [contact, valve] = [0, 0];
  every(10, () => {
    for (const { mesh, i, cam } of sets) {
      const roller = place(mesh, i);
      const center = roller.clone().sub(camshaft.position).applyQuaternion(camshaft.quaternion.clone().invert());
      const gap = Math.min(...cam.map((p) => Math.hypot(p.x - center.x, p.y - center.y))) - ROLLER;
      contact = Math.max(contact, Math.abs(gap));
      expect(roller.x).toBeCloseTo(CAM.x);
      if (mesh !== rollers) continue;
      const lift = (roller.y - CAM.y - CAM.base - ROLLER) / CAM.lift;
      valve = Math.max(valve, Math.abs(lift + place(valves, i).y / VALVE_LIFT));
    }
  });
  expect(contact).toBeLessThan(0.002);
  expect(valve).toBeLessThan(1e-4);
});

it('the cylinders reach the top in the order 1-5-3-4-2-6, 60° apart', () => {
  const heights = CYLINDERS.map((): number[] => []);
  every(1, () => heights.forEach((list, i) => list.push(place(pistons, i).y)));
  expect(heights.map(peaks)).toEqual(FIRING.map((angle) => [angle]));
});

it('the chain is a closed loop of equal links that sit in the gaps of both wheels', () => {
  const links = inner.count + outer.count;
  every(7, () => {
    const joints = Array.from({ length: links }, (_, i) => place(i % 2 ? outer : inner, i >> 1));
    const lengths = joints.map((joint, i) => joint.distanceTo(joints[(i + 1) % links]));
    expect(Math.max(...lengths) - Math.min(...lengths)).toBeLessThan(0.0003); // 0.4 mm
    for (const wheel of [crankWheel, camWheel]) {
      const pitchR = lengths[0] / (2 * Math.sin(Math.PI / TEETH));
      const gaps = joints
        .map((joint) => joint.clone().sub(wheel.position))
        .filter((p) => Math.hypot(p.x, p.y) < pitchR + 1e-4)
        .map((p) => {
          // The first gap lies at a right angle to the straight run
          const angle = Math.atan2(p.y, p.x) - wheel.rotation.z - Math.atan2(CAM.y, CAM.x) - Math.PI / 2;
          return (angle / (2 * Math.PI)) * TEETH;
        });
      expect(gaps.length).toBeGreaterThanOrEqual(TEETH / 2);
      for (const gap of gaps) expect(Math.abs(gap - Math.round(gap))).toBeLessThan(0.03);
    }
  });
});

it('sets the speed pickups over teeth that pass them, a quarter of a tooth apart', () => {
  const spots = (id: string) => ship.wiring?.devices.find((device) => device.id === id)?.spots ?? [];
  const wheel = { teeth: 120, z: -2.91 };
  assembly.pose(0, 0);
  const tips = extreme(meshes('wheel'), (p) => (Math.abs(p.z - wheel.z) < 0.06 && p.x < 0 ? Math.hypot(p.x, p.y) : 0));
  const angles = spots('speed').map(({ at: [x, y, z] }) => {
    const gap = Math.hypot(x, y) - tips;
    expect(z).toBe(wheel.z);
    expect(gap).toBeGreaterThan(0.005);
    expect(gap).toBeLessThan(0.04);
    return (Math.atan2(y, x) / (Math.PI * 2)) * wheel.teeth;
  });
  expect(angles).toHaveLength(2);
  expect(Math.abs(angles[1] - angles[0]) % 1).toBeCloseTo(0.25, 1);

  // The turbocharger's pickup reaches in to a toothed ring that is thicker than the shaft beside it
  const at = spots('turbo')[0]?.at ?? [0, 0, 0];
  const radius = (z: number) => extreme(meshes('rotor'), (p) => (Math.abs(p.z - z) < 0.03 ? Math.hypot(p.x, p.y) : 0));
  expect(radius(at[2])).toBeGreaterThan(0.07);
  expect(at[1]).toBe(4.43);
});

it('joins governor and fuel index sensor to the regulating shaft of the fuel pumps', () => {
  const rack = ship.wiring?.devices.find(({ id }) => id === 'rack')?.spots[0].at ?? [0, 0, 0];
  const lever = { x: -1.12, y: 4.24 };
  expect(Math.hypot(rack[0] - lever.x, rack[1] - lever.y)).toBeLessThan(0.3); // both in the box on its end
  const shaft = extreme(meshes('regshaft'), (p) =>
    Math.hypot(p.x - lever.x, p.y - lever.y) < 0.021 ? p.z : -Infinity,
  );
  expect(shaft).toBeGreaterThan(2.2);
});

it('hangs every exhaust valve over its seat, and hands the lift on through rollers, pumps and plungers', () => {
  const face = extreme(meshes('valves'), (p) => (p.y < 5 ? Math.hypot(p.x, p.z) : -Infinity));
  const throat = -extreme(meshes('seats'), (p) => (Math.abs(p.z - 1.7) < 0.3 && p.y < 4.97 ? -Math.hypot(p.x, p.z - 1.7) : -Infinity)); // prettier-ignore
  expect(face).toBeGreaterThan(throat); // wide enough to close the opening
  const [plungers] = copies(assembly, 'plungers');
  every(15, () => {
    for (const i of CYLINDERS) {
      const offset = place(plungers, i).y - place(fuelRollers, i).y;
      expect(offset).toBeCloseTo(place(plungers, 0).y - place(fuelRollers, 0).y, 5);
      expect(place(plungers, i).z).toBeCloseTo(place(fuelRollers, i).z);
    }
  });
});

it('matches the dimensions of the project guide', () => {
  const mm = (units: number) => units * (ship.mmPerUnit ?? 100);
  const radius = (part: string, from: number, to: number) =>
    -extreme(meshes(part), (p) => (p.y > from && p.y < to && Math.abs(p.z - 1.7) < 0.3 ? -Math.hypot(p.x, p.z - 1.7) : -Infinity)); // prettier-ignore
  expect(mm(radius('liners', 3, 5)) * 2).toBeCloseTo(500, 0); // bore
  expect(mm(CRANK) * 2).toBe(2000); // stroke
  expect(mm(place(pistons, 0).z - place(pistons, 1).z)).toBeCloseTo(850, 3); // distance between cylinders
  const rod = extreme(meshes('pistonrods'), (p) => (p.y > 0.26 && p.y < 2.1 ? Math.hypot(p.x, p.z) : -Infinity));
  expect(mm(rod) * 2).toBeCloseTo(195, 0);
});

it('lets the pinion of the turning gear reach the teeth of the wheel, but draws it out of mesh', () => {
  const wheel = extreme(meshes('wheel'), (p) => (p.x < 0 ? Math.hypot(p.x, p.y) : 0));
  const pinion = { x: 1.12, y: -0.68 };
  const own = extreme(meshes('turninggear'), (p) => (p.x < 0.999 + 0.12 && p.y > -0.9 && p.y < -0.5 && p.z > -2.86 ? Math.hypot(p.x - pinion.x, p.y - pinion.y) : 0)); // prettier-ignore
  const between = Math.hypot(pinion.x, pinion.y);
  expect(between).toBeLessThan(wheel + own); // the teeth reach into each other when it slides back
  const front = extreme(meshes('wheel'), (p) => (Math.hypot(p.x, p.y) > 1.1 && p.x < 0 ? p.z : -Infinity));
  const back = -extreme(meshes('turninggear'), (p) => (Math.hypot(p.x - pinion.x, p.y - pinion.y) < 0.15 && Math.hypot(p.x - pinion.x, p.y - pinion.y) > 0.06 && p.z > -2.86 ? -p.z : -Infinity)); // prettier-ignore
  expect(back).toBeGreaterThan(front);
});
