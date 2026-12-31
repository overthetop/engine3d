import type { M47Text } from '../../catalog';

export const bottomEnd = {
  block: {
    name: 'Cast Iron Block',
    material: 'Gray cast iron, bores machined into the block',
    what: 'The backbone of the engine. It holds four bores of 84 mm, the coolant around them and five walls for the crankshaft. The code 204D4 marks this version.',
    purpose:
      'Combustion pushes the head up and the crankshaft down with up to 180 bar in the cylinder. The force runs from the head bolts through the five walls into the bearing caps.',
    note: 'BMW made this casting 5% lighter than that of the first M47. There are no liners: the pistons run directly in the iron, so worn bores can be machined for larger pistons.',
    wear: [
      ['Blue smoke and rising oil consumption', 'worn bores or stuck piston rings let oil through.'],
      ['Coolant disappears without a puddle', 'a leaking head gasket or a cracked head.'],
    ],
    service: [
      'Bores of standard size take pistons of 83.945 mm. The parts catalog also lists 84.025 mm, and 84.195 mm for a bore machined 0.25 mm larger.',
    ],
  },
  crank: {
    name: 'Crankshaft',
    material: 'Forged steel 42CrMo4, hardened journals',
    what: 'The shaft that turns the push of the pistons into rotation. It has four throws, five main bearings of 60 mm and crankpins of 45 mm.',
    purpose:
      'Each combustion pushes on a crankpin 45 mm away from the axis, and this lever makes the torque. Counterweights on the webs balance the throws. Oil reaches the rods through holes inside the shaft.',
    note: 'The better steel lets it carry 15% more load than the one before. In the X3 it drives no balance shafts. The same engine in the 320d does, and has a toothed ring for them.',
    wear: [
      ['Deep knocking under load', 'worn main or rod bearings; measure the oil pressure first.'],
      ['Oil drips between engine and gearbox', 'the seal at the rear end has hardened.'],
    ],
    service: [
      'Journals are 60.00 mm and crankpins 45.00 mm. Shells exist for shafts ground 0.25 and 0.50 mm smaller.',
      'At the rear it carries the wheel with the marks for the speed sensor, under the cap of the rear seal.',
    ],
  },
  mainbearings: {
    name: 'Main Bearing Shells',
    material: 'Steel with a soft bearing layer',
    what: 'Ten half shells around the five main journals. The fourth pair from the front has collars at its sides.',
    purpose:
      'The crankshaft floats in them on a film of oil and never touches metal. The collars hold it lengthways when the clutch pushes against it.',
    note: 'A diesel presses harder on its bearings than a gasoline engine of the same size. The upper shells have a groove that passes oil on to the rods.',
    wear: [
      ['Low oil pressure at hot idle', 'the gap in the bearings has grown.'],
      ['Metal glitter in the oil', 'the bearing layer is wearing off.'],
    ],
    service: [
      'Shells are sorted by color: yellow, green or white. The marks on the block and the crankshaft tell which one belongs where.',
      'The thrust bearing is the fourth from the front.',
    ],
  },
  caps: {
    name: 'Main Bearing Caps',
    material: 'Cast iron, two bolts each',
    what: 'Five bridges that hold the crankshaft in the block from below. Each has two bolts.',
    purpose:
      'Combustion tries to push the crankshaft out of the block with a force of several tonnes. The caps take it up and pass it on to the block.',
    note: 'The four rear caps carry the stiffening plate of the X3 on their undersides. Each cap was machined together with its place in the block, so caps must never be swapped.',
    wear: [
      ['Low oil pressure at hot idle', 'the gaps in the bearings have grown.'],
      ['Crankshaft can be moved lengthways', 'worn collars at the fourth bearing.'],
    ],
    service: ['The bolts are M10 × 80. Tightening stretches them, so they are replaced each time.'],
  },
  stiffener: {
    name: 'Stiffening Plate',
    material: 'Cast aluminum',
    what: 'A ladder with curved ribs under the crankshaft, bolted to the bearing caps with M8 × 28 bolts.',
    purpose:
      'It ties the caps together, so that they cannot rock and the block bends less. The curved ribs also shed the oil that the crankshaft throws off.',
    note: 'The 320d has balance shafts in this place. The X3 has none, as its front axle passes through the oil pan, and gets this plate instead.',
    wear: [
      ['Rattle from the oil pan', 'a loose bolt of the plate.'],
      ['New noise after work on the bearings', 'the plate was tightened under tension or not seated flat.'],
    ],
    service: ['BMW lists it as part 11 11 7 791 532 for the X3 2.0d.'],
  },
  pistons: {
    name: 'Pistons',
    material: 'Cast aluminum, coated skirts, bushings in the pin bores',
    what: 'Four pistons with a deep bowl in the crown. The crown rises above the edge of the block a little at the top.',
    purpose:
      'Gas pressure pushes on the crown and goes through the pin into the rod. The bowl turns the air and mixes it with the sprays of the injector.',
    note: 'Bushings in the pin bores let them stand 180 bar. The bowl is much deeper than in a gasoline engine, because the whole combustion starts inside it.',
    wear: [
      [
        'White smoke and one weak cylinder',
        'a crack or a burnt spot at the edge of the bowl, often from a dripping injector.',
      ],
      ['Metallic knocking that grows with load', 'too much gap between skirt and bore.'],
    ],
    service: [
      'Standard pistons measure 83.945 mm. How far they rise above the block decides which head gasket is needed.',
    ],
  },
  pins: {
    name: 'Piston Pins',
    material: 'Case-hardened steel, hollow',
    what: 'Hollow pins that join each piston to its rod. A spring ring at either end keeps them in place.',
    purpose:
      'They carry the full force of combustion while the rod swings around them. Oil thrown up from below keeps the joint from running dry.',
    note: 'The pin floats: it can turn both in the piston and in the rod, so it wears evenly.',
    wear: [
      ['Bright double knock at idle', 'too much gap at the pin.'],
      ['Deep groove in the bore', 'a spring ring has come out.'],
    ],
    service: ['Always fit new spring rings. Their opening must not lie at the notch for the tool.'],
  },
  rings: {
    name: 'Piston Rings',
    material: 'Cast iron and steel, hard coated',
    what: 'Three rings in the grooves of each piston. The upper two seal the gas, and the lowest one scrapes off oil.',
    purpose:
      'They press against the bore and keep the gas above the piston. They also pass heat from the piston to the block, and leave only a thin film of oil on the wall.',
    note: 'The top groove of a diesel piston is reinforced with an iron insert, because the top ring hammers on it with every combustion.',
    wear: [
      ['Low compression and hard starting', 'worn or stuck rings.'],
      ['Much gas blows out of the oil filler', 'rings leak into the crankcase.'],
    ],
    service: [
      'Before you blame the rings for oil consumption, check the pressure valve on the head cover. BMW names it as a frequent cause.',
    ],
  },
  rods: {
    name: 'Connecting Rods',
    material: 'Forged steel, cracked caps',
    what: 'Four rods between the pistons and the crankshaft. The lower end is split, so that it fits around the crankpin.',
    purpose:
      'They turn the up and down of the pistons into rotation. Every combustion pushes them together, and at the top of the empty stroke they are pulled apart.',
    note: 'The cap is not sawn off but cracked off. The rough surfaces fit together like a puzzle, so a cap fits only its own rod and only one way round.',
    wear: [
      ['Rhythmic knocking that gets faster with speed', 'a worn rod bearing.'],
      ['One piston stays lower than the others', 'a rod bent by water or fuel in the cylinder.'],
    ],
    service: ['The bolts are M9 × 47 and are replaced each time they are loosened.'],
  },
  rodbearings: {
    name: 'Rod Bearing Shells',
    material: 'Steel with a wear layer of several metals',
    what: 'Two half shells for each of the four crankpins.',
    purpose:
      'Oil under pressure from the crankshaft builds a film between shell and pin. The upper shell takes the hit of combustion, the lower one only the pull of the moving piston.',
    note: 'The two halves are not equal here either: the shell on the rod side needs a harder layer than the shell in the cap.',
    wear: [
      ['Knocking after a long time with old oil', 'the bearing layer has worn through.'],
      ['Copper color shows on the shell', 'the engine ran with too little oil pressure.'],
    ],
    service: [
      'Standard size for pins of 45.00 mm, sorted red and blue. They can be changed from below, with oil pan, pump and plate removed.',
    ],
  },
  damper: {
    name: 'Vibration Damper',
    material: 'Steel hub, rubber, iron ring with grooves',
    what: 'The pulley at the front end of the crankshaft. It has six grooves for the main belt and four for the belt of the air conditioning.',
    purpose:
      'Every combustion twists the crankshaft a little. The heavy outer ring hangs on rubber and swings against that, so that the shaft does not break. It also drives both belts.',
    note: 'A diesel fires with harder blows than a gasoline engine, so its damper ages faster. The rubber cracks long before the metal wears.',
    wear: [
      ['Squeal and shaking from the front', 'the rubber has come loose from the ring.'],
      ['Belt runs off to one side', 'the outer ring has shifted on the hub.'],
    ],
    service: [
      'The central bolt is M18 × 1.5 × 85.5 with its own washer. Always use a new one.',
      'The six claws in the hub take the holding tool.',
    ],
  },
  flywheel: {
    name: 'Dual-Mass Flywheel',
    material: 'Steel, long springs in grease',
    what: 'Two heavy discs at the rear end of the crankshaft with long springs between them. The outer one carries the clutch.',
    purpose:
      'It swallows the jolts of the four combustions, so that the gearbox does not rattle. The ring of teeth is what the starter turns.',
    note: 'The X3 2.0d came with a gearbox of six speeds. A diesel this strong at 2,000 rpm would make it rattle loudly without the springs.',
    wear: [
      ['Rattle at idle that stops with the clutch pressed', 'worn springs or bearing in the flywheel.'],
      ['Judder when moving off', 'the discs have too much play against each other.'],
    ],
    service: [
      'The bolts are M12 × 1.5 × 29 and are used only once. The small pilot bearing measures 15 × 24 × 26 mm.',
      'It must not be machined: a worn one is replaced.',
    ],
  },
  rearplate: {
    name: 'Intermediate Plate',
    material: 'Sheet aluminum',
    what: 'A thin plate between the block and the bell of the gearbox. It has a window for the starter.',
    purpose:
      'It closes the gap around the flywheel and keeps dirt and water away from the clutch. Dowels hold it in place until the gearbox is bolted on.',
    note: 'It is easy to forget when the gearbox goes back on. Then the starter sits too deep and the bolts have the wrong length.',
    wear: [
      ['Scraping sound from the clutch', 'the plate is bent and touches the flywheel.'],
      ['Dirt on the clutch', 'the plate is missing or was not seated.'],
    ],
    service: ['Its shape is estimated in this model outside of the holes for starter and dowels.'],
  },
  rearseal: {
    name: 'Rear Seal and Reluctor',
    material: 'Aluminum cap, seal with a lip of PTFE',
    what: 'A cap on the rear of the block with the seal of the crankshaft pressed in. The crankshaft sensor is screwed into its side.',
    purpose:
      'The lip keeps the oil in where the shaft leaves the engine. Behind it turns the wheel with the marks that the sensor counts.',
    note: 'Many engines have the speed sensor at the front pulley. Here it sits at the flywheel end, where the shaft twists least.',
    wear: [
      ['Oil at the lowest point of the gearbox bell', 'a hardened lip.'],
      ['Engine cranks but will not start, with no speed shown', 'sensor or its wheel.'],
    ],
    service: [
      'The cap has bolts of two sizes, M6 × 25 and M8 × 28. The lower edge also touches the gasket of the oil pan.',
      'Too much pressure in the crankcase pushes such seals out. Check the pressure valve before you fit a new one.',
    ],
  },
  jets: {
    name: 'Piston Cooling Jets',
    material: 'Steel tubes with a valve',
    what: 'Four thin tubes at the foot of the cylinders. Each points at the underside of one piston.',
    purpose:
      'They spray oil against the hot crown, because a diesel piston would crack without it. A small valve keeps them shut while the oil pressure is low.',
    note: 'The turbo pushes in much more air than a plain diesel gets, and so more heat. Without the jets, the edge of the bowl would burn.',
    wear: [
      ['Burnt piston crown', 'a bent or blocked jet.'],
      ['Low oil pressure at idle', 'a valve that stays open.'],
    ],
    service: ['Each jet is held by one bolt M6 × 10. A bent tube misses the piston, so never use it as a handle.'],
  },
  pan: {
    name: 'Oil Pan',
    material: 'Cast aluminum with a tunnel for the axle',
    what: 'The lower end of the engine. It has two deep ends, and the drive shaft of a front wheel runs through a tunnel between them.',
    purpose:
      'It collects the oil and lets it cool. It also stiffens the engine and carries the front axle drive on its left side.',
    note: 'The rear-wheel-drive 320d with the same engine has a pan without a tunnel. Pan, plate, pickup and dipstick of the X3 therefore do not fit other cars.',
    wear: [
      ['Oil at the edge of the pan', 'a hardened gasket or loose bolts.'],
      ['Oil drips from the plug', 'a used copper ring.'],
    ],
    service: [
      'The bolts are M8 × 30, and a few M6 × 60. The drain plug is M12 and needs a new ring A12 × 17.',
      'To remove it, the front axle drive and its shaft have to come out first.',
    ],
  },
  splashplate: {
    name: 'Splash Plate',
    material: 'Sheet steel with slots',
    what: 'A plate with slots over the rear deep end of the oil pan, close below the crankshaft.',
    purpose:
      'It keeps the oil quiet, so that the pickup never draws air in bends or on steep slopes. Returning oil drains through the slots.',
    note: 'An off-road car tilts more than others. The X3 needs such a plate more than a sedan with the same engine.',
    wear: [
      ['Oil pressure light flickers in fast bends', 'low oil level, or a loose plate.'],
      ['Rattle from below', 'a missing bolt.'],
    ],
    service: ['Its shape is only partly known and simplified here.'],
  },
  oilpump: {
    name: 'Oil Pump',
    material: 'Aluminum housing, steel rotors',
    what: 'A pump with two rotors below the front of the crankshaft. A short chain drives it.',
    purpose:
      'It draws oil from the pan and presses it through filter and cooler to all bearings. A valve in the housing lets extra oil flow back, so that the pressure stays within limits.',
    note: 'In the 320d, the pump sits in one unit with the balance shafts. The X3 has a pump on its own, with long arms that reach the block.',
    wear: [
      ['Red oil light at hot idle', 'worn pump, worn bearings or oil thinned by fuel.'],
      ['Oil light stays on after a cold start', 'a stuck pressure valve.'],
    ],
    service: [
      'The pump is held by M8 × 28 bolts, the wheel by one bolt M8 × 35. Read the pressure with a gauge before you open the engine.',
    ],
  },
  pickup: {
    name: 'Oil Pickup',
    material: 'Steel tube with a strainer',
    what: 'A bent tube from the pump to the rear deep end of the pan, with a strainer at its end.',
    purpose: 'The pump draws its oil through it. The strainer holds back pieces that would jam the rotors.',
    note: 'The tube must climb over the tunnel for the front axle. That is why it is longer than in any car with rear-wheel drive.',
    wear: [
      ['Oil pressure drops at high speed', 'a strainer clogged with sludge.'],
      ['Pressure comes late after a start', 'the sealing ring at the pump draws air.'],
    ],
    service: ['Always fit a new sealing ring at the pump.'],
  },
  dipstick: {
    name: 'Dipstick',
    material: 'Steel strip in a tube',
    what: 'A tube on the left side of the engine that leads into the oil pan. The strip inside shows the oil level.',
    purpose:
      'It shows how much oil the engine has. The sensor in the pan only warns; the strip lets you see the oil itself.',
    note: 'A rising level is a warning in a diesel with a particulate filter. BMW built this X3 for EU3 without one, so a rise points to a leaking injector.',
    wear: [
      ['Dipstick is pushed up or oil is around it', 'too much pressure in the crankcase.'],
      ['Level rises', 'fuel in the oil.'],
    ],
    service: ['BMW lists a dipstick that has been pushed out as a sign of a blocked pressure valve on the head cover.'],
  },
  frontdiff: {
    name: 'Front Axle Drive',
    material: 'Aluminum housing, ratio 3.07',
    what: 'The gear that drives the front wheels. It is bolted to the left side of the oil pan, and one shaft passes through the pan to the right.',
    purpose:
      'A shaft from the transfer case behind the gearbox brings the torque. Here it is turned by 90° and split between the two front wheels.',
    note: 'xDrive sends as much force to the front as is needed, without a lever. The 320d has only the rear axle, and nothing at all at this place.',
    wear: [
      ['Humming that follows the road speed', 'worn bearings in the drive.'],
      ['Oil at the joint boots or the pan', 'leaking shaft seals.'],
    ],
    service: [
      'Bolts to the pan are M10 × 55, those of the bearing bracket on the right M8 × 25.',
      'The shafts are not equal: 628 mm on the left, 949 mm on the right.',
    ],
  },
} satisfies Partial<M47Text['parts']>;
