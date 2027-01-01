import type { ShipText } from '../../catalog';

export const starting = {
  startmain: {
    name: 'Starting Air Pipe',
    material: 'Steel',
    what: 'The air main above the water pipe, with a branch and a red safety cap for every cylinder.',
    purpose: 'It brings compressed air to the covers, where it pushes the pistons until the first fuel burns.',
    note: 'A thin disc in every branch breaks if a flame runs back into the pipe. That protects the crew.',
    wear: [
      ['Branch is hot while running', 'a leaking starting valve.'],
      ['Oil in the drained water', 'a danger. Clean the pipe.'],
    ],
    service: ['Project guide S50MC-C8: starting air has 30 bar. Two bottles of 4.5 m³ are enough for 12 starts.'],
  },
  mainstart: {
    name: 'Main Starting Valve',
    material: 'Steel, air-driven',
    what: 'A ball valve at the front end of the air main, with a small bypass valve beside it.',
    purpose:
      'It lets in the air for a start. The small valve first turns the engine slowly, to find water in a cylinder.',
    note: 'With the red handle it can be locked. Lock it before anybody works on the engine.',
    wear: [
      ['No air at the start', 'the valve is still locked.'],
      ['Engine turns on slowly but does not start', 'the large valve sticks.'],
    ],
    service: [
      'Service letter SL2025-778: a locked valve alone is no safe barrier for work inside. Use two, and let the air out of the pipe.',
    ],
  },
  distributor: {
    name: 'Starting Air Distributor',
    material: 'Aluminum, bronze slides',
    what: 'A round housing on the front end of the camshaft, with six thin copper pipes to the covers.',
    purpose:
      'It sends a little control air to each starting valve, at the moment when its piston should be pushed down.',
    note: 'The camshaft moves it, so the order is right from the first moment, before any sensor gives a signal.',
    wear: [
      ['One starting valve does not open', 'a blocked pipe or stuck slide.'],
      ['Engine swings back at the start', 'timing set wrong.'],
    ],
  },
  startvalves: {
    name: 'Starting Valves',
    material: 'Steel',
    what: 'One valve in every cover, on the exhaust side, opened by air from the distributor.',
    purpose: 'It lets air at 30 bar into the cylinder while the piston moves down, and then closes again.',
    note: 'Without starter motor or battery, air alone turns 42 t of crankshaft and the propeller.',
    wear: [
      ['Pipe gets hot while running', 'the valve leaks.'],
      ['Engine stops in one certain position', 'one valve does not open.'],
    ],
    service: ['Service letter SL09-509: overhaul every 12,000 hours.'],
  },
} satisfies Partial<ShipText['parts']>;
