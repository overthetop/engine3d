import type { VTwinText } from '../../catalog';

export const oil = {
  oilpump: {
    name: 'Oil Pump Body',
    material: 'Cast aluminum',
    what: 'The housing of the pump, on the rear of the gear chest. Its cavity holds the wide pair of gears.',
    purpose:
      'It is two pumps in one. The narrow gears feed the engine, and the wide ones send the used oil back to the tank.',
    note: 'Nothing collects at the bottom of the engine, as in a car. The oil is in a tank of its own, which is called a dry sump.',
    wear: [
      ['Tank empties while the engine stands', 'a check ball that does not seal.'],
      ['Smoke after a long stop', 'oil that ran into the crankcase.'],
    ],
    service: [
      'Cover and mounting screws: 90–120 in-lb (10–14 Nm). The two at the top: 60 in-lb (6.8 Nm).',
      'Before the first start, prime the pump through the hole of the check valve.',
    ],
  },
  pumpgears: {
    name: 'Oil Pump Gears',
    material: 'Hardened steel',
    what: 'Two pairs of gears on two shafts, a wide one and a narrow one.',
    purpose: 'Their teeth carry the oil around the outside. Where they mesh, they push it out.',
    note: 'The wide pair can move more oil than the narrow one brings in. It has to take out foam as well, or the crankcase would fill up.',
    wear: [
      ['Crankcase fills with oil', 'worn return gears.'],
      ['Low oil pressure', 'worn feed gears or a scratched cover.'],
    ],
    service: ['Shaft in its bore: 0.0005–0.0025 in (0.013–0.064 mm), worn 0.0035 in (0.089 mm) at most.'],
  },
  pumpdrive: {
    name: 'Oil Pump Drive Shaft',
    material: 'Hardened steel',
    what: 'The shaft from the worm on the crankshaft into the pump, with a slanted gear of 24 teeth.',
    purpose:
      'It turns the pump more slowly than the engine. Small keys join it to the gears, and a ring holds the gear in place.',
    note: 'The parts are small and everything depends on them. S&S lets you turn the pump by hand before the cover goes on, to feel whether it runs freely.',
    wear: [
      ['Oil pressure gone at once', 'a broken key.'],
      ['Ticking at the pump', 'worn teeth.'],
    ],
    service: ['Work with the key and retaining ring that S&S supplies with the gear.'],
  },
  pumpvalves: {
    name: 'Check & Relief Valves',
    material: 'Steel ball and plunger, springs',
    what: 'Two slotted plugs on top of the pump, with a spring below each. One presses on a ball, the other on a plunger.',
    purpose:
      'The ball keeps the oil in the tank when the engine stands. The plunger lets some oil off when the pressure gets too high.',
    note: 'In a car this hides inside the pump. Here you can take both out with a screwdriver, which makes it the first place to look.',
    wear: [
      ['Crankcase full after a week', 'dirt below the ball.'],
      ['Pressure always low', 'a plunger that sticks open.'],
    ],
  },
  pumpcover: {
    name: 'Oil Pump Cover',
    material: 'Machined aluminum',
    what: 'The outer part of the pump with the narrow pair of gears and the fittings of the hoses.',
    purpose:
      'It closes the pump and joins it to the tank. The upper fitting takes oil in, the lower one sends it back.',
    note: 'Its gaskets have their own thickness, and the gears need just enough room. So no sealant belongs here.',
    wear: [
      ['Oil below the pump', 'a hose clamp or a gasket.'],
      ['Pump turns hard after the work', 'the wrong gasket or screws tightened unevenly.'],
    ],
    service: ['Screws: 90–120 in-lb (10–14 Nm).'],
  },
  oillines: {
    name: 'Oil Hoses',
    material: 'Reinforced rubber',
    what: 'Three hoses: from the tank to the pump, from the pump to the filter, and from the filter back to the tank.',
    purpose:
      'They join the engine to its oil supply. They end here in the open, because the tank belongs to the motorcycle.',
    note: 'If you swap two of them, the engine gets no oil. Mark each hose before you pull it off.',
    wear: [
      ['Hose collapses when hot', 'old rubber on the suction side.'],
      ['Engine runs dry after the work', 'air in the feed hose.'],
    ],
    service: [
      'S&S asks for hoses of 1/2 inch to and from the tank.',
      'The tank needs at least 3.5 quarts of oil and one quart of air above it.',
      'S&S recommends SAE 20W-50 synthetic oil.',
    ],
  },
  oilfilter: {
    name: 'Oil Filter',
    material: 'Steel can with a paper element',
    what: 'A screw-on filter in front of the engine, on a mount that belongs to the motorcycle.',
    purpose: 'It cleans the oil on its way back to the tank. So it does not slow down the supply of the bearings.',
    note: 'In the cars here, the filter sits between pump and bearings. There it needs a bypass and a valve that keeps it full.',
    wear: [
      ['Oil at the front of the crankcase', 'a loose or double seal.'],
      ['Lamp comes on after the change', 'a filter of the wrong kind.'],
    ],
    service: [
      'Change oil and filter after 500 and 2,500 miles, then every 2,500 miles.',
      'S&S wants a fineness of 24 microns, and no valve against draining back.',
    ],
  },
} satisfies Partial<VTwinText['parts']>;
