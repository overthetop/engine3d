export const RAD = Math.PI / 180;

/** Remainder that is never negative. */
export const wrap = (value: number, period: number): number => ((value % period) + period) % period;

/** Frame-rate independent damping that lands exactly on the target. */
export function damp(value: number, target: number, rate: number, dt: number, epsilon = 1e-4): number {
  const next = value + (target - value) * (1 - Math.exp(-rate * dt));
  return Math.abs(target - next) < epsilon ? target : next;
}

/** 0 below a, 1 above b, with a smooth step between. */
export function smooth(a: number, b: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
