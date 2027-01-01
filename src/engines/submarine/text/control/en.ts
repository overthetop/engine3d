import type { SubmarineText } from '../../catalog';

export const control = {
  startair: {
    name: 'Starting Air Valves and Pipe',
    material: 'Bronze, steel',
    what: 'A pipe along the right side with a valve at every cylinder.',
    purpose: 'It lets compressed air into the cylinders in turn and pushes the pistons apart until the engine fires.',
    note: 'A valve at each cylinder lets the engine start from any position, even if one valve sticks.',
    wear: [
      ['Pipe gets hot while running', 'a valve leaks. Stop, it can explode.'],
      ['Engine only rocks', 'a stuck valve.'],
    ],
    service: [
      'Coast Guard report 1978: marine engines have a valve at every cylinder, so that one faulty valve cannot prevent a start.',
    ],
  },
  airvalve: {
    name: 'Main Air Valve',
    material: 'Bronze',
    what: 'A hand-operated valve on the front cover, with a red wheel.',
    purpose: 'It shuts the starting air off from the air bottles of the boat.',
    note: 'Air at high pressure is always on board a submarine, because it also empties the diving tanks.',
    wear: [
      ['Hissing with the wheel shut', 'a worn seat.'],
      ['Pressure builds up by itself', 'a leak that could turn the engine over. Close the bottles first.'],
    ],
  },
  distributor: {
    name: 'Air Start Distributor',
    material: 'Bronze',
    what: 'A round housing at the front end of the upper crankshaft, with a thin pipe for each cylinder.',
    purpose: 'It sends control air to the starting valves in the firing order, as the crankshaft turns.',
    note: 'The thin pipes carry only a signal. The strong air flows through the thick pipe to the valves.',
    wear: [
      ['Engine starts backward for a moment', 'a wrongly set distributor.'],
      ['No turning at all', 'a seized distributor disc.'],
    ],
    service: [
      'Engineman 3 & 2: an interlock keeps the air from starting the engine while the turning gear is in mesh.',
    ],
  },
  governor: {
    name: 'Governor',
    material: 'Cast iron, steel',
    what: 'A housing with a black dome on top of the accessory cover.',
    purpose: 'Spinning weights sense the speed. Oil pressure then moves the fuel rods until the speed is right again.',
    note: 'Generators need a steady speed. The governor holds it, even when the whole electric load drops at once.',
    wear: [
      ['Speed hunts', 'dirty or foaming oil in the governor.'],
      ['Engine does not reach full speed', 'a stiff control rod.'],
    ],
    service: ['Engineman 3 (1957): the accessory drive turns the governor through bevel gears.'],
  },
  overspeed: {
    name: 'Overspeed Governor',
    material: 'Steel, cast iron',
    what: 'A round housing on the front end of the right camshaft, with a red button.',
    purpose: 'If the engine runs too fast, its weights fly out and trip a lever that stops the fuel.',
    note: 'It works on its own, without the main governor. So a fault there cannot destroy the engine.',
    wear: [
      ['Trips at normal speed', 'a weak spring.'],
      ['Does not trip in a test', 'stuck weights. Do not run the engine.'],
    ],
    service: [
      'Coast Guard report 1978: on engines with exhaust pipes in front, changing the setting means a lot of dismantling. Plan it together with other work.',
    ],
  },
  controls: {
    name: 'Starting Lever',
    material: 'Steel',
    what: 'A hand lever with a scale on the front cover: STOP, RUN and START.',
    purpose: 'It first opens the starting air, and then it releases the fuel rods.',
    note: 'The engine room gets its orders from the control room, but a person starts each engine here by hand.',
    wear: [
      ['Lever springs back', 'a worn notch.'],
      ['Engine runs on after STOP', 'a linkage that has come loose.'],
    ],
    service: ['Engineman 3 & 2: the turning gear blocks this lever, until it is swung out and locked.'],
  },
  gauges: {
    name: 'Gauge Board and Alarm Panel',
    material: 'Brass, painted steel',
    what: 'Six round gauges, and above them a plate with the alarm panel and its horn.',
    purpose: 'They show the pressure of oil, water, fuel and air. Thin copper pipes bring the pressure to them.',
    note: 'Gauges need no electric current. They keep working when the lights go out.',
    wear: [
      ['Needle trembles', 'air in the thin pipe.'],
      ['Needle stays at zero', 'a blocked pipe or a real loss of pressure. Assume the second.'],
    ],
    service: [
      'Coast Guard report 1978: note readings every 200 hours. A change over time shows a fault earlier than a single reading.',
    ],
  },
} satisfies Partial<SubmarineText['parts']>;
