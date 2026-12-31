import { Vector3 } from 'three';
import type { EngineText, PartText } from '../engines/types';
import type { TextKey } from '../i18n/types';
import type { Part } from '../modeling/part';
import { HARNESS } from '../modeling/wiring';
import { byId, make } from './dom';
import { repairSection } from './repair';
import type { UiContext } from './types';
import { DevicePanel } from './wiring/device-panel';

/** The panel that explains the selected part, or how the engine works while none is selected. */
export class Inspector {
  readonly root = byId('drawer');
  open = false;
  private readonly name = byId('partName');
  private readonly tags = byId('tags');
  private readonly body = byId('body');
  private readonly count = byId('count');
  private readonly opener = byId('openDrawer');
  private readonly closer = byId('closeDrawer');
  private readonly help = byId('help');
  private readonly offsetValue = make('dd');
  private readonly offset = new Vector3();

  private readonly devices: DevicePanel;

  constructor(
    private readonly context: UiContext,
    private readonly openWiring: () => void,
  ) {
    this.devices = new DevicePanel(context);
    const { commands } = context;
    this.opener.onclick = () => {
      this.setOpen(true);
      this.closer.focus({ preventScroll: true });
    };
    this.closer.onclick = () => {
      this.setOpen(false);
      this.opener.focus({ preventScroll: true });
    };
    byId('prev').onclick = () => commands.step(-1);
    byId('next').onclick = () => commands.step(1);
  }

  setOpen(open: boolean): void {
    this.open = open;
    this.root.classList.toggle('closed', !open);
    this.opener.hidden = this.help.hidden = open;
    document.body.classList.toggle('drawer', open);
    this.context.commands.layout();
  }

  /** Fill the panel again. keepScroll is for the same content in another language. */
  render(keepScroll = false): void {
    const { i18n, state } = this.context;
    const { selected: part, listed } = state;
    const text = i18n.engine(state.assembly.engine.id);
    const scroll = keepScroll ? this.body.scrollTop : 0;
    if (part) this.renderPart(part, text.parts[part.id], text);
    else this.renderPrimer(text);
    this.count.textContent = part
      ? `${listed.indexOf(part) + 1} / ${listed.length}`
      : i18n.t('count', { n: listed.length });
    // Details of a sensor come before the text about the whole harness
    if (state.device && !keepScroll) this.devices.root.scrollIntoView();
    else this.body.scrollTop = scroll;
  }

  /** How far the selected part is from its seat. */
  updateOffset(): void {
    const { i18n, state } = this.context;
    const { selected: part, assembly } = state;
    if (!part) return;
    const { mmPerUnit = 100 } = assembly.engine;
    const distance = part.offset(state.explode, this.offset, part.splits ? 1 : 0).length();
    this.offsetValue.textContent = i18n.t('mm', { n: Math.round(distance * mmPerUnit) });
  }

  private renderPart(part: Part, text: PartText, engine: EngineText): void {
    const { t } = this.context.i18n;
    const subsystem = make('span', engine.subsystems[part.subsystem], 'tag sub');
    subsystem.dataset.sub = part.subsystem;
    this.name.textContent = text.name;
    this.tags.replaceChildren(subsystem, make('span', text.material));
    const facts: [TextKey, HTMLElement][] = [
      ['offset', this.offsetValue],
      ['direction', make('dd', this.direction(part))],
      ['highlight', make('dd', t('locked'))],
    ];
    this.body.replaceChildren(
      make(
        'dl',
        facts.map(([label, value]) => make('div', [make('dt', t(label)), value])),
        'readout',
      ),
      ...(part.id === HARNESS ? this.harness() : []),
      make('h3', t('whatItIs')),
      make('p', text.what),
      make('h3', t('purpose')),
      make('p', text.purpose),
      note(engine.noteTitle, text.note),
      ...repairSection(this.context, part.definition, text, engine),
      make('h3', t('wear')),
      make(
        'ul',
        text.wear.map(([symptom, cause]) => this.item(symptom + t('colon'), cause)),
      ),
    );
    this.updateOffset();
  }

  /** The sensors and plugs, and the way to the drawings. */
  private harness(): HTMLElement[] {
    const { t } = this.context.i18n;
    const open = make('button', t('wiringFull'), 'tool openWiring');
    open.onclick = this.openWiring;
    this.devices.render();
    return [open, make('h3', t('devices')), this.devices.root];
  }

  private renderPrimer({ primer }: EngineText): void {
    const { i18n, state } = this.context;
    this.name.textContent = primer.title;
    this.tags.replaceChildren();
    this.body.replaceChildren(
      make('h3', i18n.t(state.assembly.engine.motion.stepsTitle)),
      make(
        'ol',
        primer.steps.map(([name, text]) => this.item(name, text)),
      ),
      note(primer.noteTitle, primer.note),
      make('h3', i18n.t('lookAround')),
      make('p', primer.hint),
    );
  }

  private item(name: string, text: string): HTMLLIElement {
    return make('li', [make('b', name), this.context.i18n.t('gap') + text]);
  }

  private direction({ definition, explodeDistance, explodeVector: v }: Part): string {
    const { t } = this.context.i18n;
    if (definition.bank) return t('alongBores');
    if (definition.sides) return '\u2066±X\u2069';
    if (!explodeDistance) return t('fixedBase');
    const axes = Object.entries({ X: v.x, Y: v.y, Z: v.z })
      .filter(([, amount]) => Math.abs(amount) > 0.05)
      .map(([axis, amount]) => `${amount > 0 ? '+' : '−'}${axis}`);
    return `\u2066${axes.join(' ')}\u2069`; // keeps its order in right-to-left text
  }
}

const note = (title: string, text: string): HTMLElement => make('div', [make('h3', title), make('p', text)], 'note');
