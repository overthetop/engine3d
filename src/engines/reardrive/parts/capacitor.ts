import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { inTray, TRAY } from '../layout';

const X = 1.04;
const BOTTOM = TRAY.floor + 0.005;

/** Film capacitor between the battery and the power modules. */
export function capacitor(p: Part): void {
  const layer = (y: number, w: number, d: number) => ({ y, w, d, r: 0.045, x: X, z: -0.06 });
  p.add('black', inTray(Kit.loft([layer(BOTTOM, 0.52, 1.62), layer(0.49, 0.52, 1.62), layer(0.51, 0.49, 1.59)])));
  for (let i = 0; i < 9; i++)
    p.add('black', inTray(Kit.at(Kit.box(0.5, 0.012, 0.02, 0.003), X, 0.514, -0.78 + i * 0.18)));
  p.label(['550 µF  430 V DC', 'FILM CAPACITOR'], 0.72, 0.2, [TRAY.x + X, TRAY.y, TRAY.z - 0.524, 0, Math.PI, Math.PI / 2], { background: '#d9dde0', color: '#15181c', metalness: 0, roughness: 0.6 }); // prettier-ignore
  // Terminals toward the modules, in pairs
  for (let i = 0; i < 6; i++) {
    const z = -0.7 + i * 0.29;
    for (const [y, dz] of [[0.243, 0], [0.268, 0.1]] as const)
      p.add('copper', inTray(Kit.at(Kit.box(0.13, 0.012, 0.08, 0.002), 0.735, y, z + dz))); // prettier-ignore
    p.add('zinc', ...Kit.boltAt(0.018, 0.018, 0.7, 0.274, z + 0.1).map(inTray));
  }
  // Input from the battery plug, with a ring that holds back electric noise
  for (const [i, x] of [0.93, 1.13].entries()) {
    p.add('copper', inTray(Kit.at(Kit.box(0.1, 0.02, 0.2, 0.003), x, 0.4, 0.84)));
    p.add(i ? 'red' : 'plastic', inTray(Kit.at(Kit.box(0.12, 0.06, 0.05, 0.006), x, 0.4, 0.775)));
  }
  // Chain of resistors across both terminals, which measures the voltage
  p.add('pcb', inTray(Kit.at(Kit.box(0.34, 0.014, 0.048, 0.002), 1.03, 0.437, 0.776)));
  for (let i = 0; i < 6; i++)
    p.add('dark', inTray(Kit.at(Kit.box(0.036, 0.016, 0.03, 0.002), 0.905 + i * 0.05, 0.451, 0.776)));
  const core = Kit.rect(0.4, 0.16, 0.05, 1.03, 0.4);
  core.holes.push(Kit.rectPath(0.34, 0.09, 0.03, 1.03, 0.4));
  p.add('dark', inTray(Kit.at(Kit.ext(core, 0.06), 0, 0, 0.87)));
  p.anchors.push([TRAY.x + X, TRAY.y - 0.1, TRAY.z - 0.5], [TRAY.x + X, TRAY.y + 0.84, TRAY.z - 0.4]);
}
