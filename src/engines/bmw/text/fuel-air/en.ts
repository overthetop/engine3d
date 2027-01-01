import type { BmwText } from '../../catalog';

export const fuelAir = {
  coils: {
    name: 'Ignition Coils',
    material: 'Six pencil coils',
    what: 'Six slim coils in the channel of the valve cover, each pushed directly onto its spark plug.',
    purpose: 'Each turns the 12 V of the car into about 30,000 V for one spark, exactly when its cylinder needs it.',
    note: 'Every cylinder has its own coil, so the computer can change the ignition for each alone. The diesel needs none: there the hot air lights the fuel.',
    wear: [
      ['Shaking under load', 'a coil with a crack. Swap two and see whether the fault moves.'],
      ['Fault returns after a new plug', 'oil in the tube damages the rubber.'],
    ],
    service: ['To remove one: lift the latch of the connector, twist the coil a little and pull it straight up.'],
  },
  plugs: {
    name: 'Spark Plugs',
    material: 'Two ground electrodes',
    what: 'Six plugs in the middle of the chambers, at the bottom of deep tubes.',
    purpose:
      'The spark jumps shortly before the piston reaches the top, so that the pressure peaks when the piston is already on its way down.',
    note: 'The spark can choose between two electrodes, so they wear more slowly than a single one.',
    wear: [
      ['Misfire and shaking', 'a worn or cracked plug.'],
      ['White, blistered tip', 'the cylinder runs too lean or too hot.'],
    ],
    service: [
      "BMW's training manual names the NGK DCPR8EKP.",
      'Blow out the tubes with compressed air first, so that nothing falls into the cylinder.',
    ],
  },
  injectors: {
    name: 'Fuel Injectors',
    material: 'Six valves with four holes each',
    what: 'Six solenoid valves above the intake ports, between the fuel rail and the throttle bodies.',
    purpose:
      'Each sprays once per working cycle, toward the hot intake valves. There the fuel turns to vapor before it enters the cylinder.',
    note: 'The diesel needs up to 2,000 bar, because it sprays straight into hot compressed air. Here 5 bar are enough.',
    wear: [
      ['Long cranking after a stop', 'an injector drips.'],
      ['One lean cylinder', 'a clogged injector.'],
    ],
    service: [
      'Renew both rubber rings of each injector, and wet them with a little oil.',
      'Fuel pressure is 5 bar. Release it before you open the rail.',
    ],
  },
  rail: {
    name: 'Fuel Rail',
    material: 'Metal pipe, no return line',
    what: 'A square pipe that runs along the engine and feeds the six injectors.',
    purpose: 'It gives all injectors the same pressure. Its volume evens out the small jolts when they open and close.',
    note: 'Fuel only flows in, and none goes back. The regulator sits with the filter under the car, so the hot engine does not warm the tank.',
    wear: [
      ['Smell of fuel', 'a leaking ring at an injector.'],
      ['Weak pulling at high speed', 'check the fuel pressure and the filter.'],
    ],
    service: [
      'Pressure: 5 bar.',
      'The regulator is part of the fuel filter below the left front seat, and the test connection is there too.',
    ],
  },
  throttles: {
    name: 'Six Throttle Bodies',
    material: 'Die-cast aluminum, brass plates',
    what: 'Six short pipes with a round plate in each, one for every cylinder, bolted to the intake side of the head.',
    purpose:
      'The plates decide how much air the engine gets, and therefore its power. Hardly any air is left between them and the valves to delay the answer.',
    note: 'Most engines have one throttle, far away from the valves. With six, the engine answers the pedal at once.',
    wear: [
      ['Uneven idle', 'the plates are no longer in step.'],
      ['Hissing', 'false air at a flange or a sleeve.'],
    ],
    service: [
      'After a repair all six must be synchronized, so that each cylinder gets the same air at idle.',
      'Cover the open ports at once.',
    ],
  },
  linkage: {
    name: 'Throttle Linkage',
    material: 'Steel shaft, rods with ball joints',
    what: 'A long shaft below the throttles, with a lever and a small rod for each of them.',
    purpose:
      'The motor turns the shaft, and the rods open all six plates together. A spring on each throttle pulls it shut.',
    note: 'The setting screws at the levers bring the six plates in step. They are for synchronizing only, not for the idle speed.',
    wear: [
      ['Uneven idle that comes and goes', 'worn joints.'],
      ['Throttles close slowly', 'dirt on the shaft.'],
    ],
    service: ['Do not touch the setting screws unless you can measure the air of each cylinder.'],
  },
  throttlemotor: {
    name: 'Throttle Motor',
    material: 'Electric motor with gears',
    what: 'An electric motor with a flat gear case, below the throttles of cylinders 4 and 5.',
    purpose: 'It turns the common shaft as the engine computer commands. There is no cable from the pedal.',
    note: 'It opens all throttles fully in about 0.11 s. The Sport button makes the pedal more sensitive, but the motor stays the same.',
    wear: [
      ['Reduced power and a warning light', 'worn plastic gears.'],
      ['Fault code for the throttle position', 'the two sensors disagree.'],
    ],
    service: [
      'It can be reached only after the plenum is off.',
      'The computer must learn the stops again after a replacement.',
    ],
  },
  idlevalve: {
    name: 'Idle Air Valve',
    material: 'Rotary valve with electric motor',
    what: 'A small valve below the throttles of cylinders 2 and 3, with one hose to the plenum and one to the air pipe.',
    purpose: 'At idle the six plates are shut. This valve lets just enough air past them to hold the speed.',
    note: 'With a single throttle the plate itself can do this. Six plates cannot be set finely enough.',
    wear: [
      ['Engine stalls at traffic lights', 'the slide sticks.'],
      ['Idle too high', 'false air at one of the two hoses.'],
    ],
    service: ['Cleaning often helps. Let nothing drip into the motor.'],
  },
  airpipe: {
    name: 'Idle Air Pipe',
    material: 'Plastic pipe with six hoses',
    what: 'A pipe above the throttle bodies with one short hose for each of them.',
    purpose: 'It spreads the air of the idle valve evenly to the six cylinders, behind their closed plates.',
    note: 'Even a small crack counts here: at idle the whole engine lives on the air of this pipe.',
    wear: [
      ['High or uneven idle', 'a cracked hose.'],
      ['Whistle after a repair', 'a hose was left off.'],
    ],
    service: ['Check all six hoses while the plenum is off. Heat makes them brittle.'],
  },
  boots: {
    name: 'Intake Sleeves',
    material: 'Rubber with steel clamps',
    what: 'Six rubber sleeves between the plenum and the throttle bodies, with a clamp at each end.',
    purpose: 'They seal the joints and keep vibrations of the engine away from the plenum.',
    note: 'BMW fits clamps that can be used only once. They are pinched shut with special pliers and cut off for removal.',
    wear: [
      ['Hissing and high idle', 'a cracked sleeve draws in false air.'],
      ['Weak pulling', 'a sleeve has slipped off.'],
    ],
    service: [
      'Fit new clamps each time.',
      'The sleeves were changed in October 2004. Compare them before you mix old and new ones.',
    ],
  },
  plenum: {
    name: 'Intake Plenum',
    material: 'Molded plastic, one piece',
    what: 'The large black box beside the cylinder head. Air enters at the front and spreads to six cylinders.',
    purpose:
      'It is a store of calm air. While one cylinder draws in, the box evens out the pull, so the next one finds the same pressure.',
    note: 'A turbo engine such as the diesel needs a strong manifold of metal. This engine breathes freely, so light plastic is enough, and it stays cooler too.',
    wear: [
      ['Whistling at idle', 'a leak at the box or its hoses.'],
      ['Oil inside the box', 'the oil separator is worn out.'],
    ],
    service: [
      'It must come off for most work on this side: throttles, injectors, idle valve and starter.',
      'It rests on three rubber mounts.',
    ],
  },
  funnels: {
    name: 'Intake Funnels',
    material: 'Plastic, shown here in polished metal',
    what: 'Six funnels inside the plenum. In the real engine they are molded into it and cannot be removed.',
    purpose:
      'The wide mouth lets the air flow in without swirls. A wave of pressure in the pipe then pushes extra air into the cylinder.',
    note: 'The length of the pipe decides at which speed that wave helps most. Here it is short, which suits high speeds.',
    wear: [
      ['Weak pulling with a clean engine', 'something blocks a mouth.'],
      ['Rattle in the plenum', 'a loose part, which must not reach a cylinder.'],
    ],
    service: ['They are shown apart only to explain them. A damaged funnel means a new plenum.'],
  },
  inlet: {
    name: 'Intake Bellows',
    material: 'Rubber with two clamps',
    what: 'The folded rubber pipe between the air mass meter and the plenum.',
    purpose: 'It leads the measured air to the engine. Its folds let the engine move while the air filter stays still.',
    note: 'All air here has already been counted. Air that enters through a crack is not, and the mixture becomes too lean.',
    wear: [
      ['Rough idle and lean fault codes', 'a crack between the folds.'],
      ['Whistle under load', 'a loose clamp.'],
    ],
    service: ['Bend the folds apart and look inside with a lamp. Cracks hide at the bottom.'],
  },
  airmeter: {
    name: 'Air Mass Meter',
    material: 'Plastic housing, heated film',
    what: 'A short pipe behind the air filter with a grid in front and a sensor in the stream of air.',
    purpose: 'A heated film loses heat to the air that passes. From this the computer knows how much fuel to add.',
    note: 'It measures mass, not volume. Cold, dense air counts for more, so the mixture is right in winter and on a mountain.',
    wear: [
      ['Less power without a fault code', 'a dirty film.'],
      ['Engine runs better with the plug pulled off', 'the sensor is worn.'],
    ],
    service: ['Never touch the film, and do not blow at it with compressed air.'],
  },
  frontmanifold: {
    name: 'Front Exhaust Manifold',
    material: 'Stainless steel, converter below',
    what: 'Three pipes that lead the gas of cylinders 1 to 3 into one catalytic converter.',
    purpose:
      'The pipes are almost equally long, so the pulses do not disturb each other. Each group of three fires every 240°.',
    note: 'The converter sits so close to the engine that it is hot within seconds. The diesel uses the same gas to drive a turbocharger instead.',
    wear: [
      ['Rattling at certain speeds', 'a loose heat shield, or a broken converter core.'],
      ['Ticking when cold that fades', 'a crack or a leaking gasket.'],
    ],
    service: [
      'Nuts M7 hold it on studs in the head. Spray them with rust remover the day before.',
      'There is one oxygen sensor before and one after the converter.',
    ],
  },
  rearmanifold: {
    name: 'Rear Exhaust Manifold',
    material: 'Stainless steel, converter below',
    what: 'Three pipes that lead the gas of cylinders 4 to 6 into the second catalytic converter.',
    purpose: 'It works like the front one. The two halves of the exhaust stay apart as far as the pipes below the car.',
    note: 'In X-ray you can see the pulses. Cylinders 1 to 3 and 4 to 6 take turns, in the order 1-5-3-6-2-4.',
    wear: [
      ['Fault code for one converter', 'compare the two sensors behind them.'],
      ['Smell of exhaust in the car', 'a leak at a flange.'],
    ],
    service: [
      'Take off the front manifold first if you need room.',
      'Mark the oxygen sensors, because their plugs look alike.',
    ],
  },
  exhaustgaskets: {
    name: 'Exhaust Gaskets',
    material: 'Steel sheets',
    what: 'Thin gaskets between the head and the flanges of the manifolds.',
    purpose: 'They seal the hot gas while head and manifold stretch by different amounts as they get warm.',
    note: 'They are pressed flat once and do not spring back. Used ones leak, even when they look fine.',
    wear: [
      ['Ticking when cold that fades', 'a gasket leaks until the metal has stretched.'],
      ['Black soot at a port', 'gas has escaped there.'],
    ],
    service: ['Renew them each time. Clean the faces of the head without scratching the aluminum.'],
  },
} satisfies Partial<BmwText['parts']>;
