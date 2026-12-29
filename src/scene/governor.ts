import { CONFIG } from '../config';

const { slowFrameMs: SLOW, minDpr: MIN_PIXEL_RATIO } = CONFIG.quality;
const WINDOW = 45;
/** Frames skipped at the start of each window, while the last change settles. */
const SETTLE = 5;

/** The quality settings the governor may lower. */
export interface Quality {
  pixelRatio: number;
  contactShading: boolean;
}

/**
 * Lowers the quality when frames run slow: first contact shading, then the pixel ratio.
 * A lower pixel ratio that does not help is undone, and then nothing changes any more.
 */
export class Governor {
  private frames: number[] = [];
  private trial: { ms: number; pixelRatio: number } | null = null;

  constructor(public locked = false) {}

  /** Report the time of one frame. Returns a change to make, if any. */
  report(ms: number, now: Quality): Partial<Quality> | null {
    if (this.locked || ms <= 0 || ms > 250) return null;
    this.frames.push(ms);
    if (this.frames.length < WINDOW) return null;
    const average = this.frames.slice(SETTLE).reduce((sum, each) => sum + each, 0) / (WINDOW - SETTLE);
    this.frames = [];
    return this.decide(average, now);
  }

  private decide(ms: number, now: Quality): Partial<Quality> | null {
    const { trial } = this;
    this.trial = null;
    if (trial && ms > trial.ms * 0.92) {
      this.locked = true;
      return { pixelRatio: trial.pixelRatio };
    }
    if (ms <= SLOW) return null;
    if (now.contactShading) return { contactShading: false };
    if (now.pixelRatio <= MIN_PIXEL_RATIO) return null;
    this.trial = { ms, pixelRatio: now.pixelRatio };
    return { pixelRatio: Math.max(MIN_PIXEL_RATIO, now.pixelRatio * 0.8) };
  }
}
