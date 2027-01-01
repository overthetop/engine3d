import type { RearDriveText } from '../../catalog';

export const gears = {
  bigwheel: {
    name: 'Large counter gear',
    material: 'Case-hardened steel',
    what: 'A wide gear with 81 slanted teeth on the counter shaft. The first gear of the rotor drives it.',
    purpose: 'It is the first of two steps: it turns 2.6 times slower than the rotor, with 2.6 times the torque.',
    note: 'Slanted teeth run quietly, since several are always in contact. Without the sound of an engine, the driver would hear even a small fault.',
    wear: [
      ['Whine at one particular speed', 'worn tooth faces.'],
      ['Ticking once per turn', 'a chipped tooth.'],
    ],
  },
  countershaft: {
    name: 'Counter shaft with small gear',
    material: 'Case-hardened steel',
    what: 'The hollow shaft between rotor and axle. A small gear with 24 teeth is cut into it.',
    purpose: 'It passes the power from the large counter gear to the final gear, slower and with more torque.',
    note: 'Both gears on this shaft slant the same way, so their sideways pushes partly cancel out. That relieves the bearings.',
    wear: [
      ['Howl that follows road speed', 'worn teeth on the small gear.'],
      ['Knock on and off the pedal', 'play between gear and shaft.'],
    ],
  },
  counterbearings: {
    name: 'Counter shaft bearings',
    material: 'Steel tapered rollers',
    what: 'Two bearings with tapered rollers, one at each end of the counter shaft.',
    purpose: 'They carry the shaft and take the sideways push of both gears.',
    note: 'Tapered rollers work in pairs and need an exact preload. Engines use them rarely, gearboxes very often.',
    wear: [
      ['Rumble that follows road speed', 'worn rollers.'],
      ['Glitter in the oil filter', 'pitted races.'],
    ],
  },
  finalwheel: {
    name: 'Final gear',
    material: 'Case-hardened steel',
    what: 'The largest gear of the unit, with 83 teeth. It is bolted to the cage of the differential.',
    purpose:
      'It is the second step and turns 9.04 times slower than the rotor. So 400 Nm at the motor become about 3,600 Nm at the wheels.',
    note: 'There is no parking lock on the gears: in Park, electric brakes hold the rear wheels. So nothing rattles into this gear.',
    wear: [
      ['Howl while coasting', 'a worn tooth face.'],
      ['Rhythmic noise at walking speed', 'a damaged tooth.'],
    ],
  },
  wheelbolts: {
    name: 'Bolts of the final gear',
    material: 'High-strength steel',
    what: 'Twelve bolts that tie the final gear to the cage of the differential.',
    purpose: 'The whole torque of the car passes this joint, both in driving and in braking.',
    note: 'The bolts do not carry the force themselves. They press gear and cage together so hard that friction does it.',
    wear: [
      ['Loud knock from the gears', 'a broken bolt.'],
      ['Play at the wheels', 'the gear has worked loose on its cage.'],
    ],
  },
  differential: {
    name: 'Differential cage',
    material: 'Cast iron',
    what: 'The cast cage in the middle of the axle. Windows in its side show the bevel gears inside.',
    purpose: 'It turns with the final gear and carries the cross with four small gears along.',
    note: "Engines need the same part behind their gearbox. Here it sits only a hand's width from the motor.",
    wear: [
      ['Clunk when setting off', 'wear where the cross sits in the cage.'],
      ['Vibration under load', 'a cracked cage.'],
    ],
  },
  sidegears: {
    name: 'Side gears',
    material: 'Forged steel',
    what: 'Two bevel gears inside the cage, one for each wheel shaft.',
    purpose:
      'The splines of the wheel shafts slide into them. In a bend they turn against each other, so the outer wheel can run ahead.',
    note: 'On a straight road they stand still inside the cage and wear almost nothing.',
    wear: [
      ['Clunk at a change of direction', 'too much play between the gears.'],
      ['Play at a wheel shaft', 'worn splines.'],
    ],
  },
  pinions: {
    name: 'Differential pinions with cross',
    material: 'Forged and hardened steel',
    what: 'Four small bevel gears on a cross of two pins, between both side gears.',
    purpose: 'They share the torque evenly between left and right, and turn on their pins only in bends.',
    note: 'Four of them share the load here, instead of the two in the other electric drive on this page.',
    wear: [
      ['Grinding in tight bends', 'a pinion has seized on its pin.'],
      ['Metal flakes in the oil', 'a broken tooth.'],
    ],
  },
  diffbearings: {
    name: 'Differential bearings',
    material: 'Steel tapered rollers',
    what: 'Two bearings with tapered rollers that carry the cage, one in each half of the housing.',
    purpose: 'They hold the heaviest forces of the unit, since torque is highest at the axle.',
    note: 'They turn slowly, nine times slower than the rotor bearings, but each one has to hold far more.',
    wear: [
      ['Rumble that changes in bends', 'worn rollers.'],
      ['Axle seal leaks again soon', 'the shaft moves because of play here.'],
    ],
  },
  leftshaft: {
    name: 'Left half shaft',
    material: 'Hardened steel, rubber boot',
    what: 'The shaft to the left rear wheel, cut short here. It starts with a joint under a folded rubber boot, right beside the inverter.',
    purpose: 'It carries half the torque to its wheel. The joint lets it swing and change its length over bumps.',
    note: 'The joint fills itself with grease once, in the factory. Only a tear in the boot shortens its life.',
    wear: [
      ['Shudder at full power', 'a worn joint.'],
      ['Grease on the inside of the wheel', 'a torn boot.'],
    ],
    service: [
      '“Halfshaft - Rear Drive Unit - LH”: turn the opening of the snap ring downward, push until it clicks, then pull to check.',
      'Hold the shaft straight while it slides in, or its splines cut the axle seal.',
    ],
  },
  rightshaft: {
    name: 'Right half shaft',
    material: 'Hardened steel, rubber boot',
    what: 'The shaft to the right rear wheel, cut short here. It passes close below the motor.',
    purpose: 'It carries the other half of the torque to its wheel, over bumps and through bends.',
    note: 'The motor lies beside the axle, not on it. This keeps the unit low and leaves room for a trunk above.',
    wear: [
      ['Clicking in bends', 'a worn outer joint.'],
      ['Oil at the boot', 'the axle seal behind it leaks.'],
    ],
    service: [
      'Tesla describes it like the left one: new snap ring, opening downward, push until it clicks, pull to check.',
    ],
  },
  circlips: {
    name: 'Snap rings of the shafts',
    material: 'Spring steel',
    what: 'Two open rings of spring wire, one at the inner end of each wheel shaft.',
    purpose: 'They snap into a groove in the side gears and keep the shafts from sliding out.',
    note: 'No bolt holds a wheel shaft in the gearbox. Only this thin ring does, so a good seat is worth a second check.',
    wear: [
      ['A shaft slides out of the gearbox', 'the ring did not snap in, or was used again.'],
      ['Oil leak after a repair', 'the shaft is not fully seated.'],
    ],
    service: ['“Halfshaft - Rear Drive Unit - LH”: replace the ring whenever the shaft has been out.'],
  },
} as const satisfies Partial<RearDriveText['parts']>;
