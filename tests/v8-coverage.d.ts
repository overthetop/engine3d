declare module '@bcoe/v8-coverage' {
  import type { Profiler } from 'node:inspector';

  interface ProcessCoverage {
    result: Profiler.ScriptCoverage[];
  }
  /** Add up what several runs of the same scripts covered. */
  export function mergeProcessCovs(runs: readonly ProcessCoverage[]): ProcessCoverage;
}
