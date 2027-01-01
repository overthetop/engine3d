import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { COLUMNS, inTray, PARALLEL, ROWS, TRAY } from '../layout';

const { halfW, halfH, wall, floor, rim } = TRAY;
const CORNER = 0.16;

/** Outline of the inverter around its own middle, wider by "grow". */
export const trayOutline = (grow: number): Vec2[] =>
  Kit.rect(2 * (halfW + grow), 2 * (halfH + grow), CORNER + grow).getPoints(5).slice(0, -1).map(({ x, y }): Vec2 => [x, y]); // prettier-ignore
/** The 12 bolts that hold the inverter to the gear housing. */
export const trayBolts = Kit.along(trayOutline(0.055), 9.8 / 12).map(([x, y]): Vec2 => [x, -y]);

/** Aluminum tray that holds the electronics. The coolant washes the pins on the outside of its floor. */
export function invertercase(p: Part): void {
  const shape = (grow: number) => Kit.poly(trayOutline(grow));
  const inside = () => Kit.holeOf(trayOutline(-wall));
  p.add('diecast', inTray(Kit.plan(shape(-0.01), 0.1, floor, { bevel: 0.006 })));
  // Side walls, open to the outside for the coolant and to the gears for the electronics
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
  for (const [x, z] of trayBolts) p.add('diecast', inTray(Kit.at(Kit.cyl(0.062, 0.1, 'y', 20), x, rim - 0.055, z)));
  for (const [x, z] of Kit.along(trayOutline(0.008), 0.19))
    p.add('diecast', inTray(Kit.at(Kit.cyl(0.02, 0.5, 'y', 8, 0), x, 0.3, z)));
  pins(p);
  // Seats of the two coolant couplings
  p.add('diecast', inTray(Kit.at(Kit.cyl(0.11, 0.1, 'x', 28), -halfW - 0.03, 0.2, 0.62)));
  p.add('diecast', inTray(Kit.at(Kit.cyl(0.11, 0.1, 'x', 28), halfW + 0.03, 0.2, 0.76)));
  p.anchors.push([TRAY.x, TRAY.y + halfH, TRAY.z + 0.3], [TRAY.x - halfW, TRAY.y, TRAY.z + 0.3]);
}

/** The 12 bolts of the inverter, put in from outside. */
export function inverterbolts(p: Part): void {
  for (const [x, z] of trayBolts) {
    p.add('zinc', ...Kit.boltAt(0.032, 0.045, x, rim - 0.105, z, Math.PI).map(inTray));
    p.add('steel', inTray(Kit.at(Kit.cyl(0.024, 0.28, 'y', 8, 0), x, rim + 0.03, z)));
  }
  const [x, z] = trayBolts[0];
  p.anchors.push([TRAY.x + x, TRAY.y + z, TRAY.z + rim - 0.14]);
}

/** Gasket between the inverter and the gear housing: a thin sheet of metal with a rubber bead. */
export function inverterseal(p: Part): void {
  const sheet = Kit.poly(trayOutline(0.05));
  sheet.holes.push(Kit.holeOf(trayOutline(-0.03)));
  p.add('brass', inTray(Kit.plan(sheet, rim - 0.003, rim + 0.003, { bevel: 0 })));
  for (const [x, z] of trayBolts) p.add('brass', inTray(Kit.at(Kit.ring(0.03, 0.06, 0.006, 'y', 24, 0), x, rim, z)));
  const bead = Kit.poly(trayOutline(0.012));
  bead.holes.push(Kit.holeOf(trayOutline(-0.008)));
  p.add('rubber', inTray(Kit.plan(bead, rim - 0.006, rim + 0.006, { bevel: 0.002 })));
  p.anchors.push([TRAY.x, TRAY.y + halfH, TRAY.z + rim]);
}

/** Plate that closes the coolant channel on the outside of the inverter. */
export function coolantplate(p: Part): void {
  p.add('aluDark', inTray(Kit.plan(Kit.poly(trayOutline(0.055)), -0.05, 0, { bevel: 0.01 })));
  p.add('aluDark', inTray(Kit.plan(Kit.poly(trayOutline(-0.1)), -0.085, -0.04, { bevel: 0.018, round: 3 })));
  // Ribs in a fan from one corner, around a flat field for the warning sign
  const corner: Vec2 = [-1.24, 0.84];
  for (let i = 0; i < 9; i++) {
    const a = -0.03 - (i / 8) * 1.51;
    const reach = Math.min(2.4 / Math.max(0.01, Math.cos(a)), 1.62 / Math.max(0.01, -Math.sin(a)));
    const at = (r: number) => [corner[0] + Math.cos(a) * r, -0.098, -(corner[1] + Math.sin(a) * r)] as const;
    p.add('aluDark', inTray(Kit.bar([at(0.5), at(reach)], 0.05, 0.05, () => [0, 1, 0])));
  }
  p.add('aluDark', inTray(Kit.at(Kit.box(0.94, 0.05, 0.56, 0.02), 0.62, -0.1, 0.42)));
  p.label(
    ['HIGH VOLTAGE', 'DANGER TO LIFE'],
    0.84,
    0.46,
    [TRAY.x + 0.62, TRAY.y + 0.42, TRAY.z - 0.127, 0, Math.PI, 0],
    {
      background: '#e0a100',
      color: '#15130a',
      metalness: 0,
      roughness: 0.5,
    },
  );
  p.anchors.push([TRAY.x, TRAY.y + 0.5, TRAY.z - 0.1], [TRAY.x + 0.6, TRAY.y + 0.4, TRAY.z - 0.13]);
}

/** Oval pins behind every power module, seen when the plate over the coolant channel is off. */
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
