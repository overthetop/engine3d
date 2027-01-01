import type { JetText } from '../../catalog';

export const compressor = {
  hpcfrontshaft: {
    name: 'Compressor Front Shaft',
    material: 'Forged titanium or nickel alloy',
    what: 'The front end of the core rotor, a cone with the seats of its bearings.',
    purpose: 'It carries the front of the compressor and turns the bevel gear that drives the gearboxes.',
    note: 'The long shaft of the fan runs through it without touching. That is how two rotors can turn at different speeds.',
    wear: [
      ['Vibration that follows the core speed', 'wear at the bearing seat.'],
      ['Chips in the front oil path', 'the bevel gear or its bearing.'],
    ],
    service: [
      'FAA AD 2002-13-03: whenever it is fully taken apart, check it with penetrant dye (shop manual 72-31-07).',
    ],
  },
  hpcspool12: {
    name: 'Compressor Spool, Stages 1–2',
    material: 'Forged titanium alloy',
    what: 'The front drum of the compressor. It carries the first two rows of blades.',
    purpose: 'It holds the largest blades of the compressor and passes the turning force to the front shaft.',
    note: 'The air is still fairly cool here, so light titanium is strong enough. Farther back it would be too hot for it.',
    wear: [
      ['Marks in a blade slot', 'blades that move.'],
      ['Cracks in a slot', 'fatigue. The spool must be scrapped.'],
    ],
    service: [
      'FAA AD 2002-13-03: whenever it is fully taken apart, check it with penetrant dye (shop manual 72-31-04).',
    ],
  },
  hpcdisk3: {
    name: 'Compressor Disk, Stage 3',
    material: 'Forged titanium alloy',
    what: 'A single disk between the two drums, with the third row of blades.',
    purpose: 'Its bolts clamp the front shaft, the front drum and the rear drum together into one stiff rotor.',
    note: 'This single joint holds the rotor together. Open it, and the compressor comes apart into its main pieces.',
    wear: [
      ['Marks around the bolt holes', 'the joint was not clamped evenly.'],
      ['Shiny ring on the disk', 'contact with the vanes.'],
    ],
    service: [
      'FAA AD 2002-13-03: whenever it is fully taken apart, check it with penetrant dye (shop manual 72-31-05).',
      'FAA AD 2024-06-09: listed disks must be replaced, because sparks from an electric current may have damaged them.',
    ],
  },
  hpcspool49: {
    name: 'Compressor Spool, Stages 4–9',
    material: 'Forged nickel alloy',
    what: 'The rear drum of the compressor, with the last six rows of blades.',
    purpose:
      'It carries the small blades that bring the air to its full pressure. At its end the seal and the turbine shaft are bolted on.',
    note: 'The air gets so hot here that titanium could burn. So the drum is made of the same kind of metal as the turbine.',
    wear: [
      ['Rubbed teeth between the rows', 'a surge, or a start with a bent rotor.'],
      ['Cracks in a groove', 'fatigue, or a bad repair.'],
    ],
    service: [
      'FAA AD 2002-13-03: whenever it is fully taken apart, check it with penetrant dye (shop manual 72-31-06).',
      'FAA AD 2009-11-02: listed spools must be removed, because one workshop had repaired them badly.',
    ],
  },
  hpcblades: {
    name: 'Compressor Blades',
    material: 'Titanium, steel and nickel alloy',
    what: 'Nine rows of blades that get shorter from front to rear, because the air takes up less and less room.',
    purpose:
      'They press the air of the core together, step by step, and heat it strongly. The turbine right behind the flame drives them.',
    note: 'A piston does this in one stroke. Here it takes nine small steps, but it never stops.',
    wear: [
      ['Loud bangs and flames', 'the air flow has broken down, called a surge. Look for damaged blades.'],
      ['Higher exhaust temperature for the same thrust', 'dirty blades, or wider gaps at their tips.'],
    ],
  },
  cdpseal: {
    name: 'Compressor Discharge Seal',
    material: 'Forged nickel alloy',
    what: 'A ring with sharp teeth behind the last compressor disk.',
    purpose:
      'It keeps the compressed air from leaking along the shaft. What still gets through cools the turbine disk.',
    note: 'It touches nothing, so it does not rub in normal running. The gap is narrow and has many turns, which slows the air.',
    wear: [
      ['Blunt teeth', 'contact with the fixed half of the seal.'],
      ['Loss of power over time', 'a gap that has grown.'],
    ],
    service: [
      'FAA AD 2002-13-03: whenever it is fully taken apart, check it with penetrant dye (shop manual 72-31-08).',
      'FAA AD 2024-06-09: listed seals must be replaced, because sparks from an electric current may have damaged them.',
    ],
  },
  hpccase: {
    name: 'Compressor Case',
    material: 'Titanium and steel, in two halves',
    what: 'Two half shells around the compressor, bolted together along the sides.',
    purpose: 'They hold all the vanes, and they keep the gap at the blade tips small. Openings let bleed air out.',
    note: 'The halves allow a mechanic to lift off one side and reach every blade. Small plugs let in the borescope without that.',
    wear: [
      ['Hot air at the joint', 'a warped flange, or stretched bolts.'],
      ['Worn lining over a row of blades', 'the tips have rubbed.'],
    ],
  },
  variablevanes: {
    name: 'Variable Vanes',
    material: 'Titanium and steel',
    what: 'The first four rows of vanes. Each vane turns on its own pin, and a ring moves all levers of a row.',
    purpose:
      'At low speed they close partly, so that the front rows take in no more air than the rear ones can pass on.',
    note: 'This makes nine stages on one shaft possible. Many diesel turbochargers use movable vanes, too, but in the exhaust.',
    wear: [
      ['Slow or uneven acceleration', 'worn bushings, or a ring that sticks.'],
      ['Surge at low speed', 'vanes at the wrong angle.'],
    ],
  },
  vsvactuators: {
    name: 'Vane Actuators',
    material: 'Steel',
    what: 'Two hydraulic cylinders, one above and one below the compressor case.',
    purpose:
      'They turn the vanes through the rings, on command of the engine computer. Fuel under pressure moves them.',
    note: 'Fuel does the work of hydraulic oil here. So the engine needs no second liquid and no extra pump.',
    wear: [
      ['Fuel at the drain', 'a worn piston seal.'],
      ['Both sensors disagree', 'a stiff lever, or a bad sensor.'],
    ],
  },
  fixedvanes: {
    name: 'Fixed Compressor Vanes',
    material: 'Steel and nickel alloy',
    what: 'The vanes of the rear stages, set into grooves of the case.',
    purpose: 'They straighten the air after each row of blades, and turn its speed into pressure.',
    note: 'The rear rows need no movable vanes. Their angle fits well enough at every speed, once the front rows are set.',
    wear: [
      ['Worn feet', 'vanes that vibrate in their groove.'],
      ['Missing piece', 'it has passed all rows behind it. Inspect them, too.'],
    ],
  },
  bleed: {
    name: 'Bleed Air Ducts',
    material: 'Titanium and nickel alloy',
    what: 'The pipes on top of the core. They take air from the fifth and the ninth stage of the compressor.',
    purpose: 'This hot, compressed air fills the cabin, keeps the wings free of ice and starts the other engine.',
    note: 'The air is taken before any fuel is added, so it is clean. But it is not free, as every kilogram costs fuel.',
    wear: [
      ['Heat damage near a duct', 'a leaking joint.'],
      ['Hissing with the engine at idle', 'a loose clamp.'],
    ],
    service: [
      'EASA certificate E.004: the aircraft may take up to 10% of the core air from the fifth stage. From the ninth, the limit lies between 7 and 12%, depending on thrust.',
    ],
  },
  bleedvalves: {
    name: 'Bleed Valves',
    material: 'Steel, nickel alloy',
    what: 'Two valves in the ducts on top of the core.',
    purpose:
      'They choose the source of the bleed air. At low thrust the ninth stage delivers, and otherwise the fifth is enough.',
    note: 'The fifth stage costs less fuel, because less work went into its air. So the ninth is used as rarely as possible.',
    wear: [
      ['Low pressure warning in the cockpit', 'a valve that sticks shut.'],
      ['Too much pressure', 'a valve that does not close, or a bad sensing line.'],
    ],
  },
} satisfies Partial<JetText['parts']>;
