import { CONFIG } from '../config';
import { damp, smooth } from '../math';
import type { Assembly } from '../modeling/assembly';
import type { Filter } from '../modeling/definition';
import type { Part } from '../modeling/part';

/** How much of a part is glass, and how strongly that glass shows. */
type Look = readonly [ghost: number, strength: number];
const SOLID: Look = [0, 1];

/** Decides which parts are glass: by filter, X-ray, selection and explode amount. */
export class Cutaway {
  xray = false;
  filter: Filter = 'all';
  selected: Part | null = null;
  /** Parts in front of the chosen device of the harness. */
  hidingDevice: readonly string[] = [];

  constructor(private assembly: Assembly) {}

  use(assembly: Assembly): void {
    this.assembly = assembly;
    this.filter = 'all';
    this.selected = null;
    this.hidingDevice = [];
  }

  matches(part: Part): boolean {
    return this.filter === 'all' || part.subsystem === this.filter;
  }

  /** Advance by dt seconds. Returns true while anything changes. */
  update(dt: number, explode: number): boolean {
    let changed = false;
    for (const part of this.assembly.parts) {
      const [ghost, strength] = this.look(part, explode);
      const { uGhostA } = part.uniforms;
      if (part.ghost === ghost && uGhostA.value === strength) continue;
      changed = true;
      if (part.ghost === 0) uGhostA.value = strength;
      uGhostA.value = damp(uGhostA.value, strength, CONFIG.damping.ghost, dt, 2e-3);
      part.setGhost(damp(part.ghost, ghost, CONFIG.damping.ghost, dt, 2e-3));
    }
    this.hideInternals(explode);
    return changed;
  }

  private look(part: Part, explode: number): Look {
    const { selected } = this;
    const { shell, reveal } = part.definition;
    if (!this.matches(part)) return [1, 0.22];
    if (this.xray && shell) return [1, selected && selected !== part ? 0.7 : 1];
    if (selected === part) return SOLID;
    if (selected && this.covers(part.id, selected, explode)) return [1, 0.42];
    if (reveal) return [reveal * smooth(0.2, 0.6, explode), 0.85];
    return SOLID;
  }

  private covers(id: string, { definition }: Part, explode: number): boolean {
    if (explode >= 0.55) return definition.clear?.includes(id) ?? false;
    return definition.hiddenBy.includes(id) || this.hidingDevice.includes(id);
  }

  /** Skip parts nobody can see: internals of a closed, solid engine. The first frame uploads everything. */
  private hideInternals(explode: number): void {
    const { parts, warm } = this.assembly;
    const isHousing = ({ definition }: Part) => definition.shell === true || definition.reveal !== undefined;
    const closed = explode < 0.004 && parts.every((part) => !isHousing(part) || part.ghost === 0);
    for (const part of parts) {
      const visible = !closed || part === this.selected || !warm;
      if (part.definition.internal) part.group.visible = visible;
      for (const piece of part.hidden) piece.visible = visible;
    }
  }
}
