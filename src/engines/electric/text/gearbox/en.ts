import type { ElectricText } from '../../catalog';

export const gearbox = {
  gearcase: {
    name: 'Gearbox cover',
    material: 'Die-cast aluminum',
    what: 'The outer half of the gearbox. Ribs spread over its face from the three shafts to the bolted rim.',
    purpose:
      'It holds the second bearing of every shaft and the oil. The ribs keep the shafts in line while the teeth push them apart.',
    note: 'This gearbox has one fixed speed and weighs about 21 kg with its parts. A car with an engine needs six gears or more, and a clutch.',
    wear: [
      ['Oil film below the joint', 'aged sealing compound or a loose bolt.'],
      ['Howling that changes between drive and braking', 'worn gears or bearings inside.'],
    ],
    service: [
      'Volkswagen SSP 891213 (edition of 2024): gearbox code UMF, ratio 12.976. The first edition names the code UMG with 11.53, so read the code on the housing.',
    ],
  },
  casebolts: {
    name: 'Gearbox bolts',
    material: 'Steel',
    what: 'The row of bolts around the rim of the gearbox.',
    purpose:
      'They press both halves together evenly and hold them against the forces of the gears. Loosen them crosswise, a little at a time.',
    note: 'Short bolts at equal distances seal better than a few strong ones. The cylinder head of an engine follows the same rule.',
    wear: [
      ['Oil at a single bolt', 'lost tension at this point.'],
      ['Stripped thread in the aluminum', 'a bolt that was overtightened or put in crooked.'],
    ],
    service: [
      'Tightening torque and order are in the repair manual of Volkswagen. They are not public, so they are not shown here.',
    ],
  },
  gearseal: {
    name: 'Gearbox seal',
    material: 'Silicone rubber',
    what: 'A thin bead of sealing compound between both halves of the gearbox.',
    purpose:
      'It keeps the oil in. At the same time it leaves almost no gap, so the bearings keep their exact position.',
    note: 'A thick gasket would change the distance between the bearings. That is why metal touches metal here, and the paste fills only the fine scratches.',
    wear: [
      ['Damp dust along the rim', 'a break in the bead.'],
      ['Leak soon after a repair', 'oil was on the faces when the compound was applied.'],
    ],
  },
  inputshaft: {
    name: 'Input shaft with gear Z1',
    material: 'Case-hardened steel',
    what: 'The first shaft of the gearbox with a small gear of 23 teeth. Its splines slide into the rotor shaft.',
    purpose:
      'It brings the full 310 Nm of the motor to the gears. It is the fastest gear shaft on this page and turns as fast as the rotor.',
    note: 'Straight teeth would scream at this speed. Slanted teeth take over from each other gradually and run much more quietly.',
    wear: [
      ['Whine at one certain speed', 'worn or damaged teeth on the first pair of gears.'],
      ['Clunk when the load changes', 'worn splines.'],
    ],
    service: ['Volkswagen SSP 891213: Z1 has 23 teeth, and the input takes up to 310 Nm and 16,000 rpm.'],
  },
  inputbearing: {
    name: 'Input shaft bearing',
    material: 'Bearing steel',
    what: 'The ball bearing at the far end of the input shaft, in the gearbox cover.',
    purpose:
      'It takes the side force of the first pair of gears. Oil from the collector above drips onto it while the car drives.',
    note: 'It is the fastest bearing that runs in the gear oil. In a manual gearbox, the same shaft would turn at less than half this speed.',
    wear: [
      ['Howling that grows with speed', 'worn races, often from old or too little oil.'],
      ['Shiny flakes on the drain plug', 'a bearing or gear is breaking up.'],
    ],
  },
  bigwheel: {
    name: 'Gear Z2',
    material: 'Case-hardened steel',
    what: 'The large gear of the first step, with 68 teeth. Holes in its thin web save weight.',
    purpose:
      'The small gear Z1 drives it. The shaft turns almost three times slower than the motor, and with almost three times the torque.',
    note: 'Every gram that turns costs energy when the car speeds up. So the web is thin, and only rim and hub are thick.',
    wear: [
      ['Ticking once per turn', 'a chipped tooth.'],
      ['Pitted teeth', 'old oil, or metal dust in it.'],
    ],
    service: ['Volkswagen SSP 891213: 68 teeth, and the first step has the ratio 2.957.'],
  },
  countershaft: {
    name: 'Output shaft with gear Z3',
    material: 'Case-hardened steel',
    what: 'The shaft in the middle carries the large gear Z2 and the small gear Z3, which has 18 teeth.',
    purpose:
      'It links both steps of the gearbox. Its small gear passes the torque on to the largest gear at the differential.',
    note: 'It runs between the two other shafts, so both steps fit into a short housing. Reverse needs no extra gear, as the motor just turns backward.',
    wear: [
      ['Growling under load', 'pitted teeth of the second step.'],
      ['Metal dust in the oil', 'wear of these heavily loaded teeth.'],
    ],
    service: ['Volkswagen SSP 891213 (edition of 2024): Z3 has 18 teeth in the gearbox with the code UMF.'],
  },
  counterbearings: {
    name: 'Output shaft bearings',
    material: 'Bearing steel',
    what: 'Two tapered roller bearings, one at each end of the middle shaft.',
    purpose:
      'They carry the shaft and take the push of the slanted teeth in both directions, for drive as well as for braking.',
    note: 'Rollers have a long line of contact and carry more than balls. In return they must be set to an exact preload with shims.',
    wear: [
      ['Deep growl at low speed', 'pitted rollers or races.'],
      ['Gear noise after a repair', 'wrong preload.'],
    ],
    service: [
      'EV Clinic sells a repair kit with two bearings for this shaft. Volkswagen does not publish the preload.',
    ],
  },
  shims: {
    name: 'Adjusting shims',
    material: 'Spring steel',
    what: 'Thin rings behind the bearings in the gearbox cover. They exist in many thicknesses, in steps of a few hundredths of a millimeter.',
    purpose:
      'Their thickness decides how tightly the bearings sit. Too much play makes noise, and too much pressure makes them run hot.',
    note: 'Measure them, mark them and put them back in the same place. After new bearings or a new housing, they have to be measured anew.',
    wear: [
      ['Hot bearing soon after a repair', 'a shim that is too thick.'],
      ['Play in the shaft', 'a shim is missing or too thin.'],
    ],
  },
  finalwheel: {
    name: 'Ring gear Z4',
    material: 'Case-hardened steel',
    what: 'The largest gear of the drive, with 79 teeth, bolted to the differential. Its lower edge dips into the oil.',
    purpose:
      'It makes the second and larger step. At the wheels, the 310 Nm of the motor become about 4,000 Nm, before losses.',
    note: 'It also replaces an oil pump: its teeth throw oil up to the collector. A big tank engine would need pumps for that.',
    wear: [
      ['Howling at steady speed', 'worn teeth of the second step.'],
      ['Burnt smell and dark oil', 'too little oil for this gear to pick up.'],
    ],
    service: ['Volkswagen SSP 891213 (edition of 2024): 79 teeth, ratio of this step 4.388, total 12.976.'],
  },
  wheelbolts: {
    name: 'Ring gear bolts',
    material: 'High-strength steel',
    what: 'A circle of bolts that hold the ring gear on the cage of the differential.',
    purpose:
      'They press the gear so firmly against the flange that friction carries the torque. The bolts themselves are hardly loaded sideways.',
    note: 'Bolts like these are stretched when tightened and are often used only once. Check in the repair manual whether new ones are required.',
    wear: [
      ['Knocking once per turn of the wheel', 'a loose bolt.'],
      ['Bolt head in the oil', 'the drive must not run any further.'],
    ],
  },
  differential: {
    name: 'Differential cage',
    material: 'Cast iron',
    what: 'A hollow casting with two windows. It carries the ring gear outside and four bevel gears inside.',
    purpose:
      'It shares the torque between both wheels and lets them turn at different speeds. In a bend, the outer wheel has the longer way.',
    note: 'Cars with an engine need the same part. Here it also passes braking force back to the motor, which then charges the battery.',
    wear: [
      ['Clunk when starting off', 'worn bevel gears or their pin.'],
      ['Hum from the axle in bends only', 'worn bearings of the cage.'],
    ],
  },
  sidegears: {
    name: 'Side gears',
    material: 'Forged steel',
    what: 'Two bevel gears inside the cage. The drive shafts plug into the grooves of their bores.',
    purpose:
      'Each one drives one wheel. When the car goes straight, they turn together with the cage and do not move against the small gears.',
    note: 'Their teeth are forged to shape and never ground. That is enough, because they only roll slowly in bends.',
    wear: [
      ['Groan in tight bends', 'worn washers behind these gears.'],
      ['Drive shaft with play', 'worn grooves in the bore.'],
    ],
  },
  pinions: {
    name: 'Differential pinions and pin',
    material: 'Forged steel',
    what: 'Two small bevel gears on a steel pin through the middle of the cage.',
    purpose:
      'They balance the two wheels like the beam of a scale. If one wheel slows down, they roll and speed up the other one.',
    note: 'On ice, one wheel can spin with almost no force. The car then brakes that wheel, so that the other one still gets torque.',
    wear: [
      ['Clicking in slow bends', 'a broken tooth.'],
      ['Pin with blue marks', 'one wheel spun for a long time.'],
    ],
  },
  diffbearings: {
    name: 'Differential bearings',
    material: 'Bearing steel',
    what: 'Two tapered roller bearings at both ends of the cage. The drive shafts pass through them.',
    purpose:
      'They hold the ring gear in exact contact with its small partner, although the teeth push it sideways and outward.',
    note: 'They turn only as fast as the wheels, but carry the largest forces in the gearbox. So they are wide and use rollers.',
    wear: [
      ['Hum that changes with road speed, not with load', 'worn bearings.'],
      ['Oil leak at a drive shaft', 'play in the bearing harms the seal.'],
    ],
  },
  axleseals: {
    name: 'Drive shaft seals',
    material: 'Rubber, steel spring',
    what: 'Two rubber rings where the drive shafts leave the gearbox, one on the left and one on the right.',
    purpose:
      'They keep the small amount of oil inside and keep dirt and water out. A spring presses the lip against the turning shaft.',
    note: 'This gearbox holds less than one liter. A slow drip that an engine would survive for months can be dangerous here.',
    wear: [
      ['Oil on the inside of a wheel or on a boot', 'a worn lip.'],
      ['Leak right after work on a drive shaft', 'the splines have cut the lip.'],
    ],
    service: [
      'Volkswagen maintenance schedule: check gearbox and drive shaft boots for leaks and damage every 2 years.',
    ],
  },
  oilcollector: {
    name: 'Oil collector',
    material: 'Plastic',
    what: 'A plastic tray below the roof of the gearbox. It catches the oil that the large gear throws up.',
    purpose:
      'It lets the oil run to the bearings, drop by drop. So less oil stands in the bottom, where it would slow the gears.',
    note: 'An engine pumps its oil through channels. This gearbox needs no pump, no filter and no oil cooler, only this tray.',
    wear: [
      ['Dry, noisy input bearing', 'a blocked or broken tray.'],
      ['Plastic pieces in the oil', 'a tray damaged during assembly.'],
    ],
    service: [
      'Munro teardown of an ID.4: gears and bearings are oiled by splashing, with a plastic tray and without a pump.',
    ],
  },
  oilplugs: {
    name: 'Filler and drain plugs',
    material: 'Steel, copper sealing rings',
    what: 'Two plugs in the gearbox cover. The upper one is for filling and checking, and the lower one is for draining.',
    purpose:
      'They give access to the oil without opening the gearbox. Always open the filler plug first, or you may drain the oil and be unable to refill it.',
    note: 'The oil is meant to last for life, so many never check it. Yet lost or burnt oil ruins these fast gears without a warning light.',
    wear: [
      ['Drip below the gearbox', 'a worn sealing ring.'],
      ['Dark oil or shiny flakes', 'overheating or worn gears.'],
    ],
    service: [
      'Volkswagen SSP 891213: 0.81 + 0.1 liters for life. Always check the repair manual for the current amount and type of oil.',
      'EV Clinic, 2026: one seized drive had only about 0.2 liters of oil left after 214,000 km.',
    ],
  },
  vent: {
    name: 'Gearbox vent',
    material: 'Brass, plastic cap',
    what: 'A small cap on top of the gearbox with a fine opening below its edge.',
    purpose: 'It lets warm air out and cool air in. Without it, the pressure would push the oil out through the seals.',
    note: 'A tank engine breathes a lot of gas past its pistons. Here only a little air moves, so a cap the size of a fingertip is enough.',
    wear: [
      ['Several seals leak at the same time', 'a blocked vent.'],
      ['Milky oil', 'water was sucked in after driving through a flood.'],
    ],
  },
  leftshaft: {
    name: 'Left drive shaft',
    material: 'Steel, rubber boot',
    what: 'The shaft to the left rear wheel, drawn up to where it is cut. It passes beside the motor.',
    purpose:
      'Its stub plugs into the differential. The joint below the rubber boot lets the wheel move up and down while it is driven.',
    note: 'Nothing is screwed inside the gearbox: the stub holds with a spring ring and is pulled out with a jerk. Place a tray below first.',
    wear: [
      ['Clicking in bends', 'a worn joint, often after a torn boot.'],
      ['Grease spread around the wheel', 'a torn boot.'],
    ],
    service: ['Volkswagen SSP 811213: the drive shafts are inserted into the gearbox.'],
  },
  rightshaft: {
    name: 'Right drive shaft',
    material: 'Steel, rubber boot',
    what: 'The shaft to the right rear wheel, on the side of the gearbox cover, drawn up to where it is cut.',
    purpose:
      'It carries half of the torque to its wheel. During braking, the torque runs the other way and turns the motor as a generator.',
    note: 'An electric motor gives its full torque from standstill. Joints and splines feel that at every start, more than behind most engines.',
    wear: [
      ['Vibration when speeding up', 'a worn inner joint.'],
      ['Clunk when changing from drive to braking', 'play in joint or splines.'],
    ],
  },
} satisfies Partial<ElectricText['parts']>;
