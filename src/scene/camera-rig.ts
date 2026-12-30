import { type PerspectiveCamera, Spherical, Vector3 } from 'three';
import type { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CONFIG } from '../config';
import { damp, RAD, wrap } from '../math';
import type { Assembly } from '../modeling/assembly';
import type { Part } from '../modeling/part';
import type { DeviceSpot } from './devices';

/** Space taken by panels at each edge of the window, in pixels. */
export interface Inset {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/** What the camera looks at, and from how far. */
interface Frame {
  center: Vector3;
  distance: number;
}

interface Goal extends Frame {
  theta: number;
  phi: number;
}

type Angles = readonly [azimuth: number, elevation: number];

const UP = new Vector3(0, 1, 0);
const TABLE_STEPS = 10;
/** The camera does not go nearer by itself. */
const CLOSEST = 4;
const TURN = Math.PI * 2;

/** Frames the engine or one part in the space between the panels, and moves the camera there. */
export class CameraRig {
  goal: Goal | null = null;
  /** The part being framed, if any. */
  follow: Part | null = null;
  /** The spot of that part being looked at closely, if any. */
  private spot: DeviceSpot | null = null;
  /** True once the user or a selection moved the camera, so that layout changes leave it alone. */
  userMoved = false;
  inset: Inset = { left: 0, right: 0, top: 0, bottom: 0 };
  private size: readonly [width: number, height: number] = [1, 1];
  private shift: [number, number] = [0, 0];
  private shiftDue = true;
  /** Framing of the whole engine at every tenth of the explode amount. */
  private table: readonly Frame[] = [];

  constructor(
    private readonly camera: PerspectiveCamera,
    private readonly controls: OrbitControls,
    private assembly: Assembly,
  ) {
    controls.addEventListener('start', () => {
      this.goal = null; // the user's hand always wins
      this.userMoved = true;
    });
  }

  use(assembly: Assembly): void {
    this.assembly = assembly;
  }

  layout(width: number, height: number, inset: Inset): void {
    if (this.size[0] !== width || this.size[1] !== height) this.shiftDue = true;
    this.size = [width, height];
    this.inset = inset;
    const direction = toward(this.assembly.engine.view);
    this.table = Array.from({ length: TABLE_STEPS + 1 }, (_, i) =>
      this.fit(this.assembly.parts, i / TABLE_STEPS, direction, 1.13 - i * 0.01),
    );
  }

  /** Framing of the whole engine at an explode amount. */
  frame(explode: number): Frame {
    const x = Math.min(TABLE_STEPS - 1e-4, explode * TABLE_STEPS);
    const i = Math.floor(x);
    const a = this.table[i];
    const b = this.table[i + 1];
    return {
      center: a.center.clone().lerp(b.center, x - i),
      distance: a.distance + (b.distance - a.distance) * (x - i),
    };
  }

  /** Show the whole engine from its home view. */
  home(explode: number, instant = false): void {
    this.follow = null;
    this.userMoved = false;
    this.go(this.frame(explode), this.assembly.engine.view, instant);
  }

  /** Aim again at the same target, because the panels have moved. */
  refocus(explode: number): void {
    if (!this.follow || !this.goal) return;
    if (this.spot) this.approach(this.follow, explode, this.spot);
    else this.focus(this.follow, explode);
  }

  focus(part: Part, explode: number): void {
    this.follow = part;
    this.spot = null;
    this.userMoved = true;
    this.go(this.framePart(part, explode), part.definition.view);
  }

  /** Look closely at one spot of a part, from the side it faces. */
  approach(part: Part, explode: number, spot: DeviceSpot): void {
    const { middle: at, out } = spot;
    const [azimuth, elevation] = part.definition.view;
    const level = Math.hypot(out[0], out[2]);
    const isUpright = level < 0.3 * Math.abs(out[1]);
    this.follow = part;
    this.spot = spot;
    this.userMoved = true;
    this.go({ center: part.offset(explode, new Vector3()).add(new Vector3(...at)), distance: CLOSEST }, [
      isUpright ? azimuth : Math.atan2(out[0], out[2]) / RAD,
      Math.max(elevation, Math.min(50, Math.atan2(out[1], level) / RAD)),
    ]);
  }

  go({ center, distance }: Frame, view: Angles, instant = false): void {
    if (instant) {
      this.goal = null;
      this.controls.target.copy(center);
      this.camera.position.copy(center).addScaledVector(toward(view), distance);
      this.controls.update();
      this.jumpToInset();
    } else this.goal = { center, distance, theta: view[0] * RAD, phi: (90 - view[1]) * RAD };
  }

  /** Keep framing while parts travel, without changing the user's angle or zoom. */
  explodeChanged(from: number, to: number): void {
    const { target } = this.controls;
    const { position } = this.camera;
    const { follow, goal } = this;
    if (follow && !follow.splits) {
      const step = follow.offset(to, new Vector3()).sub(follow.offset(from, new Vector3()));
      target.add(step);
      position.add(step);
      goal?.center.add(step);
      return;
    }
    // Parts on both banks also spread apart, so their framing has to widen like the whole engine's
    const frameAt = (explode: number) => (follow ? this.framePart(follow, explode) : this.frame(explode));
    const a = frameAt(from);
    const b = frameAt(to);
    const zoom = b.distance / a.distance;
    const step = b.center.sub(a.center);
    position.sub(target).multiplyScalar(zoom);
    target.add(step);
    position.add(target);
    if (goal) {
      goal.center.add(step);
      goal.distance *= zoom;
    }
  }

  /** Advance by dt seconds. Returns true while the camera moves by itself. */
  update(dt: number): boolean {
    const shifted = this.updateShift(dt);
    return this.updateGoal(dt) || shifted;
  }

  private framePart(part: Part, explode: number): Frame {
    const frame = this.fit([part], explode, toward(part.definition.view), 1.4);
    return { center: frame.center, distance: Math.max(frame.distance, CLOSEST) };
  }

  /** Where the middle of the free area is, compared with the middle of the window. */
  private wantedShift(): [number, number] {
    const { left, right, top, bottom } = this.inset;
    return [(right - left) / 2, (bottom - top) / 2];
  }

  private jumpToInset(): void {
    this.shift = this.wantedShift();
    this.shiftDue = true;
  }

  private updateShift(dt: number): boolean {
    const wanted = this.wantedShift();
    if (!this.shiftDue && this.shift[0] === wanted[0] && this.shift[1] === wanted[1]) return false;
    this.shiftDue = false;
    this.shift = [damp(this.shift[0], wanted[0], 7, dt, 0.3), damp(this.shift[1], wanted[1], 7, dt, 0.3)];
    const [w, h] = this.size;
    this.camera.setViewOffset(w, h, this.shift[0], this.shift[1], w, h);
    return true;
  }

  private updateGoal(dt: number): boolean {
    const { goal } = this;
    if (!goal) return false;
    const { target } = this.controls;
    const now = new Spherical().setFromVector3(this.camera.position.clone().sub(target));
    const turn = wrap(goal.theta - now.theta + Math.PI, TURN) - Math.PI; // the short way round
    const step = 1 - Math.exp(-CONFIG.damping.camera * dt);
    target.lerp(goal.center, step);
    now.theta += turn * step;
    now.phi += (goal.phi - now.phi) * step;
    now.radius += (goal.distance - now.radius) * step;
    this.camera.position.setFromSpherical(now).add(target);
    const arrived =
      Math.abs(turn) < 1e-3 &&
      Math.abs(goal.phi - now.phi) < 1e-3 &&
      Math.abs(goal.distance - now.radius) < 4e-3 &&
      target.distanceTo(goal.center) < 2e-3;
    if (arrived) this.goal = null;
    return true;
  }

  /** Center and distance at which the parts just fill the area left by the panels. */
  private fit(parts: readonly Part[], explode: number, direction: Vector3, margin: number): Frame {
    const right = UP.clone().cross(direction).normalize();
    const up = direction.clone().cross(right);
    const points = projectHulls(parts, explode, [right, up, direction]);
    const slopes = this.slopes(margin);
    const [cx, cy, cz] = [0, 1, 2].map((axis) => middle(points, axis));
    const center = [cx, cy];
    let distance = 0;
    // Perspective shifts the visual center, so refine a few times
    for (let i = 0; i < 6; i++) {
      distance = 0;
      for (const p of points) {
        for (const axis of [0, 1]) {
          distance = Math.max(distance, Math.abs(p[axis] - center[axis]) / slopes[axis] + p[2] - cz);
        }
      }
      for (const axis of [0, 1]) {
        let low = Infinity;
        let high = -Infinity;
        for (const p of points) {
          const slope = (p[axis] - center[axis]) / (distance - p[2] + cz);
          low = Math.min(low, slope);
          high = Math.max(high, slope);
        }
        center[axis] += ((low + high) / 2) * distance * 0.9;
      }
    }
    return {
      center: right.multiplyScalar(center[0]).addScaledVector(up, center[1]).addScaledVector(direction, cz),
      distance,
    };
  }

  /** Half width and half height of the free area at distance 1. */
  private slopes(margin: number): readonly [x: number, y: number] {
    const [w, h] = this.size;
    const { left, right, top, bottom } = this.inset;
    const half = Math.tan((CONFIG.camera.fov * RAD) / 2);
    const x = (half * Math.max(0.25, (w - left - right) / w) * w) / h / margin;
    const y = (half * Math.max(0.25, (h - top - bottom) / h)) / margin;
    return [x, y];
  }
}

/** Unit vector from the engine toward the camera. */
export function toward([azimuth, elevation]: Angles): Vector3 {
  return new Vector3().setFromSphericalCoords(1, (90 - elevation) * RAD, azimuth * RAD);
}

/** Surface points of the parts at an explode amount, along three axes. */
function projectHulls(parts: readonly Part[], explode: number, axes: readonly Vector3[]): number[][] {
  const offset = new Vector3();
  const v = new Vector3();
  return parts.flatMap((part) => {
    part.offset(explode, offset);
    return part.hull.map((point) => {
      v.copy(point).add(offset);
      v.x += part.lateral(explode, part.side(point.x));
      return axes.map((axis) => v.dot(axis));
    });
  });
}

function middle(points: readonly number[][], axis: number): number {
  let low = Infinity;
  let high = -Infinity;
  for (const p of points) {
    low = Math.min(low, p[axis]);
    high = Math.max(high, p[axis]);
  }
  return (low + high) / 2;
}
