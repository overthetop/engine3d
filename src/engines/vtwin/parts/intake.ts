/* Fuel injection and intake: from the air cleaner to the ports of both heads. */
import { type BufferGeometry, Euler, Matrix4, Vector3 } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Finish } from '../../../modeling/finishes';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { BOX, CYLINDERS, inBank, PORT, screwsOn, sideOf, THROTTLE_Y } from '../shapes';

const Y = THROTTLE_Y;
const BORE = 0.24;
const TILT = (dims.bankDeg * Math.PI) / 180;
/** Joints along the throttle bore: manifold, throttle body, back plate. */
const JOINTS = { body: 0.5, plate: 1.36 };

/** Where the manifold meets a head. */
const portOf = (s: 1 | -1, out = PORT.inlet): Vec3 => [...inBank(PORT.up, -out, s), 0];

/** Two short runners that leave one bore behind the throttle. */
export function manifold(p: Part): void {
  for (const c of CYLINDERS) {
    const s = sideOf(c);
    const [x, y] = portOf(s, PORT.inlet + 0.07);
    p.add('alu', Kit.tube([[x, y, 0], [x - s * 0.1, y + 0.02, 0.01], [s * 0.12, Y + 0.02, 0.1], [s * 0.03, Y, 0.26], [0, Y, 0.42]], BORE + 0.035, 26, 24)); // prettier-ignore
    // Boss of the injector
    const at = injectorFrame(s);
    p.add('alu', Kit.at(Kit.ring(0.06, 0.1, 0.16, 'y', 20), 0, -0.02).applyMatrix4(at));
  }
  const flange = Kit.rect(0.7, 0.62, 0.14);
  Kit.hole(flange, 0, 0, BORE);
  p.add('alu', Kit.at(Kit.ext(flange, 0.06, { curve: 24 }), 0, Y, JOINTS.body - 0.035));
  p.anchors.push([0, Y + 0.3, 0.3]);
}

/** O-rings in the flanges at both heads. They keep false air out. */
export function intakeseals(p: Part): void {
  for (const c of CYLINDERS) {
    const s = sideOf(c);
    const [x, y] = portOf(s, PORT.inlet + 0.055);
    const turned = (g: BufferGeometry) => Kit.at(g, x, y, 0, 0, 0, -s * TILT);
    p.add('rubber', turned(Kit.at(Kit.torus(BORE + 0.025, 0.018, 'x', 32, 8), s * 0.045)));
    const flange = Kit.hull([
      [0, 0, BORE + 0.075],
      [0.28, 0.2, 0.06],
      [-0.28, -0.2, 0.06],
    ]);
    const plate = Kit.poly(flange);
    Kit.hole(plate, 0, 0, BORE + 0.036);
    p.add('satin', turned(Kit.at(Kit.ext(plate, 0.05, { curve: 24 }), 0, 0, 0, 0, -Math.PI / 2)));
    for (const [z, up] of [[0.28, 0.2], [-0.28, -0.2]] as const) p.add('zinc', turned(Kit.at(Kit.hex(0.045, 0.05, 'x'), -s * 0.045, up, z))); // prettier-ignore
    p.anchors.push([x, y + 0.25, 0]);
  }
}

/** Throttle body: butterfly, shaft, cable wheel, and the housings of its sensors. */
export function throttlebody(p: Part): void {
  const { body, plate } = JOINTS;
  const length = plate - body - 0.06;
  const mid = (plate + body) / 2 - 0.01;
  p.add('alu', Kit.at(Kit.ring(BORE, BORE + 0.05, length, 'z', 40), 0, Y, mid));
  for (const z of [body + 0.03, plate - 0.06]) {
    const s = Kit.rect(0.68, 0.6, 0.13);
    Kit.hole(s, 0, 0, BORE);
    p.add('alu', Kit.at(Kit.ext(s, 0.05, { curve: 24 }), 0, Y, z));
  }
  p.add('zinc', screwsOn([[-0.27, Y - 0.23], [0.27, Y - 0.23], [-0.27, Y + 0.23], [0.27, Y + 0.23]], body + 0.055, 1, 0.026)); // prettier-ignore
  p.add('brass', Kit.at(Kit.cyl(BORE - 0.002, 0.01, 'z', 40, 0.002), 0, Y, mid, 0.3, 0, 0));
  p.add('steel', Kit.at(Kit.cyl(0.02, 0.86, 'x', 14), 0, Y, mid));
  // The wheel that the throttle cables pull, and its return spring
  p.add('zinc', Kit.at(Kit.lathe([[0.02, -0.03], [0.125, -0.03], [0.125, -0.02], [0.1, -0.008], [0.1, 0.008], [0.125, 0.02], [0.125, 0.03], [0.02, 0.03]], 32, 'x'), -0.4, Y, mid)); // prettier-ignore
  p.add('satin', Kit.at(Kit.at(Kit.coil(0.06, 0.008, 0.07, 3, 36, 5), 0, 0, 0, 0, 0, Math.PI / 2), -0.3, Y, mid));
  p.add('plastic', Kit.at(Kit.box(0.09, 0.2, 0.18, 0.02), 0.34, Y, mid)); // position sensor
  p.add('alu', Kit.at(Kit.box(0.2, 0.13, 0.2, 0.02), 0.06, Y + 0.33, mid - 0.08)); // idle air valve
  p.add('gloss', Kit.tube([[-0.42, Y - 0.12, mid], [-0.43, Y - 0.16, mid - 0.25], [-0.36, Y - 0.1, mid - 0.5]], 0.018, 20, 8)); // prettier-ignore
  p.anchors.push([0, Y + 0.3, mid]);
}

/** Each injector points into the runner of its own cylinder. y runs away from the runner. */
function injectorFrame(s: 1 | -1): Matrix4 {
  return new Matrix4().makeRotationFromEuler(new Euler(-0.5, 0, -s * 0.2)).setPosition(s * 0.2, Y + 0.32, 0.0);
}
/** Face of its electric plug. */
export const injectorPlug = (s: 1 | -1): Vec3 => new Vector3(0, 0.2, -0.16).applyMatrix4(injectorFrame(s)).toArray();
const INJECTOR_TOP = 0.36;

export function injectors(p: Part): void {
  for (const c of CYLINDERS) {
    const s = sideOf(c);
    const put = (finish: Finish, ...g: BufferGeometry[]) => p.add(finish, ...g.map((each) => each.applyMatrix4(injectorFrame(s)))); // prettier-ignore
    put(
      'satin',
      Kit.lathe(
        [
          [0, -0.07],
          [0.03, -0.07],
          [0.034, 0.02],
          [0.055, 0.05],
          [0.055, 0.14],
          [0, 0.14],
        ],
        18,
      ),
    );
    put('plastic', Kit.lathe([[0, 0.13], [0.062, 0.13], [0.062, 0.25], [0.04, 0.27], [0, 0.27]], 18), Kit.at(Kit.box(0.08, 0.09, 0.13, 0.01), 0, 0.2, -0.09)); // prettier-ignore
    put('steel', Kit.at(Kit.cyl(0.032, 0.08, 'y', 14), 0, 0.3, 0));
    put('rubber', Kit.at(Kit.ring(0.031, 0.046, 0.024, 'y', 18), 0, 0.325, 0), Kit.at(Kit.ring(0.034, 0.058, 0.024, 'y', 18), 0, 0.0, 0)); // prettier-ignore
    const anchor = injectorFrame(s).elements;
    p.anchors.push([anchor[12], anchor[13] + 0.15, anchor[14] - 0.08]);
  }
}

/** One fuel tube over both injectors, with the hose from the tank. */
export function fuelrail(p: Part): void {
  const ends = [1, -1].map((s) => {
    const [x, y, z] = [0, 4, 8].map((row) => injectorFrame(s as 1 | -1).elements[row / 4 + 4] * INJECTOR_TOP);
    const { elements } = injectorFrame(s as 1 | -1);
    return [elements[12] + x, elements[13] + y, elements[14] + z] as const;
  });
  for (const [i, s] of ([1, -1] as const).entries()) {
    p.add('satin', Kit.at(Kit.ring(0.03, 0.062, 0.12, 'y', 20), 0, INJECTOR_TOP - 0.02).applyMatrix4(injectorFrame(s)));
    p.add('zinc', Kit.at(Kit.box(0.04, 0.02, 0.1, 0.004), ends[i][0], ends[i][1] + 0.09, ends[i][2]));
  }
  const [[x, y, z]] = ends;
  p.add('satin', Kit.at(Kit.cyl(0.045, x * 2 + 0.16, 'x', 20), 0, y + 0.05, z));
  p.add('brass', Kit.at(Kit.hex(0.055, 0.07, 'x'), -x - 0.11, y + 0.05, z));
  p.add('rubber', Kit.tube([[-x - 0.13, y + 0.05, z], [-x - 0.22, y + 0.12, z - 0.03], [-0.34, y + 0.36, -0.3], [-0.24, y + 0.66, -0.52]], 0.042, 30, 10)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.041, 0.05, 0.03, 'x', 18), -x - 0.16, y + 0.055, z));
  p.add('dark', Kit.at(Kit.cyl(0.032, 0.004, 'y', 12, 0), -0.237, y + 0.662, -0.522, 0.6));
  p.anchors.push([0, y + 0.09, z]);
}

/** Teardrop of the air cleaner: a large circle in front and a small one towards the rear. */
const TEAR: readonly Vec3[] = [
  [0.03, 2.98, 0.9],
  [-0.96, 3.0, 0.32],
];
const AIR = { back: 1.38, rim: 1.5, face: 2.15 };
const COVER_SCREWS: readonly Vec2[] = [[0.4, 3.34], [-0.9, 3.0], [0.4, 2.52]]; // prettier-ignore

/** Carries the air cleaner on both heads, and leads the breather air into the intake. */
export function backplate(p: Part): void {
  const plate = Kit.poly(Kit.hull(TEAR, -0.03));
  Kit.hole(plate, 0, Y, BORE);
  p.add('gloss', Kit.at(Kit.ext(plate, 0.05, { bevel: 0.014, curve: 26 }), 0, 0, AIR.back + 0.03));
  p.add('gloss', Kit.wall(Kit.hull(TEAR, -0.03), Kit.hull(TEAR, -0.07), AIR.back + 0.03, AIR.rim, 0.006));
  p.add('satin', Kit.at(Kit.lathe([[BORE, 0], [BORE + 0.02, 0], [BORE + 0.02, 0.06], [BORE + 0.09, 0.1], [BORE + 0.08, 0.115], [BORE, 0.06], [BORE, 0]], 40, 'z'), 0, Y, AIR.back + 0.04)); // prettier-ignore
  for (const c of CYLINDERS) {
    // Arm to the rocker box end of the head, with its bolt
    const s = sideOf(c);
    const [x, y] = inBank(3.63, -0.62, s);
    p.add('gloss', Kit.at(Kit.box(0.16, 0.12, AIR.back - 1.03, 0.02), x, y, (AIR.back + 1.05) / 2, 0, 0, -s * TILT));
    p.add('zinc', Kit.at(Kit.hex(0.05, 0.04, 'z'), x, y, AIR.back + 0.07));
  }
  for (const [x, y] of COVER_SCREWS) p.add('satin', Kit.at(Kit.cyl(0.035, 0.52, 'z', 14), x, y, AIR.back + 0.31));
  p.anchors.push([-0.6, 2.6, AIR.back]);
}

/** Pleated filter element between back plate and cover. */
export function airfilter(p: Part): void {
  const base = Kit.along(Kit.hull(TEAR, -0.13), 0.026);
  const inner = Kit.inset(base, 0.055);
  const pleats = base.map((point, i): Vec2 => (i % 2 ? point : inner[i]));
  const element = Kit.poly(pleats);
  element.holes.push(Kit.holeOf(Kit.hull(TEAR, -0.25)));
  p.add('red', Kit.at(Kit.ext(element, 0.42, { bevel: 0, crease: 0.2 }), 0, 0, AIR.rim - 0.06 + 0.21));
  for (const z of [AIR.rim - 0.07, AIR.rim + 0.37]) p.add('rubber', Kit.wall(Kit.hull(TEAR, -0.11), Kit.hull(TEAR, -0.27), z - 0.016, z + 0.016, 0.006)); // prettier-ignore
  p.anchors.push([0.5, 3.4, 1.7]);
}

/** Chrome cover of the air cleaner. */
export function aircover(p: Part): void {
  const { rim, face } = AIR;
  p.add('chrome', Kit.wall(Kit.hull(TEAR), Kit.hull(TEAR, -0.03), rim, face - 0.1, 0.004));
  p.add('chrome', Kit.at(Kit.ext(Kit.poly(Kit.hull(TEAR)), 0.24, { bevel: 0.118, round: 7, crease: 0.9 }), 0, 0, face - 0.12)); // prettier-ignore
  p.add('chrome', Kit.at(Kit.cyl(0.16, 0.02, 'z', 40), 0.03, 2.98, face));
  p.add('zinc', screwsOn(COVER_SCREWS, face - 0.002, 1, 0.03));
  p.label('V124', 0.5, 0.17, [0.03, 2.62, face + 0.004], { color: '#17181a', metalness: 0.2, roughness: 0.4 });
  p.anchors.push([0.5, 3.0, face]);
}

/** Two hoses take the air that the pistons push out of the crankcase: from the front head to the manifold, from the rear one to the air cleaner. */
export function breatherhoses(p: Part): void {
  for (const c of CYLINDERS) {
    const s = sideOf(c);
    const [x, y] = inBank(BOX.base - 0.06, -0.97, s);
    p.add('brass', Kit.at(Kit.cyl(0.032, 0.16, 'x', 14), x - s * 0.06, y, 0.42, 0, 0, -s * TILT));
    const way: Vec3[] = s > 0
      ? [[x - 0.08, y + 0.03, 0.42], [x - 0.2, y + 0.06, 0.42], [0.12, Y + 0.56, 0.36], [0.06, Y + 0.28, 0.33]]
      : [[x + 0.08, y + 0.03, 0.42], [x + 0.2, y + 0.06, 0.48], [-0.16, y - 0.05, 0.85], [-0.24, Y + 0.46, 1.16], [-0.24, Y + 0.44, AIR.back + 0.01]]; // prettier-ignore
    p.add('rubber', Kit.tube(way, 0.044, 34, 10));
    p.anchors.push(way[1]);
  }
  // The small valve that only lets air pass out of the rear head
  p.add('plastic', Kit.at(Kit.cyl(0.066, 0.15, 'z', 18), -0.2, Y + 0.52, 1.0, 0.25));
}
