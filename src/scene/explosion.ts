import { Vector3 } from 'three';
import { CONFIG } from '../config';
import { damp } from '../math';
import type { Assembly } from '../modeling/assembly';
import { Guides } from './guides';

const { seconds: SECONDS, dwell: DWELL } = CONFIG.autoExplode;

/** Moves the parts between their seats (0) and their exploded places (1). */
export class Explosion {
  value = 0;
  target = 0;
  playing = false;
  readonly guides = new Guides();
  private clock = 0;
  private readonly offset = new Vector3();

  constructor(private assembly: Assembly) {
    this.use(assembly);
  }

  /** Switch to another engine, assembled. */
  use(assembly: Assembly): void {
    this.assembly = assembly;
    this.value = this.target = 0;
    this.playing = false;
    this.guides.use(assembly);
    this.apply();
  }

  set(target: number): void {
    this.target = Math.min(1, Math.max(0, target));
  }

  /** Start or stop the automatic sweep. It starts and stops where the parts are. */
  play(on: boolean): void {
    this.playing = on;
    if (on) this.clock = DWELL + (Math.acos(1 - 2 * this.value) / Math.PI) * SECONDS;
    else this.target = this.value;
  }

  /** Advance by dt seconds. Returns true while anything moves. */
  update(dt: number): boolean {
    if (this.playing) this.target = this.sweep(dt);
    const before = this.value;
    this.value = damp(before, this.target, CONFIG.damping.explode, dt, 5e-4);
    if (this.value !== before) this.apply();
    return this.playing || this.value !== before;
  }

  /** Absolute placement from the stored seats: nothing accumulates, so nothing can drift. */
  apply(value = this.value): void {
    for (const part of this.assembly.parts) {
      part.group.position.copy(part.assembledPos).add(part.offset(value, this.offset));
      part.group.quaternion.copy(part.assembledQuat);
      part.banks.forEach((bank, i) => {
        bank.position.x = part.lateral(value, i ? -1 : 1);
      });
    }
    this.guides.update(value);
  }

  /** Cosine sweep from 0 to 1 and back, resting at both ends. */
  private sweep(dt: number): number {
    this.clock = (this.clock + dt) % (2 * (SECONDS + DWELL));
    const half = SECONDS + DWELL;
    const progress = Math.max(0, (this.clock % half) - DWELL) / SECONDS;
    const t = this.clock < half ? progress : 1 - progress;
    return (1 - Math.cos(Math.PI * t)) / 2;
  }
}
