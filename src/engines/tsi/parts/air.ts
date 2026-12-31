/* The way of the air: intake pipe, pressure pipe, charge air cooler, throttle and manifold. */
import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { BOOST, COOLER, PLENUM, PORT_IN, runnerPath, THROTTLE, TURBO } from '../shapes';

type Geometry = ReturnType<typeof Kit.cyl>;
const REAR_TANK = COOLER.rear - 0.17;

/** Plastic manifold: a barrel with ribs, and a short runner to each cylinder. */
export function manifold(p: Part): void {
  const { x, y, r, rear, front } = PLENUM;
  const middle = (rear + front) / 2;
  p.add('plastic', Kit.at(Kit.lathe([[0, rear], [r * 0.6, rear], [r * 0.92, rear + 0.08], [r, rear + 0.2], [r, front - 0.12], [r - 0.03, front - 0.08], [r - 0.03, front], [0, front]], 48, 'z'), x, y)); // prettier-ignore
  for (let i = 0; i < 15; i++) p.add('plastic', Kit.at(Kit.ring(r - 0.01, r + 0.024, 0.024, 'z', 44, 0.005), x, y, rear + 0.24 + i * 0.176)); // prettier-ignore
  for (const a of [-0.5, 0.35, 1.2, 2.05]) p.add('plastic', Kit.at(Kit.box(0.045, 0.022, front - rear - 0.34, 0.005), x + Math.cos(a) * r, y + Math.sin(a) * r, middle, 0, 0, a)); // prettier-ignore
  const [px, py] = PORT_IN;
  const flange = Kit.rect(3.3, 0.36, 0.1);
  p.add('plastic', Kit.at(Kit.ext(flange, 0.05, { bevel: 0.01, curve: 4 }).rotateY(Math.PI / 2), px + 0.062, py, 0));
  p.add('rubber', Kit.at(Kit.ext(Kit.rect(3.26, 0.32, 0.1), 0.012, { bevel: 0, curve: 4 }).rotateY(Math.PI / 2), px + 0.036, py, 0)); // prettier-ignore
  for (const z of dims.bores) {
    p.add('plastic', Kit.tube(runnerPath(z), 0.155, 18, 20));
    for (const s of [-1, 1]) p.add('plastic', Kit.tube(runnerPath(z).map(([a, b]) => [a, b, z + s * 0.156] as const), 0.02, 14, 5)); // prettier-ignore
    for (const s of [-0.2, 0.2])
      p.add('zinc', Kit.boltAt(0.028, 0.04, px + 0.085, py + 0.14, z + s, 0, 0, -Math.PI / 2));
    // Lugs that carry the cooler, and holders for lines on top
    p.add('plastic', Kit.at(Kit.box(0.08, 0.22, 0.05, 0.01), x + 0.16, y + r + 0.05, z), Kit.at(Kit.box(0.06, 0.24, 0.05, 0.01), x + 0.18, y - r - 0.04, z)); // prettier-ignore
  }
  p.label('TSI evo2', 0.62, 0.14, [x + r + 0.026, y, -0.1, 0, Math.PI / 2, 0], { color: '#8b9198', metalness: 0.1 });
  p.anchors.push([x, y, 0.8], [x, y, -0.8]);
}

/** Throttle with its motor, and the curved pipe that leads up into the plenum. */
export function throttle(p: Part): void {
  const { x, y, z } = THROTTLE;
  const plate = Kit.rect(0.52, 0.52, 0.12);
  Kit.hole(plate, 0, 0, 0.2);
  const put = (g: Geometry) => Kit.at(g, x, y, z);
  p.add('diecast', put(Kit.at(Kit.ext(plate, 0.05), 0, 0, -0.13)), put(Kit.ring(0.195, 0.245, 0.28, 'z', 40)), put(Kit.at(Kit.ext(plate, 0.04), 0, 0, 0.12))); // prettier-ignore
  p.add('brass', put(Kit.at(Kit.cyl(0.194, 0.012, 'z', 32, 0.003), 0, 0, 0, 0.16)));
  p.add('steel', put(Kit.cyl(0.018, 0.54, 'x', 12)));
  p.add('diecast', put(Kit.at(Kit.cyl(0.1, 0.36, 'x', 26), -0.02, -0.31, 0)), put(Kit.at(Kit.box(0.34, 0.16, 0.18, 0.03), -0.02, -0.24, 0))); // prettier-ignore
  p.add('black', put(Kit.at(Kit.box(0.08, 0.62, 0.26, 0.03), 0.28, -0.1, 0)));
  for (const dx of [-0.21, 0.21]) for (const dy of [-0.21, 0.21]) p.add('zinc', Kit.boltAt(0.026, 0.036, x + dx, y + dy, z + 0.14, Math.PI / 2)); // prettier-ignore
  // Curved pipe with ribs, up to the front of the plenum
  const top = PLENUM.front;
  const elbow: Vec3[] = [[x, y, z + 0.14], [x, y, z + 0.24], [x + 0.02, y + 0.12, z + 0.5], [x + 0.03, y + 0.5, z + 0.64], [x + 0.02, y + 0.92, z + 0.54], [PLENUM.x, PLENUM.y - 0.03, top + 0.26], [PLENUM.x, PLENUM.y, top + 0.02]]; // prettier-ignore
  p.add('plastic', Kit.tube(elbow, 0.245, 40, 26));
  const curve = Kit.curveThrough(elbow);
  for (let i = 3; i <= 12; i++) {
    const [at, along] = [curve.getPointAt(i / 15), curve.getTangentAt(i / 15)];
    p.add('plastic', Kit.aim(Kit.ring(0.24, 0.27, 0.022, 'y', 34, 0.005), [at.x, at.y, at.z], [along.x, along.y, along.z])); // prettier-ignore
  }
  p.add('zinc', Kit.at(Kit.ring(0.246, 0.275, 0.05, 'z', 40), PLENUM.x, PLENUM.y, top + 0.05));
  p.anchors.push([x, y, z], [x, y + 0.5, z + 0.7]);
}

/** Cooler under the plenum. Coolant from a circuit of its own runs through its flat tubes. */
export function aircooler(p: Part): void {
  const { x, y, w, h, rear, front } = COOLER;
  const middle = (rear + front) / 2;
  const long = front - rear;
  p.add('satin', Kit.at(Kit.box(w, h, long, 0.02), x, y, middle));
  // Fins show between the tubes on the open side
  for (let i = 0; i < 11; i++) p.add('satin', Kit.at(Kit.box(0.02, 0.018, long - 0.1, 0.003), x + w / 2 + 0.004, y - 0.36 + i * 0.072, middle)); // prettier-ignore
  for (const z of [rear + 0.02, front - 0.02])
    p.add('diecast', Kit.at(Kit.box(w + 0.06, h + 0.06, 0.05, 0.012), x, y, z));
  // Rear tank with the bend up to the pressure pipe
  const tank = (z: number, k: number) => ({ y: -z, w: (w + 0.02) * k, d: (h + 0.02) * k, r: 0.12 * k, x, z: y + (1 - k) * 0.1 }); // prettier-ignore
  p.add('diecast', Kit.at(Kit.loft([tank(rear + 0.01, 1), tank(rear - 0.12, 0.96), tank(rear - 0.24, 0.82), tank(rear - 0.3, 0.6)], { seg: 6 }), 0, 0, 0, -Math.PI / 2).scale(1, 1, 1)); // prettier-ignore
  p.add('diecast', Kit.tube([[x, y + 0.1, REAR_TANK - 0.06], [x, y + 0.34, REAR_TANK - 0.14], [x - 0.02, y + 0.6, REAR_TANK - 0.36], [x - 0.03, y + 0.78, REAR_TANK - 0.42]], 0.19, 20, 24)); // prettier-ignore
  // Front tank of plastic, toward the throttle
  const cone = (z: number, a: number, b: number) => ({ y: z, w: a, d: b, r: Math.min(a, b) * 0.3, x, z: -y });
  p.add('plastic', Kit.at(Kit.loft([cone(front, w + 0.03, h + 0.03), cone(front + 0.08, w + 0.02, h - 0.02), cone(front + 0.2, 0.52, 0.56)], { seg: 6 }), 0, 0, 0, Math.PI / 2)); // prettier-ignore
  // Pipes for the coolant
  for (const z of [rear + 0.2, front - 0.24]) {
    p.add('satin', Kit.tube([[x + 0.06, y - h / 2, z], [x + 0.06, y - h / 2 - 0.1, z], [x + 0.14, y - h / 2 - 0.15, z], [x + 0.34, y - h / 2 - 0.15, z]], 0.055, 16, 14)); // prettier-ignore
    p.add('dark', Kit.at(Kit.cyl(0.045, 0.006, 'x', 14, 0), x + 0.341, y - h / 2 - 0.15, z));
  }
  p.anchors.push([x + w / 2, y, middle]);
}

/** Wide plastic pipe that carries the hot compressed air over the rear of the engine. */
export function pressurepipe(p: Part): void {
  const { x, y } = COOLER;
  const way: Vec3[] = [[x - 0.03, y + 0.82, REAR_TANK - 0.43], [x - 0.04, y + 1.2, REAR_TANK - 0.52], [x - 0.12, 3.5, -1.96], [1.24, 3.92, -2.06], [0.7, 4.18, -2.06], [0.0, 4.34, -1.98], [-0.7, 4.46, -1.68], [-1.2, 4.42, -1.2], [BOOST[0] + 0.1, 4.34, BOOST[2] - 0.12], [BOOST[0], BOOST[1] + 0.12, BOOST[2]], [BOOST[0], BOOST[1] + 0.02, BOOST[2]]]; // prettier-ignore
  p.add('plastic', Kit.tube(way, 0.185, 70, 24));
  // Seams of the two shells
  for (const dy of [-0.19, 0.19]) p.add('plastic', Kit.tube(way.slice(2, 8).map(([a, b, c]) => [a, b + dy, c] as const), 0.02, 40, 5)); // prettier-ignore
  for (let i = 0; i < 4; i++) p.add('rubber', Kit.at(Kit.torus(0.2, 0.024, 'y', 34, 8), x - 0.03, y + 0.84 + i * 0.05, REAR_TANK - 0.43 - i * 0.008)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.2, 0.216, 0.04, 'y', 36, 0), BOOST[0], BOOST[1] + 0.05, BOOST[2]));
  p.add('plastic', Kit.at(Kit.box(0.09, 0.22, 0.05, 0.01), 0.5, 3.98, -1.98), Kit.at(Kit.box(0.09, 0.05, 0.2, 0.01), 0.5, 3.88, -1.9)); // prettier-ignore
  p.anchors.push([0, 4.34, -1.98]);
}

/** Pipe from the air filter, with the nozzle that draws in fuel vapor. */
export function intakepipe(p: Part): void {
  const { x, y, compressor } = TURBO;
  const z = compressor - 0.42;
  // A flat box in front of the wheel, and the round neck above it
  p.add('plastic', Kit.at(Kit.ring(0.19, 0.25, 0.1, 'z', 40), x, y, z + 0.04));
  const box = new Shape();
  box.absarc(0, 0, 0.33, Math.PI, Math.PI * 2, false);
  box.lineTo(0.3, 0.62);
  box.lineTo(-0.3, 0.62);
  p.add('plastic', Kit.at(Kit.ext(box, 0.32, { bevel: 0.05, curve: 18, round: 3 }), x, y, z - 0.18));
  for (const dy of [0.05, 0.25, 0.45]) p.add('plastic', Kit.at(Kit.box(0.56, 0.02, 0.03, 0.005), x, y + dy, z - 0.342));
  const top = y + 0.6;
  p.add('plastic', Kit.tube([[x, top - 0.06, z - 0.18], [x, top + 0.1, z - 0.18], [x - 0.02, top + 0.26, z - 0.26], [x - 0.03, top + 0.38, z - 0.38]], 0.21, 18, 26)); // prettier-ignore
  const end: Vec3 = [x - 0.031, top + 0.4, z - 0.4];
  p.add('rubber', ...[0, 0.05, 0.1].map((up) => Kit.aim(Kit.torus(0.225, 0.02, 'y', 34, 6), [end[0], end[1] - up * 0.7, end[2] + up * 0.7], [0, 0.7, -0.7]))); // prettier-ignore
  p.add('dark', Kit.aim(Kit.cyl(0.2, 0.008, 'y', 28, 0), end, [0, 0.7, -0.7]));
  // Venturi nozzle for the vapor
  p.add('black', Kit.at(Kit.cyl(0.06, 0.26, 'x', 18), x + 0.34, y + 0.5, z - 0.2), Kit.at(Kit.cyl(0.036, 0.4, 'y', 14), x + 0.27, y + 0.72, z - 0.2)); // prettier-ignore
  p.add('zinc', Kit.boltAt(0.03, 0.04, x + 0.24, y - 0.16, z + 0.1, Math.PI / 2));
  p.anchors.push([x, y + 0.3, z - 0.2]);
}
