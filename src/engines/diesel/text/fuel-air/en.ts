import type { DieselText } from '../../catalog';

export const fuelAir = {
  injectors: {
    name: 'Injectors',
    material: 'Steel, with a solenoid valve',
    what: 'Four injectors upright in the middle of each cylinder. Below the cover two clamps hold two of them each.',
    purpose:
      'A solenoid valve lets the needle rise for a fraction of a millisecond. Fuel then sprays through tiny holes into the bowl of the piston.',
    note: 'Each engine cycle has several sprays: small ones first against noise, the main one, and later ones that heat the filter.',
    wear: [
      ['Rough idle and black smoke', 'a dripping injector.'],
      ['Hard starting and fuel in the oil', 'a needle that does not close.'],
    ],
    service: [
      'Volkswagen bulletin 2041118: new injectors need their values for quantity and voltage stored in the engine computer.',
      'Part number for 2015: 04L 130 277 AC.',
    ],
  },
  rail: {
    name: 'Fuel Rail',
    material: 'Forged steel',
    what: 'A thick pipe along the top of the engine that feeds all injectors. A sensor sits at one end, a valve at the other.',
    purpose:
      'It stores fuel under pressure and levels out the pulses of the pump. So every injector finds the same pressure.',
    note: 'Audi gives a maximum of 2,000 bar for this engine. A jet at this pressure cuts skin: never loosen a line while the engine runs.',
    wear: [
      ['Engine does not start', 'the pressure valve leaks and no pressure builds up.'],
      ['Fuel mist or smell', 'a leaking joint; switch off at once.'],
    ],
    service: ['Part number for 2015: 04L 130 089 G, together with its sensors.'],
  },
  injectorlines: {
    name: 'High-Pressure Lines',
    material: 'Steel pipe',
    what: 'Five thick-walled pipes: one from the pump to the rail, and one from the rail to each injector.',
    purpose:
      'They carry fuel at up to 2,000 bar. Their cone-shaped ends are pressed into the seats by the nuts and seal metal on metal.',
    note: 'All have bends, so that the engine can move and expand without tearing them. Close the ends at once, because a grain of dust ruins an injector.',
    wear: [
      ['Smell of diesel on top of the engine', 'a nut that is not tight.'],
      ['Pulsing noise', 'a line touches another part.'],
    ],
    service: [
      'After metal was found in the system, Volkswagen replaces all of them.',
      'Part numbers for 2015: pump line 04L 130 321, injector lines 03L 130 301 AR, AS, AT and BA.',
    ],
  },
  fuelhoses: {
    name: 'Fuel Hoses',
    material: 'Rubber and plastic',
    what: 'The hoses at low pressure: the supply of the pump, and the return from pump, rail and injectors.',
    purpose: 'Pumps in the tank send fuel at 3.5 to 5 bar. What is not burned runs back and carries heat with it.',
    note: 'A small valve keeps the return of the injectors at 0.4 to 1 bar. The solenoid injectors need that to switch cleanly.',
    wear: [
      ['Engine starts badly after a night', 'air gets in at a hose.'],
      ['Fuel below the car', 'a brittle hose.'],
    ],
    service: [
      'Part number of the injector return line for 2015: 04L 130 235 G.',
      'Volkswagen prescribes a new fuel filter every 20,000 miles.',
    ],
  },
  hpump: {
    name: 'High-Pressure Pump',
    material: 'Steel and aluminum, one plunger',
    what: 'A pump with one plunger over a cam with two lobes, at the front on the intake side.',
    purpose: 'It presses diesel into the rail. A valve at its inlet lets in only as much fuel as the engine needs.',
    note: 'The fuel itself is its only lubricant. Gasoline in the tank can ruin it within minutes, and its metal chips then ruin all the rest.',
    wear: [
      ['Metal chips at the metering valve', 'the pump is breaking up; the whole fuel system must be renewed.'],
      ['Engine stops while driving', 'no pressure in the rail.'],
    ],
    service: [
      'Bulletin 2041118: take out the metering valve and look for metal. If there is any, replace pump, rail, lines, injectors and filter, and clean the tank.',
      'The metering valve goes back by hand first, then 2 Nm, then 6.5 to 7 Nm.',
      'Part number for 2015: 04L 130 755 E.',
    ],
  },
  glow: {
    name: 'Glow Plugs with Pressure Sensors',
    material: 'Steel sleeve, heating rod',
    what: 'Four glow plugs that reach into the combustion chambers below the intake ports. Each one also measures the pressure.',
    purpose:
      'Before a cold start they heat the air to help the fuel ignite. Later the rod moves slightly with the pressure, and a membrane turns that into a signal.',
    note: 'They reach 1,000 °C in 2 seconds. Only the US version measures in all four cylinders, to keep the exhaust clean.',
    wear: [
      ['White smoke and shaking after a cold start', 'a failed glow plug.'],
      ['Warning lamp and a pressure code', 'the sensor, its plug or the cable.'],
    ],
    service: [
      'Bulletin 2037386: check first that the connector is fully seated. Then swap the plug with its neighbor and see whether the fault follows.',
      'Part number: 03L 905 061 G.',
    ],
  },
  intake: {
    name: 'Intake Manifold',
    material: 'Aluminum',
    what: 'A short rail that is bolted to the head and spreads the air over the eight ports.',
    purpose: 'It receives cooled air from the cooler beside it and sends it on by the shortest way.',
    note: 'Long pipes between turbo and cylinders would make the engine react slowly. Here only a few centimeters lie between cooler and valves.',
    wear: [
      ['Whistling under load', 'a leaking gasket.'],
      ['Soot in the ports', 'oil mist and recirculated exhaust have baked together.'],
    ],
    service: ['Its screws need the 10 mm multipoint tool T10501.'],
  },
  aircooler: {
    name: 'Charge Air Cooler',
    material: 'Aluminum, cooled by coolant',
    what: 'A block of plates and fins right beside the head, in one housing with the intake manifold.',
    purpose:
      'The turbocharger heats the air. The cooler takes that heat out, and cooler air holds more oxygen and burns cleaner.',
    note: 'Most cars cool this air at the front bumper with long hoses. Here a small circuit with its own pump brings coolant to the engine instead.',
    wear: [
      ['Weak pulling in summer', 'the pump of this circuit does not run.'],
      ['Coolant loss and white smoke', 'a leak inside the cooler.'],
    ],
    service: ['The separate circuit has its own electric pump, V188.'],
  },
  throttle: {
    name: 'Throttle Valve',
    material: 'Aluminum, with an electric motor',
    what: 'A flap in the pipe in front of the charge air cooler, turned by a small motor.',
    purpose:
      'Normally it stands open. It closes partly to draw in more exhaust gas and to heat the filter, and fully when you switch off.',
    note: 'A diesel sets its power by fuel, not by air. So this flap is no gas pedal, but a helper for clean exhaust and a soft stop.',
    wear: [
      ['Shaking when the engine stops', 'the flap does not close.'],
      ['Reduced power', 'soot makes the flap stick.'],
    ],
  },
  chargepipe: {
    name: 'Charge Air Pipe',
    material: 'Plastic with rubber sleeves',
    what: 'The thick pipe from the turbocharger to the throttle, across the flywheel end of the engine.',
    purpose: 'It brings compressed, hot air to the other side of the engine, where the cooler waits.',
    note: 'It carries boost pressure and has a rubber sleeve at both ends. The engine moves, so the clamps must sit straight.',
    wear: [
      ['Hissing under load and little power', 'a pipe has slipped off or is cracked.'],
      ['Oil film at the joint', 'normal in small amounts, more means a worn turbo.'],
    ],
    service: ['Audi’s procedure 23Y9: clamp at the turbo side 8 Nm. Renew the seal.'],
  },
  egrvalve: {
    name: 'High-Pressure Exhaust Return Valve',
    material: 'Aluminum, cooled by coolant',
    what: 'A valve at the rear end of the intake manifold, where a duct through the head brings hot exhaust.',
    purpose:
      'It lets some exhaust straight into the intake air. That lowers the peak of combustion heat and with it the nitrogen oxides.',
    note: 'This short way serves mostly the cold engine. Warm, the engine takes cleaned and cooled gas from behind the filter.',
    wear: [
      ['Shaking at idle and black smoke', 'the valve stays open.'],
      ['Fault code for exhaust return', 'soot blocks the valve.'],
    ],
  },
  intakepipe: {
    name: 'Intake Pipe with Air Mass Meter',
    material: 'Plastic',
    what: 'The pipe from the air filter to the compressor, with the meter for the air at its start.',
    purpose: 'It brings clean air to the turbocharger. On the way it takes in the gas from the breather.',
    note: 'Just before the compressor the cooled exhaust joins in. So the turbocharger sucks in a mixture, while the meter counts only the fresh air.',
    wear: [
      ['Weak pulling and high consumption', 'a wrong signal of the meter.'],
      ['Howling under load', 'a crack in the pipe lets in dust as well.'],
    ],
    service: ['Audi’s procedure 23Y9: screws of the air duct pipe and of its guide 8 Nm.'],
  },
} satisfies Partial<DieselText['parts']>;
