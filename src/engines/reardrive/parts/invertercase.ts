import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { COLUMNS, inTray, PARALLEL, POSTS, ROWS, TRAY, TUNNEL } from '../layout';

const { halfW, halfH, wall, floor, rim } = TRAY;
const CORNER = 0.16;

/** Outline of the inverter around its own middle, wider by "grow". */
export const trayOutline = (grow: number): Vec2[] =>
  Kit.rect(2 * (halfW + grow), 2 * (halfH + grow), CORNER + grow).getPoints(5).slice(0, -1).map(({ x, y }): Vec2 => [x, y]); // prettier-ignore
/** The 12 bolts that hold the inverter to the gear housing, and those of its lid. */
export const trayBolts = Kit.along(trayOutline(0.055), 9.4 / 12).map(([x, y]): Vec2 => [x, -y]);
export const lidBolts = Kit.along(trayOutline(0.045), 0.44).map(([x, y]): Vec2 => [x, -y]);

/** x and z in the tray where coolant comes in and goes out. */
export const PORTS = [-0.62, 0.62] as const;

/** Aluminum tray that holds the electronics. The coolant washes the pins under its floor. */
export function invertercase(p: Part): void {
  const shape = (grow: number) => Kit.poly(trayOutline(grow));
  const inside = () => Kit.holeOf(trayOutline(-wall));
  const plate = shape(0);
  plate.holes.push(opening(0.03));
  p.add('diecast', inTray(Kit.plan(plate, 0.1, floor, { bevel: 0.006 })));
  // Side walls, open below for the coolant and above for the electronics
  const side = shape(0);
  side.holes.push(inside());
  p.add('diecast', inTray(Kit.plan(side, 0, rim, { bevel: 0.01 })));
  for (const [low, high] of [
    [0, 0.07],
    [rim - 0.06, rim],
  ] as const) {
    const lip = shape(0.06);
    lip.holes.push(inside());
    p.add('diecast', inTray(Kit.plan(lip, low, high, { bevel: 0.01 }))); // prettier-ignore
    p.add('deck', inTray(Kit.plan(lip, low ? high - 0.002 : -0.002, low ? high + 0.002 : 0.002, { bevel: 0 })));
  }
  const duct = Kit.poly(Kit.hull([[POSTS[0][0], -POSTS[0][1], TUNNEL.r + 0.03], [POSTS[2][0], -POSTS[2][1], TUNNEL.r + 0.03]])); // prettier-ignore
  duct.holes.push(opening(0));
  p.add('diecast', inTray(Kit.plan(duct, 0, floor + 0.05, { bevel: 0.006 })));
  p.add('rubber', inTray(Kit.at(Kit.plan(gasket(), 0, 0.012, { bevel: 0 }), 0, 0.004, 0)));
  for (const [x, z] of trayBolts) {
    p.add('diecast', inTray(Kit.at(Kit.cyl(0.062, 0.09, 'y', 20), x, 0.045, z)));
    p.add('zinc', ...Kit.boltAt(0.03, 0.04, x, 0.09, z).map(inTray));
  }
  for (const [x, z] of lidBolts) p.add('diecast', inTray(Kit.at(Kit.cyl(0.055, 0.16, 'y', 20), x, rim - 0.09, z)));
  for (const [x, z] of Kit.along(trayOutline(0.008), 0.19))
    p.add('diecast', inTray(Kit.at(Kit.cyl(0.02, 0.5, 'y', 8, 0), x, 0.3, z)));
  pins(p);
  for (const z of PORTS) {
    p.add('diecast', inTray(Kit.at(Kit.cyl(0.1, 0.12, 'x', 28), -halfW - 0.05, 0.2, z)));
    p.add('polish', inTray(Kit.at(Kit.ring(0.05, 0.064, 0.2, 'x', 28), -halfW - 0.18, 0.2, z)));
  }
  p.anchors.push([TRAY.x, TRAY.y + halfH, TRAY.z - 0.3], [TRAY.x - halfW, TRAY.y, TRAY.z - 0.3]);
}

/** Hole for the phase bars. */
const opening = (grow: number) =>
  Kit.holeOf(Kit.hull([[POSTS[0][0], -POSTS[0][1], TUNNEL.r], [POSTS[2][0], -POSTS[2][1], TUNNEL.r]], grow)); // prettier-ignore

function gasket() {
  const shape = Kit.poly(trayOutline(0.02));
  shape.holes.push(Kit.holeOf(trayOutline(0)));
  return shape;
}

/** Oval pins below every power module, seen from the back when the inverter is off. */
function pins(p: Part): void {
  const pin = () => Kit.at(Kit.cyl(0.0125, 0.085, 'y', 6, 0).scale(1.7, 1, 1), 0, 0.06, 0);
  for (const row of ROWS)
    for (const column of Object.values(COLUMNS))
      for (const dz of PARALLEL)
        for (let i = 0; i < 10; i++) {
          const x = column - 0.09 + (i % 5) * 0.045 + (i > 4 ? 0.0225 : 0);
          p.add('deck', inTray(pin().translate(x, 0, row + dz + (i > 4 ? 0.035 : 0) - 0.0175)));
        }
}
