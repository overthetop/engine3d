import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims, MAINS } from '../dims';
import { bar, flange, nuts, pipe } from '../shapes';
import { SEATS } from './covers';

const { x: X, y: Y, r: R } = MAINS.air;

/** Starting air pipe along the covers, with a bursting disc in the branch to every starting valve. */
export function startmain(p: Part): void {
  p.add('case', pipe(R, [X, Y, 2.1], [X, Y, -2.0], 20), Kit.at(Kit.cyl(R * 1.4, 0.035, 'z', 20), X, Y, -2.02));
  for (const z of [2.1, 0.68, -0.68, -1.99]) flange(p, [X, Y, z], [0, 0, 1], R, 8, R * 1.45);
  const [sx, sz] = SEATS.start;
  for (const z of dims.bores) {
    const at = z + sz;
    p.add('case', Kit.tube([[X - 0.02, Y + 0.06, at], [X - 0.09, Y + 0.2, at], [0.42, 4.93, at], [0.405, 5.07, at], [0.36, 5.14, at], [sx + 0.03, 5.14, at]], 0.027, 16, 10)); // prettier-ignore
    flange(p, [X - 0.07, Y + 0.165, at], [-0.35, 1, 0], 0.027, 4, 0.05);
    // Cap over the bursting disc
    p.add('brass', Kit.at(Kit.ring(0.02, 0.034, 0.04, 'y', 14, 0), X + 0.01, Y + 0.105, at + 0.07));
    p.add('red', Kit.at(Kit.cyl(0.036, 0.014, 'y', 14, 0), X + 0.01, Y + 0.13, at + 0.07));
    p.anchors.push([X, Y + 0.09, z]);
  }
  for (const z of [1.36, -1.36]) p.add('enamel', Kit.at(Kit.box(0.05, 0.34, 0.05, 0.006), X + 0.05, Y - 0.24, z));
  p.add('copper', pipe(0.01, [X, Y - 0.08, -1.9], [X, Y - 0.2, -1.9], 6)); // drain
}

/** Main starting valve at the front: a ball valve, and a small one beside it that turns the engine slowly first. */
export function mainstart(p: Part): void {
  const z = 2.34;
  p.add('enamel', Kit.at(Kit.lathe([[0, -0.17], [0.09, -0.17], [0.09, -0.13], [0.14, -0.08], [0.14, 0.08], [0.09, 0.13], [0.09, 0.17], [0, 0.17]], 28, 'z'), X, Y, z)); // prettier-ignore
  flange(p, [X, Y, z - 0.19], [0, 0, 1], R, 8, R * 1.45);
  flange(p, [X, Y, z + 0.19], [0, 0, 1], R, 8, R * 1.45);
  p.add('dark', Kit.at(Kit.cyl(0.08, 0.006, 'z', 20, 0), X, Y, z + 0.208));
  // Pneumatic drive of the ball, with its blocking device
  p.add('alu', Kit.at(Kit.cyl(0.062, 0.36, 'x', 22), X, Y + 0.24, z), Kit.at(Kit.cyl(0.03, 0.12, 'y', 14, 0), X, Y + 0.16, z)); // prettier-ignore
  for (const s of [-1, 1]) p.add('bolt', Kit.at(Kit.cyl(0.07, 0.024, 'x', 22), X + s * 0.18, Y + 0.24, z));
  p.add('red', Kit.at(bar(0.02, 0.02, 0.24), X, Y + 0.32, z + 0.06), Kit.at(Kit.cyl(0.018, 0.05, 'y', 10, 0), X, Y + 0.345, z + 0.17)); // prettier-ignore
  p.add('bolt', nuts(0.012, Kit.circle(6, 0.05).map(([a, b]) => [X + 0.192, Y + 0.24 + a, z + b] as const), [1, 0, 0])); // prettier-ignore
  // Slow turning valve in a bypass
  p.add('case', Kit.tube([[X - 0.1, Y, z + 0.12], [X - 0.19, Y, z + 0.11], [X - 0.22, Y, z], [X - 0.19, Y, z - 0.11], [X - 0.1, Y, z - 0.12]], 0.022, 20, 10)); // prettier-ignore
  p.add('satin', Kit.at(Kit.cyl(0.04, 0.1, 'z', 18, 0), X - 0.22, Y, z), Kit.at(Kit.cyl(0.026, 0.1, 'y', 14, 0), X - 0.22, Y + 0.08, z)); // prettier-ignore
  p.anchors.push([X, Y, z]);
}

/** Starting air distributor on the front end of the camshaft, and the pilot pipes to all starting valves. */
export function distributor(p: Part): void {
  const [x, y] = [dims.camX, dims.camY];
  const z = 2.09;
  p.add('alu', Kit.at(Kit.lathe([[0, 0], [0.17, 0], [0.175, 0.006], [0.175, 0.03], [0.14, 0.04], [0.135, 0.12], [0.1, 0.145], [0, 0.15]], 28, 'z'), x, y, z)); // prettier-ignore
  p.add(
    'bolt',
    nuts(
      0.012,
      Kit.circle(8, 0.157).map(([a, b]) => [x + a, y + b, z + 0.033] as const),
      [0, 0, 1],
    ),
  );
  const [sx, sz] = SEATS.start;
  const stubs = Kit.circle(6, 0.085, 0.3);
  dims.bores.forEach((bore, i) => {
    const [a, b] = stubs[i];
    p.add('brass', Kit.at(Kit.hex(0.016, 0.03, 'z'), x + a, y + b, z + 0.155));
    const lane = 4.36 + i * 0.014;
    const at = bore + sz;
    p.add('copper', Kit.tube([[x + a, y + b, z + 0.16], [x + a * 1.1, y + b + 0.05, z + 0.21], [-0.44, 4.12 + i * 0.01, z + 0.1], [0.1, lane, z + 0.06], [0.385, lane, z - 0.02], [0.4, lane, Math.min(z - 0.1, at + 0.08)], [0.4, lane + 0.05, at + 0.045], [0.385, 4.9, at + 0.045], [0.38, 5.15, at + 0.045], [0.26, 5.28, at + 0.02], [sx, 5.27, at], [sx, 5.225, at]], 0.006, 44, 5)); // prettier-ignore
  });
  p.anchors.push([x, y, z + 0.1]);
}
