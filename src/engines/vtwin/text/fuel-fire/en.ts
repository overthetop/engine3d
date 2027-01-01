import type { VTwinText } from '../../catalog';

export const fuelFire = {
  manifold: {
    name: 'Intake Manifold',
    material: 'Cast aluminum',
    what: 'A short pipe with two arms, between the throttle body and both heads.',
    purpose:
      'It shares the air between the cylinders and carries the two injectors. The ways are only a few centimeters long.',
    note: 'Both cylinders draw from one throttle at uneven gaps. So each of them gets its own amount of fuel from the computer.',
    wear: [
      ['Uneven idle, popping', 'false air at a joint.'],
      ['One cylinder runs hot', 'a lean mixture.'],
    ],
    service: ['Screws to the heads: 16 ft-lb (22 Nm). Screws to the throttle body: 18 ft-lb (24 Nm).'],
  },
  intakeseals: {
    name: 'Intake Flanges & Seals',
    material: 'Steel, rubber',
    what: 'A flange and a rubber ring at each end of the manifold.',
    purpose: 'They seal the manifold against the heads, and still let it give way a little when the engine heats up.',
    note: 'The two cylinders grow apart as they get hot. A stiff joint would crack or leak, so a soft ring takes up the movement.',
    wear: [
      ['Idle speed changes when you spray cleaner near it', 'a leaking ring.'],
      ['Popping in the exhaust', 'false air.'],
    ],
  },
  throttlebody: {
    name: 'Throttle Body',
    material: 'Cast aluminum, brass butterfly',
    what: 'A round bore with a butterfly that the cables of the grip open and close.',
    purpose: 'It sets how much air the engine gets. A small motor lets some air past it at idle.',
    note: 'One large throttle serves both cylinders. The straight six of the BMW on this page has one for each cylinder.',
    wear: [
      ['Idle goes up and down', 'a dirty idle valve.'],
      ['Throttle does not snap shut', 'a cable that binds.'],
    ],
    service: ['S&S asks that the throttle snaps fully shut by itself, with the handlebar in any position.'],
  },
  injectors: {
    name: 'Fuel Injectors',
    material: 'Steel, plastic',
    what: 'Two electric valves in the manifold, one above each intake port.',
    purpose: 'They spray fuel at the back of the intake valve. How long they stay open sets the amount.',
    note: 'The plugs look alike, but must not be swapped. S&S names this as a cause of poor running after a new installation.',
    wear: [
      ['Engine runs on one cylinder', 'a blocked injector or a loose plug.'],
      ['Smell of fuel', 'a cut O-ring.'],
    ],
  },
  fuelrail: {
    name: 'Fuel Rail & Hose',
    material: 'Aluminum, rubber',
    what: 'A short pipe on top of both injectors, with the hose from the tank.',
    purpose: 'It keeps fuel ready at the injectors, at the same pressure for both.',
    note: 'The pump is in the tank of the motorcycle. Let the pressure off before you open the hose, as it stays there after the engine stops.',
    wear: [
      ['Long cranking', 'pressure that falls while it stands.'],
      ['Weak pulling at high speed', 'a blocked filter in the tank.'],
    ],
    service: [
      'Pressure at the rail: 58 psi (4.0 bar).',
      'The pump must deliver at least 45 liters per hour, through a filter of 10 microns.',
    ],
  },
  backplate: {
    name: 'Air Cleaner Backplate',
    material: 'Steel, black',
    what: 'The plate behind the air filter, bolted to both heads.',
    purpose:
      'It carries the filter and takes its weight off the throttle body. Air from the crankcase gets into the intake here.',
    note: 'Because it joins both heads, it also steadies the throttle body, which would shake a lot on this engine.',
    wear: [
      ['Rattle on the right side', 'loose bolts.'],
      ['Oil drops from the air cleaner', 'too much oil in the tank.'],
    ],
  },
  airfilter: {
    name: 'Air Filter',
    material: 'Cotton gauze in rubber',
    what: 'An oval ring of pleated, oiled cotton, between the backplate and its chrome cover.',
    purpose: 'It keeps dust out of the cylinders. Two liters of engine draw a lot of air through it.',
    note: "It sits in the open beside the rider's knee. So it catches rain and dust, and needs a look more often than in a car.",
    wear: [
      ['Engine gets weak and rich', 'a clogged filter.'],
      ['Dust behind the filter', 'a cracked edge.'],
    ],
    service: ['Check it every 2,500 miles and replace it every 5,000 miles.'],
  },
  aircover: {
    name: 'Air Cleaner Cover',
    material: 'Chromed steel',
    what: 'The chrome teardrop on the right side of the engine.',
    purpose: 'It covers the filter and keeps rain off. The air comes in around its edge.',
    note: 'Its shape has been a mark of tuned V-twins for decades. Three screws hold it, and behind it you can reach the filter without moving anything else.',
    wear: [
      ['Blue color or flaking chrome', 'heat and salt.'],
      ['Cover hums', 'a loose screw.'],
    ],
  },
  breatherhoses: {
    name: 'Breather Hoses',
    material: 'Rubber, brass',
    what: 'Two hoses at the rocker boxes: from the front head to the manifold, and from the rear head to the air cleaner.',
    purpose:
      'They take away the air that the pistons push out of the crankcase. A small valve lets it pass in one direction only.',
    note: 'On S&S engines with this bore, vacuum from the manifold helps to draw the air out. So the hoses must not be swapped or left open.',
    wear: [
      ['Oil in the air cleaner', 'a valve that sticks.'],
      ['Poor idle', 'a hose that has come off.'],
    ],
  },
  sparkplugs: {
    name: 'Spark Plugs',
    material: 'Steel, ceramic',
    what: 'One plug in each head, screwed in from the left side.',
    purpose: 'Its spark lights the mixture shortly before the piston reaches the top.',
    note: 'A wide chamber with one plug burns slowly. So the spark comes early, and a knock sensor watches whether it comes too early.',
    wear: [
      ['Black and dry', 'a rich mixture.'],
      ['White and blistered', 'too hot, or lean.'],
    ],
    service: [
      'S&S 55-1320 or Champion RA8HC, 12 mm thread. Gap: 0.038–0.042 in (0.965–1.067 mm).',
      'Torque: 11–18 ft-lb (15–24 Nm).',
      'Check them every 5,000 miles and replace them every 10,000 miles.',
    ],
  },
  coil: {
    name: 'Ignition Coil & Cables',
    material: 'Plastic, copper windings',
    what: 'One housing with two coils, and a cable to each spark plug.',
    purpose: 'It turns 12 volts into many thousands. Each coil fires only its own cylinder.',
    note: 'Older engines of this kind fired both plugs together, one of them for nothing. With a coil for each, the computer can set every cylinder by itself.',
    wear: [
      ['Misfire in the wet', 'cracked cables.'],
      ['No spark at all', 'no supply, or a broken plug.'],
    ],
    service: ['The spark comes at 34° before top dead center at most, and at 29° with full throttle at 5,000 rpm.'],
  },
  exhaustflanges: {
    name: 'Exhaust Flanges & Gaskets',
    material: 'Chromed steel, woven gasket',
    what: 'A flange with two nuts and a round gasket at each exhaust port.',
    purpose: 'They press the pipe into the head and seal it. The gasket gives way until the pipe fits.',
    note: 'The pipes hang on the engine, which shakes more than in a car. So look after the nuts when everything has been hot once.',
    wear: [
      ['Ticking when cold', 'a gasket that leaks.'],
      ['Popping while coasting', 'air drawn in at the joint.'],
    ],
    service: ['Nuts: 15–18 ft-lb (20–24 Nm).'],
  },
  headers: {
    name: 'Exhaust Pipes',
    material: 'Chromed steel',
    what: 'Two pipes that lead forward and down, and join on the right side.',
    purpose: 'They carry the hot gas away from the heads. Each has a threaded boss for its oxygen sensor.',
    note: 'The colors near the ports come from heat. The cars on this page hide their exhaust, and here it is part of the look.',
    wear: [
      ['Blue far down the pipe', 'a lean mixture or late spark.'],
      ['Ticking and soot', 'a crack at a weld.'],
    ],
    service: ['S&S wants a boss with M18 × 1.5 thread welded into each pipe for the oxygen sensor.'],
  },
  muffler: {
    name: 'Muffler',
    material: 'Chromed steel',
    what: 'One muffler for both cylinders, at the right rear.',
    purpose: 'Holes and chambers inside it calm the pulses of the gas and make them quieter.',
    note: 'The uneven beat of 315° and 405° goes through it unchanged. Mufflers can dampen the noise, but not the rhythm.',
    wear: [
      ['Louder than before', 'burned-out inside.'],
      ['Rust from within', 'many short trips.'],
    ],
  },
} satisfies Partial<VTwinText['parts']>;
