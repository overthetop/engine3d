import type { Part } from '../modeling/part';
import type { EngineDefinition, PartDefinition, Pose } from './types';

/** Builds one part. "moving" collects the pieces that the pose turns or shifts. */
export type PartBuilder<Moving> = (part: Part, moving: Moving) => void;

type Spec<Catalog extends readonly PartDefinition[], Moving> = Omit<
  EngineDefinition,
  'catalog' | 'createModel' | 'heroes'
> & {
  catalog: Catalog;
  heroes: readonly [Catalog[number]['id'], Catalog[number]['id'], Catalog[number]['id'], Catalog[number]['id']];
  /** One builder for every id in the catalog. */
  parts: Readonly<Record<Catalog[number]['id'], PartBuilder<Moving>>>;
  createPose: (moving: Moving, parts: ReadonlyMap<string, Part>) => Pose;
};

/** Ties an engine's catalog, builders and pose together, so that a missing part does not compile. */
export function defineEngine<const Catalog extends readonly PartDefinition[], Moving extends object>(
  spec: Spec<Catalog, Moving>,
): EngineDefinition {
  const { parts, createPose, ...definition } = spec;
  return {
    ...definition,
    createModel: () => {
      const moving = {} as Moving; // filled by the builders, which all run before the first pose
      const builders = Object.entries<PartBuilder<Moving>>(parts);
      return {
        build: Object.fromEntries(builders.map(([id, build]) => [id, (part: Part) => build(part, moving)])),
        pose: (built) => createPose(moving, built),
      };
    },
  };
}
