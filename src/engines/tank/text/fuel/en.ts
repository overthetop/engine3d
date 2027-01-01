import type { TankText } from '../../catalog';

export const fuel = {
  supplypump: {
    name: 'Fuel Supply Pump',
    material: 'Aluminum, steel gears',
    what: 'A gear pump on the front cover, driven by the front of the crankshaft.',
    purpose: 'It draws fuel from the tank and presses it through the separator to the injection pump.',
    note: 'The car diesels here leave this to an electric pump in the tank. This one works without current.',
    wear: [
      ['Engine dies under load', 'a worn pump or a blocked primary filter.'],
      ['Hard start after standing', 'air gets in on the suction side.'],
    ],
    service: ['Pressure 55–60 psi (3.8–4.1 bar) in WP 0003, 40–60 psi in WP 0004.'],
  },
  primaryfilter: {
    name: 'Primary Fuel Filter',
    material: 'Steel canister',
    what: 'A canister at the right front, ahead of the supply pump.',
    purpose: 'It holds back coarse dirt before it can damage the gears of the pump.',
    note: 'More filters follow: the separator, and a last fine one in the injection pump.',
    wear: [
      ['Low fuel pressure', 'a full filter.'],
      ['Air in the fuel', 'a lid that does not seal.'],
    ],
    service: ['Element replacement: WP 0086.'],
  },
  separator: {
    name: 'Fuel/Water Separator',
    material: 'Cast aluminum box',
    what: 'A box at the left front with three filter elements.',
    purpose:
      'It takes water and fine dirt out of the fuel. Two probes feel the water, and a valve drains it by itself.',
    note: 'Water in the fuel washes the oil film off the parts of the injection pump, so it is caught here.',
    wear: [
      ['Engine runs unevenly, then stops', 'water in the fuel.'],
      ['Separator never drains', 'a faulty control unit or valve.'],
    ],
    service: [
      'The last stage holds back dirt above 5 microns. Elements: WP 0085.',
      'Never pull the probes off the control unit. They are fixed to it, and the unit would be ruined (WP 0084).',
    ],
  },
  injectionpump: {
    name: 'Fuel Injection Pump',
    material: 'Steel and aluminum',
    what: 'The pump in the middle of the V, with two heads for six cylinders each.',
    purpose:
      'It measures the fuel for every stroke and presses it to the nozzles, in the firing order. Its governor holds the speed.',
    note: 'One plunger and a turning distributor serve six cylinders. Common-rail engines keep the pressure in a rail, and let a computer open the nozzles.',
    wear: [
      ['Low power and no smoke', 'too little fuel, or a worn head.'],
      ['Engine races', 'a stuck control rod; cut the fuel at once.'],
    ],
    service: [
      'Firing order 1R, 2L, 5R, 4L, 3R, 1L, 6R, 5L, 2R, 3L, 4R, 6L.',
      'Governed speed 2,400 rpm, idle 700 rpm. At 1,800 rpm the engine pulls hardest.',
      'Pump to its base, WP 0174: 600–625 in-lb (68–71 Nm).',
    ],
  },
  pumpbase: {
    name: 'Injection Pump Base',
    material: 'Cast aluminum',
    what: 'The bracket that carries the injection pump above the tube between the fan towers.',
    purpose: 'It holds the injection pump at the right height and in line with its drive.',
    note: 'The pump must sit exactly in line, or its coupling wears out.',
    wear: [
      ['Coupling wears again and again', 'a base that is not in line.'],
      ['Pump shakes', 'loose screws below it.'],
    ],
    service: ['Screws to the crankcase, WP 0174: 675–725 in-lb (76–82 Nm).'],
  },
  injectiontubes: {
    name: 'Injection Tubes',
    material: 'Thick-walled steel',
    what: 'Twelve thin tubes from the pump to the nozzles.',
    purpose:
      'They carry the pressure waves of the fuel. All are of the same length, so that each cylinder gets its fuel at the same moment.',
    note: 'That is why the tubes to the near cylinders take a detour.',
    wear: [
      ['Fuel spray on a hot engine', 'a cracked tube; stop the engine.'],
      ['One cylinder misfires', 'air or a loose fitting.'],
    ],
    service: [
      'Fittings, WP 0174: 300 in-lb (34 Nm) at the nozzle, 425 in-lb (48 Nm) at the pump head.',
      'Clamps 160–180 in-lb (18–20 Nm). A tube without its clamps soon breaks.',
    ],
  },
  injectors: {
    name: 'Fuel Injector Nozzles',
    material: 'Hardened steel',
    what: 'One nozzle in the middle of each cylinder, screwed in from above.',
    purpose: 'It sprays the fuel as a fine mist into the hot air. The pressure of the fuel itself lifts the needle.',
    note: 'The nozzles of the newer diesels here open by electric command, several times per stroke. These open once.',
    wear: [
      ['White smoke and a knock', 'a nozzle that drips.'],
      ['Black smoke', 'a worn nozzle with a poor spray.'],
    ],
    service: [
      'Opens at more than 3,300 psi (228 bar). Nozzles: WP 0114. The spray of a test goes through skin: keep hands away.',
      'Nut, WP 0174: 1,275–1,325 in-lb (144–150 Nm) with a solid spacer, but 490–510 in-lb (55–58 Nm) with a spring spacer.',
    ],
  },
  returnhoses: {
    name: 'Fuel Return Hoses',
    material: 'Rubber, steel tubes',
    what: 'Short hoses from nozzle to nozzle, and a line back to the tank.',
    purpose: 'Some fuel leaks past every needle on purpose and oils it. The hoses bring it back.',
    note: 'They carry no pressure, but they lie above hot metal. So even small leaks count.',
    wear: [
      ['Smell of fuel from the top', 'a hard or loose hose.'],
      ['Fuel in the oil', 'a blocked return line.'],
    ],
    service: ['Return hoses and their parts: WP 0080.'],
  },
  linkage: {
    name: 'Throttle Linkage',
    material: 'Steel rods and levers',
    what: "Rods and levers from the driver's pedal to the governor of the pump.",
    purpose: 'They set the speed that the governor holds. A second lever shuts the fuel off by hand.',
    note: 'It is not connected to a throttle flap: a diesel gets all the air it can draw, and only the fuel changes.',
    wear: [
      ['Engine does not reach full speed', 'a linkage that is set too short.'],
      ['Idle hunts', 'play in the joints.'],
    ],
    service: ['Throttle control and manual fuel shut-off: WP 0122. Adjustment: WP 0043.'],
  },
} satisfies Partial<TankText['parts']>;
