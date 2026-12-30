import type { DeviceText, EngineText } from '../../engines/types';
import type { TextKey } from '../../i18n/types';
import { type Device, type Pin, pinsOf, WIRE_COLORS, type WireColor, type WireRole } from '../../modeling/wiring';
import { make } from '../dom';
import type { UiContext } from '../types';

/** What a wire carries, in words. Anything else, such as "5 V" or "CAN H", is the same in every language. */
export const ROLES: Partial<Record<WireRole, TextKey>> = {
  SIG: 'wireSignal',
  GND: 'wireReturn',
  SHD: 'wireScreen',
  CTL: 'wireControl',
  EXC: 'wireExcite',
  'B+': 'wireBattery',
  E: 'wireEarth',
};

const GROUPS: readonly (readonly [title: TextKey, kinds: readonly Device['kind'][]])[] = [
  ['sensors', ['sensor']],
  ['actuators', ['actuator']],
  ['supplies', ['unit', 'supply']],
];

export const colorsOf = (code: string): string[] => code.split('/').map((color) => WIRE_COLORS[color as WireColor]);

export function deviceText({ wiring }: EngineText, id: string): DeviceText {
  if (!wiring?.[id]) throw new Error(`No text for the device "${id}"`);
  return wiring[id];
}

/** Every device of the harness, or everything about the chosen one. */
export class DevicePanel {
  readonly root = make('div', [], 'devices');

  constructor(private readonly context: UiContext) {}

  render(): void {
    const { state } = this.context;
    const { devices = [] } = state.assembly.engine.wiring ?? {};
    const device = devices.find(({ id }) => id === state.device);
    this.root.replaceChildren(...(device ? this.card(device, devices) : this.lists(devices)));
  }

  private lists(devices: readonly Device[]): HTMLElement[] {
    const { t } = this.context.i18n;
    return GROUPS.flatMap(([title, kinds]) => {
      const rows = devices.filter(({ kind }) => kinds.includes(kind));
      if (!rows.length) return [];
      return [
        make('h4', t(title)),
        make(
          'ul',
          rows.map((device) => make('li', [this.row(device, devices.indexOf(device) + 1)])),
        ),
      ];
    });
  }

  private row({ id, spots }: Device, number: number): HTMLButtonElement {
    const row = make('button', [make('i', String(number)), make('span', this.textOf(id).name)]);
    if (spots.length > 1) row.append(make('small', `×${spots.length}`));
    row.dataset.device = id;
    row.onclick = () => this.pick(id);
    return row;
  }

  private card(device: Device, devices: readonly Device[]): HTMLElement[] {
    const { t } = this.context.i18n;
    const { name, what, signal, fault } = this.textOf(device.id);
    const back = make('button', t('allDevices'), 'tool back');
    back.onclick = () => this.pick(null);
    const title = make('h4', [name, ...(device.spots.length > 1 ? [make('small', ` ×${device.spots.length}`)] : [])]);
    const pins = pinsOf(devices).get(device.id) ?? [];
    return [
      back,
      make('header', [make('i', String(devices.indexOf(device) + 1)), title]),
      make('p', what),
      make('h5', t(device.kind === 'sensor' ? 'signal' : 'howItWorks')),
      make('p', signal),
      make('h5', t('whenItFails')),
      make('p', fault),
      ...(pins.length ? [make('h5', t('wires')), this.table(pins)] : []),
    ];
  }

  private table(pins: readonly Pin[]): HTMLElement {
    const { t } = this.context.i18n;
    const head = [t('pin'), t('wire'), 'mm²', t('carries'), t('unitPin')].map((text) => make('th', text));
    for (const cell of head) cell.scope = 'col';
    const rows = pins.map(({ wire: [color, role], pin, unitPin, gauge }) => {
      const words = ROLES[role];
      const cells = [String(pin), [swatch(color), color], String(gauge), words ? t(words) : `\u2066${role}\u2069`];
      return make('tr', [...cells, unitPin ?? '–'].map((cell) => make('td', cell))); // prettier-ignore
    });
    return make('table', [make('thead', [make('tr', head)]), make('tbody', rows)]);
  }

  private textOf(id: string) {
    const { i18n, state } = this.context;
    return deviceText(i18n.engine(state.assembly.engine.id), id);
  }

  /** The buttons are new after this, so the focus moves to the first one. */
  private pick(id: string | null): void {
    this.context.commands.selectDevice(id);
    this.root.querySelector('button')?.focus({ preventScroll: true });
  }
}

/** A short piece of wire in its colors. */
function swatch(code: string): HTMLElement {
  const [main, stripe = main] = colorsOf(code);
  const piece = make('i', [], 'swatch');
  piece.style.background = `linear-gradient(${main} 34%, ${stripe} 34% 66%, ${main} 66%)`;
  return piece;
}
