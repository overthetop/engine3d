import type { TextKey } from '../i18n/types';
import type { Motion } from './types';

/** With more cylinders than this, the read-out lists the stages, each with its cylinders. */
const MAX_CHANNELS = 4;

/** What the read-out of a piston engine shows: the crank angle, and which cylinder is in which stage of the cycle. */
export function cylinderReadout<Stage extends TextKey>(
  count: number,
  cycleDeg: number,
  stages: readonly Stage[],
  stageOf: (phase: number, cylinder: number) => Stage,
): Pick<Motion, 'channels' | 'read'> {
  const cylinders = Array.from({ length: count }, (_, i) => i);
  const byStage = count > MAX_CHANNELS;
  return {
    channels: (t, text) => [
      t('crank'),
      ...(byStage
        ? stages.map((stage) => t(stage))
        : cylinders.map((i) => text.cylinderNames?.[i] ?? t('cylinder', { n: i + 1 }))),
    ],
    read: (phase, channel, t, text) => {
      if (channel === 0) return { text: `${Math.floor(phase % cycleDeg)}°` };
      if (byStage) {
        const tone = stages[channel - 1];
        const members = cylinders.filter((i) => stageOf(phase, i) === tone);
        return { text: members.map((i) => text.cylinderNames?.[i] ?? i + 1).join(' · ') || '–', tone };
      }
      const stage = stageOf(phase, channel - 1);
      return { text: t(stage), tone: stage };
    },
  };
}
