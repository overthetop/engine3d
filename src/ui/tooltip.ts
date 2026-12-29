import { byId } from './dom';

/** The name next to the pointer. Screen readers get names from the parts list and the inspector. */
export class Tooltip {
  private readonly root = byId('tip');

  show(text: string, x: number, y: number): void {
    const { root } = this;
    root.textContent = text;
    root.classList.add('on');
    const left = Math.min(x + 14, innerWidth - root.offsetWidth - 8);
    root.style.transform = `translate(${left}px,${Math.max(8, y - 38)}px)`;
  }

  hide(): void {
    this.root.classList.remove('on');
  }
}
