import type { ShipText } from '../../catalog';

export const valveGear = {
  seats: {
    name: 'Exhaust Valve Seats',
    material: 'Steel, hardened seat',
    what: 'Steel rings under the exhaust valve housings, with the seat for the valve and a channel for water.',
    purpose: 'They close the cylinder together with the valve and carry its heat into the cooling water.',
    note: 'The ring can be changed without touching the housing above. Only the edge of its seat meets the valve.',
    wear: [
      ['Burned channel across the seat', 'hot gas leaked through for a long time.'],
      ['Small dents', 'hard bits of ash. Light grinding is enough.'],
    ],
    service: [
      'Service letter SL2022-729: for wide seats, grind valve and seat every 16,000 hours, before small dents become burned channels.',
    ],
  },
  valves: {
    name: 'Exhaust Valves',
    material: 'Nickel alloy or coated steel',
    what: 'One large valve in the middle of every cover. Small vanes on its stem turn it in the gas.',
    purpose: 'It lets the burned gas out to the turbocharger, and stays shut against the pressure of the fire.',
    note: 'Gas leaves at the top and air enters at the bottom, so the cylinder is swept in one direction only.',
    wear: [
      ['High exhaust temperature on one cylinder', 'a leaking valve.'],
      ['Valve no longer turns', 'worn vanes or a sticking stem.'],
    ],
    service: [
      'Service letter SL09-509: first check after 6,000 hours, then every 16,000. Guiding life: 50,000 hours, or 100,000 with reconditioning.',
      'Service letter SL2024-757: reconditioning by welding is allowed twice at most, and not for every type of spindle.',
      'Project guide S50MC-C8: a complete spare valve weighs 449 kg and is 1,310 mm high.',
    ],
  },
  cages: {
    name: 'Exhaust Valve Housings',
    material: 'Cast iron, water-cooled',
    what: 'Cast housings on the covers that guide the valve stem and turn the gas toward the exhaust receiver.',
    purpose: 'They hold the valve and its drive, and the water around the gas channel keeps the stem cool.',
    note: 'The whole housing comes off in one piece, so the crew can fit a spare one in port within hours.',
    wear: [
      ['Water drips into the cylinder', 'corrosion through the gas channel.'],
      ['Gas blows out at the stem', 'a worn stem seal.'],
    ],
    service: [
      'Service letter SL09-509: check two or three valves with their seats and air springs after the first 6,000 hours.',
    ],
  },
  airsprings: {
    name: 'Air Springs',
    material: 'Steel cylinder, air at 7 bar',
    what: 'A cylinder and a piston on the stem of every exhaust valve, with a pipe that feeds them with air.',
    purpose: 'Air squeezed under the piston closes the valve. A safety valve on the side limits the pressure.',
    note: 'Steel springs of this size would break after some time. Air does not get tired, and it lets the valve turn.',
    wear: [
      ['Valve slams or stays open', 'low air pressure.'],
      ['Oil in the air space', 'a worn stem seal.'],
    ],
    service: ['Project guide S50MC-C8: the system works with air at 7 bar.'],
  },
  hydcyls: {
    name: 'Hydraulic Valve Cylinders',
    material: 'Steel',
    what: 'Small oil cylinders on top of the exhaust valves, each with a ring for lifting.',
    purpose:
      'Oil under high pressure pushes their piston down, which opens the exhaust valve against gas and air spring.',
    note: 'Oil replaces the long pushrods and rocker arms of older engines. It is quieter, and nothing bends.',
    wear: [
      ['Valve opens late and knocks', 'air in the oil.'],
      ['Oil around the cylinder', 'a worn piston ring.'],
    ],
  },
  hppipes: {
    name: 'High-Pressure Oil Pipes',
    material: 'Steel',
    what: 'Six steel pipes that rise from the actuators beside the camshaft to the exhaust valves.',
    purpose: 'They carry the pressure from the actuator to the valve, as a stiff column of oil.',
    note: 'They bend around the cover, so the camshaft can stay low, beside the cylinders.',
    wear: [
      ['Oil mist at a joint', 'a damaged conical seat.'],
      ['Pipe shakes', 'a loose clamp.'],
    ],
  },
  actuators: {
    name: 'Exhaust Valve Actuators',
    material: 'Steel',
    what: 'Cylinders on top of the roller guides, one beside each fuel pump, joined by an oil pipe.',
    purpose: 'Their pistons are lifted by the exhaust cams and press oil to the valves above.',
    note: 'A little oil leaks out at every stroke and is replaced between the strokes. That also lets air escape.',
    wear: [
      ['Valve opens too little', 'a leaking piston or a stuck refill valve.'],
      ['Foam in the oil', 'an air leak.'],
    ],
    service: [
      'Service letter SL09-509: renew the seals of the hydraulics every 32,000 hours. Guiding life: 64,000 hours.',
    ],
  },
  exrollers: {
    name: 'Exhaust Roller Guides',
    material: 'Case-hardened steel',
    what: 'Rollers in sliding blocks that follow the exhaust cams. A piston sits on top of each.',
    purpose: 'They turn the round movement of the cam into the stroke of the oil piston without rubbing.',
    note: 'The roller must turn freely. If it stops, the cam gets a flat spot within a few hours.',
    wear: [
      ['Flat or dull spot on a roller', 'it has stood still.'],
      ['Ticking in step with the speed', 'damaged roller or cam.'],
    ],
    service: ['Service letter SL09-509: check surfaces and free turning in place every 1,500 hours.'],
  },
  camshaft: {
    name: 'Camshaft',
    material: 'Steel, cams shrunk on',
    what: 'A long shaft in the box beside the cylinders, with two cams for every cylinder.',
    purpose: 'One cam opens the exhaust valve and the other drives the fuel pump, both at the right crank angle.',
    note: 'The cams are held only by their shrink fit. Oil pressure can widen them, and then they can be turned to adjust the timing.',
    wear: [
      ['Timing wrong on one cylinder', 'its cam has slipped.'],
      ['Pits on the nose of a cam', 'tired metal. It gets worse quickly.'],
    ],
    service: ['Service letter SL2012-567: check the coupling bolts after the first year, then every 8,000 hours.'],
  },
  cambearings: {
    name: 'Camshaft Bearings',
    material: 'Steel with bearing metal',
    what: 'Six supports along the camshaft, each with a thin bearing shell in its lower half.',
    purpose: 'They carry the shaft, which the rollers always press downward, never up.',
    note: 'The upper half needs no shell. The cap only stops the shaft from jumping when something breaks.',
    wear: [
      ['Warm cover beside a bearing', 'a blocked oil hole.'],
      ['Cam marks wander along the roller', 'worn bearings.'],
    ],
  },
} satisfies Partial<ShipText['parts']>;
