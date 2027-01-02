import type { M264Text } from '../../catalog';

export const fuelAir = {
  coils: {
    name: 'Ignition Coils',
    material: 'Plastic, copper windings inside',
    what: 'Four coils that are pushed over the spark plugs. Their heads lie on a slanted ledge of the cover.',
    purpose: 'Each coil turns the 12 volts of the car into a high voltage. It jumps across the spark plug as a spark.',
    note: 'Every cylinder has its own coil, so a fault hits only one. The coil can fire several times in a row to light a lean mixture.',
    wear: [
      ['Misfire on one cylinder', 'a cracked coil. Swap two coils to test it.'],
      ['Misfire in wet weather', 'the rubber tube lets the spark escape.'],
    ],
  },
  plugs: {
    name: 'Spark Plugs',
    material: 'Steel, ceramic, noble-metal tips',
    what: 'Four plugs with their tips between the valves. They stand at a slant, close to the injector in the middle.',
    purpose:
      'The spark lights the mixture of air and fuel. The ceramic keeps the high voltage away from the metal of the head.',
    note: 'The spray passes very close to the electrode. On the M274 the thread starts at a fixed angle, so the electrode always points the same way.',
    wear: [
      ['Misfire when accelerating', 'worn electrodes.'],
      ['Hard starting', 'wrong plugs or a cracked ceramic.'],
    ],
    service: [
      'Use only plugs made for this engine: the position of the electrode counts (StarTuned 2021, on the M274).',
    ],
  },
  injectors: {
    name: 'Piezo Injectors',
    material: 'Steel, piezo stack inside',
    what: 'Four injectors that stand upright in the middle of the head. Their tips reach into the combustion chambers.',
    purpose:
      'A stack of crystals grows when voltage is applied and pushes the needle open. This is fast enough for several sprays per cycle.',
    note: 'Most gasoline engines use magnet valves. Piezo crystals move the needle only about 35 micrometers on the M274, but much faster.',
    wear: [
      ['Rough idle and a smell of gasoline', 'a leaking injector.'],
      ['Hard knocking on one cylinder', 'the injector sprays too much or in the wrong shape.'],
    ],
    service: [
      'Renew the Teflon ring, the O-ring and the clamp spring. Never pull with a slide hammer, and discard an injector that was dropped (M274).',
    ],
  },
  injectorclamps: {
    name: 'Injector Clamps',
    material: 'Spring steel',
    what: 'Two forked clamps on the cover. Each holds two injectors down with one bolt.',
    purpose:
      'The pressure of combustion pushes the injectors up. The clamps press them onto their seats, so that the seal at the tip stays tight.',
    note: 'They also spread the force evenly over two cylinders. The M274 manual asks for new ones at every assembly.',
    wear: [
      ['Hissing at an injector', 'a loose clamp.'],
      ['Carbon around the injector', 'gas blew past the seal.'],
    ],
    service: ['Use new clamps when the injectors go back in (M274 manual).'],
  },
  rail: {
    name: 'Fuel Rail',
    material: 'Stainless steel, soldered',
    what: 'A strong pipe along the top of the engine. Four short pipes lead from it to the injectors.',
    purpose:
      'It stores fuel under high pressure, so that the pressure hardly falls when an injector opens. A sensor measures it.',
    note: 'On the M274 the pressure is 130 to 200 bar. This is about the pressure in a diver’s full air tank, and it can stay after the engine stops.',
    wear: [
      ['Smell of gasoline', 'a union that is not tight.'],
      ['Long cranking', 'the pressure rises too slowly.'],
    ],
    service: [
      "The pressure can stay at 200 bar after the engine stops. Release it by the maker's procedure before opening a line (StarTuned 2021).",
    ],
  },
  hppump: {
    name: 'High-Pressure Pump',
    material: 'Steel, one plunger',
    what: 'A small pump at the rear of the head. A cam on the intake camshaft drives it with four strokes per turn.',
    purpose:
      'It raises the fuel from a few bar to up to 200 bar. A valve at its inlet decides how much it takes in at each stroke.',
    note: 'The M274 manual shows it in the same place. On the M264 a cast dome covers it. The plunger is greased only by gasoline, so it must never run dry.',
    wear: [
      ['Loss of power at high load', 'the pump no longer reaches its pressure.'],
      ['Loud ticking at the rear', 'worn plunger or roller.'],
    ],
  },
  hpline: {
    name: 'High-Pressure Line',
    material: 'Steel, union nuts at both ends',
    what: 'A short bent steel pipe from the pump to the fuel rail. Cones at its ends seal metal to metal.',
    purpose: 'It carries the fuel at full pressure. The bends let it give a little when the engine grows warm.',
    note: 'On many engines such a pipe is renewed after each removal. Mercedes allows it to be used again on the M274, if the cones are clean.',
    wear: [
      ['Smell of gasoline or wet pipe', 'a union is loose or dirty.'],
      ['Crack beside a nut', 'the pipe was fitted under tension.'],
    ],
    service: ['It may be used again after removal (M274 manual).'],
  },
  fuelline: {
    name: 'Fuel Feed Line',
    material: 'Steel pipe with a quick coupling',
    what: 'A thin steel pipe along the intake side of the head. Four clips hold it, and a small sensor sits in a block near its front.',
    purpose: 'It brings fuel from the tank to the high-pressure pump at the rear, with a pressure of a few bar.',
    note: 'The coupling at the front opens with a tool and no wrench. Release the pressure first, or fuel sprays out.',
    wear: [
      ['Smell of gasoline on the intake side', 'a hard seal in the coupling.'],
      ['Jerking in hot weather', 'fuel boils in the line because its pressure is too low.'],
    ],
  },
  pumpshield: {
    name: 'Pump Cover',
    material: 'Cast aluminum',
    what: 'A rounded dome over the high-pressure pump at the rear of the engine. Three bolts hold it.',
    purpose:
      'It dampens the ticking of the pump. In a crash it keeps the wall of the engine bay from tearing off a fuel line.',
    note: 'Few engines on this page cover their pump with metal. The catalog lists this dome as part 264 092 04 00.',
    wear: [
      ['Loud ticking after a repair', 'the dome was left off.'],
      ['Rattle at the rear', 'a loose bolt.'],
    ],
  },
  vacuumpump: {
    name: 'Vacuum Pump',
    material: 'Aluminum housing, one vane',
    what: 'A flat pump with a wide lid at the rear end of the exhaust camshaft. A hose leads from it to the brake booster.',
    purpose: 'It sucks air out of the brake booster. The driver then needs only a light foot to brake.',
    note: 'A turbo engine has too little vacuum in its intake under boost. This pump makes it all the time, also at full throttle.',
    wear: [
      ['Hard brake pedal', 'the pump or its hose leaks.'],
      ['Oil at the rear of the head', 'the seal of the pump.'],
    ],
  },
  manifold: {
    name: 'Intake Manifold',
    material: 'Two plastic shells, welded',
    what: 'A black box beside the head on the intake side. Four short pipes rise over the edge of the head and turn down into it.',
    purpose:
      'It spreads the compressed air evenly over the four cylinders. Ribs all around keep the thin shells stiff under boost.',
    note: 'The maker stresses the short way from compressor to valve. Less air has to be squeezed, so the engine answers faster to the pedal.',
    wear: [
      ['Whistling and rough idle', 'a crack or a leaking seal.'],
      ['Oil inside the manifold', 'the oil separator is worn out.'],
    ],
  },
  throttle: {
    name: 'Throttle Body',
    material: 'Aluminum, brass plate, electric motor',
    what: 'A round plate in a housing, in front of the intake manifold. An electric motor turns it through gears.',
    purpose:
      'It sets how much air enters at low load. There is no cable from the pedal: the computer decides the angle.',
    note: 'With the low cam lobe the plate can stay open further. This saves the work of sucking air past a closed plate.',
    wear: [
      ['Warning light and raised idle', 'the motor or a sensor in it has failed.'],
      ['Uneven idle', 'a dirty plate.'],
    ],
  },
  airfilterbox: {
    name: 'Air Filter Housing',
    material: 'Plastic, two halves',
    what: 'A large box on the intake side of the engine. The engine computer is bolted to its outer wall.',
    purpose:
      'It holds the filter and quiets the sound of the air. The air that streams through also cools the computer.',
    note: 'The M274 manual places the computer on the filter housing. The shape of this box is an estimate that fits the space.',
    wear: [
      ['Whistling from the box', 'a screw is missing or the seal is pinched.'],
      ['Computer gets too hot', 'a blocked air duct.'],
    ],
  },
  airfilter: {
    name: 'Air Filter Element',
    material: 'Folded paper, foam frame',
    what: 'A flat filter of folded paper in the housing. A soft frame seals it between the two halves.',
    purpose:
      'It holds back dust before it can reach the compressor and the cylinders. Even a small grain can damage the fast compressor wheel.',
    note: 'The engine draws in several thousand liters of air per minute at full load. The folds give the paper enough surface for that.',
    wear: [
      ['Weak pulling', 'a clogged filter.'],
      ['Dust behind the filter', 'the frame is not seated properly.'],
    ],
  },
  snorkel: {
    name: 'Fresh Air Duct',
    material: 'Plastic',
    what: 'A flat duct from the grille to the air filter. Its wide mouth points forward.',
    purpose: 'It brings cool air from outside. Cool air is denser, so more of it fits into the cylinders.',
    note: 'It lies above the front of the engine and comes off without tools, which makes room for many jobs. Its shape is an estimate.',
    wear: [
      ['Weak pulling in summer', 'the duct has come off and hot air enters.'],
      ['Rubbing noise', 'a broken clip.'],
    ],
  },
  intakepipe: {
    name: 'Intake Air Pipe',
    material: 'Plastic',
    what: 'The thick pipe from the air filter, across the front of the engine, down to the compressor.',
    purpose:
      'It leads clean air to the turbocharger. Close to the compressor the pressure falls below that of the outside air.',
    note: 'The vent line for full load ends in this pipe, so its walls often carry a thin film of oil. That is normal.',
    wear: [
      ['Whistling under load', 'a crack or a loose clamp.'],
      ['Oil dripping from the joint', 'too much oil from the vent line.'],
    ],
    service: ['Parts of the air ducting come off for every change of the oil filter (StarTuned 2022).'],
  },
} satisfies Partial<M264Text['parts']>;
