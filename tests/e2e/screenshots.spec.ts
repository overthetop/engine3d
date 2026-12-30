import { EXPECTED } from '../engines/expected';
import type { EnginePage } from './engine-page';
import { expect, test } from './fixtures';

/*
 * How the engines look, compared with the pictures in this folder. After a change that is meant to look
 * different, make new ones with "npm run test:e2e -- screenshots --update-snapshots", and look at them.
 */

interface State {
  explode?: number;
  xray?: boolean;
  /** Angle of the motion. */
  phase?: number;
  select?: string;
}
const states = (engine: string): Record<string, State> => {
  const part = EXPECTED[engine].heroes[1];
  return {
    assembled: {},
    exploded: { explode: 1 },
    xray: { xray: true, phase: 100 },
    [part]: { explode: 0.5, select: part },
  };
};
/** Another browser version smooths edges differently. */
const TOLERANCE = { threshold: 0.2, maxDiffPixelRatio: 0.01 };

/** The size of the panels depends on the fonts of the computer, and the camera makes room for them. */
const INSET = { left: 0, right: 0, top: 60, bottom: 110 };

/** Go to a state and draw exactly one picture of it, without panels. */
async function drawStill(view: EnginePage, state: State): Promise<void> {
  await view.run((app, inset) => {
    app.ui.measure = () => inset;
  }, INSET);
  await view.run((app, { explode = 0, xray = false, select = null }) => {
    app.layout();
    app.setExplode(explode);
    app.setXray(xray);
    if (select) app.select(select);
  }, state);
  await view.idle();
  await view.page.addStyleTag({ content: 'body > :not(#stage) { visibility: hidden !important; }' });
  await view.resumeDrawing();
  await view.run((app, phase) => {
    app.assembly.pose(phase ?? 0, app.explode);
    app.viewer.shadowsDue = true;
    app.viewer.draw({ phase: phase ?? 0, explode: app.explode, running: phase !== undefined });
  }, state.phase);
}

for (const engine of Object.keys(EXPECTED)) {
  for (const [name, state] of Object.entries(states(engine))) {
    test(`${engine}, ${name}, looks as it did`, async ({ open }) => {
      const view = await open({ engine, width: 900, height: 640 });
      await drawStill(view, state);
      await expect(view.page).toHaveScreenshot(`${engine}-${name}.png`, TOLERANCE);
    });
  }
}
