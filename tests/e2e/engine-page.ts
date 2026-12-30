import type { Page } from '@playwright/test';
import type { App } from '../../src/app/app';

declare global {
  interface Window {
    /** How to draw, while drawing is stopped. */
    __draw?: App['viewer']['renderer']['render'];
  }
}

/** The page of a test: what a person can do, and a look at the state behind it. */
export class EnginePage {
  constructor(readonly page: Page) {}

  /** Run code in the page with the app. Only plain data goes in and out. */
  run<Result, Argument = undefined>(
    code: (app: App, argument: Argument) => Result | Promise<Result>,
    argument?: Argument,
  ): Promise<Result> {
    const call = `(${String(code)})(window.__engine, ${JSON.stringify(argument)})`;
    return this.page.evaluate<Result>(call);
  }

  /** Replace drawing with nothing. Everything around it goes on as usual. */
  stopDrawing(): Promise<void> {
    return this.run((app) => {
      const { renderer } = app.viewer;
      window.__draw = renderer.render.bind(renderer);
      renderer.render = () => {};
    });
  }

  resumeDrawing(): Promise<void> {
    return this.run((app) => {
      if (window.__draw) app.viewer.renderer.render = window.__draw;
    });
  }

  /** Wait until nothing moves any more. */
  async idle(): Promise<void> {
    await this.page.waitForFunction(() => window.__engine?.idle, null, { polling: 50 });
  }

  /** Wait until an engine is on show. */
  async shows(engine: string): Promise<void> {
    await this.page.waitForFunction(
      (id) => window.__engine?.assembly.engine.id === id && !window.__engine.swapping,
      engine,
      { polling: 50 },
    );
    await this.idle();
  }

  /** Pick an engine in the menu. */
  async choose(engine: string): Promise<void> {
    await this.page.locator('#engine').click();
    await this.page.locator(`#engines [data-engine=${engine}]`).click();
  }

  async explode(percent: number): Promise<void> {
    await this.page.locator('#explode').fill(String(percent));
    await this.idle();
  }

  /** Parts that are not exactly in their seats. */
  unseated(): Promise<string[]> {
    return this.run((app) =>
      app.assembly.parts
        .filter(({ group, assembledPos, assembledQuat, banks }) => {
          const seated = group.position.equals(assembledPos) && group.quaternion.equals(assembledQuat);
          return !seated || banks.some((bank) => bank.position.x !== 0);
        })
        .map((part) => part.id),
    );
  }

  selected(): Promise<string | null> {
    return this.run((app) => app.selected?.id ?? null);
  }

  /** Parts that glow in 3D. */
  glowing(): Promise<string[]> {
    return this.run((app) => app.assembly.parts.filter((part) => part.highlight > 0.45).map((part) => part.id));
  }

  /** Name of a part in the current language. */
  nameOf(part: string): Promise<string> {
    return this.run((app, id) => app.i18n.engine(app.assembly.engine.id).parts[id].name, part);
  }

  partIds(): Promise<string[]> {
    return this.run((app) => app.assembly.parts.map((part) => part.id));
  }

  /** The read-out of the running engine, 60° into its motion. */
  async readoutAt60(): Promise<string[]> {
    return this.run((app) => {
      app.ui.readout.update(60);
      return [...document.querySelectorAll('#strokes [data-tone]')].map((cell) => cell.textContent ?? '');
    });
  }

  /** Skip the transitions of the style sheet. */
  async finishTransitions(): Promise<void> {
    await this.page.evaluate(async () => {
      for (const animation of document.getAnimations()) animation.finish();
      // Panels that follow the size of another one move with the next frame, which can take seconds in software
      await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)));
    });
  }
}
