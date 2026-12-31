/** Look of every surface. */
export interface FinishDefinition {
  color: number;
  metalness: number;
  roughness: number;
  /** Strength of sand-cast bumps. */
  grain?: number;
  /** Strength of machining lines. */
  brush?: number;
  /** Uneven color and roughness. */
  wear?: number;
  /** How bright edges are, where handling has rubbed the surface. */
  edges?: number;
  /** A second color in uneven patches: rust, or the colors of hot steel. */
  patina?: { color: number; amount: number };
  emissive?: number;
  emissiveIntensity?: number;
}

export const FINISHES = {
  iron: { color: 0x4b5157, metalness: 0.45, roughness: 0.6, grain: 1.0, wear: 1.0, edges: 0.6 },
  deck: { color: 0xb9c0c7, metalness: 0.96, roughness: 0.25, brush: 0.5, wear: 0.5 },
  liner: { color: 0x9da7b1, metalness: 0.95, roughness: 0.3, brush: 0.7, wear: 0.4 },
  forged: { color: 0x7b7f83, metalness: 1.0, roughness: 0.46, grain: 0.45, wear: 0.9, edges: 0.5 },
  steel: { color: 0xb9bdc1, metalness: 1.0, roughness: 0.19, brush: 0.16, wear: 0.35 },
  satin: { color: 0x9ea5ad, metalness: 0.95, roughness: 0.34, brush: 0.4, wear: 0.6 },
  alu: { color: 0xa3a5a7, metalness: 0.94, roughness: 0.5, grain: 0.8, wear: 0.5, edges: 0.5 },
  aluDark: { color: 0x66696c, metalness: 0.85, roughness: 0.5, grain: 0.8, wear: 0.9, edges: 0.5 },
  piston: { color: 0xd0d3d6, metalness: 0.9, roughness: 0.3, brush: 0.4, wear: 0.4 },
  bowl: { color: 0x5d5651, metalness: 0.7, roughness: 0.5, grain: 0.3, wear: 1.0 },
  bolt: { color: 0x4b5159, metalness: 0.95, roughness: 0.33, wear: 0.6 },
  zinc: { color: 0xaea88c, metalness: 1.0, roughness: 0.34, wear: 0.8 },
  black: { color: 0x121315, metalness: 0.0, roughness: 0.46, wear: 0.6, edges: 0.25 },
  plastic: { color: 0x17181a, metalness: 0.0, roughness: 0.56, grain: 0.55, wear: 0.5, edges: 0.25 },
  rubber: { color: 0x121316, metalness: 0.0, roughness: 0.78, grain: 0.3, wear: 0.7 },
  pan: { color: 0x1b1f24, metalness: 0.2, roughness: 0.36, wear: 0.9, edges: 0.4 },
  anod: { color: 0x2f6ea8, metalness: 0.85, roughness: 0.33, grain: 0.35, wear: 0.5 },
  copper: {
    color: 0xc9744a,
    metalness: 1.0,
    roughness: 0.26,
    wear: 0.9,
    edges: 0.3,
    patina: { color: 0x7a4630, amount: 0.45 },
  },
  brass: { color: 0xc39a4c, metalness: 1.0, roughness: 0.28, wear: 0.8 },
  bronze: { color: 0xb98a58, metalness: 0.95, roughness: 0.32, wear: 0.6 },
  heat: {
    color: 0x3b3431,
    metalness: 0.4,
    roughness: 0.7,
    grain: 1.1,
    wear: 1.3,
    edges: 0.4,
    patina: { color: 0x483121, amount: 0.7 },
  },
  lobe: { color: 0xd9cfbd, metalness: 1.0, roughness: 0.14, wear: 0.3 },
  exvalve: { color: 0xb9a184, metalness: 1.0, roughness: 0.28, wear: 0.8, patina: { color: 0x7a5a4a, amount: 0.6 } },
  ceramic: { color: 0xffb27a, metalness: 0.0, roughness: 0.5, emissive: 0xff5a1c, emissiveIntensity: 1.3 },
  dark: { color: 0x0b0d11, metalness: 0.2, roughness: 0.85 },
  ringA: { color: 0x4a4f57, metalness: 1.0, roughness: 0.22 },
  ringB: { color: 0xd8b062, metalness: 1.0, roughness: 0.24 },
  filter: { color: 0xe3e4e4, metalness: 0.1, roughness: 0.32, wear: 0.4 },
  yellow: { color: 0xe9b31f, metalness: 0.0, roughness: 0.42, wear: 0.4 },
  // Electric drive: solder mask of a circuit board, and the color of high-voltage cables
  pcb: { color: 0x0d3d22, metalness: 0.0, roughness: 0.34, wear: 0.3 },
  orange: { color: 0xcf4a08, metalness: 0.0, roughness: 0.46, wear: 0.4 },
  // Rear drive unit: aluminum cast under pressure, smoother than sand casting, and natural plastic
  diecast: { color: 0x9b9ea1, metalness: 0.94, roughness: 0.46, grain: 0.32, wear: 0.4, edges: 0.45 },
  nylon: { color: 0xcfc5a8, metalness: 0.0, roughness: 0.46, wear: 0.5 },
  // Motorcycle finishes
  chrome: { color: 0xe9ecef, metalness: 1.0, roughness: 0.055, wear: 0.12 },
  polish: { color: 0xd3d6da, metalness: 1.0, roughness: 0.13, brush: 0.14, wear: 0.35 },
  gloss: { color: 0x0e0f11, metalness: 0.35, roughness: 0.2, wear: 0.35 },
  wrinkle: { color: 0x141517, metalness: 0.05, roughness: 0.56, grain: 0.9, wear: 0.6, edges: 0.4 },
  case: { color: 0x999c9f, metalness: 0.94, roughness: 0.46, grain: 0.8, wear: 0.45, edges: 0.5 },
  blued: { color: 0xb8a07e, metalness: 1.0, roughness: 0.17, wear: 0.7, patina: { color: 0x5b628f, amount: 0.85 } },
  friction: { color: 0x5e4632, metalness: 0.1, roughness: 0.8, grain: 0.8, wear: 1.0 },
  porcelain: { color: 0xf1efe9, metalness: 0.0, roughness: 0.2 },
  copperwire: { color: 0xa3532a, metalness: 1.0, roughness: 0.36, brush: 1.6, wear: 0.6 },
  red: { color: 0xb3261c, metalness: 0.0, roughness: 0.45, wear: 0.4 },
  // Tank finishes
  olive: { color: 0x444a30, metalness: 0.0, roughness: 0.52, grain: 0.55, wear: 1.0, edges: 0.7 },
  // Jet engine finishes
  skin: { color: 0xb4b7b9, metalness: 1.0, roughness: 0.36, brush: 0.12, wear: 0.3, edges: 0.3 },
  titanium: { color: 0x77746f, metalness: 1.0, roughness: 0.3, brush: 0.3, wear: 0.4, edges: 0.3 },
  nickel: {
    color: 0xa5937c,
    metalness: 1.0,
    roughness: 0.38,
    grain: 0.25,
    wear: 1.0,
    edges: 0.3,
    patina: { color: 0x6b4f3a, amount: 0.6 },
  },
  /** Ceramic coat against heat. */
  coating: { color: 0xd8cdb4, metalness: 0.0, roughness: 0.72, grain: 0.3, wear: 0.9 },
  // Paint of the ship and submarine engines
  enamel: { color: 0x47695f, metalness: 0.0, roughness: 0.34, grain: 0.35, wear: 0.8, edges: 0.4 },
  // Insulation of wires. Black, red, orange, yellow and white ones use the finishes above
  wireBrown: { color: 0x6b3d1c, metalness: 0.0, roughness: 0.45 },
  wireGreen: { color: 0x237a3c, metalness: 0.0, roughness: 0.45 },
  wireBlue: { color: 0x1f54ad, metalness: 0.0, roughness: 0.45 },
  wireViolet: { color: 0x6c3a9c, metalness: 0.0, roughness: 0.45 },
  wireGray: { color: 0x7d858d, metalness: 0.0, roughness: 0.45 },
  wirePink: { color: 0xd9799b, metalness: 0.0, roughness: 0.45 },
} as const satisfies Record<string, FinishDefinition>;

export type Finish = keyof typeof FINISHES;
export const FINISH_IDS = Object.keys(FINISHES) as Finish[];

/** Small or fully enclosed finishes: they add nothing visible to shadows or contact shading. */
export const NO_SHADOW: ReadonlySet<Finish> = new Set<Finish>([
  'bolt',
  'zinc',
  'dark',
  'bronze',
  'brass',
  'copper',
  'ceramic',
  'bowl',
  'ringA',
  'ringB',
  'deck',
  'black',
  'yellow',
  'red',
  'porcelain',
  'liner',
  'friction',
  'copperwire',
  'wireBrown',
  'wireGreen',
  'wireBlue',
  'wireViolet',
  'wireGray',
  'wirePink',
]);

/** Finishes that need a mesh of their own: glow, and the cam lobes that the tests measure. */
export const OWN_MESH: ReadonlySet<Finish> = new Set<Finish>(['ceramic', 'lobe']);

/** True for finishes with tool marks. */
export const isBrushed = (finish: Finish): boolean => 'brush' in FINISHES[finish];
