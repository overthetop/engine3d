import type { JetText } from '../../catalog';

export const fuelPower = {
  fuelpump: {
    name: 'Fuel Pump',
    material: 'Aluminum, steel gears',
    what: 'A double pump on the rear of the gearbox, with a low-pressure and a high-pressure stage.',
    purpose:
      'It brings the fuel from the wing up to a high pressure. It always delivers more than the engine burns, and the rest flows back.',
    note: 'At the start, when the core turns slowly, this size gives enough fuel. In cruise most of it only goes round in a circle.',
    wear: [
      ['Slow light-up at the start', 'worn pump gears.'],
      ['Fuel at the drain', 'the shaft seal leaks.'],
    ],
    service: ['EASA certificate E.004: with Jet A, the fuel at the inlet of the pump may be between −43 and +54 °C.'],
  },
  fuelfilter: {
    name: 'Fuel Filter',
    material: 'Aluminum bowl, paper element',
    what: 'A bowl on the fuel pump. The element inside can be changed from below.',
    purpose: 'It keeps dirt away from the fine valves of the metering unit, and from the fuel nozzles.',
    note: 'If the filter clogs, a valve opens a way around it, and the crew gets a warning. A car engine would simply stop.',
    wear: [
      ['Filter warning on both engines', 'dirty fuel from the same tank truck.'],
      ['Warning only in the cold', 'ice in the fuel.'],
    ],
    service: [
      'FAA AD 2006-26-01: filters with the part numbers WF337661, WF337017, 7595983-101 and 7588133 must not be installed.',
    ],
  },
  hmu: {
    name: 'Hydromechanical Unit',
    material: 'Aluminum, many small valves',
    what: 'The metering unit behind the gearbox. A single fuel pipe leads from it to the core.',
    purpose:
      'It lets exactly as much fuel through as the engine computer orders, and sends the rest back to the pump. Its fuel pressure also moves the vanes and valves.',
    note: 'The computer decides, and this unit does the work. If the core turns too fast, a governor inside limits the fuel without any computer.',
    wear: [
      ['Thrust that wanders', 'a sticking valve, or a bad position sensor.'],
      ['Fuel dripping from the drain', 'an aged seal.'],
    ],
    service: [
      'FAA AD 98-19-20: units with the part numbers 1853M56P04 and 1853M56P05 need an inspection of the governor valve every 300 hours. Number 1853M56P06 ends this.',
    ],
  },
  manifold: {
    name: 'Fuel Manifold',
    material: 'Steel tube',
    what: 'A ring-shaped pipe around the combustor case, with a branch to each nozzle.',
    purpose: 'It spreads the fuel evenly to all nozzles, and its drain collects what leaks at a joint.',
    note: 'Every joint sits over hot metal. That is why a leak here is a fire risk, and why the joints are checked with the engine running.',
    wear: [
      ['Smell of fuel at the core', 'a loose joint.'],
      ['Shiny spots on the tube', 'a loose clamp lets it rub.'],
    ],
  },
  nozzles: {
    name: 'Fuel Nozzles',
    material: 'Steel, nickel alloy',
    what: 'Nozzles around the case. Each reaches through the wall with a curved stem and ends in the front of the combustor.',
    purpose: 'They turn the fuel into a fine, swirling mist, so that it burns completely within a few centimeters.',
    note: 'A diesel injector works in short shots. These nozzles spray without a pause for the whole flight.',
    wear: [
      ['Uneven exhaust temperature', 'a clogged nozzle leaves a hot streak.'],
      ['Carbon at the tip', 'fuel that stayed in the hot nozzle after shutdown.'],
    ],
  },
  igniters: {
    name: 'Igniters',
    material: 'Steel, ceramic',
    what: 'Two plugs low on the case. Their tips reach into the combustor.',
    purpose: 'They light the mixture at the start with strong sparks. After that the flame keeps itself alive.',
    note: 'Usually only one works, and they take turns. In heavy rain the crew switches both on.',
    wear: [
      ['No light-up, but a smell of fuel', 'a worn tip. Let the fuel drain first.'],
      ['Start works only on the other system', 'a dead plug, lead or box.'],
    ],
  },
  exciters: {
    name: 'Ignition Exciters & Leads',
    material: 'Aluminum boxes, screened leads',
    what: 'Two metal boxes on the fan case. A thick lead runs from each to its igniter.',
    purpose: 'Each box stores energy in a capacitor and releases it as one strong spark after another.',
    note: 'A spark here carries far more energy than in a car. It must also light cold, wet fuel high above the ground.',
    wear: [
      ['No clicking during the start', 'no supply, or a dead box.'],
      ['Scorched lead', 'a cracked screen or a loose clamp.'],
    ],
    service: [
      'The charge in the boxes is deadly. Cut the power and wait as long as the manual says before you touch a lead.',
    ],
  },
  ecu: {
    name: 'Engine Computer',
    material: 'Aluminum box on rubber mounts',
    what: 'The blue box on the right side of the fan case. It is called EEC or FADEC.',
    purpose:
      'It reads speeds, pressures and temperatures many times a second, and sets fuel, vanes and valves for the thrust the pilot asks for.',
    note: 'It holds two complete computers. If one fails, the other takes over at once.',
    wear: [
      ['Message about one channel', 'often a loose plug or a sensor, and rarely the computer.'],
      ['Errors that come and go', 'moisture in a plug, or a chafed cable.'],
    ],
    service: [
      'FAA AD 2015-04-02: software version 7.B.V4 and older had to be removed, because it could make the thrust unstable.',
    ],
  },
  ratingplug: {
    name: 'Identification Plug',
    material: 'Steel plug, fixed by a cord',
    what: 'A small plug on the engine computer. A cord ties it to the fan case.',
    purpose:
      'It tells the computer which thrust this engine may give. The mechanical parts of the versions are nearly the same.',
    note: 'It belongs to the engine, not to the computer. When the computer is changed, the plug stays.',
    wear: [
      ['Engine gives the wrong thrust class', 'the plug of another engine.'],
      ['Engine cannot be started after a computer change', 'the plug is missing.'],
    ],
    service: [
      'EASA certificate E.004: the thrust at take-off runs from 91.63 kN (-7B20) to 121.43 kN (-7B27). The plug selects the version.',
    ],
  },
  alternator: {
    name: 'Control Alternator',
    material: 'Aluminum, permanent magnets',
    what: 'A small generator on the gearbox. Its rotor sits right on the shaft of the gear and has no bearings.',
    purpose:
      'It feeds only the engine computer. So the engine keeps running even if the aircraft loses all its electricity.',
    note: 'At low speed, during the start, the aircraft feeds the computer. Above that, the alternator takes over by itself.',
    wear: [
      ['Message about the supply of one channel', 'a broken winding.'],
      ['Oil in the plug', 'the shaft seal behind the rotor leaks.'],
    ],
  },
  generator: {
    name: 'Aircraft Generator',
    material: 'Aluminum, copper, steel',
    what: 'The largest unit on the gearbox, with a drive of its own in the same housing.',
    purpose:
      'It makes the electricity of the aircraft. Its drive evens out the speed of the core, so that the frequency stays the same.',
    note: 'It belongs to the aircraft, not to the engine. The alternator of a car changes its frequency with speed, and it has to be turned into direct current.',
    wear: [
      ['Warning for low oil pressure', 'the generator has its own oil. Check the level.'],
      [
        'Disconnected from the gearbox',
        'the crew can do that in flight, but only a mechanic can reconnect it on the ground.',
      ],
    ],
    service: [
      'EASA certificate E.004: the drive turns at 0.565 of the core speed, clockwise, and may take up to 135 kW.',
    ],
  },
  hydpump: {
    name: 'Hydraulic Pump',
    material: 'Aluminum, steel pistons',
    what: 'A piston pump on the front of the gearbox, with a thick inlet and a thin outlet pipe.',
    purpose: 'It gives pressure for the flight controls, the landing gear and the brakes.',
    note: 'A tilted plate moves the pistons. If nobody needs pressure, the plate stands almost straight and the pump hardly works.',
    wear: [
      ['Metal in the drain filter', 'the pump is breaking up. Flush the system, too.'],
      ['Wet drain pipe', 'the shaft seal leaks.'],
    ],
    service: ['EASA certificate E.004: the drive turns clockwise at 0.256 of the core speed.'],
  },
  starter: {
    name: 'Air Turbine Starter',
    material: 'Aluminum, steel',
    what: 'A small turbine with a gear and a clutch, on the front of the gearbox.',
    purpose:
      'Compressed air from the tail or from the other engine spins it. Through the gearbox it turns the core until the flame can carry on alone.',
    note: 'An electric motor of this power would be much heavier. The clutch lets go by itself when the core gets faster.',
    wear: [
      ['The core stays too slow to light', 'low air pressure, or a valve that opens only partly.'],
      ['Whine after the start', 'the clutch has not let go. Shut off the air.'],
    ],
    service: ['EASA certificate E.004: the starter belongs to the certified engine.'],
  },
  startvalve: {
    name: 'Starter Valve & Duct',
    material: 'Steel, nickel alloy',
    what: 'A round valve in the air duct that comes down from the top of the engine.',
    purpose: 'It lets air to the starter and shuts it off when the core is fast enough.',
    note: 'A mechanic can open it by hand with a wrench, while the crew starts the engine. So a dead solenoid does not ground the aircraft.',
    wear: [
      ['No rotation, but air is present', 'the valve sticks.'],
      ['Starter warning stays on', 'the valve has not closed.'],
    ],
  },
} satisfies Partial<JetText['parts']>;
