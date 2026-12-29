import type { EngineDefinition, EngineEntry } from '../engines/types';
import type { I18n } from '../i18n/i18n';
import { Assembly } from '../modeling/assembly';

/** Loads engines and builds each one once, when it is first shown. */
export class EngineLibrary {
  readonly ids: readonly string[];
  private readonly entries: ReadonlyMap<string, EngineEntry>;
  private readonly definitions = new Map<string, EngineDefinition>();
  private readonly assemblies = new Map<string, Assembly>();

  constructor(
    entries: readonly EngineEntry[],
    private readonly i18n: I18n,
  ) {
    this.entries = new Map(entries.map((entry) => [entry.id, entry]));
    this.ids = [...this.entries.keys()];
  }

  /** How many engines have been built. */
  get built(): number {
    return this.assemblies.size;
  }

  has(id: string): boolean {
    return this.entries.has(id);
  }

  /** True once an engine can be shown in the current language. */
  isReady(id: string): boolean {
    return this.definitions.has(id) && this.i18n.has(id);
  }

  /** Download an engine and its text. */
  async load(id: string): Promise<void> {
    const entry = this.entries.get(id);
    if (!entry) throw new Error(`Unknown engine "${id}"`);
    const [{ default: definition }] = await Promise.all([entry.load(), this.i18n.load(id)]);
    this.definitions.set(id, definition);
  }

  /** The built engine. Load it first. */
  assembly(id: string): Assembly {
    let assembly = this.assemblies.get(id);
    if (!assembly) {
      const definition = this.definitions.get(id);
      if (!definition) throw new Error(`Engine "${id}" is not loaded`);
      this.assemblies.set(id, (assembly = new Assembly(definition)));
    }
    return assembly;
  }

  /** The next engine in the order of the tabs. */
  after(id: string): string {
    return this.ids[(this.ids.indexOf(id) + 1) % this.ids.length];
  }
}
