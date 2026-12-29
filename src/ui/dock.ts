import { byId, setPressed } from './dom';
import type { UiContext } from './types';

/** The controls at the bottom: explode slider, presets and view switches. */
export class Dock {
  readonly root = byId('dock');
  readonly slider = byId<HTMLInputElement>('explode');
  private readonly output = byId('explodeOut');
  private readonly play = byId('btnPlay');
  private readonly xray = byId('btnXray');
  private readonly run = byId('btnCycle');
  private readonly guides = byId('btnGuides');
  private readonly presets = [...this.root.querySelectorAll<HTMLElement>('[data-preset]')];

  constructor(private readonly context: UiContext) {
    const { state, commands } = context;
    const explodeTo = (percent: number) => {
      commands.setPlaying(false);
      commands.setExplode(percent / 100);
    };
    this.slider.addEventListener('input', () => explodeTo(this.slider.valueAsNumber));
    for (const preset of this.presets) preset.onclick = () => explodeTo(Number(preset.dataset.preset));
    this.play.onclick = () => commands.setPlaying(!state.playing);
    this.xray.onclick = () => commands.setXray(!state.xray);
    this.run.onclick = () => commands.setRunning(!state.running);
    this.guides.onclick = () => commands.setGuides(!state.guides);
    byId('btnReset').onclick = () => commands.resetView();
  }

  updateSwitches(): void {
    const { playing, xray, running, guides } = this.context.state;
    setPressed(this.play, playing);
    setPressed(this.xray, xray);
    setPressed(this.run, running);
    setPressed(this.guides, guides);
  }

  /** The slider shows where the parts are going, the number where they are. */
  setExplode(value: number, target: number): void {
    const percent = target * 100;
    this.slider.value = String(percent);
    this.slider.style.setProperty('--v', `${percent}%`);
    this.output.textContent = `${Math.round(value * 100)}%`;
    for (const preset of this.presets) {
      preset.classList.toggle('on', Math.abs(percent - Number(preset.dataset.preset)) < 0.6);
    }
  }
}
