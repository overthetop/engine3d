import type { ElectricText } from '../../catalog';

export const rotor = {
  rotor: {
    name: 'Rotor core',
    material: 'Stacked electrical steel',
    what: 'Six short stacks of steel sheets on the shaft. Slots near the rim hold the magnets, and round windows save weight.',
    purpose:
      'It carries the magnets and leads their field to the stator. Each stack is turned slightly further than the last, so the pull is smooth and quiet.',
    note: 'The pistons of an engine stop and start twice in every turn. The rotor just spins, which allows 16,000 rpm with little vibration.',
    wear: [
      ['Vibration that rises with speed', 'lost balance or a worn bearing.'],
      ['Bright rubbing marks on the rim', 'contact with the stator after bearing failure.'],
    ],
    service: [
      'Warning: the rotor is strongly magnetic even without power. It pulls tools and crushes fingers, and it can stop a pacemaker.',
    ],
  },
  magnets: {
    name: 'Slanted magnets',
    material: 'Neodymium, iron, boron',
    what: 'Flat magnets in slots of the rotor. Two of them open like a V toward the stator at each of the eight poles.',
    purpose:
      'They give the rotor its own field, so it needs no current. The stator field pulls these magnets along and turns the shaft.',
    note: 'The drive of the submarine on this page needs current for its field. Magnets save that energy, but they lose their strength if they get too hot.',
    wear: [
      ['Less torque at the same current', 'magnets weakened by overheating.'],
      ['Rattle inside the rotor', 'a magnet that has come loose.'],
    ],
    service: ['RWTH Aachen study of the APP 310: the magnets are fixed by a coating that swells when heated.'],
  },
  topmagnets: {
    name: 'Flat magnets',
    material: 'Neodymium, iron, boron',
    what: 'A third magnet closes each V to a triangle. It lies just below the surface of the rotor.',
    purpose:
      'It strengthens the middle of every pole. The thin steel bridge above it keeps it in place against the pull of high speed.',
    note: 'With magnets in a triangle, the iron between them adds torque too. So the motor needs fewer magnets for the same power.',
    wear: [
      ['Less torque at the same current', 'magnets weakened by overheating.'],
      ['Scraping at high speed', 'a bulge in the steel above a magnet.'],
    ],
    service: ['Munro teardown of an ID.4: the magnets of each pole form a triangle, and the stacks are offset.'],
  },
  endplates: {
    name: 'End plates',
    material: 'Aluminum',
    what: 'Two discs that cover both ends of the rotor core. Small holes are drilled into their rims.',
    purpose:
      'They press the sheets together and keep the magnets from sliding out. The holes remove a few grams until the rotor runs true.',
    note: 'A crankshaft is balanced in the same way, by drilling its counterweights. At 16,000 rpm a single gram near the rim already pulls very hard.',
    wear: [
      ['Vibration after a repair', 'the rotor was not balanced again.'],
      ['Loose chips in the motor', 'a plate that has rubbed.'],
    ],
  },
  rotorbolts: {
    name: 'Rotor bolts',
    material: 'Steel',
    what: 'Four long bolts that run through the whole rotor, from one end plate to the other.',
    purpose:
      'They clamp plates and sheets into one solid body, so that no sheet can shift when the torque changes direction.',
    note: 'Many rotors are glued or shrunk together. Bolts can be undone again, which helps with recycling more than with repairs.',
    wear: [
      ['Rattle when changing between drive and braking', 'lost tension.'],
      ['Nut found in the housing', 'stop at once, because the rotor is no longer balanced.'],
    ],
    service: ['Munro teardown of an ID.4: the rotor is held together by four long bolts and no glue.'],
  },
  shaft: {
    name: 'Rotor shaft',
    material: 'Hardened steel, hollow',
    what: 'A hollow shaft through the rotor. At the gear end it has grooves inside, and the input shaft of the gearbox slides into them.',
    purpose:
      'It passes the torque from the rotor to the gears and turns in two bearings. The other end carries the sender wheel.',
    note: 'The joint needs no screws: motor and gearbox simply slide apart. It must be clean and lightly greased, or the fine grooves wear.',
    wear: [
      ['Clunk when you press or release the pedal', 'worn grooves.'],
      ['Rust powder at the end of the shaft', 'grooves that run dry.'],
    ],
  },
  frontbearing: {
    name: 'Front rotor bearing',
    material: 'Bearing steel',
    what: 'The ball bearing at the free end of the rotor, pressed into the bearing shield.',
    purpose: 'It centers the rotor, so that it turns less than a millimeter from the stator without ever touching it.',
    note: 'Engine bearings float on oil under pressure. This one depends on its own small supply of grease, and its balls run at very high speed.',
    wear: [
      ['Whistling or howling that rises with speed', 'worn races or dry grease.'],
      ['Gray ripples across the race', 'electric current has passed through the balls.'],
    ],
    service: [
      'Independent workshop EV Clinic, 2026: rotor bearings were worn in every APP 310 it opened. Volkswagen said it knows of no general problem.',
    ],
  },
  retainer: {
    name: 'Bearing retainer',
    material: 'Steel plate',
    what: 'A thin ring with three screws in the bearing shield. It covers the outer ring of the front bearing.',
    purpose:
      'It stops the bearing from moving along the shaft. So the rotor keeps its place when the slanted teeth of the gears push it.',
    note: 'A snap ring would do this too, but it leaves a little play. At high speed even small movements can be heard.',
    wear: [
      ['Clicking when changing direction', 'loose screws.'],
      ['Worn edge on the plate', 'the bearing ring has turned in its seat.'],
    ],
  },
  middlebearing: {
    name: 'Middle rotor bearing',
    material: 'Bearing steel',
    what: 'The ball bearing at the gear end of the rotor, in the wall between motor and gearbox.',
    purpose:
      'It carries the rotor and also the end of the input shaft that sits inside. Rotor and input shaft share three bearings in all.',
    note: 'Two separate shafts would need four bearings. With three, friction is lower, but all three seats must line up exactly.',
    wear: [
      ['Howling from the middle of the drive', 'a worn bearing at this point.'],
      ['Oil in the motor and noise together', 'a loose bearing has spoiled the seal beside it.'],
    ],
    service: [
      'Munro teardown of an ID.4: three bearings in bearing shield, intermediate housing and gearbox cover carry rotor and input shaft.',
    ],
  },
  rotorseal: {
    name: 'Rotor shaft seal',
    material: 'Rubber, steel spring',
    what: 'A rubber ring around the rotor shaft, in the wall between motor and gearbox.',
    purpose:
      'Its lip keeps the oil of the gears out of the motor. Oil would reach the magnets, the windings and the position sensor.',
    note: 'The seal of a crankshaft sees a few thousand turns a minute. This lip has to stay tight at 16,000, so a scratch on the shaft ruins it.',
    wear: [
      ['Oil in the motor or the connection chamber', 'a worn lip or a grooved shaft.'],
      ['Oil level too low without a leak outside', 'oil has passed into the motor.'],
    ],
  },
  senderwheel: {
    name: 'Sender wheel',
    material: 'Steel',
    what: 'A small disc with four gentle waves on the end of the rotor shaft. It turns inside the ring of the position sensor.',
    purpose:
      'Its waves change the field of the sensor coils. Each wave stands for one pair of poles, so the signal follows the current.',
    note: 'An engine reads 60 teeth with gaps on its crankshaft. Four smooth waves give the angle at any moment, without counting.',
    wear: [
      ['Jerking after the rotor was out', 'the wheel has moved on the shaft.'],
      ['Dents on the rim', 'a pry bar was used in the wrong place.'],
    ],
  },
} satisfies Partial<ElectricText['parts']>;
