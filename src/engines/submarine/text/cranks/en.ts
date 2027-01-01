import type { SubmarineText } from '../../catalog';

export const cranks = {
  crank: {
    name: 'Lower Crankshaft',
    material: 'Ductile iron, cast hollow',
    what: 'The lower of the two crankshafts, almost 4 m long. Ten cranks, 36° apart, carry the lower rods.',
    purpose:
      'It turns the push of the lower pistons into rotation, takes in the power of the upper shaft, and drives the generator.',
    note: 'It runs 12° ahead of the upper shaft. Its pistons are already moving outward at peak pressure, so it delivers most of the power.',
    wear: [
      ['Metal flakes in the oil strainer', 'a main or rod bearing is breaking up. Stop the engine.'],
      ['Knock once per turn', 'too much clearance at one crankpin.'],
    ],
    service: [
      'Engineman 3 (1957): the lower crankshaft leads by 12°. Engineman 3 & 2: in some engines it delivers 70 to 80 % of the power.',
    ],
  },
  uppercrank: {
    name: 'Upper Crankshaft',
    material: 'Ductile iron, cast hollow',
    what: 'The second crankshaft, hung upside down at the top of the engine.',
    purpose:
      'It collects the push of the upper pistons. Part of it drives the blower and the camshafts, and the rest goes down through the vertical drive.',
    note: 'It turns the opposite way to the lower shaft and stays 12° behind it.',
    wear: [
      ['Rattle at the front', 'the timing chain is loose.'],
      ['Poor power after a repair', 'the shafts were joined with the wrong lead.'],
    ],
    service: ['Coast Guard report 1978: this shaft cannot be lifted out before the front cover is off.'],
  },
  ringgears: {
    name: 'Crankshaft Bevel Gears',
    material: 'Alloy steel, hardened teeth',
    what: 'A large bevel gear on each crankshaft at the generator end, with slanted teeth.',
    purpose: 'Each one meshes with a small pinion on the vertical shaft and so joins both crankshafts.',
    note: 'Slanted teeth slide into mesh gradually. Straight ones would hammer under the jolts of ten cylinders.',
    wear: [
      ['Howling at the generator end', 'worn or wrongly set teeth.'],
      ['Pits on the tooth flanks', 'overload or poor oil.'],
    ],
    service: ['Engineman 3 (1957): the two crankshafts are joined by a vertical gear drive.'],
  },
  damper: {
    name: 'Torsional Damper',
    material: 'Steel, loose weights',
    what: 'A disc with heavy blocks around its rim, at the front end of the lower crankshaft.',
    purpose:
      'Each firing twists the long shaft a little. The blocks swing against that twist and calm it before it can break the shaft.',
    note: 'The blocks are loose on purpose. The faster the shaft turns, the stiffer they act, so they suit every speed.',
    wear: [
      ['Gears at the front rattle', 'worn pins or bushings in the damper.'],
      ['Crankshaft cracks', 'a damper that no longer swings.'],
    ],
    service: [
      'Coast Guard report 1978: the damper belongs to the few parts that should be serviced by the clock, not by their condition.',
    ],
  },
  rods: {
    name: 'Lower Connecting Rods',
    material: 'Drop-forged alloy steel',
    what: 'Ten rods between the lower crankshaft and the lower pistons.',
    purpose:
      'They carry the gas force to the crank. Oil flows up through the drilled rod to the piston pin and into the piston crown.',
    note: 'They are 4 in, about 102 mm, longer than the upper rods. The two kinds cannot be swapped.',
    wear: [
      ['Knock at the crank', 'worn crankpin bearing or stretched bolts.'],
      ['Piston runs hot', 'the oil bore in the rod is blocked.'],
    ],
    service: ['Engineman 3 & 2: the bushing for the piston pin is pressed in and has an oil groove on its outside.'],
  },
  lowerbigends: {
    name: 'Lower Rod Caps and Bolts',
    material: 'Forged steel, castle nuts',
    what: 'Caps that close the lower big ends, with four bolts and nuts each.',
    purpose: 'They clamp the bearing shells around the crankpin and keep the rod on the crank at every turn.',
    note: 'Here the bolts go through the cap first. On the upper crankshaft it is the other way around.',
    wear: [
      ['Split pin is broken', 'the nut may come loose. Stop and replace it.'],
      ['Shiny joint face', 'bolts that were too loose.'],
    ],
    service: [
      'Engineman 3 & 2: lower rods take the bolt head at the cap. Coast Guard report 1978: fit new cotter pins every time.',
    ],
  },
  lowerpinshells: {
    name: 'Lower Crankpin Shells',
    material: 'Aluminum alloy, cast',
    what: 'Two half rings inside the big end of each lower rod.',
    purpose: 'They carry the full gas force onto the crankpin, over an oil film thinner than a hair.',
    note: 'Oil arrives here through the crankshaft and goes on into the rod. A worn shell therefore also starves the piston.',
    wear: [
      ['Dull knock under load', 'too much clearance.'],
      ['Gray flakes in the oil', 'fatigue of the bearing metal.'],
    ],
  },
  upperrods: {
    name: 'Upper Connecting Rods',
    material: 'Drop-forged alloy steel',
    what: 'Ten shorter rods that hang from the upper crankshaft and carry the upper pistons.',
    purpose: 'They bring the push of the upper pistons to the upper crank, and lead cooling oil to the pistons.',
    note: 'Shorter rods save height. Every centimeter counts, because the engine has to fit under the deck of the boat.',
    wear: [
      ['Scratches on one side of the piston', 'a bent rod.'],
      ['Blue color at the small end', 'too little oil.'],
    ],
    service: ['Engineman 3 & 2: the lower rods are 4 in, about 102 mm, longer than these.'],
  },
  upperbigends: {
    name: 'Upper Rod Caps and Bolts',
    material: 'Forged steel, castle nuts',
    what: 'Caps that close the upper big ends, turned upside down compared with the lower ones.',
    purpose:
      'They clamp the shells around the upper crankpins. Mechanics reach them through the lids in the top cover.',
    note: 'Here the bolts go through the rod first, so that the nut is on top, where a hand can reach it.',
    wear: [
      ['Nut turns too easily', 'a stretched bolt. Replace it.'],
      ['Split pin lies in the oil', 'the cap is about to come loose.'],
    ],
    service: ['Engineman 3 & 2: upper rods take the bolt through the rod first.'],
  },
  upperpinshells: {
    name: 'Upper Crankpin Shells',
    material: 'Aluminum alloy, cast',
    what: 'Two half rings inside the big end of each upper rod.',
    purpose: 'They let the rod swing on the crankpin and hand on the oil that cools the upper piston.',
    note: 'They carry less load than the lower ones, because the upper crankshaft delivers the smaller part of the power.',
    wear: [
      ['Knock from above', 'a worn shell.'],
      ['Scored crankpin', 'dirt in the oil.'],
    ],
  },
  lowershaft: {
    name: 'Lower Half of the Vertical Drive',
    material: 'Alloy steel',
    what: 'A short upright shaft with a bevel pinion at its lower end, above the lower crankshaft.',
    purpose: 'It takes power from above and turns it through the pinion into the lower crankshaft.',
    note: 'The small pinion makes this shaft spin two and a half times as fast as the engine. A faster shaft can be thinner.',
    wear: [
      ['Chipped pinion teeth', 'a foreign body fell into the gears.'],
      ['Whine with a changing pitch', 'worn bearings.'],
    ],
    service: [
      'Coast Guard report 1978: metal in the oil strainer can come from the gears or bearing cages of this drive.',
    ],
  },
  uppershaft: {
    name: 'Upper Half of the Vertical Drive',
    material: 'Alloy steel',
    what: 'A short upright shaft with a bevel pinion at its top, below the upper crankshaft.',
    purpose: 'It brings the surplus power of the upper crankshaft down to the spring coupling.',
    note: 'It also keeps both crankshafts in step. If it broke, the upper and lower pistons would no longer meet.',
    wear: [
      ['Marks on only part of the tooth width', 'a wrongly set pinion.'],
      ['Play between the crankshafts', 'worn teeth or coupling springs.'],
    ],
  },
  springs: {
    name: 'Spring Coupling',
    material: 'Steel, coil springs',
    what: 'The joint in the middle of the vertical drive, with a ring of strong coil springs.',
    purpose: 'The springs pass the turning force from one half to the other and soften its jolts.',
    note: 'Mechanics part the coupling to set how far one crankshaft leads the other.',
    wear: [
      ['Clatter at idle', 'a broken spring.'],
      ['Lead has changed by itself', 'the coupling has slipped.'],
    ],
    service: ['Engineman 3 (1957) gives 12° for the lead. Take the setting procedure from the maker’s manual.'],
  },
  drivebearings: {
    name: 'Vertical Drive Bearings',
    material: 'Hardened steel',
    what: 'Roller bearings guide both halves of the shaft, and ball bearings carry their thrust.',
    purpose: 'They hold the pinions exactly in mesh, while the bevel gears try to push them away.',
    note: 'Most bearings of this engine are plain shells. Rolling bearings fit here because little oil reaches this shaft.',
    wear: [
      ['Rumble that follows the speed', 'a pitted ball or roller.'],
      ['Brass chips in the strainer', 'a broken cage.'],
    ],
    service: ['Coast Guard report 1978: look through the strainer at every cleaning for pieces of the bearing cage.'],
  },
  drivegear: {
    name: 'Flexible Drive Gear',
    material: 'Steel, coil springs',
    what: 'A gear with springs inside, bolted to the front flange of the lower crankshaft.',
    purpose: 'It drives all pumps and the governor. Its springs keep the jolts of the shaft away from the small gears.',
    note: 'The blower has a similar gear at the other end of the engine, on the upper crankshaft.',
    wear: [
      ['Rattle at the control end', 'weak or broken springs.'],
      ['Pump gears wear fast', 'springs that no longer give.'],
    ],
    service: [
      'Engineman 3 (1957): the gear is bolted to a flange of the crankshaft. Threaded holes in it take a puller.',
    ],
  },
  governordrive: {
    name: 'Governor Drive',
    material: 'Steel gears',
    what: 'A gear above the crankshaft gear, a short shaft, and a pair of bevel gears that turn the motion upward.',
    purpose: 'It drives the oil pump directly. At the same time it turns the governor that stands on top of the cover.',
    note: 'An internal gear joins it to the oil pump, so the pump can be taken off without touching this gear.',
    wear: [
      ['Speed hunts up and down', 'play in the bevel gears.'],
      ['No oil pressure although the pump is good', 'a broken coupling gear.'],
    ],
    service: ['Engineman 3 (1957): the shaft of the oil pump drive also turns the governor, through bevel gears.'],
  },
} satisfies Partial<SubmarineText['parts']>;
