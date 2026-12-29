import type { Vec2 } from '../../../types';
import { CanvasTexture, Group, Mesh, RepeatWrapping, SRGBColorSpace } from 'three';
import * as Kit from '../../../modeling/kit';
import type { DieselMoving } from '../moving';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';
import { belt } from '../../../modeling/belt';
import { context2d } from '../../../modeling/canvas';

/** Timing drive and water pump. */
export function timing(p: Part, moving: DieselMoving): void {
  const z = 2.52;
  const W = 0.19;
  const wheels = [
    { x: 0, y: 0, r: 0.2, t: 20 },
    { x: 0.62, y: 1.35, r: 0.2, t: 20 },
    { x: dims.camX, y: dims.camY, r: 0.4, t: 40 },
    { x: -0.52, y: 1.75, r: 0.15, t: 0 },
  ];
  moving.timing = [];
  wheels.forEach((w, i) => {
    const spin = new Group();
    spin.position.set(w.x, w.y, 0);
    p.content.add(spin);
    const rim = [
      Kit.at(Kit.ring(w.r - 0.05, w.r + 0.035, 0.014, 'z', 40, 0.003), 0, 0, z - W / 2 - 0.012),
      Kit.at(Kit.ring(w.r - 0.05, w.r + 0.035, 0.014, 'z', 40, 0.003), 0, 0, z + W / 2 + 0.012),
    ];
    if (i === 2)
      p.mesh(
        'anod',
        [
          Kit.at(
            Kit.gear(w.r - 0.012, w.t, W, { bore: 0.06, holes: 5, holeR: 0.085, holeAt: 0.225, depth: 0.03 }),
            0,
            0,
            z,
          ),
          ...rim,
        ],
        spin,
      );
    else if (w.t)
      p.mesh('satin', [Kit.at(Kit.gear(w.r - 0.012, w.t, W, { depth: 0.03, bore: 0.05 }), 0, 0, z), ...rim], spin);
    else
      p.mesh(
        'satin',
        [
          Kit.at(Kit.ring(0.06, w.r - 0.006, W, 'z', 36), 0, 0, z),
          ...rim,
          Kit.at(Kit.ring(0.04, 0.07, W + 0.03, 'z', 24), 0, 0, z),
        ],
        spin,
      );
    const extra = [Kit.at(Kit.cyl(0.062, 0.06, 'z', 6), 0, 0, z + W / 2 + 0.03)];
    if (i === 0) {
      // torsional damper: hub, rubber band, grooved rim
      const gr: Vec2[] = [
        [0.33, -0.12],
        [0.44, -0.12],
      ];
      for (let k = 0; k < 5; k++) gr.push([0.44, -0.1 + k * 0.04], [0.412, -0.08 + k * 0.04]);
      gr.push([0.44, 0.1], [0.44, 0.12], [0.33, 0.12], [0.33, -0.12]);
      extra.push(
        Kit.at(Kit.lathe(gr, 48, 'z'), 0, 0, z + 0.27),
        Kit.at(
          Kit.gear(0.31, 60, 0.2, { bore: 0.05, holes: 4, holeR: 0.05, holeAt: 0.19, depth: 0.004 }),
          0,
          0,
          z + 0.27,
        ),
        Kit.at(Kit.cyl(0.085, 0.08, 'z', 6), 0, 0, z + 0.4),
      );
      p.mesh('black', [Kit.at(Kit.ring(0.3, 0.34, 0.21, 'z', 48), 0, 0, z + 0.27)], spin);
    }
    p.mesh('bolt', extra, spin);
    moving.timing.push({ spin, ratio: -0.2 / w.r });
  });
  // Water pump body behind its sprocket, with inlet neck
  p.add(
    'alu',
    Kit.at(
      Kit.lathe(
        [
          [0, -0.1],
          [0.27, -0.1],
          [0.29, -0.07],
          [0.29, 0.0],
          [0.2, 0.04],
          [0.12, 0.1],
          [0, 0.1],
        ],
        40,
        'z',
      ),
      0.62,
      1.35,
      2.31,
    ),
    Kit.tube(
      [
        [0.72, 1.32, 2.27],
        [0.95, 1.26, 2.27],
        [1.1, 1.18, 2.3],
        [1.2, 1.02, 2.34],
      ],
      0.09,
      20,
      18,
    ),
  );
  p.add('black', Kit.at(Kit.ring(0.085, 0.112, 0.12), 1.2, 1.0, 2.34, 0, 0, 0.35));
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    p.add(
      'bolt',
      Kit.bolt(0.025, 0.035).map((g) =>
        Kit.at(g, 0.62 + Math.cos(a) * 0.255, 1.35 + Math.sin(a) * 0.255, 2.31, Math.PI / 2),
      ),
    );
  }
  p.add(
    'forged',
    Kit.at(Kit.box(0.2, 0.42, 0.05), -0.52, 1.68, 2.38),
    Kit.at(Kit.cyl(0.05, 0.16, 'z', 16), -0.52, 1.75, 2.46),
  );
  const { geometry, scale } = belt(wheels, z, W - 0.02);
  const material = beltMaterial(p);
  moving.belt = { texture: material.map, scale };
  p.register(new Mesh(geometry, material));
  p.anchors.push([0, 0, 2.4], [dims.camX, dims.camY, 2.4], [0.62, 1.35, 2.25]);
}

/** Toothed rubber with a gold thread. Its texture moves with the phase. */
function beltMaterial(p: Part) {
  const context = context2d(32, 16);
  context.fillStyle = '#23262c';
  context.fillRect(0, 0, 32, 16);
  context.fillStyle = '#4a4f58';
  context.fillRect(3, 0, 13, 16);
  context.fillStyle = '#c9a24a';
  context.fillRect(0, 7, 32, 2);
  const map = new CanvasTexture(context.canvas);
  map.colorSpace = SRGBColorSpace;
  map.wrapS = RepeatWrapping;
  map.anisotropy = 4;
  const material = p.ownMaterial('black');
  material.color.set(0xffffff);
  material.roughness = 0.75;
  return Object.assign(material, { map });
}
