import type { JetText } from '../../catalog';

export const turbine = {
  lptshaft: {
    name: 'Low-Pressure Turbine Shaft',
    material: 'High-strength steel',
    what: 'A long, thin, hollow shaft through the middle of the whole engine.',
    purpose: 'It carries the power of the rear turbine forward to the fan and the booster.',
    note: 'It runs inside the hollow core rotor and turns at about a third of its speed. A piston engine has only one crankshaft.',
    wear: [
      ['Vibration that follows the fan speed', 'imbalance, or worn splines.'],
      ['Hard to pull out', 'coked oil at the splines.'],
    ],
    service: [
      'FAA AD 2002-13-03: whenever it is fully taken apart, check it with magnetic particles (shop manual 72-55-01).',
    ],
  },
  lptsupport: {
    name: 'Low-Pressure Turbine Support',
    material: 'Forged nickel alloy',
    what: 'A wide cone between the turbine disks and the long shaft.',
    purpose: 'It collects the force of all four disks and leads it to the shaft in the middle.',
    note: 'The cone is thin and can bend a little. So the hot disks may grow without pushing the shaft aside.',
    wear: [
      ['Cracks at the bolt circle', 'fatigue.'],
      ['Worn seal teeth', 'contact with the fixed seal.'],
    ],
    service: [
      'FAA AD 2002-13-03: whenever it is fully taken apart, check it with penetrant dye (shop manual 72-54-05).',
    ],
  },
  lptdisks: {
    name: 'Low-Pressure Turbine Disks',
    material: 'Forged nickel alloy',
    what: 'Four thin disks, bolted together into one drum around the long shaft.',
    purpose: 'They hold the blades of the rear turbine and pass on their force to the support cone.',
    note: 'They turn much more slowly than the disk in front of them. So they can be thin, although they are larger.',
    wear: [
      ['Cracks in a slot', 'fatigue.'],
      ['Rubbed seals between the disks', 'contact with the nozzles.'],
    ],
    service: [
      'FAA AD 2002-13-03: whenever they are fully taken apart, check them with penetrant dye (shop manual 72-54-03).',
      'FAA AD 2010-13-09: listed disks of stage 3, part number 336-002-006-0, had to be removed before 9,500 cycles.',
    ],
  },
  lptblades: {
    name: 'Low-Pressure Turbine Blades',
    material: 'Nickel alloy',
    what: 'Four rows of blades that grow toward the rear. Their tips join into closed rings.',
    purpose: 'They take most of the energy that is left in the gas and turn the fan with it.',
    note: 'They need no cooling holes, because the gas has already lost much of its heat. They are long, because it has expanded.',
    wear: [
      ['Metal in the tailpipe', 'a broken blade. Do not start the engine again.'],
      ['Worn locks at the tips', 'the blades vibrate against each other.'],
    ],
  },
  lptnozzles: {
    name: 'Low-Pressure Turbine Nozzles',
    material: 'Nickel alloy, honeycomb seals',
    what: 'Four rows of fixed vanes in front of the four rows of blades.',
    purpose: 'They aim the gas at each wheel in turn. Honeycomb at their inner edge seals against the disks.',
    note: 'The probes for the exhaust gas temperature stick into the second row. There the gas is cool enough for them.',
    wear: [
      ['Cracked vanes', 'a hot streak from a bad fuel nozzle.'],
      ['Loose segment', 'worn hooks in the case.'],
    ],
    service: [
      'FAA proposal of 2002 (FR 02-8173): replace certain nozzles of stages 2 and 3 by 25,000 cycles. Check whether it became a rule.',
    ],
  },
  lptcase: {
    name: 'Low-Pressure Turbine Case',
    material: 'Nickel alloy',
    what: 'A widening case around the rear turbine, with hooks for the nozzles inside.',
    purpose:
      'It holds the nozzles in place and would catch a broken blade. It also links the combustor case with the rear frame.',
    note: 'It widens because the gas expands as its pressure falls. In a piston engine, the cylinder grows only by moving the piston.',
    wear: [
      ['Cracks at a boss', 'heat and vibration.'],
      ['Blue or brown spots', 'a hole in the cooling pipes around the case.'],
    ],
  },
  lptcooling: {
    name: 'Case Cooling Pipes',
    material: 'Steel tube',
    what: 'Rings of thin pipe around the turbine case, with many small holes.',
    purpose:
      'They blow cool fan air on the case. It shrinks, and the gap at the blade tips closes. That saves fuel in cruise.',
    note: 'At take-off the case gets less air, because the blades grow quickly then and need room.',
    wear: [
      ['Higher fuel use in cruise', 'broken pipes, or a valve that stays shut.'],
      ['Rattle at idle', 'a loose bracket.'],
    ],
  },
  clearancevalves: {
    name: 'Clearance Control Valves',
    material: 'Steel, nickel alloy',
    what: 'Two valves with short pipes at the side of the core.',
    purpose:
      'One sets the cooling air for the front turbine, the other for the rear one. So both control the gaps at the blade tips.',
    note: 'The engine computer moves them with fuel pressure. It knows from speed and temperature how far the metal has grown.',
    wear: [
      ['Exhaust temperature rises in cruise', 'a valve that stays shut.'],
      ['Rubbed tips after quick changes of thrust', 'a valve that stays open.'],
    ],
  },
  egtprobes: {
    name: 'Exhaust Gas Temperature Probes',
    material: 'Nickel alloy, steel cable',
    what: 'Eight probes around the turbine case, joined by one cable.',
    purpose:
      'They measure the temperature of the gas between the turbine stages. The crew sees it as EGT, the most important sign of wear.',
    note: 'No sensor would survive right behind the flame. So the temperature is measured farther back and compared with limits for that place.',
    wear: [
      ['Reading that jumps', 'a broken probe or cable.'],
      ['Slow rise over months', 'the engine is wearing. This is normal, until the limit is near.'],
    ],
    service: [
      'EASA certificate E.004, limits at stage 2 of the rear turbine: 950 °C at take-off, 925 °C for longer use, 725 °C at the start. For 20 seconds, 960 °C is allowed.',
    ],
  },
  bearing5: {
    name: 'Bearing No. 5',
    material: 'Hardened steel',
    what: 'A roller bearing at the very end of the long shaft, in the hub of the rear frame.',
    purpose:
      'It carries the rear turbine and lets the shaft grow backward when it warms up. Oil lines reach it through a strut.',
    note: 'It sits in the middle of the exhaust gas. Cool air and oil must flow all the time to protect it.',
    wear: [
      ['Smoke after shutdown', 'oil drips on hot metal.'],
      ['Oil on the plug', 'a leaking seal.'],
    ],
  },
  rearframe: {
    name: 'Turbine Rear Frame',
    material: 'Nickel alloy',
    what: 'A ring with struts across the exhaust gas and a hub for the rear bearing. The lugs on top belong to the rear mount.',
    purpose: 'It carries the end of the long shaft, and the back of the engine hangs on the aircraft by it.',
    note: 'The struts stand in hot gas, while the hub is cooled by oil. They are set at a slant, so that the frame can grow without cracking.',
    wear: [
      ['Cracks where a strut meets the ring', 'heat makes the hub and the ring grow at different times.'],
      ['Oil in the exhaust', 'a leak inside a strut.'],
    ],
    service: [
      'FAA AD 2010-01-05: check listed frames with eddy current before 25,000 cycles, or before 19,000 for some versions. Remove a frame if its cracks add up to 20 mm (0.79 in).',
    ],
  },
  exhaustnozzle: {
    name: 'Exhaust Nozzle',
    material: 'Nickel alloy or titanium sheet',
    what: 'A narrowing sleeve of sheet metal, bolted to the rear frame.',
    purpose: 'It turns the last pressure of the hot gas into speed, and that adds to the thrust of the fan.',
    note: 'It has no moving parts. Fighters have nozzles that open and close, because an afterburner needs a wider exit.',
    wear: [
      ['Cracks in the sheet', 'heat and strong noise shake the thin metal.'],
      ['Gap at the flange', 'loose bolts.'],
    ],
    service: [
      'It belongs to the aircraft, not to the engine. FAA AD 2025-04-03 asks for a check of its part number, and for brackets on affected nozzles.',
    ],
  },
  plug: {
    name: 'Exhaust Plug',
    material: 'Nickel alloy or titanium sheet',
    what: 'The pointed cone at the very end of the engine, behind the hub.',
    purpose:
      'It closes the hub with a smooth shape, so that the gas does not form eddies there. Those would cost thrust.',
    note: 'The vent of the oil system ends in its tip. A little oil around it is therefore normal.',
    wear: [
      ['Wrinkles or dents', 'overheating, or careless work at the rear.'],
      ['Much oil at the tip', 'a leaking bearing seal.'],
    ],
  },
  mounts: {
    name: 'Engine Mounts',
    material: 'High-strength steel, titanium',
    what: 'Two sets of links on top of the engine, one on the fan frame and one on the rear frame.',
    purpose: 'They hold the engine under the wing and pass its thrust on. The rear one lets the engine grow with heat.',
    note: 'Every link has a second way to carry the load. If one breaks, the engine still stays on the aircraft.',
    wear: [
      ['Worn bearings in the links', 'many flights. Measure the play.'],
      ['Cracked bolt', 'wrong torque or corrosion. Use only new, approved bolts.'],
    ],
  },
  harness: {
    name: 'Engine Wiring Harness',
    material: 'Nickel-plated copper, heat-proof sleeves, screwed plugs',
    what: 'The cables that join the engine computer with every sensor, motor and valve. They run over the fan case, to the gearbox, and through the bypass air to the core.',
    purpose:
      'It carries tiny signals to the computer and commands back. Clamps hold it every few centimeters, because a wire that shakes will rub through.',
    note: 'Real engines have most circuits twice, one for each half of the computer. Here every circuit is drawn once.',
    wear: [
      ['Message that comes and goes with vibration', 'a chafed wire or a loose pin.'],
      ['Several sensors fail at once', 'a damaged plug or a broken clamp.'],
    ],
  },
} satisfies Partial<JetText['parts']>;
