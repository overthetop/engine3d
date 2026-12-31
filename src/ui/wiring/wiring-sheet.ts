import type { Device } from '../../modeling/wiring';
import { middleOf } from '../../modeling/wiring';
import { byId, make } from '../dom';
import type { UiContext } from '../types';
import { drawPointers, placeBalloons, ROW } from './balloons';
import { DevicePanel, deviceText, ROLES } from './device-panel';
import { drawDiagram, layoutDiagram } from './diagram';
import { symbol } from './svg';

type Tab = 'layout' | 'diagram';

/** Width of a column of names, and of numbers alone where there is no room for names. */
const COLUMN = { names: 190, numbers: 50 };
const ROOM_FOR_NAMES = 760;
/** The drawing never gets wider than this times its height. */
const WIDEST = 1.7;
/** Pixels of the sheet that a drawing leaves free. */
const SPARE = 1;

/** The window with the harness layout and the wiring diagram of the engine on show. */
export class WiringSheet {
  private readonly dialog = byId<HTMLDialogElement>('wiring');
  private readonly title = byId('wiringTitle');
  private readonly opener = byId('btnWiring');
  private readonly show = byId('wiringShow');
  private readonly sheet = byId('wiringSheet');
  private readonly info = byId('wiringInfo');
  private readonly tabs: Record<Tab, HTMLElement> = { layout: byId('tabLayout'), diagram: byId('tabDiagram') };
  private readonly panel: DevicePanel;
  private tab: Tab = 'layout';

  constructor(private readonly context: UiContext) {
    this.panel = new DevicePanel(context);
    this.info.prepend(this.panel.root);
    this.opener.onclick = () => this.open();
    byId('closeWiring').onclick = this.show.onclick = () => this.dialog.close();
    for (const [name, button] of Object.entries(this.tabs) as [Tab, HTMLElement][]) {
      button.onclick = () => this.setTab(name);
      button.onkeydown = ({ key }) => {
        if (key !== 'ArrowLeft' && key !== 'ArrowRight') return;
        this.setTab(name === 'layout' ? 'diagram' : 'layout');
        this.tabs[this.tab].focus();
      };
    }
    new ResizeObserver(() => this.draw()).observe(this.sheet);
  }

  /** The observer then reports the size of the sheet, and that draws it. */
  open(tab = this.tab): void {
    if (this.opener.hidden || this.dialog.open) return;
    this.setTab(tab);
    this.dialog.showModal();
    this.updateDevice();
  }

  /** Another engine, or the same one in another language. */
  setEngine(): void {
    const { i18n, state } = this.context;
    const { id, wiring } = state.assembly.engine;
    this.opener.hidden = !wiring;
    if (!wiring) this.dialog.close();
    this.title.textContent = i18n.engine(id).name;
    this.updateDevice();
    this.draw();
  }

  /** Mark the chosen device everywhere, and explain it. */
  updateDevice(): void {
    const { device } = this.context.state;
    if (!this.dialog.open) return;
    this.panel.render();
    this.info.scrollTop = 0;
    this.show.hidden = !device;
    this.mark();
  }

  private mark(): void {
    const { device } = this.context.state;
    this.sheet.classList.toggle('chosen', device !== null);
    for (const each of this.sheet.querySelectorAll<HTMLElement | SVGElement>('[data-device]')) {
      const on = each.dataset.device === device;
      each.classList.toggle('on', on);
      if (each instanceof HTMLButtonElement) each.setAttribute('aria-pressed', String(on));
    }
  }

  private setTab(tab: Tab): void {
    this.tab = tab;
    for (const [name, button] of Object.entries(this.tabs)) {
      button.setAttribute('aria-selected', String(name === tab));
      button.tabIndex = name === tab ? 0 : -1;
    }
    this.sheet.setAttribute('aria-labelledby', this.tabs[tab].id);
    this.sheet.scrollTo(0, 0);
    this.draw();
  }

  private draw(): void {
    const { clientWidth, clientHeight } = this.sheet;
    // On a zoomed page these are rounded. A drawing that is a hair too large brings up scrollbars, which shrink the
    // sheet, so that the next one fits without them, and so on with every frame
    const [width, height] = [clientWidth - SPARE, clientHeight - SPARE];
    const { devices } = this.context.state.assembly.engine.wiring ?? {};
    if (!this.dialog.open || !clientWidth || !devices) return;
    if (this.tab === 'layout') this.drawLayout(devices, width, height);
    else this.drawDiagram(devices, width);
    this.mark();
  }

  private drawLayout(devices: readonly Device[], width: number, height: number): void {
    const { state, commands } = this.context;
    const named = width >= ROOM_FOR_NAMES;
    const column = named ? COLUMN.names : COLUMN.numbers;
    const tall = Math.max(height, Math.ceil(devices.length / 2) * ROW);
    const room = width - 2 * column;
    const picture = { width: room, height: Math.min(tall, Math.max(height, room / WIDEST)) };
    const drawing = commands.drawHarness({ ...picture, scale: 2 });
    const { scale } = state.assembly.engine.wiring ?? { scale: 1 };
    if (!drawing) return;
    const top = (tall - picture.height) / 2;
    const balloons = placeBalloons(
      devices,
      (spot) => {
        const { x, y } = drawing.place(middleOf(spot, scale));
        return { x: x + column, y: y + top };
      },
      tall,
    );
    Object.assign(drawing.canvas.style, { left: `${column}px`, top: `${top}px`, width: `${picture.width}px` });
    const buttons = balloons.map(({ device, number, side, y }) => {
      const button = this.button(device, [make('i', String(number)), ...(named ? [this.nameOf(device)] : [])]);
      button.classList.add(side < 0 ? 'left' : 'right');
      if (!named) button.setAttribute('aria-label', `${number} ${deviceText(this.text, device.id).name}`);
      Object.assign(button.style, { top: `${y - ROW / 2}px`, width: `${column - 4}px`, height: `${ROW - 2}px` });
      return button;
    });
    const edges = [column - 4, width - column + 4] as const;
    this.fill('layout', { width, height: tall }, [
      drawing.canvas,
      drawPointers(balloons, edges, { width, height: tall }),
      ...buttons,
    ]);
  }

  private drawDiagram(devices: readonly Device[], available: number): void {
    const { t } = this.context.i18n;
    const layout = layoutDiagram(devices, available);
    const boxes = layout.boxes.map(({ device, x, y, width, height }) => {
      const button = this.button(device, [symbol(device.symbol, 34), this.nameOf(device)]);
      button.classList.add(device.kind);
      Object.assign(button.style, { left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${height}px` });
      return button;
    });
    const used = new Set(devices.flatMap(({ wires }) => wires.map(([, role]) => role)));
    const legend = [...used].flatMap((role) => {
      const key = ROLES[role];
      return key ? [make('span', [make('b', role), ` ${t(key)}`])] : [];
    });
    this.fill('diagram', layout, [drawDiagram(layout), ...boxes]);
    this.sheet.append(make('p', legend, 'legend'));
  }

  private fill(kind: Tab, { width, height }: { width: number; height: number }, content: readonly Element[]): void {
    const paper = make('div', content, `paper ${kind}`);
    Object.assign(paper.style, { width: `${width}px`, height: `${height}px` });
    this.sheet.replaceChildren(paper);
  }

  private button(device: Device, content: readonly (Node | string)[]): HTMLButtonElement {
    const button = make('button', content);
    button.dataset.device = device.id;
    button.onclick = () =>
      this.context.commands.selectDevice(device.id === this.context.state.device ? null : device.id);
    return button;
  }

  private get text() {
    const { i18n, state } = this.context;
    return i18n.engine(state.assembly.engine.id);
  }

  private nameOf({ id, spots }: Device): HTMLElement {
    const name = make('span', deviceText(this.text, id).name);
    name.dir = this.context.i18n.rtl ? 'rtl' : 'ltr';
    if (spots.length > 1) name.append(make('small', ` ×${spots.length}`));
    return name;
  }
}
