import type { AudiText } from '../../catalog';

export const fuelAir = {
  injectors: {
    name: 'Injectors',
    material: 'Steel, solenoid',
    what: 'Four valves on the intake side that reach straight into the combustion chambers.',
    purpose:
      'They spray fuel at up to 200 bar. Up to three short sprays per cycle heat the catalyst or prevent knocking.',
    note: 'Some engines of this family have four more injectors in the manifold. The USA version, CYMC, has only these.',
    wear: [
      ['Rough idle and smell of fuel', 'a leaking injector.'],
      ['One cylinder misfires', 'a clogged or stuck injector.'],
    ],
    service: ['Steel spring discs keep their ticking away from the head (920243).'],
  },
  rail: {
    name: 'Fuel Rail',
    material: 'Thick steel tube',
    what: 'A tube along the intake side that feeds all four injectors.',
    purpose:
      'It stores fuel at high pressure, so that each spray gets the same amount. A sensor at its lower side measures the pressure.',
    note: 'It is bolted to the head and does not touch the manifold. This makes the engine quieter.',
    wear: [
      ['Smell of fuel', 'leaking union or seal.'],
      ['Fault code for the fuel pressure', 'sensor G247 or the pump.'],
    ],
    service: [
      'High pressure: let the engine cool, and release the pressure as the repair manual says before you open anything.',
    ],
  },
  hppump: {
    name: 'High-Pressure Fuel Pump',
    material: 'Steel, one plunger',
    what: 'A round pump at the rear of the engine, on the housing of the vacuum pump.',
    purpose:
      'A cam with four lobes on the exhaust camshaft moves its plunger. It raises the fuel to as much as 200 bar.',
    note: 'A valve decides how much of each stroke goes to the rail. Without its plug, the pump builds no high pressure.',
    wear: [
      ['Long cranking when hot', 'the pump does not hold the pressure.'],
      ['Smell of gasoline in the oil', 'worn seal of the plunger.'],
    ],
    service: [
      'Sister engine: take it off only when the engine is cold, and check its O-ring and roller tappet.',
      'Fit it while the tappet is at its lowest point.',
    ],
  },
  hpline: {
    name: 'High-Pressure Fuel Line',
    material: 'Steel, union nuts',
    what: 'A thick steel pipe from the pump at the rear to the fuel rail.',
    purpose: 'It carries fuel at up to 200 bar. Its rounded ends press metal on metal, without any seal of rubber.',
    note: 'Such a pipe must fit without tension. Its way in this model is an estimate.',
    wear: [
      ['Fuel mist at a union', 'damaged end or loose nut.'],
      ['Smell of fuel after a repair', 'the pipe was fitted under tension.'],
    ],
    service: [
      'Sister engine: oil the ends lightly, start both nuts by hand, and hold the hexagon of the pump while you turn the nut.',
    ],
  },
  vacuumpump: {
    name: 'Vacuum Pump',
    material: 'Aluminum, one vane',
    what: 'A pump on the rear end of the exhaust camshaft. The high-pressure pump sits on top of it.',
    purpose: 'It makes the vacuum that helps the driver’s foot on the brake.',
    note: 'A gasoline engine with a turbo often has no vacuum of its own in the manifold, so it needs a pump.',
    wear: [
      ['Hard brake pedal', 'worn pump or a leaking hose. Do not drive on.'],
      ['Oil at the rear of the head', 'its seal leaks.'],
    ],
    service: [
      'Volkswagen forbids taking it apart on the sister engine. Renew its seal and bolts, and turn the coupling so that it meets the groove in the camshaft.',
    ],
  },
  manifold: {
    name: 'Intake Manifold',
    material: 'Molded plastic',
    what: 'A plastic box with four short curved pipes, bolted to the head.',
    purpose: 'Compressed and cooled air enters through the throttle and spreads evenly over the four cylinders.',
    note: 'In Europe the same manifold has room for four more injectors. On this version the places for them are not drilled.',
    wear: [
      ['Hissing under acceleration', 'a leaking seal at the head.'],
      ['Lean mixture at idle', 'a crack in the plastic.'],
    ],
  },
  flaps: {
    name: 'Intake Flaps & Port Dividers',
    material: 'Plastic flaps, stainless steel shaft',
    what: 'Four flaps on one shaft in front of the intake ports, a vacuum motor, and thin plates inside the ports.',
    purpose:
      'Closed, they squeeze the air through the upper half of the port. It then tumbles into the cylinder and mixes better.',
    note: 'The shaft is one piece of stainless steel. A valve called N316 moves the flaps, and the sensor G336 reports their position.',
    wear: [
      ['Fault code for the flaps', 'worn shaft or a stuck vacuum motor.'],
      ['Rough cold idle', 'the flaps do not close.'],
    ],
  },
  throttle: {
    name: 'Throttle Housing',
    material: 'Aluminum, electric motor',
    what: 'A round plate in a housing on the intake manifold, moved by an electric motor.',
    purpose: 'It sets how much air enters at light load. At full load it is wide open, and the turbo decides.',
    note: 'In this version it lets less air pass when it is closed, so the idle is steadier. There is no cable from the pedal.',
    wear: [
      ['Warning light and raised idle', 'dirty plate or worn gears.'],
      ['Hissing under acceleration', 'the hose on it has slipped off.'],
    ],
    service: ['After replacing it, let the scan tool teach the computer its end stops.'],
  },
  turbohousing: {
    name: 'Turbine & Bearing Housing',
    material: 'Heat-resistant cast steel, cast iron',
    what: 'The hot half of the turbo, bolted straight to the cylinder head.',
    purpose:
      'Its two inlets lead the exhaust of cylinders 1 and 4, and of 2 and 3, to one turbine. Oil and coolant flow through the middle.',
    note: 'There is no exhaust manifold in between, because it is part of the head. In this version the housing stands 950 °C.',
    wear: [
      ['Ticking when cold that fades', 'an exhaust leak at the flange.'],
      ['Rattle when you lift off the pedal', 'a worn wastegate flap.'],
    ],
    service: [
      'Sister engine: renew seals and self-locking nuts, and fill the housing with oil before the first start.',
    ],
  },
  compressorhousing: {
    name: 'Compressor Housing',
    material: 'Cast aluminum',
    what: 'The cool half of the turbo. It has the shape of a snail.',
    purpose: 'The wheel inside throws the air outward, and the housing turns its speed into pressure.',
    note: 'A silencer is built into the outlet. It swallows the whistle that a compressor makes when its flow pulses.',
    wear: [
      ['Siren-like howling', 'the wheel touches the housing.'],
      ['Oil in the outlet', 'worn seals in the turbo, or a clogged breather.'],
    ],
  },
  rotor: {
    name: 'Turbo Rotor',
    material: 'Nickel alloy, milled aluminum',
    what: 'One shaft with a turbine wheel and a compressor wheel.',
    purpose: 'Hot exhaust spins it at well over 100,000 rpm. The compressor wheel packs more air into the cylinders.',
    note: 'The turbine wheel is made of Inconel, an alloy that stays strong in the heat. The compressor wheel is milled from solid metal.',
    wear: [
      ['Whining and blue smoke', 'worn bearings.'],
      ['Weak pulling', 'damaged blades.'],
    ],
    service: [
      'Audi quotes the wheel for up to 980 °C (920243). It is balanced as one piece, so never swap single wheels.',
    ],
  },
  wastegate: {
    name: 'Wastegate Actuator V465',
    material: 'Electric motor, gears, rod',
    what: 'An electric motor above the turbo. A rod joins it to the flap at the turbine.',
    purpose: 'It opens the flap, so that exhaust flows past the turbine and the boost stays right.',
    note: 'Older versions used vacuum. The motor is faster, works without boost and can open the flap to heat the catalyst.',
    wear: [
      ['Too much or too little boost', 'worn rod or motor.'],
      ['Rattle at idle', 'play in the lever of the flap.'],
    ],
    service: [
      'Once its lock nut has been loosened, the actuator must be replaced and then adapted with the scan tool (920243).',
    ],
  },
  recirculation: {
    name: 'Recirculation Valve N249',
    material: 'Plastic, solenoid',
    what: 'A small round valve on the compressor housing, between its outlet and its inlet.',
    purpose:
      'When you lift off the pedal, the throttle shuts and the air has nowhere to go. The valve opens a way back to the inlet.',
    note: 'The turbo then keeps spinning and answers sooner when you press the pedal again.',
    wear: [
      ['Weak boost', 'torn membrane or seal.'],
      ['Fluttering when you lift off', 'the valve does not open.'],
    ],
  },
  turbolines: {
    name: 'Turbo Oil & Coolant Lines',
    material: 'Steel pipes',
    what: 'Four pipes to the middle of the turbo: oil in, oil out, coolant in, coolant out.',
    purpose:
      'Oil carries the shaft and cools it. Coolant keeps the heat away from the bearings, even after the engine stops.',
    note: 'The oil returns without pressure, by its weight alone. That is why this pipe is thick and must never be bent.',
    wear: [
      ['Blue smoke after idling', 'the return pipe is blocked.'],
      ['Smell of burnt oil', 'a leaking union.'],
    ],
    service: ['Sister engine: after a new turbo, let the engine idle for about 1 minute before you drive.'],
  },
  intakepipe: {
    name: 'Air Intake Pipe',
    material: 'Plastic',
    what: 'The elbow that brings the filtered air to the turbo.',
    purpose: 'It leads the air from the filter to the compressor wheel. The breather pipe joins it here.',
    note: 'Its shape in this model is an estimate. In the car it continues to the air filter.',
    wear: [
      ['Whistle under acceleration', 'a crack or a loose clamp.'],
      ['Lean mixture', 'air enters behind the filter.'],
    ],
    service: [
      'Replace the air filter every 60,000 miles (Audi USA, 2017). Close the turbo with a clean cloth while the pipe is off.',
    ],
  },
  pressurepipe: {
    name: 'Charge Air Hose',
    material: 'Rubber with fabric',
    what: 'The thick hose at the outlet of the turbo.',
    purpose: 'It takes the hot, compressed air to the charge air cooler at the front of the car.',
    note: 'The cooler is not part of the engine, so the hose ends here. Its way is an estimate.',
    wear: [
      ['Sudden loss of power with a hiss', 'the hose has slipped off.'],
      ['Oil film at the clamp', 'normal in small amounts. More points to the turbo.'],
    ],
  },
  catalyst: {
    name: 'Catalyst & Exhaust Pipe',
    material: 'Ceramic core in stainless steel',
    what: 'A steel can that stands right behind the turbo. Inside is a ceramic core with thousands of fine channels. A pipe leads from it to the rear.',
    purpose:
      'The core is coated with precious metals. On this surface carbon monoxide, unburned fuel and nitrogen oxides turn into carbon dioxide, water and nitrogen. One oxygen sensor sits before the core and one behind it.',
    note: 'A catalyst works only when it is hot, above roughly 300 °C. Right behind the turbo, it gets there soon after starting. The BMW has two of them, one for each group of three cylinders.',
    wear: [
      ['Rattling at certain speeds', 'the ceramic core has broken.'],
      ['Loss of power at high speed', 'melted channels block the gas, often after misfires.'],
    ],
    service: ['Sister engine: a V-shaped clamp holds it to the turbo. Let it cool before you start.'],
  },
} satisfies Partial<AudiText['parts']>;
