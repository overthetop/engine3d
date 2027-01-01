import type { RearDriveText } from '../../catalog';

export const motorhousing = {
  motorcase: {
    name: 'Motor housing',
    material: 'Die-cast aluminum',
    what: 'A plain barrel around the stator. Thin ribs cross on its outside like a net, and a ring of bolts ties it to the gear housing.',
    purpose:
      'It holds the stator still against the full torque and closes the oil channels from outside. The crossed ribs also keep it quiet.',
    note: 'There are no coolant channels in this wall, because oil inside the stator does the cooling. That makes it thinner than a housing with a water jacket.',
    wear: [
      ['Oil film below the motor', 'a failed seal at one end of the barrel.'],
      ['Loud whine at one speed', 'loose bolts let the housing vibrate.'],
    ],
    service: [
      '“Drive Unit Number”: the label on top of the motor tells which version this is. Read it before you order parts or oil.',
    ],
  },
  motorbolts: {
    name: 'Bolts of the motor housing',
    material: 'Zinc-plated steel',
    what: 'Twelve bolts around the flange that holds the motor to the gear housing.',
    purpose: 'They carry the weight of the motor and the full turning force between stator and gears.',
    note: 'When an electric car brakes, this force turns around. These bolts feel both directions many times on every trip.',
    wear: [
      ['Oil at the flange', 'bolts that have lost their grip.'],
      ['Knock when changing between drive and braking', 'a loose joint.'],
    ],
  },
  endcover: {
    name: 'Motor end cover',
    material: 'Die-cast aluminum',
    what: 'The domed cover at the free end of the motor. Its ribs fork on their way to the rim, and an arm carries the right mount.',
    purpose: 'It holds the rear bearing of the rotor and part of the weight of the unit.',
    note: 'With three mounts far apart, the unit resists twisting well. That matters here, because the full torque arrives within a fraction of a second.',
    wear: [
      ['Hum from this end of the motor', 'a worn bearing seat.'],
      ['Oil at the round lid', 'a failed sealing ring.'],
    ],
  },
  endseal: {
    name: 'Ring of the end cover',
    material: 'Rubber',
    what: 'A large, thin rubber ring between the motor housing and its end cover.',
    purpose: 'It keeps in the oil that is sprayed on the windings, and keeps water out.',
    note: 'The windings of this motor sit in an oil mist. A motor that is cooled by water alone stays dry inside and needs no such ring for oil.',
    wear: [
      ['Oil film at the free end of the motor', 'a pinched or hardened ring.'],
      ['Insulation warning after deep water', 'water has passed the ring.'],
    ],
  },
  endbolts: {
    name: 'Bolts of the end cover',
    material: 'Zinc-plated steel',
    what: 'Twelve bolts around the rim of the motor end cover.',
    purpose: 'They press the cover on its ring and keep the rear bearing exactly in line with the one at the gears.',
    note: 'The air gap around the rotor is only 0.7 mm. A cover that sits crooked would let the rotor touch the stator.',
    wear: [
      ['Oil at the rim', 'a loose or missing bolt.'],
      ['Hum after a repair', 'the cover was tightened on one side first.'],
    ],
  },
  leftmount: {
    name: 'Left mount',
    material: 'Cast aluminum, rubber bushing',
    what: 'A bracket of its own that reaches over the inverter. Three bolts hold its foot to the gear housing.',
    purpose:
      'It hangs the left side of the unit in the subframe. The rubber in its eye keeps the whine of the gears out of the cabin.',
    note: 'It blocks the way of the inverter, so it has to come off first. The other two mounts are arms of the housings.',
    wear: [
      ['Thump when you press or release the pedal', 'torn rubber.'],
      ['More gear noise in the cabin', 'the rubber has hardened.'],
    ],
    service: [
      '“Mount - Rear Drive Unit - LH (3DU)”: one more bolt ties the eye to the subframe. Support the unit before taking it out.',
    ],
  },
  mountbolts: {
    name: 'Bolts of the left mount',
    material: 'Zinc-plated steel',
    what: 'Three bolts that stand upright in the foot of the left mount.',
    purpose: 'They take the pull of the left mount, which changes direction each time the car speeds up or brakes.',
    note: 'They look like ordinary bolts, but Tesla counts them among those that may be used only once.',
    wear: [
      ['Click when setting off', 'a bolt has lost its grip.'],
      ['Bright marks at the foot', 'the mount is moving on the housing.'],
    ],
    service: [
      '“Inverter - Rear Drive Unit (3DU) (Remove and Replace)”: throw these three bolts away and fit new ones.',
    ],
  },
  rearbushing: {
    name: 'Rear mount bushing',
    material: 'Rubber, aluminum sleeves',
    what: 'A rubber bushing pressed into the arm of the gear housing above the wheel shafts.',
    purpose:
      'It carries the unit at the rear and lets it move a little, so that shocks and noise do not reach the car.',
    note: 'The rubber has openings on purpose: it is soft up and down, and firm in the direction of the torque.',
    wear: [
      ['Thump at every start', 'the rubber has torn from its sleeve.'],
      ['Vibration at one speed', 'the rubber has hardened.'],
    ],
    service: ['“Bushing - Rear Drive Unit - Rear (3DU)” shows how to replace it.'],
  },
  rightbushing: {
    name: 'Right mount bushing',
    material: 'Rubber, aluminum sleeves',
    what: 'A rubber bushing in the arm of the motor end cover, at the free end of the motor.',
    purpose: 'It carries the heavy motor and stops the long unit from swinging.',
    note: 'It sits farthest from the gears, so it has the longest lever against twisting and the least noise to hold back.',
    wear: [
      ['Clunk on bumps', 'torn rubber.'],
      ['Shaft boots rubbing', 'the unit hangs too low on this side.'],
    ],
    service: [
      '“Bushing - Rear Drive Unit - RH (3DU)” shows how to replace it. “Mount and Bushings Set - Rear Drive Unit (3DU)” covers all three mounts together.',
    ],
  },
  groundstrap: {
    name: 'Ground strap',
    material: 'Braided copper',
    what: 'A short braided cable from the gear housing to the body of the car.',
    purpose:
      'It ties the metal of the unit to the car. If the insulation ever fails, the car can notice it, and nobody gets a shock from the housing.',
    note: 'The unit hangs in rubber, which does not conduct. Without this strap the housing would be cut off from the car electrically.',
    wear: [
      ['Insulation or ground fault message', 'a loose or corroded strap.'],
      ['Radio noise', 'a poor contact at one of its ends.'],
    ],
    service: ['“Ground Strap - Rear Drive Unit” shows how to replace it.'],
  },
  couplings: {
    name: 'Coolant couplings of the inverter',
    material: 'Plastic, rubber rings',
    what: 'Two plastic necks on the inverter: a straight one where coolant enters, and a bent one where it leaves.',
    purpose: 'The hoses are pushed on here. One bolt and one rubber ring hold and seal each of them.',
    note: 'They can be replaced one at a time, without taking off the inverter and without touching any high voltage.',
    wear: [
      ['Coolant at the edge of the inverter', 'a cracked neck or worn ring.'],
      ['Hose slips off', 'the collar of the neck is damaged.'],
    ],
    service: [
      '“Fluid Coupling (Straight) - Rear Drive Unit” and “Fluid Coupling (55 Degrees) - Rear Drive Unit” show both of them.',
    ],
  },
  inlethose: {
    name: 'Inlet hose',
    material: 'Rubber with fabric, steel clamp',
    what: 'The hose that brings cool liquid from the front of the car to the inverter.',
    purpose:
      'The inverter gets the coldest coolant, because its chips are small and warm up faster than anything else here.',
    note: 'Coolant never enters the motor or the gears: only oil does. So a leaking hose cannot reach the windings.',
    wear: [
      ['Coolant puddle under the car', 'a hardened hose or loose clamp.'],
      ['Gurgling after a repair', 'air was left in the circuit.'],
    ],
    service: [
      '“Hose - Inlet - Inverter - Rear Drive Unit (3DU)” shows how to replace it. Push and pull the new hose to check that it has locked.',
    ],
  },
  linkhose: {
    name: 'Hose to the heat exchanger',
    material: 'Rubber with fabric, steel clamps',
    what: 'The hose that runs from the inverter over the gear housing to the heat exchanger.',
    purpose:
      'It passes the coolant on from the electronics to the oil. By then it is a little warmer, but still much cooler than the oil.',
    note: 'The order matters: first the sensitive chips, then the robust oil. Turned around, hot oil would heat up the inverter.',
    wear: [
      ['Wet gear housing', 'a loose clamp on this hose.'],
      ['Motor and inverter both too hot', 'a kinked hose after a repair.'],
    ],
    service: [
      '“Hose - Inverter to Heat Exchanger - Rear Drive Unit (3DU)”: it is within reach only when the subframe is lowered.',
    ],
  },
  outlethose: {
    name: 'Outlet hose',
    material: 'Rubber with fabric, steel clamp',
    what: 'The hose that leads the warm coolant from the heat exchanger back to the front of the car.',
    purpose: 'It carries away the heat of inverter, motor and gears, to the radiator or to where the car needs it.',
    note: 'In cold weather the car uses this warmth for battery and cabin. That is one reason why its heat pump works well.',
    wear: [
      ['Coolant smell after driving', 'a small leak at the clamp.'],
      ['Hose stays cold while the drive is hot', 'no flow, or air in the circuit.'],
    ],
    service: [
      '“Hose - Outlet - Rear Drive Unit (3DU)” shows how to replace it. Push and pull the new hose to check that it has locked.',
    ],
  },
} as const satisfies Partial<RearDriveText['parts']>;
