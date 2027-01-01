import type { DieselText } from '../../catalog';

export const exhaust = {
  exhaust: {
    name: 'Exhaust Manifold with Turbine Housing',
    material: 'Heat-resistant cast iron',
    what: 'One casting: four branches on the head, a collecting pipe, and the snail around the turbine wheel.',
    purpose:
      'It leads the exhaust by the shortest way to the turbine. Little heat is lost, and the turbocharger and the converter wake up quickly.',
    note: 'Manifold and turbine housing cannot be separated. A short way also keeps the exhaust hot for cleaning.',
    wear: [
      ['Ticking that fades as it warms up', 'a crack or a leaking gasket.'],
      ['Smell of exhaust', 'a broken stud.'],
    ],
    service: ['Renew the gasket, the nuts and the clamp to the exhaust module.'],
  },
  compressorhousing: {
    name: 'Compressor Housing',
    material: 'Cast aluminum',
    what: 'The snail around the compressor wheel, at the flywheel end of the turbocharger.',
    purpose: 'The wheel throws the air outward. In the snail it slows down, and its speed turns into pressure.',
    note: 'The returned exhaust enters here as well. Since it comes from behind the filter, it does not foul the wheel with soot.',
    wear: [
      ['Scraping noise', 'the wheel touches the housing because the bearings are worn.'],
      ['Oil in the outlet', 'worn seals or a blocked breather.'],
    ],
  },
  rotor: {
    name: 'Turbocharger Rotor',
    material: 'Nickel alloy and aluminum',
    what: 'A shaft with the turbine wheel and the compressor wheel at its ends, and the bearing housing between them.',
    purpose: 'Exhaust drives one wheel, and the other presses fresh air into the engine. The shaft floats on oil.',
    note: 'It turns many times faster than the crankshaft. Let the engine idle a moment after a hard drive, so that the oil cools the bearing.',
    wear: [
      ['Siren-like howl', 'a bent or unbalanced wheel.'],
      ['Blue smoke and oil loss', 'worn bearings.'],
    ],
  },
  vanes: {
    name: 'Turbine Vanes and Vacuum Actuator',
    material: 'Nickel steel, capsule with a sensor',
    what: 'A ring of movable vanes around the turbine wheel, a vacuum capsule that turns them, and its electric valve.',
    purpose:
      'Closed a little, they speed the gas up, and the turbo responds at low speed. Open, they let much gas pass at high speed.',
    note: 'So a small engine pulls strongly from about 1,750 rpm. A sensor in the capsule reports the position of the vanes.',
    wear: [
      ['Power drops at full throttle', 'the vanes stick in soot.'],
      ['Hesitation at low speed', 'a cracked vacuum hose.'],
    ],
  },
  turbolines: {
    name: 'Turbocharger Oil Lines',
    material: 'Steel pipe and hose',
    what: 'A thin pipe brings oil to the turbocharger from above, a wide one leads it back into the block.',
    purpose:
      'The oil lubricates and cools the bearings of the rotor. It runs back without pressure, only by its own weight.',
    note: 'That is why the return is so wide and has no dips. If it is blocked, oil is pressed through the seals.',
    wear: [
      ['Blue smoke after idling', 'the return pipe is blocked.'],
      ['New turbocharger fails soon', 'coked oil in the supply pipe.'],
    ],
  },
  resonator: {
    name: 'Sound Damper at the Compressor',
    material: 'Plastic',
    what: 'A round box with several chambers at the outlet of the compressor.',
    purpose:
      'The blades of the compressor whistle. In the chambers the sound waves run against each other and cancel out.',
    note: 'Many diesels hide the whistle with foam in the engine cover. Here the sound is stopped right at its source.',
    wear: [
      ['Loud whistle under load', 'a cracked chamber.'],
      ['Oil at the joint', 'an old sealing ring.'],
    ],
    service: ['Audi’s procedure 23Y9: bolts 8 Nm, with a new seal.'],
  },
  catalyst: {
    name: 'Oxidation Converter',
    material: 'Steel can, ceramic with precious metal',
    what: 'The upper can of the exhaust module, right behind the turbine.',
    purpose:
      'It burns carbon monoxide and unburned fuel. In doing so it also makes the gas hot and ready for the filter below.',
    note: 'It sits close to the engine to get hot within seconds. Older diesels carry it far below the car, where it stays cold for long.',
    wear: [
      ['Sharp smell after starting', 'the coating is worn.'],
      ['Rattle', 'the ceramic core is broken.'],
    ],
    service: ['Clamp between turbocharger and module 8 Nm, with a new seal.'],
  },
  dpf: {
    name: 'Particulate Filter with SCR Coating',
    material: 'Steel can, ceramic with a copper coating',
    what: 'The large lower can, and the housing in front that turns the exhaust around into it.',
    purpose:
      'Its walls hold back soot. Their coating turns nitrogen oxides into nitrogen and water, with the ammonia from the reductant.',
    note: 'Filter and SCR converter are usually two parts. Here they are one, so both sit close to the engine and work soon after starting.',
    wear: [
      ['Warning lamp for the filter', 'too many short trips; it cannot burn itself clean.'],
      ['Strong loss of power', 'ash has filled it.'],
    ],
    service: [
      'Volkswagen’s plan for the 2015 Jetta TDI: check the ash at 120,000 miles, then every 20,000.',
      'Way out in Audi’s procedure 23Y9: air filter and battery, sensors, front pipe, coolant, air pipes, cooler, then down out of the car with T10511.',
      'All bolts of the module are replaced. Afterwards run “Replacing ECM or DPF” in the tester.',
    ],
  },
  modulemounts: {
    name: 'Mounts of the Exhaust Module',
    material: 'Steel sleeves with a left-hand thread',
    what: 'Four brackets that carry the exhaust module. Threaded sleeves between them and the engine close the gaps.',
    purpose:
      'Each sleeve turns outward until it touches the bracket. Then the bolt pulls everything tight without bending the hot module.',
    note: 'A module this heavy would crack if it were forced into place. The sleeves must turn easily before you start, or the whole idea fails.',
    wear: [
      ['Crack near a bracket', 'the module was mounted under stress.'],
      ['Booming at one speed', 'a loose bolt.'],
    ],
    service: [
      'The sleeves have a left-hand thread. Always use new bolts.',
      'Procedure 23Y9, numbers of its drawing: 2, 4 and 3 with 20 Nm in this order; at the head 90° further after contact; last 5 with 20 Nm, then 90° and 45°.',
    ],
  },
  reductant: {
    name: 'Reductant Injector',
    material: 'Stainless steel, cooled by coolant',
    what: 'A valve on top of the housing behind the converter, with a heated line from the tank.',
    purpose:
      'It sprays a watery urea solution into the hot gas. Plates below mix it, and heat turns it into ammonia for the coating of the filter.',
    note: 'The solution freezes at −11 °C, so tank and line are heated. Where it leaks, white crystals grow.',
    wear: [
      ['White crust at the injector', 'a leak.'],
      ['Countdown to no restart in the display', 'low pressure, wrong fluid or a fault.'],
    ],
    service: [
      'Approx. 6.5 bar in the line. Clamp 5 Nm, with a new clamp and seal.',
      'Bulletin 2039436: for a leak at the connector and P20E8 the supply line is replaced.',
    ],
  },
  exhaustsensors: {
    name: 'Exhaust Sensors',
    material: 'Steel probes, two pressure pipes',
    what: 'Probes in the exhaust for temperature, oxygen and nitrogen oxides, and two pipes to a pressure sensor.',
    purpose: 'They tell the computer whether the converters are hot enough and work, and how full the filter is.',
    note: 'Some look alike, but their bend and the color of the plug differ. Audi warns that their places must never be swapped.',
    wear: [
      ['Warning lamp and no cleaning of the filter', 'a failed temperature probe.'],
      ['Wrong soot level', 'a cracked or blocked pressure pipe.'],
    ],
    service: [
      'Procedure 23Y9: G648 (tan, straight) 60 Nm, G495 (brown, 90° bend) 45 Nm, G448 (black, 120° bend) 60 Nm.',
      'Oxygen sensor GX10 and both NOx sensors 52 Nm; pressure sensors and their pipe 8 Nm.',
    ],
  },
  egrcooler: {
    name: 'Low-Pressure Exhaust Return Cooler',
    material: 'Aluminum with steel tubes',
    what: 'A cooler behind the particulate filter with a valve at its end, and a pipe up to the compressor.',
    purpose:
      'It takes clean exhaust, cools it and sends it into the turbocharger. That lowers the nitrogen oxides at every load.',
    note: 'The gas is free of soot and already cool, so intake and cooler stay clean. A strainer catches bits of the filter.',
    wear: [
      ['Coolant loss without a puddle', 'a leak inside the cooler.'],
      ['Fault code for exhaust return', 'the valve sticks.'],
    ],
    service: [
      'Procedure 23Y9: bolts 20 Nm after all are finger-tight, clamp 7 Nm. Left coolant pipe: nut 10 Nm, bolts 8 Nm.',
    ],
  },
  frontpipe: {
    name: 'Front Pipe with Exhaust Flap',
    material: 'Stainless steel',
    what: 'The first piece of the exhaust pipe, with a flexible section and a flap turned by a motor.',
    purpose:
      'The flexible section lets the engine move. The flap closes a little, and the higher pressure pushes exhaust into the cooler above.',
    note: 'The flap raises the pressure by only 30 to 40 mbar. If its motor fails, it stays open and the car still drives.',
    wear: [
      ['Roaring below the car', 'the flexible section is torn.'],
      ['Fault codes P0475, P0477 or P0478', 'the motor of the flap.'],
    ],
    service: [
      'Procedure 23Y9: flange bolts 23 Nm, its clamp 7 Nm, sleeve to the rear 30 Nm.',
      'Bulletin 2038752: motor 5Q0 253 692 with two new screws and nuts, 11 Nm, then adapt it.',
    ],
  },
} satisfies Partial<DieselText['parts']>;
