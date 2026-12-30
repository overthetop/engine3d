import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { inTray, TRAY } from '../layout';
import { lidBolts, trayOutline } from './invertercase';

/** Lid of the inverter. It also keeps radio noise in. */
export function invertercover(p: Part): void {
  const y = TRAY.rim;
  const lid = (grow: number) => Kit.poly(trayOutline(grow));
  p.add('rubber', inTray(Kit.plan(lid(0.03), y, y + 0.012, { bevel: 0 })));
  p.add('aluDark', inTray(Kit.plan(lid(0.06), y + 0.01, y + 0.055, { bevel: 0.012 })));
  p.add('aluDark', inTray(Kit.plan(lid(-0.06), y + 0.045, y + 0.1, { bevel: 0.025, round: 3 })));
  // Ribs in a fan from one corner, around a flat field for the warning sign
  const corner: Vec2 = [-1.24, 0.84];
  for (let i = 0; i < 9; i++) {
    const a = -0.03 - (i / 8) * 1.51;
    const reach = Math.min(2.44 / Math.max(0.01, Math.cos(a)), 1.66 / Math.max(0.01, -Math.sin(a)));
    const from = 0.5;
    const at = (r: number) => [corner[0] + Math.cos(a) * r, y + 0.112, -(corner[1] + Math.sin(a) * r)] as const;
    p.add('aluDark', inTray(Kit.bar([at(from), at(reach)], 0.05, 0.05, () => [0, 1, 0])));
  }
  p.add('aluDark', inTray(Kit.at(Kit.box(0.94, 0.05, 0.56, 0.02), 0.62, y + 0.11, 0.42)));
  p.add('zinc', ...lidBolts.flatMap(([x, z]) => Kit.boltAt(0.027, 0.034, x, y + 0.055, z).map(inTray)));
  p.label(['HIGH VOLTAGE', '350 V DC'], 0.84, 0.46, [TRAY.x + 0.62, TRAY.y + 0.42, TRAY.z - y - 0.137, 0, Math.PI, 0], {
    background: '#e0a100',
    color: '#15130a',
    metalness: 0,
    roughness: 0.5,
  });
  // Vent that lets air through but no water
  p.add('black', inTray(Kit.at(Kit.cyl(0.07, 0.04, 'y', 28), -1.12, y + 0.12, -0.72)));
  p.add('black', inTray(Kit.at(Kit.gear(0.055, 12, 0.03).rotateX(Math.PI / 2), -1.12, y + 0.15, -0.72)));
  p.anchors.push([TRAY.x, TRAY.y + 0.5, TRAY.z - 0.7], [TRAY.x + 0.6, TRAY.y + 0.4, TRAY.z - 0.74]);
}
