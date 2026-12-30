/* What the interface may see and do. The app implements both, so the interface never reaches into the 3D code. */
import type { I18n } from '../i18n/i18n';
import type { Filter } from '../modeling/definition';
import type { Assembly } from '../modeling/assembly';
import type { Part } from '../modeling/part';
import type { DrawingSize, HarnessDrawing } from '../scene/harness-drawing';

/** What the app shows right now. */
export interface AppState {
  readonly assembly: Assembly;
  readonly selected: Part | null;
  /** The sensor, actuator or plug of the harness being looked at. The harness is then selected. */
  readonly device: string | null;
  /** Parts that match the filter, in the order of the catalog. */
  readonly listed: readonly Part[];
  readonly filter: Filter;
  readonly explode: number;
  readonly playing: boolean;
  readonly xray: boolean;
  readonly running: boolean;
  readonly guides: boolean;
}

/** Everything a person can do. Buttons, keys and tests all go through these. */
export interface Commands {
  setEngine(id: string): Promise<void>;
  nextEngine(): Promise<void>;
  setLanguage(id: string): Promise<void>;
  select(partId: string | null): void;
  /** Pick a device of the harness. Null goes back to the whole harness. */
  selectDevice(id: string | null): void;
  step(direction: 1 | -1): void;
  hover(partId: string | null): void;
  setFilter(filter: Filter): void;
  setExplode(value: number): void;
  setPlaying(on: boolean): void;
  setXray(on: boolean): void;
  setRunning(on: boolean): void;
  setGuides(on: boolean): void;
  resetView(): void;
  /** Draw the harness layout. Null if the engine has none. */
  drawHarness(size: DrawingSize): HarnessDrawing | null;
  /** Fit the engine into the space the panels leave. */
  layout(): void;
}

export interface UiContext {
  readonly i18n: I18n;
  readonly state: AppState;
  readonly commands: Commands;
}
