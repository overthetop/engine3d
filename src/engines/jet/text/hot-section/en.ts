import type { JetText } from '../../catalog';

export const hotSection = {
  combcase: {
    name: 'Combustor Case',
    material: 'Forged nickel alloy',
    what: 'The strong shell between compressor and turbine. A widening passage at its front slows the air down.',
    purpose:
      'It holds the full pressure of the engine and carries the load between front and rear. The fuel nozzles are bolted to it.',
    note: 'The wall itself stays far cooler than the flame, because compressed air flows between it and the combustor.',
    wear: [
      ['Cracks at a threaded hole', 'fatigue from heat and pressure in every flight.'],
      ['Hot spot outside', 'a damaged liner lets the flame come too close.'],
    ],
  },
  ps3line: {
    name: 'PS3 Line',
    material: 'Steel tube',
    what: 'A thin pipe from the combustor case to the engine computer.',
    purpose:
      'It brings the pressure behind the compressor to a sensor in the computer. From this value the computer works out how much fuel is safe.',
    note: 'A loose fitting on this thin pipe has shut down engines in flight. The computer then sees too little pressure and cuts the fuel.',
    wear: [
      ['Loss of thrust without any damage', 'a leaking fitting, or ice in the line.'],
      ['Slow acceleration', 'water in the pipe.'],
    ],
    service: [
      'FAA AD 2001-02-12 for early engines: joint 1 gets 140 in-lb (15.8 Nm), joints 3, 5 and 6 get 285 in-lb (32.2 Nm), and joint 4 gets 100 in-lb (11.3 Nm).',
      'Same AD, joint 2: check by hand whether it is loose. Only then tighten it to 285 in-lb (32.2 Nm). Hold the line against turning.',
    ],
  },
  liner: {
    name: 'Combustor Liner',
    material: 'Cobalt or nickel alloy, ceramic coating',
    what: 'Two thin rings, one inside the other. The fuel burns in the space between them.',
    purpose:
      'Only part of the air feeds the flame. The rest enters through the holes, cools the walls and mixes with the hot gas.',
    note: 'The flame is hotter than the melting point of the metal. Only the film of air and the coating keep the walls alive.',
    wear: [
      ['Cracks between the holes', 'many cycles of heating and cooling. The manual gives limits.'],
      ['Burnt or missing coating', 'a bad fuel nozzle.'],
    ],
  },
  dome: {
    name: 'Combustor Dome',
    material: 'Nickel alloy, heat shields',
    what: 'The front wall of the combustor, with a swirler for every fuel nozzle.',
    purpose:
      'The swirlers spin the air around the fuel mist. A calm zone forms behind them, and there the flame can hold.',
    note: 'In such a strong wind a flame would blow out at once. A camping stove has a cap for the same reason.',
    wear: [
      ['Burnt heat shield', 'a nozzle that sprays to the side.'],
      ['Hard starting', 'worn swirlers, or carbon around them.'],
    ],
  },
  hptnozzle: {
    name: 'High-Pressure Turbine Nozzle',
    material: 'Single-crystal nickel alloy N5, coated',
    what: 'A ring of hollow vanes right behind the flame.',
    purpose:
      'It speeds up the gas and aims it at the turbine blades from the side. The vanes meet the hottest gas of the whole engine.',
    note: 'Air flows out of small holes and covers each vane with a cool film. Without it they would melt within seconds.',
    wear: [
      ['Burnt rear edges', 'blocked cooling holes, often from ash or desert dust.'],
      ['Less thrust at the same temperature', 'the passages have worn wider.'],
    ],
    service: ['GE release of 1997: blades and nozzle of this turbine are made of the single-crystal alloy N5.'],
  },
  hptinnerseal: {
    name: 'Turbine Inner Stationary Seal',
    material: 'Nickel alloy, honeycomb',
    what: 'A fixed ring inside the turbine nozzle. Its inner face is a honeycomb of thin sheet.',
    purpose:
      'The teeth of the rotating front seal run right over the honeycomb. Together they keep the cooling air where it is needed.',
    note: 'If a tooth touches, it cuts a groove into the soft honeycomb and stays sharp itself.',
    wear: [
      ['Pieces of honeycomb missing', 'a bad solder joint. This can crack the rotating seal.'],
      ['Higher exhaust temperature', 'a worn seal wastes cooling air.'],
    ],
    service: [
      'FAA AD 2023-05-05: affected seals must be replaced at the next shop visit. If the honeycomb has come loose, the rotating front seal, the turbine blades and ball bearing No. 3 must be replaced, too.',
      'FAA proposal FR 2026-18752: borescope inspections of the front seal, repeated within 800 cycles. Check whether it has become a rule.',
    ],
  },
  hptshroud: {
    name: 'High-Pressure Turbine Shroud',
    material: 'Nickel alloy, ceramic',
    what: 'A ring of segments around the tips of the turbine blades.',
    purpose:
      'It closes the gap at the blade tips. Air from the compressor sets its temperature, and with it its diameter.',
    note: 'One tenth of a millimeter counts here. A wider gap lets hot gas pass without doing any work, and fuel use rises.',
    wear: [
      ['Exhaust temperature near its limit', 'a worn surface, and so a wider gap.'],
      ['Burnt segment', 'a hot streak from a bad fuel nozzle.'],
    ],
  },
  hptfrontshaft: {
    name: 'High-Pressure Turbine Front Shaft',
    material: 'Forged nickel alloy',
    what: 'A short, wide tube between the turbine disk and the compressor.',
    purpose:
      'It carries the whole power of the turbine forward to the compressor, and it makes one stiff rotor out of both.',
    note: 'It is short and thick, because it passes on far more power than all the car engines on this page together.',
    wear: [
      ['Marks on the flange', 'bolts that were not evenly tight.'],
      ['Vibration that follows the core speed', 'the joint has moved.'],
    ],
  },
  hptfrontseal: {
    name: 'Turbine Front Rotating Seal',
    material: 'Forged nickel alloy',
    what: 'A disk with sharp teeth in front of the turbine disk. It turns with it.',
    purpose: 'It leads cooling air into the blades and keeps the hot gas out of the space in front of the disk.',
    note: 'It looks simple, but it is as critical as the disk. Cracks here have led to several FAA rules.',
    wear: [
      ['Cracks at the teeth', 'heat from rubbing against loose honeycomb.'],
      ['Worn teeth', 'contact with the fixed seal.'],
    ],
    service: [
      'FAA AD 2002-13-03: whenever it is fully taken apart, check it with penetrant dye, its bore with eddy current and its bolt holes with a focused dye check (shop manual 72-52-03).',
      'FAA AD 2021-16-08: affected seals that were refitted to another disk had to be removed before 6,500 cycles.',
    ],
  },
  hptdisk: {
    name: 'High-Pressure Turbine Disk',
    material: 'Forged nickel alloy',
    what: 'A thick disk with slots shaped like fir trees in its rim.',
    purpose: 'It holds the turbine blades against a very strong outward pull, and passes their force on to the shafts.',
    note: 'It is thickest in the middle, where the load is greatest. The rim is hot, and the center must stay cool.',
    wear: [
      ['Cracks in a slot or the bore', 'fatigue. The disk must be scrapped.'],
      ['Discolored rim', 'too little cooling air.'],
    ],
    service: [
      'FAA AD 2002-13-03: whenever it is fully taken apart, check it with penetrant dye and its bore with eddy current (shop manual 72-52-02).',
    ],
  },
  hptblades: {
    name: 'High-Pressure Turbine Blades',
    material: 'Single-crystal nickel alloy N5, coated',
    what: 'One row of short, hollow blades with fine cooling holes.',
    purpose: 'They take the power for the compressor from the hottest gas and turn it into rotation.',
    note: 'Each blade is one single crystal. With no grain boundaries it hardly stretches, even when it glows.',
    wear: [
      ['Exhaust temperature close to its limit', 'worn tips. This often decides when the engine goes to the shop.'],
      ['Coating flaking off', 'heat and salt. It can be seen through the borescope.'],
    ],
    service: [
      'GE release of 1997: blades made of the single-crystal alloy N5, with a shape calculated in three dimensions.',
    ],
  },
  hptrearshaft: {
    name: 'High-Pressure Turbine Rear Shaft',
    material: 'Forged nickel alloy',
    what: 'A short hollow shaft, bolted to the rear of the turbine disk.',
    purpose: 'It carries the rear end of the core rotor. Its bearing sits between it and the long shaft of the fan.',
    note: 'So the core rotor does not rest on the housing here, but on the other shaft. That saves a frame in the hottest place.',
    wear: [
      ['Worn bearing seat', 'a damaged bearing No. 4.'],
      ['Coked oil', 'the engine was shut down hot, without time to cool.'],
    ],
    service: [
      'FAA AD 2024-06-09: listed shafts must be replaced, because sparks from an electric current may have damaged them.',
    ],
  },
  bearing4: {
    name: 'Bearing No. 4',
    material: 'Hardened steel',
    what: 'A roller bearing between the two shafts, behind the high-pressure turbine.',
    purpose: 'It carries the rear of the core rotor. Both of its rings turn, at different speeds.',
    note: 'Such a bearing between two shafts is rare elsewhere. It saves weight, but it is hard to reach.',
    wear: [
      ['Chips in the rear oil path', 'wear of rollers or races.'],
      ['Vibration at both shaft speeds', 'a damaged bearing.'],
    ],
    service: [
      'FAA AD 2001-11-05: suspect bearings had to be replaced. Until then, the detectors were checked more often, and only one such engine was allowed on each aircraft.',
    ],
  },
} satisfies Partial<JetText['parts']>;
