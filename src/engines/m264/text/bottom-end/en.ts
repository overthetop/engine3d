import type { M264Text } from '../../catalog';

export const bottomEnd = {
  block: {
    name: 'Cylinder Block',
    material: 'Die-cast aluminum, cast-iron liners',
    what: 'The aluminum housing around the four bores and the crankshaft. The deck at the top is open, so coolant flows right around the bores.',
    purpose:
      'It takes up the force of combustion between the cylinder head and the crankshaft, and leads coolant and oil to where they are needed.',
    note: 'The maker widens the bores slightly toward the bottom. This CONICSHAPE gives the hot piston room and cuts friction. The bores stand 90 mm apart, as on the M274 before it.',
    wear: [
      ['Coolant under the intake manifold', 'a leaking core plug or a cracked coolant pipe.'],
      ['Oil at the joint with the gearbox', 'the rear seal of the crankshaft.'],
    ],
  },
  liners: {
    name: 'Cylinder Liners',
    material: 'Gray cast iron, cast into the aluminum',
    what: 'Four thin iron sleeves. The aluminum of the block is cast around them, and ridges on the outside hold them in place.',
    purpose:
      'The pistons slide in them. Iron wears slowly and holds oil, while the aluminum around it carries the heat to the coolant.',
    note: 'Many rivals spray a layer of iron onto bare aluminum instead. Here real sleeves remain, and they too widen toward the bottom by a few hundredths of a millimeter.',
    wear: [
      ['High oil consumption', 'worn or scored sleeves.'],
      ['Uneven compression between cylinders', 'a scratched bore.'],
    ],
  },
  crank: {
    name: 'Crankshaft',
    material: 'Cast iron, hollow crankpins',
    what: 'The heavy shaft at the bottom. It turns in five main bearings and has one crankpin for each cylinder, in one plane.',
    purpose:
      'It turns the push of the pistons into rotation. Counterweights on four of its webs balance a part of the moving mass.',
    note: 'Four counterweights instead of eight save weight and friction. The M274 manual describes this shaft. One web carries the gear that drives the balance shafts.',
    wear: [
      ['Deep knocking under load', 'worn bearings.'],
      ['Low oil pressure with warm oil', 'too much play at the bearings.'],
    ],
  },
  mainbearings: {
    name: 'Main Bearings',
    material: 'Steel shells with a soft running layer',
    what: 'Ten half shells in five bearings. At the middle one, thin washers keep the crankshaft from moving endways.',
    purpose:
      'Oil under pressure lifts the shaft, so that metal never touches metal while the engine runs. A groove in the upper shells hands oil on to the rods.',
    note: 'With start-stop the engine starts many times a day, each time with little oil in the bearings. The running layer has to stand that.',
    wear: [
      ['Dull rumble from below', 'worn shells.'],
      ['Metal flakes in the oil filter', 'a bearing breaks up.'],
    ],
  },
  caps: {
    name: 'Main Bearing Caps',
    material: 'Cast iron, two bolts each',
    what: 'Five bridges below the crankshaft. Each one holds the lower shell of a main bearing and is bolted to the block from below.',
    purpose:
      'Combustion pushes the crankshaft down with several tons. The caps take this force and hand it through their bolts to the block.',
    note: 'Iron grows less with heat than aluminum does. The bearings therefore keep their play when the engine is hot. Every cap belongs in its own place.',
    wear: [
      ['Knocking after a repair', 'caps mixed up or turned around.'],
      ['Shaft hard to turn', 'a cap tightened while crooked.'],
    ],
  },
  pistons: {
    name: 'Pistons',
    material: 'Cast aluminum, coated skirts',
    what: 'Four pistons with three ring grooves. The bowl in the crown lies right below the injector.',
    purpose:
      'They seal the cylinder and pass the force of combustion to the rods. Oil flows through a duct behind the rings and carries heat away.',
    note: 'The bowl keeps the fuel spray close to the spark plug. This allows lean, layered mixtures at part load. The ducts are fed by oil jets from below.',
    wear: [
      ['Blue smoke', 'worn rings or grooves clogged with carbon.'],
      ['Rattle when cold', 'too much play in the bore.'],
    ],
  },
  pins: {
    name: 'Piston Pins',
    material: 'Hardened steel, hollow',
    what: 'Four short tubes that join each piston to its rod. Two wire rings keep each pin from sliding out.',
    purpose:
      'They carry the whole force of combustion across a bearing the size of a thumb, while the rod swings back and forth.',
    note: 'The eye of the rod is narrow at the top and wide at the bottom, so the pin rests on more metal where the gas pushes.',
    wear: [
      ['Sharp double knock at idle', 'worn pin or bushing.'],
      ['Scored bore along the pin axis', 'a wire ring came loose.'],
    ],
  },
  rings: {
    name: 'Piston Rings',
    material: 'Steel and cast iron, hard coated',
    what: 'Three rings on each piston: two against the gas, and below them a thin oil ring made of three pieces.',
    purpose:
      'The upper two keep the gas above the piston. The lowest scrapes oil off the bore and leads it back through the piston.',
    note: 'Thin rings with low tension rub less and save fuel. They also react sooner when old oil leaves carbon in their grooves.',
    wear: [
      ['High oil consumption', 'stuck or worn rings.'],
      ['Oil mist at the oil filler', 'gas blows past the rings.'],
    ],
  },
  rods: {
    name: 'Connecting Rods',
    material: 'Forged steel, cracked caps',
    what: 'Four rods between pistons and crankshaft. The lower eye can be opened, and two bolts hold its cap.',
    purpose:
      "They turn the straight movement of the pistons into rotation. Gas pressure squeezes them, and the piston's own weight pulls on them at high speed.",
    note: 'Each rod is made in one piece, then the cap is cracked off. The rough faces fit only each other. The length in this model, 138.6 mm, comes from the parts trade.',
    wear: [
      ['Loud knocking that follows engine speed', 'a worn rod bearing.'],
      ['Cap does not close without a gap', 'caps of two rods mixed up.'],
    ],
  },
  rodbearings: {
    name: 'Rod Bearings',
    material: 'Steel shells with a soft running layer',
    what: 'Eight half shells, two around each crankpin. A small lug on each shell shows its position in the rod.',
    purpose:
      'They let the rod turn on the crankpin on a film of oil. The oil arrives through bores inside the crankshaft.',
    note: 'The upper shell takes the hit of every combustion. At low speed and full boost, the oil film is thinnest.',
    wear: [
      ['Knocking under load', 'too much play.'],
      ['Copper color on the shell', 'the soft layer has worn off.'],
    ],
  },
  balancers: {
    name: 'Balance Shafts',
    material: 'Steel, one pair of gears',
    what: 'Two shafts with off-center weights below the crankshaft. They turn at twice its speed and against each other.',
    purpose:
      'In a four-cylinder engine all pistons change direction at the same moment, which shakes the engine twice per turn. The weights push back at exactly these moments.',
    note: 'The parts catalog lists the same set of shafts for the M264 and the M274. The drive by gears from a crank web is an assumption of this model.',
    wear: [
      ['Hum that rises with engine speed', 'worn gears or bearings.'],
      ['Strong vibration after a repair', 'shafts fitted in the wrong position.'],
    ],
  },
  balancerhousing: {
    name: 'Balance Shaft Housing',
    material: 'Die-cast aluminum',
    what: 'A tray under the crankshaft. It carries the bearings of both balance shafts and is bolted to the main bearing caps.',
    purpose:
      'It holds the two shafts at the right distance and shields them, so that they do not whip the oil in the pan into foam.',
    note: 'It takes up the space in the front of the oil pan. The oil therefore gathers behind it, in the deep part at the rear.',
    wear: [
      ['Whine from the oil pan', 'worn bearings in the housing.'],
      ['Foamy oil', 'oil level far too high.'],
    ],
  },
  balancercover: {
    name: 'Balance Shaft Cover',
    material: 'Plastic',
    what: 'A thin trough that is clipped under the housing of the balance shafts. Small slots let the oil out.',
    purpose:
      'The weights turn at up to 13,000 rpm. The cover keeps them out of the oil in the pan, so they do not beat it into foam.',
    note: 'It is a small part, but the catalog lists it by itself. Diving through oil at this speed would cost power and fuel.',
    wear: [
      ['Scraping noise from the pan', 'a clip has come loose.'],
      ['Plastic pieces in the strainer', 'the cover has broken.'],
    ],
  },
  damper: {
    name: 'Crankshaft Pulley',
    material: 'Steel, rubber ring inside',
    what: 'The heavy disc at the front end of the crankshaft. Its grooves drive the ribbed belt, and a rubber ring joins hub and rim.',
    purpose:
      'Each combustion twists the crankshaft a little. The heavy rim swings on its rubber against this twist and calms it.',
    note: 'It drives only the alternator and the compressor, because the coolant pump has an electric motor. Against the rest of the shaking, the maker adds swinging weights in the drivetrain.',
    wear: [
      ['Rim wobbles or sits crooked', 'the rubber has come loose.'],
      ['Belt squeals', 'oil on the grooves or a worn belt.'],
    ],
  },
  crankbolt: {
    name: 'Crankshaft Bolt',
    material: 'High-strength steel, wide washer',
    what: 'The large bolt in the middle of the pulley. It goes deep into the front end of the crankshaft.',
    purpose:
      'It presses the pulley and the chain sprocket against the crankshaft. The friction between these faces has to carry the force of both chains and the belt.',
    note: 'Mechanics also use its hexagon to turn the engine by hand. Turn it only in the direction in which the engine runs.',
    wear: [
      ['Engine runs badly after work at the front', 'the bolt was too loose and the sprocket slipped.'],
      ['Oil behind the pulley', 'the seal behind it, not the bolt.'],
    ],
  },
  driveplate: {
    name: 'Driveplate',
    material: 'Sheet steel with a ring gear',
    what: 'A thin steel disc at the rear of the crankshaft. The torque converter of the nine-speed automatic is bolted to it.',
    purpose:
      'It passes the torque to the gearbox and bends a little when the parts are not perfectly in line. The starter turns its toothed rim.',
    note: 'A heavy flywheel is not needed here, because the torque converter has enough mass. The magnets for the speed sensor sit in the seal cover in front of it.',
    wear: [
      ['Rattle near the gearbox at idle', 'a crack around the bolts.'],
      ['Starter screeches', 'damaged teeth on the rim.'],
    ],
  },
  rearcover: {
    name: 'Rear Seal Cover',
    material: 'Plastic, rubber lip, ring of magnets',
    what: 'A black cover at the rear of the block. It holds the round shaft seal, and a ring of magnets turns with the crankshaft in front of it.',
    purpose:
      'The lip of the seal keeps the oil in the engine. The magnets show the speed sensor how the shaft turns and where cylinder 1 stands.',
    note: 'The parts catalog shows cover, seal and ring as one piece. The gearbox has to come off to reach it.',
    wear: [
      ['Oil drips between engine and gearbox', 'a worn sealing lip.'],
      ['Engine dies and the speed signal is missing', 'a damaged ring of magnets.'],
    ],
  },
  jets: {
    name: 'Piston Oil Jets',
    material: 'Steel pipes on the main gallery',
    what: 'Four small nozzles in the crankcase, one below each cylinder. They point at the bottom of the piston.',
    purpose:
      'They spray oil into the duct of each piston. The oil takes heat from the crown and falls back into the pan.',
    note: 'Boost makes a lot of heat on a small area. Without these jets, the crown would get so hot that the mixture lights itself.',
    wear: [
      ['Scored piston on one cylinder', 'a bent or clogged jet.'],
      ['Low oil pressure at idle', 'a jet has broken off.'],
    ],
  },
  oilpan: {
    name: 'Upper Oil Pan',
    material: 'Die-cast aluminum with ribs',
    what: 'The large frame under the crankcase. It is shallow at the front, below the balance shafts, and open at the bottom of the deep rear.',
    purpose:
      'It holds the oil, stiffens the bottom of the engine and is also bolted to the gearbox. The ribs keep the walls from humming.',
    note: 'The pan of the 264.920 has two pieces. The upper one can stay in place for most jobs, because the lower one comes off alone.',
    wear: [
      ['Oil film around the crankcase', 'a leaking sealant bead.'],
      ['Dull hum at a certain speed', 'loose bolts at the gearbox.'],
    ],
    service: ['Three panels under the car come off before the pan can be reached (StarTuned 2022).'],
  },
  lowerpan: {
    name: 'Lower Oil Pan',
    material: 'Die-cast aluminum',
    what: 'A shallow dish that closes the deep end from below. The strainer of the oil pump hangs right above its floor.',
    purpose:
      'Here the oil gathers, and dirt and metal dust settle. The wind under the car also cools the oil through this thin floor.',
    note: 'Mercedes sells this piece by itself, as part 264 010 44 02 for the 2020 to 2023 GLE 350. Without it, the strainer and the baffle can be seen from below.',
    wear: [
      ['Oil drips from the lowest point', 'a bent flange or a leaking drain plug.'],
      ['Dent and noise after hitting a curb', 'the floor presses on the strainer.'],
    ],
  },
  baffle: {
    name: 'Oil Baffle',
    material: 'Sheet steel with slots',
    what: 'Thin plates with slots between crankshaft and oil pan. One lies over the deep end, two narrow ones beside the balance shafts.',
    purpose:
      'They scrape the oil off the turning crankshaft and let it run down calmly, so that the pump never draws in air.',
    note: 'The parts catalog shows two such plates in the pan. Their exact shape here is an estimate that follows the space below the crankshaft.',
    wear: [
      ['Oil pressure drops in fast corners', 'a loose or broken plate.'],
      ['Rattle from the pan', 'a missing bolt.'],
    ],
  },
  drainplug: {
    name: 'Oil Drain Plug',
    material: 'Steel with a sealing ring',
    what: 'A screw with a hexagon, low in the side of the lower oil pan. A soft ring under its head seals it.',
    purpose:
      'It closes the lowest point of the pan. At an oil change the old oil runs out here with the dirt it carries.',
    note: 'The drawing in the parts catalog shows a screw with a ring. Other Mercedes engines of these years use a plug that is thrown away after one use.',
    wear: [
      ['Drips after an oil change', 'the old ring was used again.'],
      ['Plug turns without holding', 'a stripped thread in the pan.'],
    ],
    service: [
      'StarTuned 2022 shows a plug that must be new every time and is turned to its stop, without a torque. Check which one is fitted.',
    ],
  },
  mounts: {
    name: 'Engine Mount Brackets',
    material: 'Plastic with glass fiber',
    what: 'Two thick black brackets, one on each side of the block. Four bolts hold each of them.',
    purpose: 'They carry the weight of the engine and lead its torque into the rubber mounts below.',
    note: 'The maker names brackets of plastic as a way to save weight. Plastic also passes on less noise than aluminum. In the GLE, the engine stands lengthwise above the front axle.',
    wear: [
      ['Clunk when pulling away', 'a loose bolt or a crack in the bracket.'],
      ['Engine hangs to one side', 'a broken bracket after an accident.'],
    ],
  },
  rubbermounts: {
    name: 'Engine Mounts',
    material: 'Rubber, oil and aluminum',
    what: 'Two round pots under the brackets. Inside is a block of rubber above a chamber filled with oil.',
    purpose:
      'The rubber carries the engine and takes up its shaking. The oil has to squeeze through a narrow duct, which calms large movements.',
    note: 'Rubber alone is either soft enough for idle or stiff enough for the road. The oil gives both. The shape of these pots is an estimate.',
    wear: [
      ['Shaking at idle', 'the rubber has settled or lost its oil.'],
      ['Thump when shifting from D to R', 'a torn mount.'],
    ],
  },
} satisfies Partial<M264Text['parts']>;
