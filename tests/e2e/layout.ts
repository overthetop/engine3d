/* Faults in the layout, in words. Both functions run inside the page. */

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
