import type { TankText } from '../../catalog';

export const oil = {
  pan: {
    name: 'Oil Pan',
    material: 'Cast aluminum',
    what: 'The long pan below the engine, from the damper housing to the gear chamber.',
    purpose: 'It holds the oil and closes the crankcase from below. Two covers in the floor lead to the strainers.',
    note: 'It reaches the whole length of the engine, because a tank climbs steep hills and the pumps still need oil.',
    wear: [
      ['Oil on the floor of the tank', 'a drain plug or gasket.'],
      ['Metal in the pan', 'bearing or gear damage; do not start again.'],
    ],
    service: [
      '20.0 US gal (75.7 L) after a repair, 17.0 US gal (64.4 L) with a filter change. Oil MIL-L-45199, OE 30.',
      'Nuts, WP 0174: 275–300 in-lb (31–34 Nm). Drain plugs 1,000–1,050 in-lb (113–119 Nm).',
    ],
  },
  panbaffle: {
    name: 'Oil Pan Baffle',
    material: 'Sheet aluminum',
    what: 'A plate with slots between the crankshaft and the oil.',
    purpose: 'It keeps the turning crankshaft out of the oil, and calms the oil when the tank rocks.',
    note: 'Without it, the crank would beat the oil to foam, and foam does not carry a bearing.',
    wear: [
      ['Oil pressure swings on slopes', 'a loose baffle.'],
      ['Foam at the dipstick', 'too much oil.'],
    ],
    service: ['Screws, WP 0174: 120–125 in-lb (14 Nm).'],
  },
  oilpump: {
    name: 'Oil Pump',
    material: 'Aluminum, steel gears',
    what: 'Four gear pumps on two shafts, hanging below the gear chamber.',
    purpose:
      'One makes the oil pressure, one keeps the level, one draws oil back from the far end, and one is in reserve.',
    note: 'A car needs one pump. A tank stands at all angles, so the oil has to be brought back to where it is drawn in.',
    wear: [
      ['Low pressure at all speeds', 'a worn pump or a stuck relief valve.'],
      ['Pressure falls on a slope', 'one of the return pumps is worn.'],
    ],
    service: [
      'Flow at 2,400 rpm: pressure pump 97, level pump 32, return pump 121, reserve 17 US gal a minute (367, 121, 458 and 64 L/min).',
      'Screws to the crankcase, WP 0174: 275–300 in-lb (31–34 Nm).',
    ],
  },
  damperhousing: {
    name: 'Damper & Filter Housing',
    material: 'Cast aluminum',
    what: 'The housing at the front, with the damper below and both oil filters above.',
    purpose:
      'Oil from the pump passes its walls on the way to the coolers, the filters and the bearings. The oil sensors are screwed into it.',
    note: 'It works like a large valve block. In a car, oil filter and front cover are two parts.',
    wear: [
      ['Oil at the front of the engine', 'the gasket to the crankcase.'],
      ['Pressure lost inside', 'a valve that does not close.'],
    ],
    service: ['Nuts to the crankcase, WP 0174: 225–250 in-lb (25–28 Nm).'],
  },
  oilfilters: {
    name: 'Oil Filters',
    material: 'Paper on steel cores',
    what: 'Two large round filter elements, side by side in the front housing.',
    purpose:
      'All the oil goes through them before it reaches a bearing. They hold back anything larger than 25 microns.',
    note: 'If they are blocked, a valve opens at a difference of 35.6 psi (2.5 bar). Then dirty oil is still better than none.',
    wear: [
      ['Low oil pressure after a long time', 'blocked filters.'],
      ['Metal flakes in the folds', 'look for the bearing that lost them.'],
    ],
    service: [
      'Filter change with new seals: WP 0073. Open the drain valve six turns first, so that the housing empties.',
    ],
  },
  filtercover: {
    name: 'Oil Filter Cover',
    material: 'Cast aluminum',
    what: 'The oval lid in front of the two filters, held by ten nuts.',
    purpose: 'It closes the filter chamber and holds back the full oil pressure inside.',
    note: 'It sits high at the front, so the filters come out without getting under the tank.',
    wear: [
      ['Oil at the edge of the lid', 'an old gasket.'],
      ['Lid sits crooked', 'a filter that is not seated.'],
    ],
    service: ['It has ten self-locking nuts. Press it off with two 3/8-24 jackscrews, never with a pry bar (WP 0073).'],
  },
  oilvalves: {
    name: 'Oil Pressure & Bypass Valves',
    material: 'Steel, springs',
    what: 'Two spring valves in the side of the damper housing.',
    purpose: 'One lets oil off into the pan when the pressure gets too high. The other leads it past blocked filters.',
    note: 'They are reached from outside. So a fault in the pressure can be checked before the engine is opened.',
    wear: [
      ['Oil pressure always low', 'a valve held open by dirt.'],
      ['Oil pressure very high when cold', 'a valve that sticks shut.'],
    ],
    service: [
      'Oil pressure: at least 15 psi (1.0 bar) at 700 rpm, and 40–70 psi (2.8–4.8 bar) at 2,400 rpm (WP 0003).',
    ],
  },
  oilhoses: {
    name: 'Oil Hoses & Lines',
    material: 'Rubber with steel braid',
    what: 'Hoses to the coolers, and thin lines to the turbochargers, fans and injection pump.',
    purpose: 'They carry the oil to everything that the passages in the metal do not reach.',
    note: 'An air-cooled engine has many of them, as it has no water hoses at all.',
    wear: [
      ['Oil spray on the hot side', 'a chafed hose; fire danger.'],
      ['Dry turbocharger bearing', 'a blocked thin line.'],
    ],
    service: [
      'Oil inlet of a turbocharger, WP 0174: 140–160 in-lb (16–18 Nm). Mark every hose before you take it off.',
    ],
  },
  fillertube: {
    name: 'Oil Filler & Dipstick',
    material: 'Steel tube',
    what: 'A tube from the oil pan up to the deck, and a dipstick beside it.',
    purpose: 'Here the oil is filled in, and its level is checked with the engine in the tank.',
    note: 'The crew works from above, through a flap in the deck of the tank.',
    wear: [
      ['Oil level rises', 'fuel in the oil, from a leaking pump or nozzle.'],
      ['Oil smell at the deck', 'a cap without its seal.'],
    ],
    service: ['17.0 US gal (64.4 L) after a filter change. Filler tube: WP 0075. Dipstick: WP 0076.'],
  },
} satisfies Partial<TankText['parts']>;
