import type { BmwText } from '../../catalog';

export const bottomEnd = {
  block: {
    name: 'Cast Iron Block',
    material: 'Gray cast iron, bores honed in the iron',
    what: 'The backbone of the engine. It holds six bores of 87 mm in one row, only 91 mm apart, and seven walls that carry the crankshaft.',
    purpose:
      'Combustion pushes the head up and the crankshaft down. The load runs from the head bolts through the seven walls into the main bearing caps. Coolant carries the heat of the bores away.',
    note: 'Most sporty engines have an aluminum block. This one is iron and weighs about 48 kg, but it stays stiff at 8,000 rpm. Only 4 mm of iron remain between two bores.',
    wear: [
      ['Blue smoke after long coasting', 'worn bores or stuck piston rings let oil through.'],
      ['Coolant loss without a puddle', 'a failed head gasket, or a crack between two bores.'],
    ],
    service: [
      'Standard pistons measure 86.965 mm. The parts catalog also lists pistons of one step and of 0.20 mm oversize for bores that were machined.',
      'Three knock sensors and the crankshaft sensor sit on the intake side.',
    ],
  },
  crank: {
    name: 'Crankshaft',
    material: 'Forged steel, hardened journals',
    what: 'A forged shaft with six throws, 120° apart in pairs, and twelve counterweights. Seven main bearings of 60 mm carry it.',
    purpose:
      'The rods push on throws that sit 45.5 mm off center, and this lever turns their force into torque. The torque leaves through the flywheel at the rear.',
    note: 'A long shaft twists a little with every firing stroke. At high speed that can turn into a dangerous vibration, so there is a damper inside the front pulley.',
    wear: [
      ['Deep knocking under load', 'worn rod or main bearings. Stop the engine and check the oil pressure.'],
      ['Metal glitter in the oil', 'a bearing shell is breaking up.'],
    ],
    service: [
      'Journals are 60 mm, crankpins 49 mm. Shells for shafts ground 0.25 mm smaller are listed.',
      'End play is 0.08 to 0.16 mm, set by the thrust bearing.',
      'The impulse wheel for the speed sensor is bolted to the last counterweight. Its three screws are renewed.',
    ],
  },
  mainbearings: {
    name: 'Main Bearing Shells',
    material: 'Steel with a soft bearing layer',
    what: 'Fourteen half shells around the seven journals. The pair at the sixth bearing from the front has collars on both sides.',
    purpose:
      'The crankshaft floats in them on a film of oil and never touches metal. The collars hold it lengthwise when the driver presses the clutch.',
    note: 'Grooves and holes in the upper shells pass the oil on into the crankshaft, which carries it to the rod bearings. So the rods starve first when the oil runs low.',
    wear: [
      ['Low oil pressure at hot idle', 'the gaps in the bearings have grown.'],
      ['Crankshaft can be moved lengthwise', 'worn collars at the sixth bearing.'],
    ],
    service: [
      'Bearing clearance is 0.02 to 0.05 mm.',
      'Shells are sorted by color: yellow, green and white. The marks on block and crankshaft tell which one belongs where.',
    ],
  },
  caps: {
    name: 'Main Bearing Caps',
    material: 'Steel, two bolts each',
    what: 'Seven caps that close the bearings of the crankshaft from below. Each holds half a bearing shell and has two long bolts.',
    purpose:
      'They keep the crankshaft in place while combustion pushes it down. The bolts clamp so hard that the joint never opens.',
    note: 'Each cap was machined together with its place in the block. It fits only there and only one way round, so keep the caps in order.',
    wear: [
      ['Low oil pressure at hot idle', 'the gaps in the bearings have grown.'],
      ['Rumbling from below', 'a worn bearing, or a cap that is loose.'],
    ],
    service: [
      "Fourteen bolts M10 × 80 hold the caps. BMW's repair instructions give the torque; no free source confirms it.",
    ],
  },
  pistons: {
    name: 'Pistons',
    material: 'Cast aluminum, skirts coated with graphite',
    what: 'Six light pistons of about 470 g each. Four pockets in the crown leave room for the valves.',
    purpose:
      'Gas pressure pushes on the crown and goes through the pin into the rod. The short skirt guides the piston. Oil sprayed from below carries heat away.',
    note: 'At 8,000 rpm each piston covers 24 m per second on average. That is why it is so light. The diesel runs at about half that speed.',
    wear: [
      ['Rattle when cold that fades', 'too much gap between skirt and bore.'],
      ['Holes or melted edges on the crown', 'knocking, or a mixture with too little fuel.'],
    ],
    service: [
      'Diameter 86.965 mm, stamped S54 B32.',
      'The arrow on the crown points to the front of the engine.',
      'A tool must squeeze the rings together when the piston goes in.',
    ],
  },
  pins: {
    name: 'Piston Pins',
    material: 'Hardened steel, 21 mm',
    what: 'Six hollow pins that join the pistons to the rods. A ring of wire at each end keeps them from moving out.',
    purpose:
      'They pass the whole force of combustion from the piston to the rod. They float, so they can turn in both, and wear evenly.',
    note: 'The hole gets wider toward both ends. That saves weight where the pin carries little, and every gram counts at 8,000 rpm.',
    wear: [
      ['Bright double tick at idle', 'too much play between pin and rod.'],
      ['Deep scratch along the bore', 'a wire ring has come out.'],
    ],
    service: ['Pin diameter is 21 mm.', 'Each pin has two snap rings, twelve in all.'],
  },
  rings: {
    name: 'Piston Rings',
    material: 'Steel and cast iron, two sealing and one for oil',
    what: 'Three rings around each piston. The upper two are 1.2 and 1.5 mm high and seal the gas, the lowest is 2 mm high and scrapes off oil.',
    purpose:
      'Gas pressure gets behind the top ring and presses it against the bore, so it seals best under load. The rings also pass heat to the iron block.',
    note: 'Thin rings weigh little and do not flutter at high speed. The diesel uses stronger ones, because it has to seal about twice the pressure.',
    wear: [
      ['Oil consumption and blue smoke', 'the oil ring is worn or stuck with carbon.'],
      ['Weak compression in one cylinder', 'broken ring, worn bore, or a leaking valve.'],
    ],
    service: [
      'From top to bottom: plain ring 1.2 mm, stepped ring 1.5 mm, beveled oil ring 2 mm with a spring behind it.',
    ],
  },
  rods: {
    name: 'Connecting Rods',
    material: 'Forged steel, big ends cracked apart',
    what: 'Six slim rods, 139 mm from hole to hole. The big end is broken in two on purpose, so rod and cap fit like halves of a broken stone.',
    purpose:
      'They turn the up and down motion of the pistons into rotation. At high speed the pull at the top of the stroke is the strongest load, and two bolts must hold it.',
    note: 'BMW built two kinds. Early engines have bolts M11 with twelve points. From 13 December 2002 the bolts are M10 with a Torx E12 head and tighten differently.',
    wear: [
      ['Light knocking at 2,000 to 3,000 rpm', 'worn rod bearings. Do not drive on.'],
      ['A cap that does not sit flush', 'rod and cap do not belong together.'],
    ],
    service: [
      'Bolts M11 × 1.25: 5 Nm, 30 Nm, then 70°. They may be used again in the same place (BMW bulletin SI B11 04 04).',
      'Bolts M10 × 1.25: 5 Nm, 30 Nm, then 105°, all three times over, loosened about one turn in between. Always use new ones (same bulletin).',
      'Rod and cap carry the same number. All six rods must belong to one weight class of ±4 g.',
    ],
  },
  rodbearings: {
    name: 'Rod Bearing Shells',
    material: 'Steel with a soft bearing layer',
    what: 'Twelve half shells between the rods and the crankpins. In the bulletin the blue ones sit in the rod and the red ones in the cap.',
    purpose:
      'Oil from the crankshaft forms a film in them that carries the rod. It takes the push of combustion and the pull of the piston, 133 times a second.',
    note: 'They are the best-known weak point of this engine. BMW replaced them in a service action on cars built from February 2001 to May 2003.',
    wear: [
      ['Light knocking at 2,000 to 3,000 rpm', 'worn shells. Do not drive on.'],
      ['Copper in the oil filter', 'the top layer has worn away.'],
    ],
    service: [
      'They can be changed from below with the engine in the car. The front axle carrier is lowered by about 100 mm for that.',
      'Order for reaching the bolts: cylinders 1 and 6, then 3 and 4, then 2 and 5. Turn the crankshaft only clockwise.',
      'BMW asks for 1,200 miles of running in afterward, at no more than 5,500 rpm.',
    ],
  },
  jets: {
    name: 'Piston Oil Jets',
    material: 'Steel tubes, one screw each',
    what: 'Six small nozzles in the crankcase, one below each cylinder. Each is screwed to the main oil gallery.',
    purpose:
      'They spray oil at the underside of the pistons. The oil takes heat from the crown and drips back into the pan.',
    note: 'A piston of this engine makes over 40 kW at full power. The aluminum would soften if only the rings carried the heat away.',
    wear: [
      ['Damage at one piston only', 'its nozzle is clogged or bent.'],
      ['Low oil pressure after a repair', 'a nozzle is loose or missing.'],
    ],
    service: [
      'Six screws M6 × 16 hold them.',
      'Take care not to touch the nozzles when working on the rods from below.',
    ],
  },
  rearseal: {
    name: 'Rear Crankshaft Seal',
    material: 'Aluminum cover, seal ring 90 × 110 × 12 mm',
    what: 'A cover at the rear end of the block with a ring of rubber that lies on the flange of the crankshaft.',
    purpose:
      'It keeps the oil inside while the crankshaft turns. The lip of the ring is held against the steel by a spring.',
    note: 'The pan and this cover share a joint. Where cover, block and pan meet, the thin gasket alone does not seal, so sealing compound goes there.',
    wear: [
      ['Oil drips between engine and gearbox', 'the lip has hardened or worn a groove.'],
      ['Clutch slips and smells', 'oil from this seal has reached the disc.'],
    ],
    service: ['The cover has a steel gasket and six bolts, four M6 × 25 and two M8 × 28.'],
  },
  mounts: {
    name: 'Engine Mounts',
    material: 'Aluminum arms, rubber with liquid inside',
    what: 'Two arms on the sides of the block. Each rests on a mount of rubber on the front axle carrier.',
    purpose:
      'They carry the engine and keep its shaking away from the car. The liquid inside flows through a narrow channel and calms large movements.',
    note: 'A straight six is balanced, so the mounts have an easier life than in the diesel with its four cylinders. The torque of a hard start still loads them.',
    wear: [
      ['Thump when pulling away', 'torn rubber.'],
      ['Vibration at idle and a dark wet patch', 'the liquid has leaked out.'],
    ],
    service: [
      "BMW's bulletin on the rod bearings lowers the axle carrier below the mounts while a beam holds the engine from above.",
    ],
  },
  damper: {
    name: 'Vibration Damper',
    material: 'Steel, rubber ring, grooves for two belts',
    what: 'The heavy pulley on the nose of the crankshaft. A band of rubber joins its rim to the hub.',
    purpose:
      'The rim swings against the twisting of the crankshaft and calms it. Its grooves also drive both ribbed belts.',
    note: 'There is no single large bolt in the middle. Four bolts, tightened by angle, hold it, so BMW needs less force than on its other sixes.',
    wear: [
      ['Rubber crumbs behind the pulley', 'the damper is coming apart. Replace it at once.'],
      ['A rim that wobbles', 'the rubber has let go.'],
    ],
    service: [
      'Four Torx bolts M12 × 1.5 × 110 are tightened by angle and renewed.',
      'A pin through the rear end locks the crankshaft with piston 1 at the top.',
    ],
  },
  flywheel: {
    name: 'Dual-Mass Flywheel',
    material: 'Steel, long springs in grease',
    what: 'Two heavy discs, one behind the other, joined by long springs. A ring of teeth for the starter surrounds the front one.',
    purpose:
      'It carries the crankshaft from one firing stroke to the next. The springs and a fluid damper swallow the jolts of combustion before they reach the gearbox.',
    note: 'A six fires three times per turn and needs less flywheel than the V-twin with its two uneven strokes. That leaves the engine lighter to rev.',
    wear: [
      ['Knocking when switching off', 'worn springs in the flywheel.'],
      ['Shudder when pulling away', 'too much play between the two discs.'],
    ],
    service: [
      'Eight bolts M12 × 1.5 × 50 hold it on the crankshaft. Three pins make sure it fits only one way.',
      'A bearing of 15 × 32 × 10 mm guides the shaft of the gearbox.',
    ],
  },
  clutch: {
    name: 'Clutch',
    material: 'Steel, friction linings, diaphragm spring',
    what: 'The friction disc and the pressure plate with its cover, bolted to the rear of the flywheel.',
    purpose:
      'The diaphragm spring presses the disc against the flywheel, so the gearbox turns with the engine. The pedal lifts the plate and separates them.',
    note: 'It works dry. Oil from the rear crankshaft seal is its worst enemy, so look at that seal whenever the clutch is out.',
    wear: [
      ['Engine speed rises, but the car does not get faster', 'worn linings, the clutch slips.'],
      ['Gears grate when shifting', 'the clutch does not separate fully.'],
    ],
    service: ['Center the disc on the small bearing before you tighten the cover, or the gearbox will not slide on.'],
  },
  pan: {
    name: 'Oil Pan',
    material: 'Cast aluminum',
    what: 'The pan below the engine that holds the oil. It is shallow at the front, where the front axle passes, and deep at the rear.',
    purpose:
      'Oil from all bearings drips back into it, calms down and lets go of its air bubbles. The pan also stiffens the engine from below.',
    note: 'The front axle carrier runs right under it. That is why the pan comes out only after the carrier has been lowered.',
    wear: [
      ['Drops under the car', 'a loose drain plug or a damaged gasket.'],
      ['Oil level falls quickly', 'look for a crack after hitting something on the road.'],
    ],
    service: [
      'Screws M6: 10 Nm (BMW bulletin SI B11 04 04).',
      'The three screws on the left near the return hose are 5 mm longer than the others.',
      'After the pan was off, fill in 6.5 l of oil.',
    ],
  },
  pangasket: {
    name: 'Oil Pan Gasket',
    material: 'Thin sheet with sealing beads',
    what: 'One flat gasket between the pan and the engine. It crosses the joints of block, timing case and rear cover.',
    purpose:
      'It keeps the oil in along the whole edge of the pan. The screws press it evenly, so the edge must be clean and flat.',
    note: 'Several castings meet along this edge, and tiny steps remain between them. The gasket cannot fill those, so a little compound goes there.',
    wear: [
      ['Oil along the edge of the pan', 'a hardened gasket or loose screws.'],
      ['Oil only at the corners', 'compound is missing at the joints.'],
    ],
    service: [
      'Always fit a new gasket.',
      'BMW puts a bead of sealing compound, 3 mm wide and 2 mm high, on the joints with the timing case and the rear end.',
    ],
  },
  pancover: {
    name: 'Oil Sump Cover',
    material: 'Cast aluminum with cooling ribs',
    what: 'A second lid that closes the deep rear part of the oil pan from below. The drain plug sits in it.',
    purpose:
      'It gives access to the pickup of the oil pump without removing the whole pan. Its ribs give off heat to the air below the car.',
    note: 'Few engines have a pan that opens at the bottom. Here the axle carrier blocks the way, so this lid saves a lot of work.',
    wear: [
      ['Drops at the drain plug', 'a worn thread or an old sealing ring.'],
      ['Oil around the lid', 'its gasket has hardened.'],
    ],
    service: [
      'Renew its gasket each time. The part number changed in April 2003.',
      'Drain plug M12 × 1.5 with a new ring of 12 × 17 mm.',
      'An oil service with filter takes 5.5 l.',
    ],
  },
  oilpump: {
    name: 'Two-Stage Oil Pump',
    material: 'Die-cast aluminum, own chain drive',
    what: 'A double pump in the front of the oil pan. One stage feeds the engine, the other empties the front of the pan.',
    purpose:
      'The large stage presses oil through the filter to all bearings. The small one sends oil from the front to the deep end.',
    note: 'In a fast corner or under hard braking, oil sloshes forward, and a normal pump would draw air. The second stage prevents that.',
    wear: [
      ['Oil lamp flickers in corners', 'too little oil, or a loose pickup pipe.'],
      ['Low pressure at all speeds', 'a worn pump, or worn bearings.'],
    ],
    service: [
      'The nut of the wheel has a left-hand thread: turn it clockwise to loosen it. Tighten it to 25 Nm (BMW bulletin SI B11 04 04).',
      'The valve that limits the pressure sits inside the pump.',
    ],
  },
  pumpchain: {
    name: 'Oil Pump Chain',
    material: 'Single roller chain, plastic tensioner',
    what: 'A short chain from the nose of the crankshaft down to the oil pump, with a springy plastic shoe beside it.',
    purpose: 'It drives both stages of the pump. The shoe presses on the slack side and keeps the chain quiet.',
    note: 'It lies behind the timing chain, so the timing case must come off to replace it. The pump alone can be removed without that.',
    wear: [
      ['Rattle from below at the front', 'a worn shoe or a stretched chain.'],
      ['Oil lamp stays on and no pressure at all', 'the chain or the nut of the pump has come off.'],
    ],
    service: ['Before the wheel comes off, hold the chain up with a wire. Otherwise the plastic tensioner may break.'],
  },
  oilpipes: {
    name: 'Oil Pickup Pipes',
    material: 'Steel tubes with strainers',
    what: 'Three pipes in the pan: a thick one that feeds the pump from the rear, and two that carry oil from the front to the rear.',
    purpose:
      'Strainers at their mouths keep coarse dirt away from the pump. The mouths sit close to the floor, where oil collects last.',
    note: 'A normal engine needs one pipe. This one has a pickup at both ends of the pan, for braking and for acceleration on a race track.',
    wear: [
      ['Oil pressure comes late after starting', 'air enters at an old sealing ring.'],
      ['Pressure drops at high speed', 'the strainer is clogged.'],
    ],
    service: ['Fit a new sealing ring where the suction pipe meets the pump.', 'Two screws M6 × 16 hold its brackets.'],
  },
  dipstick: {
    name: 'Oil Dipstick',
    material: 'Steel tube, plastic grip',
    what: 'A thin tube on the intake side of the block with the dipstick inside. It ends in the oil pan.',
    purpose:
      'The marks on the stick show how much oil is in the pan. Three small rings seal tube and stick, so no air gets in.',
    note: 'The tube also takes oil back to the pan that has collected in the intake plenum. A valve in that line opens only while the engine stands still.',
    wear: [
      ['Uneven idle and a whistle', 'air enters because a sealing ring is missing.'],
      ['Oil at the foot of the tube', 'its ring has hardened.'],
    ],
    service: [
      'Between the two marks lie about 1.3 l.',
      'Measure warm: let it idle for 15 s, switch off and wait a minute.',
      'Renew the ring when the tube was out.',
    ],
  },
  oilfilter: {
    name: 'Oil Filter Housing',
    material: 'Die-cast aluminum with thermostat',
    what: 'An upright housing on the intake side with a lid on top. A thermostat at its foot decides whether the oil goes through the cooler.',
    purpose:
      'All oil from the pump passes through it before it reaches a bearing. Above 95 °C the thermostat opens the way to a cooler behind the front bumper.',
    note: 'The S54 needs unusually thick oil, 10W-60, which keeps its film even when very hot. Orange lights on the rev counter ask for patience while it is cold.',
    wear: [
      ['Oil at the foot of the housing', 'a hardened gasket to the block.'],
      ['Oil gets too hot on the race track', 'the thermostat stays shut.'],
    ],
    service: [
      'The oil pressure is measured here: an adapter replaces the long bolt of the lid.',
      'Engine oil: SAE 10W-60.',
      'The pressure switch has a thread M12 × 1.5.',
    ],
  },
  filterelement: {
    name: 'Oil Filter Element',
    material: 'Folded paper with felt ends',
    what: 'A round paper filter that stands inside the housing. The bolt of the lid passes through its middle.',
    purpose: 'Oil flows from the outside through the folds to the middle. The paper holds back metal, soot and dirt.',
    note: 'Cut the old one open at every service. Bits of copper in its folds are the earliest sign of worn rod bearings in this engine.',
    wear: [
      ['Shiny copper flakes in the folds', 'rod bearings are wearing.'],
      ['Black, sticky paper', 'the oil stayed in too long.'],
    ],
    service: [
      'Renew the large ring of the lid, 91 × 4 mm, and the two small rings of its bolt with every element.',
      'An oil service with filter takes 5.5 l.',
    ],
  },
  starter: {
    name: 'Starter Motor',
    material: 'Electric motor with planetary gear',
    what: 'A small electric motor under the throttles. Its gear pushes into the ring of teeth on the flywheel, but only during starting.',
    purpose:
      'A solenoid first slides the gear forward and then switches on the current. After the engine fires, the gear springs back.',
    note: 'With 11.5:1 this engine is easier to turn than the diesel with its 16:1. The electric drives on this page need no starter.',
    wear: [
      ['One click and nothing else', 'a weak battery, or worn contacts in the solenoid.'],
      ['Whirring without turning the engine', 'the gear does not reach the flywheel.'],
    ],
    service: ['Disconnect the battery first. The thick cable always carries the full voltage of the battery.'],
  },
} satisfies Partial<BmwText['parts']>;
