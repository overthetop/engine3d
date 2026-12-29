import { FILTERS } from '../modeling/definition';
import type { Part } from '../modeling/part';
import { buttonsIn, byId, make, setPressed } from './dom';
import type { UiContext } from './types';

/** The left column: the engine's name, its specs, the filters and the list of parts. */
export class IndexPanel {
  readonly root = byId('title');
  private readonly name = byId('engineName');
  private readonly tagline = byId('tagline');
  private readonly specs = byId('specs');
  private readonly pills = byId('pills');
  private readonly parts = byId('parts');
  private readonly collapse = byId('collapseTitle');

  constructor(private readonly context: UiContext) {
    const { commands } = context;
    this.parts.addEventListener('pointerover', ({ target }) => {
      const row = target instanceof Element ? target.closest('button') : null;
      commands.hover(row?.dataset.part ?? null);
    });
    this.parts.addEventListener('pointerleave', () => commands.hover(null));
    this.collapse.onclick = () => this.toggle();
  }

  /** True while the column shows more than the name. */
  get expanded(): boolean {
    return !this.root.classList.contains('min');
  }

  setEngine(): void {
    const { i18n, state } = this.context;
    const text = i18n.engine(state.assembly.engine.id);
    document.title = `${text.name} — ${i18n.t('titleSuffix')}`;
    this.name.textContent = text.name;
    this.tagline.textContent = text.tagline;
    this.specs.replaceChildren(...text.specs.flatMap(([label, value]) => [make('dt', label), make('dd', value)]));
    this.pills.replaceChildren(...FILTERS.map((filter, i) => this.createPill(filter, text.subsystems[filter], i + 1)));
    this.updateFilter();
  }

  updateFilter(): void {
    const { state } = this.context;
    for (const pill of buttonsIn(this.pills)) setPressed(pill, pill.dataset.sub === state.filter);
    this.parts.replaceChildren(...state.listed.map((part) => make('li', [this.createRow(part)])));
    this.updateSelection();
  }

  updateSelection(): void {
    const { selected } = this.context.state;
    for (const row of buttonsIn(this.parts)) {
      if (row.dataset.part !== selected?.id) row.removeAttribute('aria-current');
      else {
        row.setAttribute('aria-current', 'true');
        row.scrollIntoView({ block: 'nearest' });
      }
    }
  }

  setHover(part: Part | null): void {
    for (const row of buttonsIn(this.parts)) row.classList.toggle('hot', row.dataset.part === part?.id);
  }

  private createPill(filter: (typeof FILTERS)[number], name: string, key: number): HTMLButtonElement {
    const pill = make('button', filter === 'all' ? name : [make('i'), name], 'pill');
    pill.dataset.sub = filter;
    pill.title = `${name} (${key})`;
    pill.onclick = () => this.context.commands.setFilter(filter);
    return pill;
  }

  private createRow({ id, subsystem }: Part): HTMLButtonElement {
    const { i18n, state, commands } = this.context;
    const row = make('button', [make('i'), i18n.engine(state.assembly.engine.id).parts[id].name]);
    row.dataset.part = id;
    row.dataset.sub = subsystem;
    row.onclick = () => commands.select(id);
    return row;
  }

  private toggle(): void {
    const { i18n, commands } = this.context;
    this.root.classList.toggle('min');
    const label = this.expanded ? 'collapse' : 'expand';
    this.collapse.dataset.label = label;
    this.collapse.setAttribute('aria-label', i18n.t(label));
    this.collapse.setAttribute('aria-expanded', String(this.expanded));
    commands.layout();
  }
}
