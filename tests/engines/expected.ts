/**
 * What each engine should be, stated independently of its code. Every engine on the page needs an entry.
 * "running" is the read-out 60° into the motion.
 */
export interface Expected {
  parts: number;
  /** Entries in the wiring, if the engine has a harness. */
  devices?: number;
  title: string;
  heroes: readonly [string, string, string, string];
  running: readonly string[];
}

export const EXPECTED: Readonly<Record<string, Expected>> = {
  diesel: {
    parts: 83,
    devices: 36,
    title: 'Volkswagen 2.0\u00a0TDI (EA288)',
    heroes: ['pistons', 'crank', 'injectors', 'dpf'],
    running: ['Cylinder 1Power', 'Cylinder 2Exhaust', 'Cylinder 3Compression', 'Cylinder 4Intake'],
  },
  bmw: {
    parts: 83,
    devices: 19,
    title: 'BMW S54 Straight Six',
    heroes: ['throttles', 'crank', 'vanos', 'fingers'],
    running: ['Power1', 'Exhaust2 · 4', 'Intake6', 'Compression3 · 5'],
  },
  m47: {
    parts: 85,
    devices: 22,
    title: 'BMW M47 (204D4)',
    heroes: ['turbohousing', 'pistons', 'upperchain', 'injectors'],
    running: ['Cylinder 1Power', 'Cylinder 2Exhaust', 'Cylinder 3Compression', 'Cylinder 4Intake'],
  },
  audi: {
    parts: 82,
    devices: 29,
    title: 'Audi 2.0 TFSI (EA888)',
    heroes: ['timingchain', 'balancers', 'exhaustcam', 'coolantmodule'],
    running: ['Cylinder 1Power', 'Cylinder 2Exhaust', 'Cylinder 3Compression', 'Cylinder 4Intake'],
  },
  m264: {
    parts: 118,
    devices: 31,
    title: 'Mercedes-Benz M264',
    heroes: ['camsleeves', 'balancers', 'turbohousing', 'timingchain'],
    running: ['Cylinder 1Power', 'Cylinder 2Exhaust', 'Cylinder 3Compression', 'Cylinder 4Intake'],
  },
  tsi: {
    parts: 70,
    devices: 23,
    title: 'Volkswagen 1.5 TSI evo2 Hybrid',
    heroes: ['timingbelt', 'rotor', 'coolantmodule', 'separator'],
    running: ['Cylinder 1Power', 'Cylinder 2Exhaust', 'Cylinder 3Compression', 'Cylinder 4Intake'],
  },
  vtwin: {
    parts: 79,
    devices: 19,
    title: 'S&S V124 V-Twin',
    heroes: ['cylinders', 'crank', 'camshaft', 'oilpump'],
    running: ['FrontPower', 'RearIntake'],
  },
  tank: {
    parts: 81,
    devices: 16,
    title: 'AVDS-1790 Tank V12',
    heroes: ['cylinders', 'crank', 'turbos', 'fans'],
    running: ['Power1R · 2L · 6L', 'Exhaust2R · 4R · 3L', 'Intake6R · 1L · 5L', 'Compression3R · 5R · 4L'],
  },
  jet: {
    parts: 84,
    devices: 19,
    title: 'CFM56-7B Turbofan',
    heroes: ['fanblades', 'hpcblades', 'liner', 'lptblades'],
    running: ['Bypass air60 °C', 'Compressor550 °C', 'Combustor1400 °C', 'Exhaust gas600 °C'],
  },
  electric: {
    parts: 71,
    devices: 9,
    title: 'Volkswagen APP 310',
    heroes: ['windings', 'magnets', 'powermodules', 'differential'],
    running: ['Phase U+87%', 'Phase V−87%', 'Phase W+0%', 'Wheels4°'],
  },
  reardrive: {
    parts: 78,
    devices: 13,
    title: 'Tesla Rear Drive Unit',
    heroes: ['stator', 'magnets', 'sicmodules', 'differential'],
    running: ['Phase U+0%', 'Phase V−87%', 'Phase W+87%', 'Wheels6°'],
  },
  ship: {
    parts: 85,
    devices: 23,
    title: 'MAN B&W 6S50MC-C8',
    heroes: ['pistons', 'crossheads', 'valves', 'turbo'],
    running: ['Power1 · 5', 'Exhaust6', 'Scavenging2 · 4', 'Compression3'],
  },
  submarine: {
    parts: 91,
    devices: 12,
    title: 'Fairbanks-Morse 38D8⅛',
    heroes: ['pistons', 'crank', 'springs', 'rotors'],
    running: ['Power1 · 6 · 8', 'Exhaust10', 'Scavenging2 · 4', 'Compression3 · 5 · 7 · 9'],
  },
};

/** The most an engine may cost to draw. Do not raise it: merge more, or cut hidden detail. */
export const BUDGET = { calls: 160, callsMoving: 260, triangles: 450_000 };
