/* Explosion, cutaway, guides and camera framing, on the small engine of the tests. */
import { Group, PerspectiveCamera, Vector3 } from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { beforeEach, describe, expect, it } from 'vitest';
import { Assembly } from '../../src/modeling/assembly';
import type { Part } from '../../src/modeling/part';
import { CameraRig } from '../../src/scene/camera-rig';
import { Cutaway } from '../../src/scene/cutaway';
import { Explosion } from '../../src/scene/explosion';
import engine from '../fixtures/motor';

let assembly: Assembly;
const part = (id: string): Part => {
  const found = assembly.part(id);
  if (!found) throw new Error(`No part ${id}`);
  return found;
};
/** Run frames until nothing moves any more. */
const settle = (update: (dt: number) => boolean) => {
  for (let i = 0; i < 2000 && update(1 / 60); i++);
};

beforeEach(() => {
  assembly = new Assembly(engine);
});

describe('Explosion', () => {
  const seated = () => assembly.parts.every((p) => p.group.position.equals(p.assembledPos));

  it('moves every part but the fixed one, and brings all back exactly', () => {
    const explosion = new Explosion(assembly);
    explosion.set(1);
    settle((dt) => explosion.update(dt));
    expect(explosion.value).toBe(1);
    expect(part('stator').group.position.equals(part('stator').assembledPos)).toBe(true);
    expect(part('cap').group.position.z).toBeCloseTo(1.3 + 6);
    explosion.set(0);
    settle((dt) => explosion.update(dt));
    expect(seated()).toBe(true);
  });

  it('starts inner parts later', () => {
    expect(part('rotor').travel(0.1)).toBe(0);
    expect(part('cap').travel(0.1)).toBeCloseTo(0.1);
  });

  it('stays between 0 and 1', () => {
    const explosion = new Explosion(assembly);
    explosion.set(7);
    expect(explosion.target).toBe(1);
    explosion.set(-1);
    expect(explosion.target).toBe(0);
  });

  it('sweeps up and down by itself, and stops where it is', () => {
    const explosion = new Explosion(assembly);
    const seen: number[] = [];
    explosion.play(true);
    for (let i = 0; i < 16 * 20; i++) {
      expect(explosion.update(1 / 20)).toBe(true);
      seen.push(explosion.value);
    }
    expect(Math.max(...seen)).toBeGreaterThan(0.98);
    expect(seen.at(-1)).toBeLessThan(0.3);
    explosion.play(false);
    expect(explosion.target).toBe(explosion.value);
  });

  it('starts the sweep from where the parts are', () => {
    const explosion = new Explosion(assembly);
    explosion.set(0.5);
    settle((dt) => explosion.update(dt));
    explosion.play(true);
    explosion.update(1 / 60);
    expect(explosion.value).toBeCloseTo(0.5, 1);
  });

  it('draws guides only for parts that have moved and are included', () => {
    const explosion = new Explosion(assembly);
    const { guides } = explosion;
    explosion.set(1);
    settle((dt) => explosion.update(dt));
    expect(guides.lines.visible).toBe(false);
    guides.on = true;
    guides.limit((p) => p.id !== 'plug');
    guides.update(1);
    expect(guides.lines.visible).toBe(true);
    const { position } = guides.lines.geometry.attributes;
    const ends = assembly.parts.map((p, i) => [p.id, position.getY(i * 2 + 1) > -99]);
    expect(Object.fromEntries(ends)).toEqual({ stator: false, rotor: true, cap: true, plug: false });
    expect(position.getZ(5) - position.getZ(4)).toBeCloseTo(6);
  });
});

describe('Cutaway', () => {
  const ghosts = () => Object.fromEntries(assembly.parts.map((p) => [p.id, p.ghost]));
  const show = (cutaway: Cutaway, explode = 0) => settle((dt) => cutaway.update(dt, explode));

  it('turns the housings to glass in X-ray, and back', () => {
    const cutaway = new Cutaway(assembly);
    cutaway.xray = true;
    show(cutaway);
    expect(ghosts()).toEqual({ stator: 1, rotor: 0, cap: 1, plug: 1 });
    expect(part('stator').materials.every((m) => m.transparent && !m.depthWrite)).toBe(true);
    expect(part('stator').meshes.some((mesh) => mesh.castShadow)).toBe(false);
    cutaway.xray = false;
    show(cutaway);
    expect(ghosts()).toEqual({ stator: 0, rotor: 0, cap: 0, plug: 0 });
    expect(part('stator').materials.every((m) => !m.transparent && m.depthWrite)).toBe(true);
    expect(part('stator').meshes.every((mesh) => mesh.castShadow)).toBe(true);
  });

  it('dims the other selected or filtered parts', () => {
    const cutaway = new Cutaway(assembly);
    cutaway.filter = 'rotating';
    show(cutaway);
    expect(ghosts()).toEqual({ stator: 1, rotor: 0, cap: 1, plug: 1 });
    expect(cutaway.matches(part('cap'))).toBe(false);
  });

  it('opens what covers the chosen device, as long as the engine is together', () => {
    const cutaway = new Cutaway(assembly);
    cutaway.selected = part('plug');
    cutaway.hidingDevice = ['stator'];
    show(cutaway);
    expect(part('stator').ghost).toBe(1);
    show(cutaway, 1);
    expect(part('stator').ghost).toBe(0);
  });

  it('opens what covers the selected part', () => {
    const cutaway = new Cutaway(assembly);
    cutaway.selected = part('rotor');
    show(cutaway);
    expect(ghosts()).toEqual({ stator: 1, rotor: 0, cap: 1, plug: 1 });
    show(cutaway, 1); // out in the open, nothing covers it
    expect(ghosts()).toEqual({ stator: 0, rotor: 0, cap: 0, plug: 0 });
    cutaway.xray = true;
    show(cutaway);
    expect(part('stator').uniforms.uGhostA.value).toBe(0.7);
  });

  it('skips internal parts only while the engine is closed and has been drawn once', () => {
    const cutaway = new Cutaway(assembly);
    const visible = (explode: number) => {
      show(cutaway, explode);
      return part('rotor').group.visible;
    };
    expect(visible(0)).toBe(true);
    assembly.warm = true;
    expect(visible(0)).toBe(false);
    expect(visible(0.5)).toBe(true);
    cutaway.selected = part('rotor');
    expect(visible(0)).toBe(true);
    cutaway.use(assembly);
    expect(visible(0)).toBe(false);
  });

  it('skips the hidden pieces of a part in the same way', () => {
    const cutaway = new Cutaway(assembly);
    const piece = new Group();
    part('cap').hidden.push(piece);
    assembly.warm = true;
    show(cutaway);
    expect(piece.visible).toBe(false);
    expect(part('cap').group.visible).toBe(true);
    show(cutaway, 0.5);
    expect(piece.visible).toBe(true);
    cutaway.selected = part('cap');
    show(cutaway);
    expect(piece.visible).toBe(true);
  });
});

describe('CameraRig', () => {
  const inset = { left: 300, right: 0, top: 60, bottom: 100 };
  const setUp = () => {
    const camera = new PerspectiveCamera(30, 1.6, 0.2, 90);
    const controls = new OrbitControls(camera);
    const rig = new CameraRig(camera, controls, assembly);
    rig.layout(1280, 800, inset);
    rig.home(0, true);
    return { camera, controls, rig };
  };

  it('keeps the whole engine inside the space the panels leave', () => {
    const { camera, rig } = setUp();
    rig.update(1);
    camera.updateMatrixWorld();
    for (const explode of [0, 1]) {
      rig.home(explode, true);
      rig.update(1);
      camera.updateMatrixWorld();
      camera.updateProjectionMatrix();
      for (const p of assembly.parts) {
        for (const point of p.hull) {
          const at = point.clone().add(p.offset(explode, new Vector3())).project(camera);
          expect(((at.x + 1) / 2) * 1280).toBeGreaterThan(inset.left);
          expect(((1 - at.y) / 2) * 800).toBeGreaterThan(inset.top);
          expect(((1 - at.y) / 2) * 800).toBeLessThan(800 - inset.bottom);
        }
      }
    }
  });

  it('glides to a part and arrives', () => {
    const { controls, rig } = setUp();
    rig.focus(part('plug'), 0);
    expect(rig.goal).not.toBeNull();
    const goal = rig.goal?.center.clone() ?? new Vector3();
    settle((dt) => rig.update(dt));
    expect(rig.goal).toBeNull();
    expect(controls.target.distanceTo(goal)).toBeLessThan(0.01);
  });

  it('gives way to the hand of the user', () => {
    const { controls, rig } = setUp();
    rig.focus(part('plug'), 0);
    controls.dispatchEvent({ type: 'start' });
    expect(rig.goal).toBeNull();
    expect(rig.userMoved).toBe(true);
  });

  it('follows a part that travels, and widens for the whole engine', () => {
    const { camera, controls, rig } = setUp();
    const distance = () => camera.position.distanceTo(controls.target);
    const before = distance();
    rig.explodeChanged(0, 1);
    expect(distance()).toBeGreaterThan(before);
    const target = controls.target.clone();
    rig.focus(part('cap'), 0);
    rig.explodeChanged(0, 1);
    expect(controls.target.z - target.z).toBeCloseTo(6);
    rig.home(1);
    rig.explodeChanged(1, 0);
    expect(rig.goal?.distance).toBeCloseTo(rig.frame(0).distance);
  });
});
