/* Faults in the layout, in words. All functions run inside the page. */

/** Panels that leave the screen or cover each other. */
export function panelFaults(): string[] {
  const names = ['#title', '#engine', '#dock', '#drawer', '#openDrawer', '#strokes'];
  const panels = names.flatMap((name) => {
    const element = document.querySelector(name);
    const visible = element?.getClientRects().length && getComputedStyle(element).visibility !== 'hidden';
    return element && visible ? [{ name, box: element.getBoundingClientRect() }] : [];
  });
  const faults = panels
    .filter(({ box }) => box.left < -1 || box.right > innerWidth + 1 || box.top < -1 || box.bottom > innerHeight + 1)
    .map(({ name }) => `${name} is off the screen`);
  const menu = document.querySelector('#engines:popover-open')?.getBoundingClientRect();
  if (menu && (menu.left < 0 || menu.right > innerWidth || menu.bottom > innerHeight)) {
    faults.push('the engine menu is off the screen');
  }
  panels.forEach(({ name, box: a }, i) => {
    for (const { name: other, box: b } of panels.slice(i + 1)) {
      const apart = a.right <= b.left + 1 || b.right <= a.left + 1 || a.bottom <= b.top + 1 || b.bottom <= a.top + 1;
      if (!apart) faults.push(`${name} overlaps ${other}`);
    }
  });
  if (document.documentElement.scrollWidth > innerWidth) faults.push('the page scrolls sideways');
  return faults;
}

/** Text wider than its box, or the language menu touching a neighbor. */
export function textFaults(): string[] {
  const TEXTS = `h1, h2, h3, #tagline, #specs, #specs dt, #specs dd, .pill, #parts, #parts button, #engine, #engine b, #engine small, #engines button,
    #engines b, #engines small, #openDrawer, .brand, #dock .in, .group.main, .group.tools, #dock label, .presets,
    .presets button, .tool, #strokes b, #strokes span, #body, #drawer .top, .tags, .tags span, .readout, .readout dd,
    footer, #count`;
  const BOXES = {
    '#dock .in': '#dock button, #dock label, #dock input, #dock output',
    '#engine': '#engine span',
    '#engines': '#engines span',
    footer: 'footer *',
    '#strokes': '#strokes b, #strokes span',
    '#title': '#title h1, #title dd, #title .iconbtn',
  };
  const BESIDE_MENU = '#engineName, #collapseTitle, #engine, #openDrawer, #help, .pill, .brand, #drawer';
  const all = (selector: string) =>
    [...document.querySelectorAll<HTMLElement>(selector)].filter(
      (element) => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden',
    );
  const describe = (element: HTMLElement) =>
    `${element.id || element.className || element.tagName}: ${element.textContent.trim().slice(0, 24)}`;
  const textBox = (element: HTMLElement) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return range.getBoundingClientRect();
  };
  const sticksOut = (inner: DOMRect, outer: DOMRect) =>
    inner.width > 0 && (inner.left < outer.left - 1 || inner.right > outer.right + 1);

  const cutOff = () =>
    all(TEXTS)
      .filter((element) => element.clientWidth > 0 && element.scrollWidth > element.clientWidth + 1)
      .map((element) => `${describe(element)} is cut off`);
  const outside = () =>
    Object.entries(BOXES).flatMap(([selector, items]) => {
      const outer = document.querySelector(selector)?.getBoundingClientRect() ?? new DOMRect();
      return all(items)
        .filter((item) => sticksOut(item.getBoundingClientRect(), outer) || sticksOut(textBox(item), outer))
        .map((item) => `${describe(item)} sticks out of ${selector}`);
    });
  const strokes = () =>
    all('#strokes div')
      .filter((cell) => {
        const texts = [...cell.children] as HTMLElement[];
        return texts.some((text) => sticksOut(textBox(text), cell.getBoundingClientRect()));
      })
      .map(() => 'stroke names run into each other');
  const menu = () => {
    const box = document.querySelector('.lang')?.getBoundingClientRect() ?? new DOMRect();
    if (!box.width || box.left < 0 || box.right > innerWidth) return ['the language menu is off the screen'];
    return all(BESIDE_MENU)
      .filter((element) => {
        const other = element.getBoundingClientRect();
        const beside = other.left >= box.right - 1 || box.left >= other.right - 1;
        const above = other.top >= box.bottom - 1 || box.top >= other.bottom - 1;
        return !beside && !above;
      })
      .map((element) => `the language menu covers ${describe(element)}`);
  };
  return [...new Set([...cutOff(), ...outside(), ...strokes(), ...menu()])];
}

/** Controls that a finger can miss, and text too small to read on a phone. */
export function touchFaults(): string[] {
  const FINGER = 44;
  const SMALLEST_TEXT = 11;
  const seen = (element: Element) =>
    element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden';
  const name = (element: HTMLElement) =>
    element.id || Object.values(element.dataset)[0] || element.textContent.trim().slice(0, 24);

  /** Pixels in one direction, from the middle, on which a tap still reaches the control. */
  const reach = (control: HTMLElement, x: number, y: number, dx: number, dy: number) => {
    let far = 0;
    const hits = (step: number) => {
      const hit = document.elementFromPoint(x + dx * step, y + dy * step);
      return hit !== null && (control.contains(hit) || hit.closest('label')?.contains(control) === true);
    };
    while (far < FINGER && hits(far + 0.5)) far += 0.5;
    return far;
  };
  // An open menu or window lies over the rest
  const over = document.querySelector('#engines:popover-open, dialog[open]');
  const controls = over ? `#${over.id} button` : 'button, select, input';
  const tooSmall = [...document.querySelectorAll<HTMLElement>(controls)].filter(seen).flatMap((control) => {
    control.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    const box = control.getBoundingClientRect();
    const [x, y] = [box.left + box.width / 2, box.top + box.height / 2];
    const width = reach(control, x, y, -1, 0) + reach(control, x, y, 1, 0);
    const height = reach(control, x, y, 0, -1) + reach(control, x, y, 0, 1);
    return Math.min(width, height) < FINGER - 1 ? [`${name(control)} takes taps on only ${width}×${height}`] : [];
  });
  const tiny = [...document.querySelectorAll<HTMLElement>('body *')]
    .filter((element) =>
      [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()),
    )
    .filter((element) => seen(element) && Number.parseFloat(getComputedStyle(element).fontSize) < SMALLEST_TEXT)
    .map((element) => `${name(element)} is too small to read`);
  return [...tooSmall, ...tiny];
}

/** Text of the wiring window that does not fit its box, and boxes that cover each other. */
export function sheetFaults(): string[] {
  const sheet = document.querySelector('#wiring');
  if (!sheet) return ['there is no wiring window'];
  const { left, right, top, bottom } = sheet.getBoundingClientRect();
  const faults =
    left < 0 || right > innerWidth || top < 0 || bottom > innerHeight ? ['the window is off the screen'] : [];
  const describe = (element: Element) => element.textContent.trim().slice(0, 30);
  for (const element of sheet.querySelectorAll('h2, [role=tab], button, #wiringInfo, .devices table')) {
    const isCut = element.scrollWidth > element.clientWidth + 1 || element.scrollHeight > element.clientHeight + 1;
    if (isCut && element.id !== 'wiringInfo') faults.push(`${describe(element)} is cut off`);
    if (element.id === 'wiringInfo' && element.scrollWidth > element.clientWidth + 1)
      faults.push('details are cut off');
  }
  const boxes = [...sheet.querySelectorAll('.paper button')].map((element) => ({
    name: describe(element),
    box: element.getBoundingClientRect(),
  }));
  boxes.forEach(({ name, box: a }, i) => {
    for (const { name: other, box: b } of boxes.slice(i + 1)) {
      const apart = a.right <= b.left || b.right <= a.left || a.bottom <= b.top + 1 || b.bottom <= a.top + 1;
      if (!apart) faults.push(`${name} covers ${other}`);
    }
  });
  return faults;
}
