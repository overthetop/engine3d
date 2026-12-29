import { Object3D } from 'three';
import { byId } from '../ui/dom';
import type { App } from './app';

interface Run {
  name: string;
  fps: number;
  p95ms: number;
  cpuMedian: number;
  cpuP95: number;
  calls: number;
  triangles: number;
}

export interface BenchResult {
  gpu: string;
  size: string;
  dpr: number;
  engine: string;
  contactShading: boolean;
  runs: Run[];
}

interface Scenario {
  name: string;
  setup: () => void;
  eachFrame?: () => void;
}

const SETTLE_MS = 700;
const COLUMN_WIDTHS = [30, 10, 8, 14, 0];

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
const at = (sorted: readonly number[], share: number) => sorted[Math.floor(sorted.length * share)] ?? 0;
const round = (value: number, digits: number) => Number(value.toFixed(digits));

/** Scripted run that measures real frames on this machine. */
export async function runBenchmark(
  app: App,
  seconds = 5,
  onRun: (index: number) => void = () => {},
): Promise<BenchResult> {
  const runs: Run[] = [];
  for (const [i, scenario] of scenarios(app).entries()) {
    onRun(i);
    runs.push(await measure(app, scenario, seconds));
  }
  app.setRunning(false);
  app.setGuides(false);
  app.setExplode(0);
  app.resetView();
  const { viewer } = app;
  return {
    gpu: gpuName(viewer.renderer.getContext()),
    size: `${viewer.width}×${viewer.height}`,
    dpr: round(viewer.pixelRatio, 2),
    engine: app.assembly.engine.id,
    contactShading: viewer.contact.on,
    runs,
  };
}

/** ?bench: run it and show the result on the page. */
export async function showBenchmark(app: App): Promise<void> {
  const { t, list } = app.i18n;
  const names = list('benchRuns');
  const box = byId('stats');
  box.hidden = false;
  const result = await runBenchmark(app, 5, (i) => {
    box.textContent = t('benchRunning', { name: names[i] });
  });
  const { gpu, size, dpr, engine, contactShading, runs } = result;
  const ao = t(contactShading ? 'on' : 'off');
  const head = t('benchHead', { size, dpr, engine: app.i18n.engine(engine).name, ao });
  const rows = runs.map((run, i) => [names[i], run.fps, run.p95ms, run.cpuMedian, run.calls]);
  box.textContent = `${gpu}\n${head}\n\n${[list('benchCols'), ...rows].map(tableRow).join('\n')}`;
}

function scenarios(app: App): Scenario[] {
  const { camera, controls, rig } = app.viewer;
  const orbit = () => {
    rig.userMoved = true;
    camera.position.sub(controls.target).applyAxisAngle(Object3D.DEFAULT_UP, 0.01).add(controls.target);
    app.invalidate();
  };
  return [
    {
      name: 'Orbit, assembled',
      setup: () => {
        app.setRunning(false);
        app.setExplode(0);
        app.resetView();
        orbit();
      },
      eachFrame: orbit,
    },
    { name: 'Auto explode', setup: () => app.setPlaying(true) },
    {
      name: 'Cycle + X-ray',
      setup: () => {
        app.setPlaying(false);
        app.setExplode(0);
        app.setXray(true);
        app.setRunning(true);
      },
    },
    {
      name: 'Cycle + exploded + guides',
      setup: () => {
        app.setXray(false);
        app.setGuides(true);
        app.setExplode(1);
      },
    },
  ];
}

async function measure(app: App, { name, setup, eachFrame }: Scenario, seconds: number): Promise<Run> {
  const frames: number[] = [];
  const scripts: number[] = [];
  let calls = 0;
  let triangles = 0;
  setup();
  await wait(SETTLE_MS);
  app.onFrame = (frameMs, scriptMs) => {
    if (frameMs > 0) {
      const { render } = app.viewer.renderer.info;
      frames.push(frameMs);
      scripts.push(scriptMs);
      calls = Math.max(calls, render.calls);
      triangles = Math.max(triangles, render.triangles);
    }
    eachFrame?.();
  };
  eachFrame?.();
  app.invalidate();
  await wait(seconds * 1000);
  app.onFrame = null;
  for (const list of [frames, scripts]) list.sort((a, b) => a - b);
  const average = frames.reduce((sum, ms) => sum + ms, 0) / frames.length;
  return {
    name,
    fps: round(1000 / average, 1),
    p95ms: round(at(frames, 0.95), 1),
    cpuMedian: round(at(scripts, 0.5), 2),
    cpuP95: round(at(scripts, 0.95), 2),
    calls,
    triangles,
  };
}

function gpuName(gl: WebGLRenderingContext | WebGL2RenderingContext): string {
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  return String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
}

/** Cells in columns of a fixed width. Chinese and Japanese characters count as two. */
function tableRow(cells: readonly (string | number)[]): string {
  const pad = (text: string, width: number) => {
    const taken = [...text].reduce((sum, character) => sum + (character > '\u2e7f' ? 2 : 1), 0);
    return text + ' '.repeat(Math.max(1, width - taken));
  };
  return cells
    .map((cell, i) => pad(String(cell), COLUMN_WIDTHS[i]))
    .join('')
    .trimEnd();
}
