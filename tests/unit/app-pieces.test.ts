/* The parts of app and interface that work without a graphics card. */
import { describe, expect, it, vi } from 'vitest';
import { EngineLibrary } from '../../src/app/library';
import { bindPointer } from '../../src/app/pointer';
import { I18n } from '../../src/i18n/i18n';
import { errorText, hideCover, showDiagnostic } from '../../src/ui/diagnostic';
import { byId, make } from '../../src/ui/dom';
import { placeLeader } from '../../src/ui/leader';
import { repairSection } from '../../src/ui/repair';
import type { UiContext } from '../../src/ui/types';
import engine, { text } from '../fixtures/motor';
import { motor } from '../fixtures/motor/entry';

describe('EngineLibrary', () => {
  it('builds an engine once, after it was loaded', async () => {
    const library = new EngineLibrary([motor], new I18n([motor], 'en'));
    expect(library.has('motor')).toBe(true);
    expect(library.isReady('motor')).toBe(false);
    expect(() => library.assembly('motor')).toThrow('not loaded');
    await library.load('motor');
    expect(library.isReady('motor')).toBe(true);
    expect(library.assembly('motor')).toBe(library.assembly('motor'));
    expect(library.built).toBe(1);
  });

  it('knows which engine comes next, and rejects unknown ones', async () => {
    const library = new EngineLibrary([motor, { ...motor, id: 'other' }], new I18n([motor], 'en'));
    expect([library.after('motor'), library.after('other')]).toEqual(['other', 'motor']);
    await expect(library.load('boat')).rejects.toThrow('Unknown engine');
  });
});

describe('repairSection', () => {
  const context = { i18n: new I18n([motor], 'en'), commands: { select: vi.fn() } } as unknown as UiContext;
  const [, rotor] = engine.catalog;

  it('is missing in an engine without repair advice', () =>
    expect(repairSection(context, rotor, text.parts.rotor, text)).toEqual([]));

  it('names what comes off first', () => {
    const [section] = repairSection(
      context,
      { ...rotor, basis: 'partly', removeFirst: ['cap'] },
      text.parts.rotor,
      text,
    );
    expect(section.querySelector('.takeOff')?.textContent).toBe('End Cap');
  });
});

describe('bindPointer', () => {
  const setUp = () => {
    const canvas = document.createElement('div');
    const handlers = { over: vi.fn(), leave: vi.fn(), click: vi.fn() };
    bindPointer(canvas, handlers);
    const send = (type: string, x: number, y: number, more = {}, timeStamp = 0) => {
      const event = new MouseEvent(type, { clientX: x, clientY: y });
      Object.assign(event, { pointerId: 1, isPrimary: true, pointerType: 'mouse' });
      for (const [key, value] of Object.entries({ timeStamp, ...more })) Object.defineProperty(event, key, { value });
      canvas.dispatchEvent(event);
    };
    return { handlers, send };
  };

  it('reports hovering, but not with a button down or by touch', () => {
    const { handlers, send } = setUp();
    send('pointermove', 5, 6);
    send('pointermove', 7, 8, { buttons: 1 });
    send('pointermove', 7, 8, { pointerType: 'touch' });
    expect(handlers.over.mock.calls).toEqual([[5, 6]]);
  });

  it.each([
    ['a short press is a click', [12, 11], {}, 100, 1],
    ['a drag is not', [40, 10], {}, 100, 0],
    ['a long press is not', [10, 10], {}, 900, 0],
    ['another finger is not', [10, 10], { pointerId: 2 }, 100, 0],
  ] as const)('%s', (_name, [x, y], more, after, clicks) => {
    const { handlers, send } = setUp();
    send('pointerdown', 10, 10);
    send('pointerup', x, y, more, after);
    expect(handlers.click).toHaveBeenCalledTimes(clicks);
    expect(handlers.leave).toHaveBeenCalledOnce();
  });

  it('ignores the right button', () => {
    const { handlers, send } = setUp();
    send('pointerdown', 10, 10, { button: 2 });
    send('pointerup', 10, 10);
    expect(handlers.click).not.toHaveBeenCalled();
  });
});

describe('placeLeader', () => {
  const inset = { left: 100, right: 0, top: 60, bottom: 100 };
  const place = (x: number, width = 80) => placeLeader({ x, y: 400 }, inset, width, 1000, 800);

  it('points away from the middle', () => {
    expect(place(300)).toMatchObject({ anchor: 'end', elbow: { x: 238, y: 326 }, label: { x: 230 } });
    expect(place(800)).toMatchObject({ anchor: 'start', elbow: { x: 862, y: 326 }, label: { x: 870 } });
  });

  it('puts a name above the line where there is no room beside it', () => {
    expect(place(960, 200)).toMatchObject({ anchor: 'end', label: { x: 984, y: 317 } });
    expect(place(130, 200)).toMatchObject({ anchor: 'start', label: { x: 112, y: 317 } });
  });
});

describe('diagnostics', () => {
  it('covers the page with an explanation, and uncovers it again', async () => {
    document.body.append(Object.assign(make('div'), { id: 'cover' }));
    const i18n = new I18n([], 'de');
    await i18n.loadInterface();
    showDiagnostic(i18n, 'lost', errorText(new Error('gone')));
    expect(byId('cover').querySelector('h2')?.textContent).toBe(i18n.t('lostTitle'));
    expect(byId('cover').querySelectorAll('li')).toHaveLength(2);
    expect(byId('cover').querySelector('code')?.textContent).toBe('gone');
    hideCover();
    expect(byId('cover').classList).toContain('done');
  });

  it('accepts anything that was thrown', () => expect(errorText('text')).toBe('text'));
  it('names a missing element', () => expect(() => byId('nothing')).toThrow('#nothing'));
});
